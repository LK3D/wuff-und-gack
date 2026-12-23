// Oberfläche: Hof, Stufenwahl, Frage, Auflösung, Ergebnis und Fotoliste.
const app = document.getElementById("app");
const waehle = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const foto = (f) => `fotos/${f.f}`;
const TIERE = { hund: { n: "Hunde", frage: ["Wer schaut da?", "Na, wer ist das?", "Wer wartet hier?", "Wen siehst du?"] }, huhn: { n: "Hühner", frage: ["Wer schaut da?", "Na, wer ist das?", "Wer gackert hier?", "Wen siehst du?"] } };
const LOB = ["Genau!", "Richtig!", "Stimmt!", "Erkannt!"];
const WEGE = { 1: "Gleich vor der Haustür", 2: "Einmal über den Hügel", 3: "Bis hinter den Stall" };

let runde = null;

const icon = {
  zurueck: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg>',
  zu: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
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

function zeige(name, html, dunkel) {
  app.className = `s-${name}`;
  app.innerHTML = html;
  app.scrollTop = 0;
  const titel = app.querySelector("h1");
  if (titel) { titel.tabIndex = -1; titel.focus({ preventScroll: true }); }
}
const bei = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));

function start() {
  runde = null;
  const zahl = (t) => RASSEN.filter((r) => r.t === t).length;
  zeige("start", `
    ${himmel()}
    <h1>Wuff &amp;<br>Gack</h1>
    <div class="buehne"><img class="hof" src="art/hof.svg" alt=""><img class="henne" src="art/henne.svg" alt="">${aufkleber("bordercollie", "links")}${aufkleber("vorwerk", "rechts")}</div>
    <div class="blatt">${welle}
      <div class="zwei">
        <button class="tier hell" data-t="hund"><b>Hunde</b><span>${zahl("hund")} Rassen</span></button>
        <button class="tier gelb" data-t="huhn"><b>Hühner</b><span>${zahl("huhn")} Rassen</span></button>
      </div>
      <button class="link" id="fotos">Alle Rassen und Fotos</button>
    </div>`);
  bei("[data-t]", (el) => stufen(el.dataset.t));
  bei("#fotos", () => liste());
}

function stufen(tier) {
  runde = null;
  const zeile = (s, klasse) => {
    const p = Spiel.rekord(tier, s), von = RUNDE[tier];
    return `<button class="stufe ${klasse}" data-s="${s}"><span class="oben"><b>${STUFEN[s]}</b>${sterne(p === null ? 0 : Spiel.sterne(p, von))}</span><span>${p === null ? WEGE[s] : `Rekord: ${p} von ${von}`}</span></button>`;
  };
  const [a, b] = tier === "hund" ? ["dalmatiner", "corgi"] : ["altsteirer", "vorwerk"];
  zeige("stufen", `
    ${himmel()}
    <button class="rund" id="zurueck" aria-label="Zurück">${icon.zurueck}</button>
    <h1>Wie weit<br>gehst du?</h1>
    <div class="weg ${tier}"><img class="hof" src="art/hof-weg.svg" alt="">
      <img class="zeichnung" src="art/${tier === "hund" ? "collie" : "henne"}.svg" alt="">
      ${aufkleber(a, "a")}${aufkleber(b, "b")}
      ${zeile(3, "schwer")}${zeile(2, "mittel")}${zeile(1, "leicht")}
      <img class="gras" src="art/gras-d.svg" alt=""></div>`);
  bei("#zurueck", start);
  bei("[data-s]", (el) => { runde = Spiel.runde(tier, Number(el.dataset.s)); frage(); });
}

function vorladen(f) {
  if (!f) return;
  new Image().src = foto(f.foto);
  if (f.foto.st) new Image().src = `sticker/${f.foto.st}`;
}

function frage() {
  const r = runde, f = r.fragen[r.nr];
  vorladen(f); vorladen(r.fragen[r.nr + 1]);
  // Der gezeichnete Hund soll keine der Antworten sein.
  const gast = f.antworten.some((a) => a.id === "beagle") ? "collie" : "beagle";
  zeige("frage", `
    ${himmel("weg")}
    <div class="leiste"><button class="rund klein" id="zu" aria-label="Runde beenden">${icon.zu}</button>
      <div class="punkte" role="img" aria-label="Frage ${r.nr + 1} von ${r.fragen.length}">${r.fragen.map((x, i) => `<i class="${i === r.nr ? "jetzt" : x.tipp === null ? "" : x.tipp === x.rasse.id ? "gut" : "falsch"}"></i>`).join("")}</div></div>
    <div class="bild"><div class="halter" style="--v:${f.foto.v}"><img class="henne" src="art/henne.svg" alt="">
      <div class="rahmen"><img src="${foto(f.foto)}" alt="Foto der gesuchten Rasse"></div></div></div>
    <div class="blatt"><img class="gras" src="art/gras.svg" alt=""><img class="hund" src="art/${gast}.svg" alt="">${welle}
      <h1>${waehle(TIERE[r.tier].frage)}</h1>
      <div class="antworten">${f.antworten.map((a) => `<button data-id="${a.id}" class="${a.n.length > 22 ? "lang" : ""}">${esc(a.n)}</button>`).join("")}</div>
    </div>`);
  bei("#zu", () => stufen(r.tier));
  let fertig = false;
  bei("[data-id]", (el) => {
    if (fertig) return;
    fertig = true;
    f.tipp = el.dataset.id;
    const gut = f.tipp === f.rasse.id;
    app.querySelectorAll("[data-id]").forEach((b) => {
      b.classList.add(b.dataset.id === f.rasse.id ? "richtig" : b === el ? "daneben" : "blass");
    });
    setTimeout(() => { if (runde === r) aufloesung(f, true); }, gut ? 550 : 1100);
  });
}

