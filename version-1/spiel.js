// Spiellogik ohne Oberfläche: Runden, Antwortmöglichkeiten, Sterne, Rekorde.
const STUFEN = { 1: "Leicht", 2: "Mittel", 3: "Schwer" };
const RUNDE = { hund: 10, huhn: 8 };

const Spiel = (() => {
  const KEY = "wuff-gack-version-1";
  // Beim ersten Öffnen die Rekorde übernehmen, die bis dahin unter der Hauptadresse gesammelt wurden.
  try { if (localStorage.getItem(KEY) === null) localStorage.setItem(KEY, localStorage.getItem("wuff-gack-1") || "{}"); } catch { /* privater Modus */ }
  let zufall = Math.random;

  const mischen = (liste) => {
    const a = [...liste];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(zufall() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const leer = () => ({ rekord: {}, foto: {}, offen: [] });
  function laden() {
    try { return { ...leer(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return leer(); }
  }
  function speichern(stand) {
    try { localStorage.setItem(KEY, JSON.stringify(stand)); } catch { /* privater Modus: ohne Rekorde weiterspielen */ }
  }

  // Je schwerer die Stufe, desto ähnlicher sehen sich die Antworten.
  function antworten(rasse) {
    const andere = RASSEN.filter((r) => r.t === rasse.t && r.id !== rasse.id && r.s <= rasse.s);
    const aehnlich = mischen(andere.filter((r) => r.g === rasse.g));
    const rest = mischen(andere.filter((r) => r.g !== rasse.g))
      .sort((a, b) => (b.s === rasse.s) - (a.s === rasse.s));
    const falsch = [...aehnlich.slice(0, rasse.s), ...rest].slice(0, 3);
    return mischen([rasse, ...falsch]);
  }

  // Zuletzt verwechselte Rassen kommen sicher wieder dran.
  function runde(tier, stufe) {
    const stand = laden();
    const pool = mischen(RASSEN.filter((r) => r.t === tier && r.s === stufe));
    const offen = pool.filter((r) => stand.offen.includes(r.id));
    const rest = pool.filter((r) => !stand.offen.includes(r.id));
    const auswahl = mischen([...offen, ...rest].slice(0, RUNDE[tier]));
    const fragen = auswahl.map((rasse) => {
      const anzahl = FOTOS[rasse.id].length;
      const nr = ((stand.foto[rasse.id] ?? Math.floor(zufall() * anzahl) - 1) + 1) % anzahl;
      stand.foto[rasse.id] = nr;
      return { rasse, foto: FOTOS[rasse.id][nr], antworten: antworten(rasse), tipp: null };
    });
    speichern(stand);
    return { tier, stufe, fragen, nr: 0 };
  }

  const richtige = (r) => r.fragen.filter((f) => f.tipp === f.rasse.id).length;
  const sterne = (punkte, von) => (punkte / von >= 0.85 ? 3 : punkte / von >= 0.65 ? 2 : punkte / von >= 0.4 ? 1 : 0);
  const rekord = (tier, stufe) => laden().rekord[tier + stufe] ?? null;

  function abschluss(r) {
    const stand = laden();
    const punkte = richtige(r), von = r.fragen.length, k = r.tier + r.stufe;
    const vorher = stand.rekord[k] ?? null;
    const neu = punkte > (vorher ?? 0);
    if (neu || vorher === null) stand.rekord[k] = punkte;
    for (const f of r.fragen) {
      stand.offen = stand.offen.filter((id) => id !== f.rasse.id);
      if (f.tipp !== f.rasse.id) stand.offen.push(f.rasse.id);
    }
    speichern(stand);
    return { punkte, von, sterne: sterne(punkte, von), neu, vorher, falsch: r.fragen.filter((f) => f.tipp !== f.rasse.id) };
  }

  return { runde, antworten, richtige, sterne, rekord, abschluss, mitZufall: (f) => { zufall = f; } };
})();

if (typeof module !== "undefined") module.exports = { Spiel, STUFEN, RUNDE };
