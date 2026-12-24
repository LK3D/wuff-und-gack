// Spiellogik ohne Oberfläche: Runden, Antwortmöglichkeiten, Tippfehler, Sterne, Rekorde, Album.
const STUFEN = { 1: "Leicht", 2: "Mittel", 3: "Schwer" };
const RUNDE = { hund: 10, huhn: 8 };
const LEBEN = 3; // Fehler in der Endlosrunde
const LUPE = 3; // Punkte, wenn schon der kleinste Ausschnitt reicht
const VOLL = 3; // so oft richtig, dann klebt der Sticker im Album

const Spiel = (() => {
  const KEY = "wuff-gack-1";
  let zufall = Math.random;

  const mischen = (liste) => {
    const a = [...liste];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(zufall() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const eins = (liste) => liste[Math.floor(zufall() * liste.length)];
  // Zieht n verschiedene Einträge, schwere Gewichte eher.
  function ziehe(liste, n, gewicht) {
    const rest = [...liste], raus = [];
    while (raus.length < n && rest.length) {
      const g = rest.map(gewicht);
      let x = zufall() * g.reduce((a, b) => a + b, 0), i = 0;
      while (i < rest.length - 1 && (x -= g[i]) > 0) i++;
      raus.push(rest.splice(i, 1)[0]);
    }
    return raus;
  }

  const leer = () => ({ rekord: {}, foto: {}, offen: [], album: {} });
  function laden() {
    try { return { ...leer(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return leer(); }
  }
  function speichern(stand) {
    try { localStorage.setItem(KEY, JSON.stringify(stand)); } catch { /* privater Modus: ohne Rekorde weiterspielen */ }
  }

  const rasse = (id) => RASSEN.find((r) => r.id === id);
  const paare = {};
  for (const gruppe of AEHNLICH) for (const a of gruppe) for (const b of gruppe) if (a !== b) paare[`${a} ${b}`] = (paare[`${a} ${b}`] || 0) + 1;
  const aehnlich = (a, b) => paare[`${a.id} ${b.id}`] || 0;

  // Jedes Mal ein anderes Foto als zuletzt, über Runden hinweg.
  function naechstesFoto(stand, id) {
    const anzahl = FOTOS[id].length;
    const nr = ((stand.foto[id] ?? Math.floor(zufall() * anzahl) - 1) + 1) % anzahl;
    stand.foto[id] = nr;
    return FOTOS[id][nr];
  }

  // Vier Antworten. Zwei Fälle, damit Ausschließen nie hilft:
  // Normal kommen nur Rassen vor, die in der Runde noch nicht dran waren.
  // Gemischt stehen zwei neue und zwei schon gelöste zur Wahl, und richtig ist gleich oft eine neue wie eine gelöste.
  function antworten(ziel, neue, geloeste, gewicht = () => 1) {
    const g = (r) => gewicht(r) * (1 + 12 * aehnlich(ziel, r));
    const ohne = (liste) => liste.filter((r) => r !== ziel);
    if (!geloeste) return mischen([ziel, ...ziehe(ohne(neue), 3, g)]);
    const alt = geloeste.includes(ziel);
    return mischen([ziel, ...ziehe(ohne(neue), alt ? 2 : 1, g), ...ziehe(ohne(geloeste), alt ? 1 : 2, g)]);
  }

  // Bei der umgekehrten Frage bekommt jede Antwort ein Foto, und zwar keines, das in der Runde schon zu sehen war.
  function bilder(f, gesehen) {
    f.bilder = f.antworten.map((a) => {
      if (a === f.rasse) return f.foto;
      const frisch = FOTOS[a.id].filter((x) => !gesehen.has(x.f));
      return eins(frisch.length ? frisch : FOTOS[a.id]);
    });
    f.bilder.forEach((x) => gesehen.add(x.f));
  }

  // art: 1 bis 3 = Stufe, "lupe" = Ausschnitte, "profi" = eintippen, "endlos" = bis drei Fehler
  function runde(tier, art) {
    const r = { tier, art, fragen: [], nr: 0, neu: [], gesehen: new Set() };
    if (art === "endlos") { nachlegen(r); return r; }
    const stand = laden(), anzahl = RUNDE[tier];
    const pool = mischen(RASSEN.filter((x) => x.t === tier && (typeof art !== "number" || x.s === art)));

    // Zwei oder drei gemischte Fragen je Runde, die erste frühestens als vierte.
    const gemischt = {};
    if (art !== "profi") {
      const zahl = anzahl > 8 ? 2 + Math.floor(zufall() * 2) : 2;
      const wieder = zahl === 2 ? 1 : 1 + Math.floor(zufall() * 2);
      mischen([...Array(anzahl).keys()].slice(3)).slice(0, zahl).forEach((i, k) => { gemischt[i] = k < wieder ? "alt" : "neu"; });
    }
    const wieder = Object.values(gemischt).filter((x) => x === "alt").length;
    // Zuletzt verwechselte Rassen kommen zuerst dran.
    const auswahl = mischen([...pool.filter((x) => stand.offen.includes(x.id)), ...pool.filter((x) => !stand.offen.includes(x.id))].slice(0, anzahl - wieder));
    const umgekehrt = typeof art === "number" ? mischen([...Array(anzahl).keys()].slice(1)).slice(0, anzahl > 8 ? 3 : 2) : [];

    const dran = [];
    for (let i = 0; i < anzahl; i++) {
      const vorher = [...new Set(dran)].filter((x) => x !== dran[i - 1]); // die letzte Frage ist noch zu frisch
      const ziel = gemischt[i] === "alt" ? eins(vorher) : auswahl.shift();
      const f = { rasse: ziel, foto: null, tipp: null, form: art === "lupe" ? "lupe" : art === "profi" ? "profi" : umgekehrt.includes(i) ? "umgekehrt" : "foto" };
      f.foto = art === "lupe" ? lupenfoto(stand, ziel.id, r.gesehen) : naechstesFoto(stand, ziel.id);
      r.gesehen.add(f.foto.f);
      if (f.form === "lupe") f.punkte = LUPE;
      if (f.form !== "profi") f.antworten = antworten(ziel, pool.filter((x) => !dran.includes(x)), gemischt[i] && vorher);
      if (f.form === "umgekehrt") bilder(f, r.gesehen);
      dran.push(ziel);
      r.fragen.push(f);
    }
    speichern(stand);
    return r;
  }

  function lupenfoto(stand, id, gesehen) {
    let f = naechstesFoto(stand, id);
    for (let i = 0; i < FOTOS[id].length && (!f.l || gesehen.has(f.f)); i++) f = naechstesFoto(stand, id);
    return f;
  }

  // Endlosrunde: alle Stufen, am Anfang eher leichte Rassen. Gelöste pausieren zehn Fragen lang.
  function nachlegen(r) {
    const stand = laden(), i = r.fragen.length;
    const pool = RASSEN.filter((x) => x.t === r.tier);
    const pause = [...new Set(r.fragen.slice(-10).map((f) => f.rasse))];
    const reif = pause.filter((x) => x !== r.fragen[i - 1].rasse);
    const schwer = Math.min(1, i / 20);
    const wert = (x) => (x.s === 1 ? 1 - 0.5 * schwer : x.s === 2 ? 0.45 + 0.4 * schwer : 0.1 + 0.9 * schwer);
    const gemischt = i >= 4 && zufall() < 0.22;
    const neue = pool.filter((x) => !pause.includes(x));
    const ziel = gemischt && zufall() < 0.5 ? eins(reif) : ziehe(neue, 1, wert)[0];
    const f = { rasse: ziel, foto: naechstesFoto(stand, ziel.id), tipp: null, form: i > 0 && zufall() < 0.3 ? "umgekehrt" : "foto" };
    if (r.gesehen.has(f.foto.f)) f.foto = naechstesFoto(stand, ziel.id);
    r.gesehen.add(f.foto.f);
    f.antworten = antworten(ziel, neue, gemischt && reif, wert);
    if (f.form === "umgekehrt") bilder(f, r.gesehen);
    r.fragen.push(f);
    speichern(stand);
  }

  const gut = (f) => f.tipp === f.rasse.id;
  const richtige = (r) => r.fragen.filter(gut).length;
  const fehler = (r) => r.fragen.filter((f) => f.tipp !== null && !gut(f)).length;
  const punkte = (r) => (r.art === "lupe" ? r.fragen.reduce((n, f) => n + (gut(f) ? f.punkte : 0), 0) : richtige(r));
  const hoechst = (tier, art) => (art === "endlos" ? null : RUNDE[tier] * (art === "lupe" ? LUPE : 1));
  const vorbei = (r) => (r.art === "endlos" ? fehler(r) >= LEBEN : r.nr === r.fragen.length - 1);
  const sterne = (p, von) => (p / von >= 0.85 ? 3 : p / von >= 0.65 ? 2 : p / von >= 0.4 ? 1 : 0);
  const rekord = (tier, art) => laden().rekord[tier + art] ?? null;
  const album = () => laden().album;

  // Nach jeder Antwort: Album und Wiedervorlage sofort sichern, auch wenn die Runde abgebrochen wird.
  function werten(r, f, tipp) {
    f.tipp = tipp;
    const stand = laden(), id = f.rasse.id, vorher = stand.album[id] || 0;
    stand.offen = stand.offen.filter((x) => x !== id);
    if (gut(f)) {
      stand.album[id] = f.form === "profi" ? VOLL : Math.min(VOLL, vorher + 1);
      if (vorher < VOLL && stand.album[id] === VOLL) { f.sticker = true; r.neu.push(id); }
    } else {
      stand.offen.push(id);
      if (vorher < VOLL) stand.album[id] = Math.max(0, vorher - 1);
    }
    speichern(stand);
    return gut(f);
  }

  function abschluss(r) {
    const stand = laden(), k = r.tier + r.art;
    const p = punkte(r), von = hoechst(r.tier, r.art), vorher = stand.rekord[k] ?? null;
    const neu = p > (vorher ?? 0);
    if (neu || vorher === null) stand.rekord[k] = p;
    speichern(stand);
    const falsch = r.fragen.filter((f) => !gut(f));
    return { punkte: p, von, sterne: von ? sterne(p, von) : null, neu, vorher, falsch };
  }

  // Eintippen: Groß und klein, Umlaute, Bindestriche und kleine Tippfehler zählen nicht.
  const glatt = (s) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[^a-z]/g, "");
  function abstand(a, b) {
    const d = [Array.from({ length: b.length + 1 }, (_, j) => j)];
    for (let i = 1; i <= a.length; i++) {
      d[i] = [i];
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  const erlaubt = (n) => (n < 4 ? 0 : n < 8 ? 1 : n < 13 ? 2 : 3);
  // Umlaute gelten in beiden Schreibweisen: Phönix, Phoenix, Phonix.
  const schreibweisen = (n) => [glatt(n), glatt(n.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))];
  const formen = {};
  const namen = (r) => formen[r.id] ||= [r.n, ...(KURZ[r.id] || "").split(",")].flatMap(schreibweisen).filter(Boolean).flatMap((n) => (r.t === "huhn" && !n.endsWith("huhn") ? [n, `${n}huhn`] : [n]));

  // Ergebnis: { art: "richtig" | "falsch" | "genauer" | "unbekannt" | "leer", id }
  function pruefe(text, ziel) {
    const worte = schreibweisen(text), t = worte[0];
    const naehe = (n) => Math.min(...worte.map((w) => abstand(w, n)));
    if (!t) return { art: "leer" };
    if (worte.some((w) => namen(ziel).includes(w))) return { art: "richtig", id: ziel.id };
    const vage = Object.keys(UNGENAU).filter((k) => abstand(t, k) <= (k.length > 5 ? 1 : 0));
    if (vage.some((k) => UNGENAU[k].split(" ").includes(ziel.id))) return { art: "genauer" };
    const treffer = RASSEN.filter((r) => r.t === ziel.t).map((r) => ({ r, d: Math.min(...namen(r).map((n) => (naehe(n) <= erlaubt(n.length) ? naehe(n) : 99))) }))
      .filter((x) => x.d < 99).sort((a, b) => a.d - b.d || (b.r === ziel) - (a.r === ziel));
    if (treffer.length) return { art: treffer[0].r === ziel ? "richtig" : "falsch", id: treffer[0].r.id };
    return { art: vage.length ? "falsch" : "unbekannt", id: null };
  }

  return { runde, nachlegen, werten, abschluss, richtige, fehler, punkte, hoechst, vorbei, sterne, rekord, album, pruefe, rasse, aehnlich, mitZufall: (f) => { zufall = f; } };
})();

if (typeof module !== "undefined") module.exports = { Spiel, STUFEN, RUNDE };