function tierbild(f) {
  return f.foto.st
    ? `<img class="aufkleber gross ${f.foto.e || ""}" src="sticker/${f.foto.st}" alt="${esc(f.rasse.n)}">`
    : `<div class="rahmen schief" style="--v:${f.foto.v}"><img src="${foto(f.foto)}" alt="${esc(f.rasse.n)}"></div>`;
}

function aufloesung(f, imSpiel, zurueck) {
  const r = f.rasse, gut = f.tipp === r.id;
  const letzte = imSpiel && runde.nr === runde.fragen.length - 1;
  const getippt = imSpiel && !gut ? RASSEN.find((x) => x.id === f.tipp).n : "";
  zeige(`aufloesung${imSpiel && !gut ? " daneben" : ""}`, `
    ${himmel()}${imSpiel && gut ? konfetti() : ""}
    <div class="buehne"><img class="hof" src="art/hof.svg" alt=""><div class="tierbild${f.foto.st ? (f.foto.e.includes("unten") ? "" : " ganz") : " mitrahmen"}">${tierbild(f)}</div><img class="henne" src="art/${r.t === "hund" ? "henne" : "beagle"}.svg" alt=""><img class="gras" src="art/gras.svg" alt=""></div>
    ${imSpiel ? `<div class="ruf" role="status">${gut ? waehle(LOB) : "Knapp daneben"}</div>` : ""}
    <div class="blatt">${welle}
      <h1 class="${r.n.length > 17 ? "lang" : ""}">${esc(r.n)}</h1>
      ${getippt ? `<p class="tipp">Dein Tipp war ${esc(getippt)}.</p>` : ""}
      <p class="merkmal">${esc(r.m)}</p>
      <p class="herkunft">Herkunft: ${esc(r.o)}</p>
      <button class="knopf" id="weiter">${!imSpiel ? "Zurück" : letzte ? "Zum Ergebnis" : "Weiter"}</button>
    </div>`);
  bei("#weiter", () => {
    if (!imSpiel) return zurueck();
    if (letzte) return ergebnis(Spiel.abschluss(runde));
    runde.nr++; frage();
  });
}

function ergebnis(e) {
  const { tier, stufe } = runde;
  const satz = e.falsch.length === 0 ? "Alle erkannt!" : e.neu && e.vorher !== null ? "Neuer Rekord!" : e.sterne === 3 ? "Richtig stark!" : e.sterne === 2 ? "Gut gemacht!" : e.sterne === 1 ? "Das wird schon!" : "Gleich noch mal?";
  const tiere = tier === "hund" ? ["bordercollie", "shiba"] : ["altsteirer", "vorwerk"];
  zeige("ergebnis", `
    ${himmel()}${e.sterne === 3 ? konfetti() : ""}
    <h1>${e.punkte} von ${e.von}</h1>${sterne(e.sterne)}
    <div class="buehne"><img class="hof" src="art/hof.svg" alt="">${aufkleber(tiere[0], "mitte")}<img class="hund" src="art/beagle.svg" alt="">${aufkleber(tiere[1], "rechts")}<img class="gras" src="art/gras.svg" alt=""></div>
    <div class="blatt">${welle}
      <h2>${satz}</h2>
      ${e.falsch.length ? `<p>${e.falsch.length === 1 ? "Diese Rasse schaust" : "Diese Rassen schaust"} du dir noch mal an:</p>
      <div class="falsch">${e.falsch.map((f, i) => `<button data-i="${i}"><img src="${f.foto.st ? `sticker/${f.foto.st}` : foto(f.foto)}" class="${f.foto.st ? "" : "voll"}" alt=""><span>${esc(f.rasse.n)}</span></button>`).join("")}</div>` : `<p>${stufe < 3 ? `Trau dich an die Stufe ${STUFEN[stufe + 1]}.` : "Dir macht auf diesem Hof keiner etwas vor."}</p>`}
      <div class="drei"><button class="knopf" id="neu">Neue Runde</button><button class="knopf hell" id="hof">Zum Hof</button></div>
    </div>`);
  bei("[data-i]", (el) => aufloesung(e.falsch[el.dataset.i], false, () => { ergebnis(e); }));
  bei("#neu", () => { runde = Spiel.runde(tier, stufe); frage(); });
  bei("#hof", start);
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

// Offline spielen: erst die Oberfläche, danach alle Fotos im Hintergrund speichern.
if ("serviceWorker" in navigator && window.isSecureContext) {
  // Neue Fassung sofort zeigen, aber nie mitten in einer Runde.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (app.className === "s-start") location.reload(); }, { once: true });
  }
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then((reg) => {
    const dateien = Object.values(FOTOS).flat().flatMap((f) => [foto(f), ...(f.st ? [`sticker/${f.st}`] : [])]);
    setTimeout(() => reg.active.postMessage({ speichern: dateien }), 3000);
  }).catch(() => { /* ohne Speicher läuft das Spiel online weiter */ });
}
