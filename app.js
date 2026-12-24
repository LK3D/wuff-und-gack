// Oberfläche: Hof, Stufenwahl, Fragen, Auflösung, Ergebnis, Sammelalbum und Fotoliste.
const app = document.getElementById("app");
const waehle = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const foto = (f) => `fotos/${f.f}`;
const TIERE = { hund: { n: "Hunde", frage: ["Wer schaut da?", "Na, wer ist das?", "Wer wartet hier?", "Wen siehst du?"] }, huhn: { n: "Hühner", frage: ["Wer schaut da?", "Na, wer ist das?", "Wer gackert hier?", "Wen siehst du?"] } };
const LOB = ["Genau!", "Richtig!", "Stimmt!", "Erkannt!"];
const WEGE = { 1: "Gleich vor der Haustür", 2: "Einmal über den Hügel", 3: "Bis hinter den Stall" };
const EXTRA = { lupe: { n: "Lupe", t: "Nur ein Ausschnitt" }, profi: { n: "Profi", t: "Namen eintippen" }, endlos: { n: "Endlos", t: "Bis drei Fehler" } };

let runde = null;

const icon = {
  zurueck: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg>',
  zu: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  herz: (an) => `<svg aria-hidden="true" class="herz${an ? " an" : ""}" viewBox="0 0 24 24"><path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z"/></svg>`,
  lupe: '<svg aria-hidden="true" viewBox="0 0 48 48"><path d="M30 30l12 12" stroke="#17265E" stroke-width="8" stroke-linecap="round"/><circle cx="20" cy="20" r="16" fill="#17265E"/><circle cx="20" cy="20" r="11.500" fill="#fff"/><path d="M12.500 19a8 8 0 0 1 6-6.500" fill="none" stroke="#8ECBFF" stroke-width="3.500" stroke-linecap="round"/></svg>',
  profi: '<svg aria-hidden="true" viewBox="0 0 48 48"><path d="M6 42l3-12L32 7l9 9-23 23z" fill="#FFD04A"/><path d="M32 7l3-3a4.500 4.500 0 0 1 6.500 0L44 6.500a4.500 4.500 0 0 1 0 6.500l-3 3z" fill="#F4574A"/><path d="M6 42l3-12 9 9z" fill="#FFF3DC"/><path d="M6 42l1.300-5.300 4 4z" fill="#17265E"/></svg>',
  endlos: '<svg aria-hidden="true" viewBox="0 0 48 48"><path d="M24 24c-5-7-8-10-13-10a10 10 0 0 0 0 20c5 0 8-3 13-10s8-10 13-10a10 10 0 0 1 0 20c-5 0-8-3-13-10z" fill="none" stroke="#17265E" stroke-width="7" stroke-linejoin="round"/></svg>',
  album: '<svg aria-hidden="true" viewBox="0 0 48 48"><path d="M8 8a4 4 0 0 1 4-4h26a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H12a4 4 0 0 1-4-4z" fill="#17265E"/><path d="M14 4h24a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H14z" fill="#F4574A"/><path d="M27.500 14l2.600 5.500 5.900.7-4.400 4.100 1.200 6-5.300-3-5.300 3 1.200-6-4.400-4.100 5.900-.7z" fill="#FFE07A"/></svg>',
  stern: (an) => `<svg aria-hidden="true" class="stern${an ? " an" : ""}" viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.400l-5.900 3.400 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>`,
};
const sterne = (n) => `<span class="sterne" role="img" aria-label="${n} von 3 Sternen">${[0, 1, 2].map((i) => icon.stern(i < n)).join("")}</span>`;
const welle = '<svg class="welle" aria-hidden="true" viewBox="0 0 390 40" preserveAspectRatio="none"><path d="M0 34C80 0 150 6 220 24s120 10 170-14v31H0z"/></svg>';
const himmel = (sonne = "") => `<div class="sonne ${sonne}"></div><svg class="wolke w1" aria-hidden="true" viewBox="0 0 80 32"><path d="M8 32C-4 32-2 18 7 16 7 0 29-4 35 8c6-16 34-12 34 6 14 0 14 18 0 18z"/></svg><svg class="wolke w2" aria-hidden="true" viewBox="0 0 80 32"><path d="M8 32C-4 32-2 18 7 16 7 0 29-4 35 8c6-16 34-12 34 6 14 0 14 18 0 18z"/></svg>`;
const aufkleber = (id, klasse) => {
  const f = FOTOS[id].find((x) => x.st);
  return f ? `<img class="aufkleber ${klasse}" src="sticker/${f.st}" alt="">` : "";
};
const konfetti = () => {
  const farben = ["#FFD04A", "#F4574A", "#fff", "#17265E"];
  return `<div class="konfetti" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i class="${i % 3 ? "" : "k"}" style="left:${(i * 37 + 9) % 100}%;background:${farben[i % 4]};animation-delay:${(i % 7) * 60}ms;--d:${-30 + ((i * 53) % 60)}px;--r:${(i * 97) % 360}deg"></i>`).join("")}</div>`;
};

function zeige(name, html) {
  app.className = `s-${name}`;
  app.removeAttribute("style"); // falls die Tastatur noch offen war
  app.innerHTML = html;
  app.scrollTop = 0;
  const titel = app.querySelector("h1");
  if (titel) { titel.tabIndex = -1; titel.focus({ preventScroll: true }); }
}
const mal = (n) => (n === 1 ? "einmal" : `${["", "", "zwei", "drei"][n]}mal`);
// Drei Pfoten oder drei Eier zeigen, wie weit es bis zum Sticker ist.
const pfoten = (n, tier) => `<span class="pfoten ${tier}" role="img" aria-label="${n} von ${VOLL} für den Sticker">${Array.from({ length: VOLL }, (_, i) => `<i class="${i < n ? "an" : ""}"></i>`).join("")}</span>`;
const bei = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));

function start() {
  runde = null;
  const zahl = (t) => RASSEN.filter((r) => r.t === t).length;
  const imAlbum = Object.values(Spiel.album()).filter((n) => n >= VOLL).length;
  zeige("start", `
    ${himmel()}
    <h1>Wuff &amp; <br>Gack</h1>
    <div class="buehne"><img class="hof" src="art/hof.svg" alt=""><img class="henne" src="art/henne.svg" alt="">${aufkleber("bordercollie", "links")}${aufkleber("vorwerk", "rechts")}</div>
    <div class="blatt">${welle}
      <div class="zwei">
        <button class="tier hell" data-t="hund"><b>Hunde</b><span>${zahl("hund")} Rassen</span></button>
        <button class="tier gelb" data-t="huhn"><b>Hühner</b><span>${zahl("huhn")} Rassen</span></button>
      </div>
      <button class="albumknopf" id="album">${icon.album}<b>Sammelalbum</b><span>${imAlbum} von ${RASSEN.length}</span></button>
      <button class="link" id="fotos">Alle Rassen und Fotos</button>
    </div>`);
  bei("[data-t]", (el) => stufen(el.dataset.t));
  bei("#album", () => album());
  bei("#fotos", () => liste());
}

function stufen(tier) {
  runde = null;
  const zeile = (s, klasse) => {
    const p = Spiel.rekord(tier, s), von = RUNDE[tier];
    return `<button class="stufe ${klasse}" data-s="${s}"><span class="oben"><b>${STUFEN[s]}</b>${sterne(p === null ? 0 : Spiel.sterne(p, von))}</span><span>${p === null ? WEGE[s] : `Rekord: ${p} von ${von}`}</span></button>`;
  };
  const kachel = (art) => {
    const p = Spiel.rekord(tier, art);
    return `<button class="extra ${art}" data-s="${art}">${icon[art]}<b>${EXTRA[art].n}</b><span>${p === null ? EXTRA[art].t : `Rekord: ${p}`}</span></button>`;
  };
  const [a, b] = tier === "hund" ? ["dalmatiner", "corgi"] : ["altsteirer", "vorwerk"];
  zeige("stufen", `
    ${himmel()}
    <div class="kopf"><button class="rund" id="zurueck" aria-label="Zurück">${icon.zurueck}</button><h1>Wie weit<br>gehst du?</h1></div>
    <div class="weg ${tier}"><img class="hof" src="art/hof-weg.svg" alt="">
      <div class="schritt">${zeile(3, "schwer")}<i>${aufkleber(a, "")}</i></div>
      <div class="schritt"><i><img class="aufkleber" src="art/${tier === "hund" ? "collie" : "henne"}.svg" alt=""></i>${zeile(2, "mittel")}</div>
      <div class="schritt">${zeile(1, "leicht")}<i>${aufkleber(b, "")}</i></div></div>
    <div class="blatt"><img class="gras" src="art/gras-d.svg" alt="">${welle}
      <h2>Oder etwas Besonderes?</h2>
      <div class="extras">${Object.keys(EXTRA).map(kachel).join("")}</div></div>`);
  bei("#zurueck", start);
  bei("[data-s]", (el) => { runde = Spiel.runde(tier, Number(el.dataset.s) || el.dataset.s); frage(); });
}

function vorladen(f) {
  if (!f) return;
  const lade = (x) => { new Image().src = foto(x); };
  (f.bilder || [f.foto]).forEach(lade);
  if (f.foto.st) new Image().src = `sticker/${f.foto.st}`;
  if (f.form === "lupe") new Image().src = `lupe/${f.foto.f}`;
}

// Kopfzeile: Fortschritt der Runde, in der Endlosrunde stattdessen Treffer und Herzen.
function leiste(r) {
  const stand = r.art === "endlos"
    ? `<div class="punkte zaehler"><b>${Spiel.richtige(r)} richtig</b><span role="img" aria-label="${LEBEN - Spiel.fehler(r)} von ${LEBEN} Herzen übrig">${Array.from({ length: LEBEN }, (_, i) => icon.herz(i < LEBEN - Spiel.fehler(r))).join("")}</span></div>`
    : `<div class="punkte" role="img" aria-label="Frage ${r.nr + 1} von ${r.fragen.length}">${r.fragen.map((x, i) => `<i class="${i === r.nr ? "jetzt" : x.tipp === null ? "" : x.tipp === x.rasse.id ? "gut" : "falsch"}"></i>`).join("")}</div>`;
  return `<div class="leiste"><button class="rund klein" id="zu" aria-label="Runde beenden">${icon.zu}</button>${stand}</div>`;
}

// Der Ausschnitt wandert mit dem Foto mit: Es wird nur vergrößert, am Ende ist alles zu sehen.
function lupenstand(f) {
  const [x, y, b] = f.foto.l, teil = f.punkte === 3 ? b : f.punkte === 2 ? Math.min(0.72, b * 1.9) : 1;
  const links = Math.min(1 - teil, Math.max(0, x - teil / 2)), oben = Math.min(1 - teil, Math.max(0, y - teil / 2));
  return { links, oben, teil, css: `scale(${1 / teil}) translate(${-links * 100}%,${-oben * 100}%)` };
}

function frage() {
  const r = runde, f = r.fragen[r.nr];
  vorladen(f); vorladen(r.fragen[r.nr + 1]);
  // Der gezeichnete Hund soll keine der Antworten sein.
  const gast = (f.antworten || [f.rasse]).some((a) => a.id === "beagle") ? "collie" : "beagle";
  const knoepfe = () => `<div class="antworten">${f.antworten.map((a) => `<button data-id="${a.id}" class="${a.n.length > 22 ? "lang" : ""}">${esc(a.n)}</button>`).join("")}</div>`;
  const rahmen = (innen, schild = "") => `<div class="bild"><div class="halter" style="--v:${f.foto.v}"><img class="henne" src="art/henne.svg" alt="">${schild}<div class="rahmen">${innen}</div></div></div>`;
  const ganz = `<img src="${foto(f.foto)}" alt="Foto der gesuchten Rasse">`;
  let oben, unten;
  if (f.form === "umgekehrt") {
    oben = `<div class="vier">${f.bilder.map((b, i) => `<div class="zelle" style="--v:${b.v}"><button class="rahmen" data-id="${f.antworten[i].id}" aria-label="Foto ${i + 1}"><img src="${foto(b)}" alt=""></button></div>`).join("")}</div>`;
    unten = `<p class="auftrag">Tippe auf das richtige Foto:</p><h1 class="${f.rasse.n.length > 22 ? "sehrlang" : f.rasse.n.length > 15 ? "lang" : ""}">${esc(f.rasse.n)}</h1>`;
  } else if (f.form === "lupe") {
    const s = lupenstand(f);
    oben = rahmen(`<div class="fenster"><div class="zoom" style="transform:${s.css}"><img src="${foto(f.foto)}" alt="Ausschnitt aus dem Foto der gesuchten Rasse"><img class="scharf" src="lupe/${f.foto.f}" alt="" style="left:${s.links * 100}%;top:${s.oben * 100}%;width:${s.teil * 100}%;height:${s.teil * 100}%"></div></div>`, '<b class="wert">3 Punkte</b>');
    unten = `<div class="zeile"><h1>Wer ist das?</h1><button class="mehr" id="mehr">Mehr zeigen</button></div>${knoepfe()}`;
  } else if (f.form === "profi") {
    oben = rahmen(ganz);
    unten = `<h1>Wie heißt die Rasse?</h1>
      <form class="tippen"><input id="name" type="text" aria-label="Name der Rasse" placeholder="Name eintippen" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" maxlength="60"><button class="knopf">Prüfen</button></form>
      <p class="hinweis" role="status"></p>
      <div class="hilfe"><button id="tipp">Anfang zeigen</button><button id="passe">Weiß ich nicht</button></div>`;
  } else {
    oben = rahmen(ganz);
    unten = `<h1>${waehle(TIERE[r.tier].frage)}</h1>${knoepfe()}`;
  }
  zeige(`frage f-${f.form}`, `
    ${himmel("weg")}${leiste(r)}${oben}
    <div class="blatt"><img class="gras" src="art/gras.svg" alt=""><img class="hund" src="art/${gast}.svg" alt="">${f.form === "umgekehrt" ? '<img class="ecke" src="art/henne.svg" alt="">' : ""}${welle}
      ${unten}
    </div>`);
  bei("#zu", () => abbrechen(r));

  let fertig = false;
  const antwort = (tipp, warten) => {
    if (fertig) return;
    fertig = true;
    const gut = Spiel.werten(r, f, tipp);
    if (r.art === "endlos" && !Spiel.vorbei(r)) { Spiel.nachlegen(r); vorladen(r.fragen[r.nr + 1]); }
    setTimeout(() => { if (runde === r) aufloesung(f, true); }, warten ?? (gut ? 550 : 1100));
  };
  bei("[data-id]", (el) => {
    if (fertig) return;
    app.querySelectorAll("[data-id]").forEach((b) => {
      b.classList.add(b.dataset.id === f.rasse.id ? "richtig" : b === el ? "daneben" : "blass");
    });
    antwort(el.dataset.id);
  });
  bei("#mehr", (el) => {
    if (fertig || f.punkte < 2) return;
    f.punkte--;
    app.querySelector(".zoom").style.transform = lupenstand(f).css;
    app.querySelector(".wert").textContent = f.punkte === 1 ? "1 Punkt" : `${f.punkte} Punkte`;
    if (f.punkte === 1) el.classList.add("leer");
  });
  if (f.form === "profi") eintippen(f, antwort);
}

function eintippen(f, antwort) {
  const feld = app.querySelector("#name"), hinweis = app.querySelector(".hinweis");
  const sag = (text, anfang = false) => { hinweis.textContent = text; hinweis.classList.toggle("anfang", anfang); };
  app.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = Spiel.pruefe(feld.value, f.rasse);
    if (p.art === "leer") { feld.focus(); return; }
    if (p.art === "genauer") sag("Fast! Wie heißt die Rasse genau?");
    if (p.art === "unbekannt") sag("Die Rasse kenne ich nicht. Vertippt?");
    feld.classList.remove("daneben", "richtig");
    void feld.offsetWidth; // damit das Wackeln jedes Mal neu startet
    if (p.art === "genauer" || p.art === "unbekannt") { feld.classList.add("wackeln"); setTimeout(() => feld.classList.remove("wackeln"), 400); return; }
    feld.classList.add(p.art === "richtig" ? "richtig" : "daneben");
    feld.blur();
    if (p.art === "falsch") f.getippt = p.id ? Spiel.rasse(p.id).n : feld.value.trim();
    antwort(p.art === "richtig" ? f.rasse.id : "?");
  });
  // Die Tastatur bleibt offen, wenn man einen der Knöpfe antippt.
  app.querySelectorAll(".tippen button,.hilfe button").forEach((b) => b.addEventListener("mousedown", (e) => e.preventDefault()));
  bei("#tipp", () => { sag(f.rasse.n.split(" ").map((w) => w[0] + "\u00B7".repeat(w.length - 1)).join("  "), true); });
  bei("#passe", () => { feld.blur(); f.passe = true; antwort("?", 150); });
}

// Wer mittendrin aufhört, verliert nichts: Neue Sticker werden gezeigt, die Endlosrunde wird gewertet.
function abbrechen(r) {
  if (r.art === "endlos" && Spiel.richtige(r)) return ende(r);
  if (r.neu.length) return neueSticker(r.neu, () => stufen(r.tier));
  stufen(r.tier);
}
function ende(r) {
  const e = Spiel.abschluss(r);
  if (r.neu.length) neueSticker(r.neu, () => ergebnis(e)); else ergebnis(e);
}

function tierbild(f) {
  return f.foto.st
    ? `<img class="aufkleber gross ${f.foto.e || ""}" src="sticker/${f.foto.st}" alt="${esc(f.rasse.n)}">`
    : `<div class="rahmen schief" style="--v:${f.foto.v}"><img src="${foto(f.foto)}" alt="${esc(f.rasse.n)}"></div>`;
}

function aufloesung(f, imSpiel, zurueck) {
  const r = f.rasse, gut = f.tipp === r.id;
  const letzte = imSpiel && Spiel.vorbei(runde);
  const getippt = imSpiel && !gut && !f.passe ? f.getippt || Spiel.rasse(f.tipp).n : "";
  const lob = f.form === "lupe" ? (f.punkte === 1 ? "1 Punkt!" : `${f.punkte} Punkte!`) : waehle(LOB);
  const fotos = FOTOS[r.id], imAlbum = Spiel.album()[r.id] || 0;
  zeige(`aufloesung${imSpiel && !gut ? " daneben" : ""}`, `
    ${himmel()}${imSpiel && gut ? konfetti() : ""}
    <div class="buehne"><img class="hof" src="art/hof.svg" alt=""><div class="tierbild${f.foto.st ? (f.foto.e.includes("unten") ? "" : " ganz") : " mitrahmen"}">${tierbild(f)}</div><img class="henne" src="art/${r.t === "hund" ? "henne" : "beagle"}.svg" alt=""><img class="gras" src="art/gras.svg" alt=""></div>
    ${imSpiel ? `<div class="ruf" role="status">${gut ? lob : f.passe ? "Gut zu wissen" : "Knapp daneben"}</div>` : ""}
    <div class="blatt">${welle}
      <h1 class="${r.n.length > 17 ? "lang" : ""}">${esc(r.n)}</h1>
      ${getippt ? `<p class="tipp">Dein Tipp war ${esc(getippt)}.</p>` : ""}
      <p class="merkmal">${esc(r.m)}</p>
      <div class="fuss"><p class="herkunft">Herkunft: ${esc(r.o)}</p>${pfoten(imAlbum, r.t)}</div>
      ${!imSpiel && fotos.length > 1 ? `<div class="drei"><button class="knopf" id="weiter">Zurück</button><button class="knopf hell" id="blaettern">Mehr Fotos</button></div>` : `<button class="knopf" id="weiter">${!imSpiel ? "Zurück" : letzte ? "Zum Ergebnis" : "Weiter"}</button>`}
    </div>`);
  bei("#blaettern", () => aufloesung({ ...f, foto: fotos[(fotos.indexOf(f.foto) + 1) % fotos.length] }, false, zurueck));
  bei("#weiter", () => {
    if (!imSpiel) return zurueck();
    if (letzte) return ende(runde);
    runde.nr++; frage();
  });
}

function neueSticker(ids, weiter) {
  const viele = ids.length > 4;
  zeige("sticker", `
    ${himmel()}${konfetti()}
    <h1>${ids.length === 1 ? "Neuer Sticker!" : `${ids.length} neue Sticker!`}</h1>
    <div class="neue n${Math.min(ids.length, 5)}">${ids.map((id, i) => `<figure style="--i:${i}">${bildchen(id)}${viele ? "" : `<figcaption>${esc(Spiel.rasse(id).n)}</figcaption>`}</figure>`).join("")}</div>
    <div class="blatt"><img class="gras" src="art/gras.svg" alt="">${welle}
      <p>${ids.length === 1 ? "Die Rasse erkennst du sicher. Sie klebt jetzt in deinem Album." : "Diese Rassen erkennst du sicher. Sie kleben jetzt in deinem Album."}</p>
      <button class="knopf" id="weiter">Weiter</button></div>`);
  bei("#weiter", weiter);
}

function ergebnis(e) {
  const r = runde, { tier, art } = r;
  const satz = art === "endlos"
    ? (e.neu && e.vorher !== null ? "Neuer Rekord!" : e.punkte >= 20 ? "Was für ein Lauf!" : e.punkte >= 10 ? "Richtig stark!" : e.punkte >= 5 ? "Gut gemacht!" : "Gleich noch mal?")
    : e.falsch.length === 0 && e.punkte === e.von ? "Alle erkannt!" : e.neu && e.vorher !== null ? "Neuer Rekord!" : e.sterne === 3 ? "Richtig stark!" : e.sterne === 2 ? "Gut gemacht!" : e.sterne === 1 ? "Das wird schon!" : "Gleich noch mal?";
  const titel = art === "endlos" ? `${e.punkte} richtig` : `${e.punkte} von ${e.von}`;
  const drunter = art === "endlos" ? `<p class="drunter">Dein Rekord: ${Math.max(e.punkte, e.vorher ?? 0)}</p>` : `${sterne(e.sterne)}`;
  const tiere = tier === "hund" ? ["bordercollie", "shiba"] : ["altsteirer", "vorwerk"];
  const lohn = art === 1 || art === 2 ? `Trau dich an die Stufe ${STUFEN[art + 1]}.` : art === 3 ? "Trau dich an die Profi-Runde." : "Dir macht auf diesem Hof keiner etwas vor.";
  zeige("ergebnis", `
    ${himmel()}${e.sterne === 3 || (art === "endlos" && e.neu) ? konfetti() : ""}
    <h1 class="${titel.length > 8 ? "lang" : ""}">${titel}</h1>${drunter}
    <div class="buehne"><img class="hof" src="art/hof.svg" alt="">${aufkleber(tiere[0], "mitte")}<img class="hund" src="art/beagle.svg" alt="">${aufkleber(tiere[1], "rechts")}<img class="gras" src="art/gras.svg" alt=""></div>
    <div class="blatt">${welle}
      <h2>${satz}</h2>
      ${e.falsch.length ? `<p>${e.falsch.length === 1 ? "Diese Rasse schaust" : "Diese Rassen schaust"} du dir noch mal an:</p>
      <div class="falsch">${e.falsch.map((f, i) => `<button data-i="${i}"><img src="${f.foto.st ? `sticker/${f.foto.st}` : foto(f.foto)}" class="${f.foto.st ? "" : "voll"}" alt=""><span>${esc(f.rasse.n)}</span></button>`).join("")}</div>` : `<p>${lohn}</p>`}
      <div class="drei"><button class="knopf" id="neu">Neue Runde</button><button class="knopf hell" id="hof">Zum Hof</button></div>
    </div>`);
  bei("[data-i]", (el) => aufloesung(e.falsch[el.dataset.i], false, () => { ergebnis(e); }));
  bei("#neu", () => { runde = Spiel.runde(tier, art); frage(); });
  bei("#hof", start);
}

const bildchen = (id) => {
  const f = FOTOS[id].find((x) => x.st) || FOTOS[id][0];
  return f.st ? `<img loading="lazy" src="sticker/${f.st}" alt="">` : `<img loading="lazy" class="voll" src="${foto(f)}" alt="">`;
};

function album(tier = "hund", oben = 0) {
  const stand = Spiel.album(), alle = RASSEN.filter((r) => r.t === tier);
  const da = (r) => (stand[r.id] || 0) >= VOLL, zahl = alle.filter(da).length;
  zeige("album", `
    <div class="kopf"><button class="rund" id="zurueck" aria-label="Zurück">${icon.zurueck}</button><h1>Sammelalbum</h1></div>
    <div class="wahl" role="group" aria-label="Tierart">${["hund", "huhn"].map((t) => `<button data-t="${t}" aria-pressed="${t === tier}">${TIERE[t].n}</button>`).join("")}</div>
    <div class="fortschritt"><b>${zahl} von ${alle.length}</b><i><i style="width:${(zahl / alle.length) * 100}%"></i></i>
      <p>Erkenne eine Rasse dreimal, dann klebt ihr Sticker hier. Ein Fehler nimmt ${tier === "hund" ? "eine Pfote" : "ein Ei"} wieder weg. In der Profi-Runde reicht einmal.</p></div>
    ${[1, 2, 3].map((s) => {
      const seite = alle.filter((r) => r.s === s).sort((a, b) => a.n.localeCompare(b.n, "de"));
      return `<section class="seite"><h2>${STUFEN[s]}<span>${seite.filter(da).length} von ${seite.length}</span></h2>
      <div class="felder">${seite.map((r) => `<button data-id="${r.id}" class="${da(r) ? "da" : ""}"><i>${bildchen(r.id)}</i><span>${esc(r.n)}</span>${da(r) ? "" : pfoten(stand[r.id] || 0, tier)}</button>`).join("")}</div></section>`;
    }).join("")}
    <div class="meldung" role="status"></div>`);
  app.scrollTop = oben;
  bei("#zurueck", start);
  bei("[data-t]", (el) => album(el.dataset.t));
  let uhr;
  bei(".felder [data-id]", (el) => {
    const rasse = Spiel.rasse(el.dataset.id), y = app.scrollTop;
    if (da(rasse)) return aufloesung({ rasse, foto: FOTOS[rasse.id].find((x) => x.st) || FOTOS[rasse.id][0], tipp: null }, false, () => album(tier, y));
    const m = app.querySelector(".meldung");
    m.textContent = `Noch ${mal(VOLL - (stand[rasse.id] || 0))} richtig erkennen, dann gehört der Sticker dir.`;
    m.classList.add("an");
    clearTimeout(uhr); uhr = setTimeout(() => m.classList.remove("an"), 2600);
  });
}

function liste(tier = "hund", oben = 0) {
  const karten = RASSEN.filter((r) => r.t === tier).sort((a, b) => a.n.localeCompare(b.n, "de"));
  zeige("liste", `
    <div class="kopf"><button class="rund" id="zurueck" aria-label="Zurück">${icon.zurueck}</button><h1>Alle Rassen</h1></div>
    <div class="wahl" role="group" aria-label="Tierart">${["hund", "huhn"].map((t) => `<button data-t="${t}" aria-pressed="${t === tier}">${TIERE[t].n}</button>`).join("")}</div>
    <div class="raster">${karten.map((r) => `<button data-id="${r.id}"><i class="${FOTOS[r.id][0].st ? "" : "voll"}"><img loading="lazy" src="${FOTOS[r.id][0].st ? `sticker/${FOTOS[r.id][0].st}` : foto(FOTOS[r.id][0])}" alt=""></i><span>${esc(r.n)}</span></button>`).join("")}</div>
    <details><summary>Wer hat die Fotos gemacht?</summary>
      <p>Alle Fotos stammen von Wikimedia Commons. Sie sind zugeschnitten, einige auch freigestellt. Die bearbeiteten Bilder stehen jeweils unter derselben Lizenz wie das Original.</p>
      <ul>${karten.flatMap((r) => FOTOS[r.id].map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(r.n)}</a>: ${esc(f.by)}, ${f.licurl ? `<a href="${esc(f.licurl)}" target="_blank" rel="noopener">${esc(f.lic)}</a>` : esc(f.lic)}</li>`)).join("")}</ul></details>`);
  app.scrollTop = oben;
  bei("#zurueck", start);
  bei("[data-t]", (el) => liste(el.dataset.t));
  bei(".raster [data-id]", (el) => {
    const y = app.scrollTop, rasse = RASSEN.find((r) => r.id === el.dataset.id);
    aufloesung({ rasse, foto: FOTOS[rasse.id][0], tipp: null }, false, () => liste(tier, y));
  });
}

start();

// Beim Eintippen bleibt über der Tastatur alles sichtbar, auch auf dem iPhone, wo die Seite sonst dahinter verschwindet.
if (window.visualViewport) {
  const vv = window.visualViewport;
  let breite = 0, voll = 0; // Höhe ohne Tastatur; manche Browser verkleinern beim Tippen die ganze Seite
  const anpassen = () => {
    if (breite !== window.innerWidth) { breite = window.innerWidth; voll = 0; }
    voll = Math.max(voll, window.innerHeight);
    const offen = app.classList.contains("f-profi") && document.activeElement?.id === "name" && vv.height < voll - 120 && vv.scale < 1.05;
    app.classList.toggle("tastatur", offen);
    app.classList.toggle("eng", offen && vv.height < 390);
    app.style.height = offen ? `${vv.height}px` : "";
    app.style.top = offen ? `${vv.offsetTop}px` : "";
    app.style.bottom = offen ? "auto" : "";
  };
  vv.addEventListener("resize", anpassen);
  vv.addEventListener("scroll", anpassen);
  anpassen();
}

// Offline spielen: erst die Oberfläche, danach alle Fotos im Hintergrund speichern.
if ("serviceWorker" in navigator && window.isSecureContext) {
  // Neue Fassung sofort zeigen, aber nie mitten in einer Runde.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (app.className === "s-start") location.reload(); }, { once: true });
  }
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then((reg) => {
    const dateien = Object.values(FOTOS).flat().flatMap((f) => [foto(f), ...(f.st ? [`sticker/${f.st}`] : []), ...(f.l ? [`lupe/${f.f}`] : [])]);
    // Das Handy darf das Speichern jederzeit unterbrechen, deshalb wird nachgefragt, bis alles da ist.
    let fertig = false;
    const weiter = () => { if (!fertig && !document.hidden && navigator.onLine) reg.active.postMessage({ speichern: dateien }); };
    navigator.serviceWorker.addEventListener("message", (e) => { if (e.data?.fertig) fertig = true; });
    document.addEventListener("visibilitychange", weiter);
    setTimeout(weiter, 3000);
    const uhr = setInterval(() => { if (fertig) clearInterval(uhr); else weiter(); }, 20000);
  }).catch(() => { /* ohne Speicher läuft das Spiel online weiter */ });
}
