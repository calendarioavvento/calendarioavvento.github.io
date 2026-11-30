const $ = s => document.querySelector(s);
const A = window.ARTE, C = window.CONTENUTI;
const PROVA = !!window.PROVA;                 // pagina prova-teo
const P = PROVA ? "prova-" : "";              // progressi separati: quello che apre Teo non risulta aperto a Cesca
const aperti = new Set();
let attesa, giornoFinto = null, firmaStato = "", statoSalvataggio = "solo su questo telefono";

/* ---------- date ---------- */
function adesso() {
  const vera = new Date();
  if (!PROVA) return vera;
  if (giornoFinto) return giornoFinto;
  // prova automatica: il 26 novembre vale come 1 dicembre, il 30 come 5 dicembre
  if (vera.getFullYear() === 2026 && vera.getMonth() === 10 && vera.getDate() >= 26)
    return new Date(2026, 11, vera.getDate() - 25, vera.getHours(), vera.getMinutes());
  return vera;
}
const sbloccato = n => adesso() >= new Date(2026, 11, n);
const mezzanotte = () => adesso() >= new Date(2026, 11, 25);
function oggiN() {
  const d = adesso();
  return d.getFullYear() === 2026 && d.getMonth() === 11 && d.getDate() <= 24 ? d.getDate() : 0;
}
function daAprire() {
  const n = oggiN();
  if (n) return aperti.has(n) ? 0 : n;
  return mezzanotte() && !aperti.has(24) ? 24 : 0;
}

/* ---------- memoria: telefono e, se collegato, Firebase ---------- */
const leggi = k => { try { return localStorage.getItem(P + k) || ""; } catch (e) { return ""; } };
const scrivi = (k, v) => { try { localStorage.setItem(P + k, v); return true; } catch (e) { return false; } };
const numeri = testo => testo.split(",").map(Number).filter(n => n >= 1 && n <= 24);

async function nuvola(nome, testo) {          // senza testo legge, con testo scrive
  const f = window.FIREBASE;
  const url = `https://firestore.googleapis.com/v1/projects/${f.projectId}/databases/(default)/documents/avvento/${P}${nome}?key=${f.apiKey}`;
  const r = await fetch(url, testo === undefined ? { cache: "no-store" } :
    { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: { testo: { stringValue: testo } } }) });
  if (testo === undefined && r.status === 404) return "";
  if (!r.ok) throw new Error(r.status);
  return (await r.json()).fields?.testo?.stringValue || "";
}

let coda = Promise.resolve();
function sincronizza() {
  if (!window.FIREBASE) return coda;
  coda = coda.then(async () => {
    try {
      const lontani = numeri(await nuvola("aperti"));
      lontani.forEach(n => aperti.add(n));
      scrivi("aperti", [...aperti].join(","));
      if ([...aperti].some(n => !lontani.includes(n))) await nuvola("aperti", [...aperti].join(","));
      statoSalvataggio = "Firebase collegato";
    } catch (e) { statoSalvataggio = "Firebase non risponde (errore " + e.message + ")"; }
    disegna(true);
  });
  return coda;
}
function segna(n) {
  aperti.add(n);
  scrivi("aperti", [...aperti].join(","));
  disegna(true);
  sincronizza();
}

/* ---------- calendario ---------- */
const pagina = $("#pagina");
pagina.innerHTML = A.fondo;
for (const p of A.pacchi) {
  const [vx, vy, vw] = p.vb, [x, y, w, h] = p.cella;
  const strato = document.createElement("div");
  strato.className = "pacco"; strato.id = "pacco-" + p.n; strato.innerHTML = p.svg;
  Object.assign(strato.style, { left: vx / A.W * 100 + "%", top: vy / A.H * 100 + "%", width: vw / A.W * 100 + "%" });
  const tocco = document.createElement("button");
  tocco.className = "tocco"; tocco.id = "tocco-" + p.n; tocco.setAttribute("aria-label", "Giorno " + p.n);
  Object.assign(tocco.style, { left: x / A.W * 100 + "%", top: y / A.H * 100 + "%", width: w / A.W * 100 + "%", height: h / A.H * 100 + "%" });
  tocco.onclick = () => tocca(p.n);
  pagina.append(strato, tocco);
}
$("#neve").innerHTML = Array.from({ length: 14 }, (_, i) =>
  `<i style="left:${(i * 71) % 100}%;width:${3 + i % 3}px;height:${3 + i % 3}px;animation-duration:${9 + i % 5 * 2}s;animation-delay:-${(i * 1.3).toFixed(1)}s"></i>`).join("");

function disegna(forza) {
  const oggi = oggiN(), prossimo = daAprire();
  const firma = [oggi, mezzanotte(), adesso().toDateString()].join("|");
  if (!forza && firma === firmaStato) return;
  firmaStato = firma;
  for (let n = 1; n <= 24; n++) {
    const e = $("#pacco-" + n), libero = sbloccato(n);
    e.classList.toggle("bloccato", !libero);
    e.classList.toggle("fatto", libero && aperti.has(n));
    e.classList.toggle("oggi", libero && n === prossimo);
  }
  const vai = $("#vai"), inizio = new Date(2026, 11, 1);
  if (adesso() < inizio) {
    const d = adesso(), mancano = Math.round((inizio - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    vai.textContent = mancano === 1 ? "Si comincia domani" : `Si comincia tra ${mancano} giorni`;
    vai.hidden = false; vai.disabled = true;
  } else {
    vai.disabled = false;
    vai.hidden = !prossimo;
    vai.textContent = prossimo === 24 && mezzanotte() ? "Apri il regalo di Natale" : "Apri il regalo di oggi";
    vai.onclick = () => { mostraPacco(prossimo); tocca(prossimo); };
  }
  if (window.aggiornaProva) window.aggiornaProva();
}
const mostraPacco = n => $("#tocco-" + n).scrollIntoView({ block: "center" });

function avvisa(testo) {
  const av = $("#avviso");
  av.textContent = testo; av.classList.add("si");
  clearTimeout(av.t); av.t = setTimeout(() => av.classList.remove("si"), 1800);
}

/* ---------- apertura ---------- */
function tocca(n) {
  if (!sbloccato(n)) {
    const e = $("#pacco-" + n);
    e.classList.add("no"); setTimeout(() => e.classList.remove("no"), 500);
    return avvisa(`Pazienza: si apre il ${n === 1 ? "1°" : n} dicembre`);
  }
  if (n === 24 && !mezzanotte()) return vigilia();
  if (aperti.has(n)) return mostra(n);
  apri(n);
}

function apri(n) {
  const p = A.pacchi[n - 1], a = $("#apertura");
  a.innerHTML = A.scena.replaceAll("#C0C0C1", p.colore).replaceAll("#C0C0C2", p.nastro);
  a.querySelector(".posto").innerHTML = A.disegni[C[n].disegno];
  const oggetto = a.querySelector(".posto .oggetto");
  oggetto.setAttribute("width", "340"); oggetto.setAttribute("height", "340");
  a.classList.remove("apre", "gran"); a.onclick = null; a.hidden = false;
  a.getBoundingClientRect();
  a.classList.add("apre");
  let fatto = false;
  const fine = () => {
    if (fatto) return; fatto = true;
    clearTimeout(attesa); a.onclick = null; a.hidden = true; a.classList.remove("apre");
    segna(n);
    mostra(n);
  };
  attesa = setTimeout(fine, 3100);
  setTimeout(() => { if (!fatto) a.onclick = fine; }, 300);   // un tocco salta l'animazione
}

/* ---------- schermate ---------- */
const GIRO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10a8 8 0 0 1 13.8-3.2M19 3v4.4h-4.4M19.5 14a8 8 0 0 1-13.8 3.2M5 21v-4.4h4.4"/></svg>`;
const INDIETRO = `<button class="pillola indietro" data-fa="chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>Torna al calendario</button>`;
const testata = (n, etichetta) => `<div><div class="mese">DICEMBRE</div><div class="giorno">${n}</div><span class="tipo">${etichetta}</span></div>`;
const testoSicuro = t => { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };
const cornice = foto => `<div class="cornice"><div data-foto="${foto}">FOTO</div></div>`;

function mostra(n) {
  if (n === 1) return busta();
  const c = C[n];
  if (c.carta) return cinqueCose(n);
  if (c.retro) return sorpresa(n);
  if (c.coupon) return coupon(n);
  const s = $("#scheda");
  s.innerHTML = `${testata(n, c.etichetta)}
    <div class="centro">${c.foto ? cornice(c.foto) : A.disegni[c.disegno]}</div>
    <div><h2>${testoSicuro(c.titolo)}</h2><p>${testoSicuro(c.testo)}</p></div>
    ${INDIETRO}`;
  collega(s);
}

/* foto o video a sorpresa: prima il dorso a tema, poi il ricordo con la descrizione sotto */
function sorpresa(n) {
  const c = C[n], s = $("#scheda");
  s.innerHTML = `${testata(n, c.etichetta)}
    <div class="lettera sorpresa${c.video ? " filmato" : ""}"${c.video ? ` style="--formato:${c.formato}"` : ""}><div class="fogli">
      <div class="faccia dorso" data-fa="gira">${A.disegni[c.retro]}<span>Tocca per scoprire</span></div>
      <div class="faccia retro scatto">${c.video
        ? `<video src="${c.video}" poster="${c.copertina}" controls playsinline preload="metadata"></video>`
        : cornice(c.foto)}</div></div></div>
    <div class="sotto"><h2>${testoSicuro(c.titolo)}</h2><p>${testoSicuro(c.testo)}</p></div>
    <button class="pillola indietro" data-fa="gira">${GIRO}${c.video ? "Gira la carta" : "Gira la foto"}</button>
    ${INDIETRO}`;
  collega(s);
}

/* buoni */
function coupon(n) {
  const c = C[n], s = $("#scheda");
  s.innerHTML = `${testata(n, c.etichetta)}
    <div class="coupon"><div class="dentro">
      <div class="buono">COUPON</div>
      ${A.disegni[c.disegno]}
      <h2>${testoSicuro(c.titolo)}</h2><p>${testoSicuro(c.testo)}</p>
      ${c.desiderio ? `<textarea maxlength="300" rows="3" placeholder="Scrivi qui il tuo desiderio" aria-label="Il tuo desiderio"></textarea>
        <button class="pillola invia">Invia</button><p class="esito" role="status"></p>` : ""}
      <div class="validita">${testoSicuro(c.coupon)}</div>
    </div></div>
    ${INDIETRO}`;
  collega(s);
  if (c.desiderio) desiderio(s);
}

function desiderio(s) {
  const campo = s.querySelector("textarea"), esito = s.querySelector(".esito"), invia = s.querySelector(".invia");
  campo.value = leggi("desiderio");
  if (!campo.value && window.FIREBASE) nuvola("desiderio").then(t => { if (!campo.value) campo.value = t; }).catch(() => {});
  invia.onclick = async () => {
    const testo = campo.value.trim();
    if (!testo) { esito.textContent = "Scrivi prima il desiderio."; return; }
    const salvato = scrivi("desiderio", testo);
    campo.blur();
    if (window.FIREBASE) {
      esito.textContent = "Invio...";
      try { await nuvola("desiderio", testo); esito.textContent = "Desiderio ricevuto ♥"; }
      catch (e) { esito.textContent = "Non è partito. Controlla la connessione e premi di nuovo Invia."; }
    } else esito.textContent = salvato ? "Desiderio salvato ♥" : "Non riesco a salvarlo su questo telefono.";
  };
}

/* 5 cose: copertina davanti, elenco dietro */
function cinqueCose(n) {
  const c = C[n], s = $("#scheda");
  const righe = c.testo.split("\n").map(r => `<li><span>♥</span>${testoSicuro(r)}</li>`).join("");
  s.innerHTML = `${testata(n, c.etichetta)}
    <div class="lettera cinque"><div class="fogli">
      <div class="faccia copertina">${A.disegni.fiocco}<h2>${testoSicuro(c.titolo)}</h2><span class="ceralacca">♥</span></div>
      <div class="faccia retro elenco"><h2>${testoSicuro(c.titolo)}</h2><ul>${righe}</ul></div></div></div>
    <button class="pillola indietro" data-fa="gira">${GIRO}Gira</button>
    ${INDIETRO}`;
  collega(s);
}

function busta() {
  const c = C[1], s = $("#scheda");
  s.innerHTML = `${testata(1, c.etichetta)}
    <button class="busta" aria-label="Apri la busta"><span class="foglio-dentro"></span><span class="lembo"></span><span class="sigillo">♥</span></button>
    <p>Tocca la busta</p>
    ${INDIETRO}`;
  collega(s);
  const b = s.querySelector(".busta");
  b.onclick = () => { b.classList.add("si"); b.onclick = null; setTimeout(() => { if (b.isConnected && !s.hidden) lettera(); }, 1300); };
}

function lettera() {
  const c = C[1], s = $("#scheda");
  const righe = c.testo.split("\n").map(r => `<p>${testoSicuro(r)}</p>`).join("");
  s.innerHTML = `<div class="lettera quadrata"><div class="fogli">
      <div class="faccia carta">
        <div class="data">${testoSicuro(c.data)}</div>
        <div class="saluto">${testoSicuro(c.saluto)}</div>
        <div class="corpo">${righe}<h2>${testoSicuro(c.titolo)}.</h2></div>
        <div class="chiusa"><span class="ceralacca">♥</span><span class="firma">${testoSicuro(c.chiusa)}<br>${testoSicuro(c.firma)}</span></div>
      </div>
      <div class="faccia retro foto">${cornice(c.foto)}</div></div></div>
    <button class="pillola indietro" data-fa="gira">${GIRO}Gira la lettera</button>
    ${INDIETRO}`;
  collega(s);
}

/* se una schermata e' piu' alta del telefono, si rimpicciolisce tutta intera: niente resta tagliato */
function adatta() {
  const s = $("#scheda"), w = s.querySelector(":scope > .adatta");
  if (!w || s.hidden) return;
  w.style.transform = ""; w.style.marginBottom = "";
  const st = getComputedStyle(s);
  const spazio = s.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom), alta = w.offsetHeight;
  if (alta > spazio + 1) {
    const k = spazio / alta;
    w.style.transform = `scale(${k})`;
    w.style.marginBottom = `${alta * (k - 1)}px`;
  }
}
addEventListener("resize", () => { if (document.activeElement?.tagName !== "TEXTAREA") adatta(); });
document.fonts?.addEventListener("loadingdone", adatta);

function collega(s) {
  const dentro = document.createElement("div");
  dentro.className = "adatta"; dentro.append(...s.childNodes); s.append(dentro);
  s.hidden = false; s.scrollTop = 0;
  s.querySelectorAll("[data-foto]").forEach(box => {
    const img = new Image();
    img.onload = () => box.replaceChildren(img);
    img.src = box.dataset.foto; img.alt = "";
  });
  const azioni = {
    chiudi: () => { s.querySelectorAll("video").forEach(v => v.pause()); s.hidden = true; },
    gira: () => {
      const carta = s.querySelector(".lettera"), filmato = carta.querySelector("video");
      if (carta.classList.contains("piatta")) { carta.classList.remove("piatta"); carta.getBoundingClientRect(); }
      const girata = carta.classList.toggle("girata");
      s.querySelector(".sotto")?.classList.add("visibile");
      if (filmato) {   // finita la rotazione la carta diventa piatta: Safari gestisce male i video su carte in 3D
        if (!girata) filmato.pause();
        clearTimeout(carta.t); if (girata) carta.t = setTimeout(() => carta.classList.add("piatta"), 850);
      }
    }
  };
  s.querySelectorAll("[data-fa]").forEach(b => b.onclick = azioni[b.dataset.fa]);
  adatta();
}

/* in fondo alla pagina il bottone si toglie, per non coprire la neve e la frase */
function vicinoAlFondo() {
  $("#vai").classList.toggle("via-ora", innerHeight + scrollY > document.documentElement.scrollHeight - 130);
}
addEventListener("scroll", vicinoAlFondo, { passive: true });
addEventListener("resize", vicinoAlFondo);

/* ---------- avvio ---------- */
numeri(leggi("aperti")).forEach(n => aperti.add(n));
disegna(true);
sincronizza();
setInterval(() => disegna(false), 20000);          // a mezzanotte si sblocca da solo
document.addEventListener("visibilitychange", () => { if (!document.hidden) { disegna(true); sincronizza(); } });

$("#logo").innerHTML = A.logo;
let caricato = false;
function finisciCarica() {
  if (caricato) return; caricato = true;
  const c = $("#carica");
  c.classList.add("via-ora"); setTimeout(() => c.hidden = true, 400);
  const n = daAprire();
  if (n) mostraPacco(n);
}
$("#carica").onclick = finisciCarica;
setTimeout(finisciCarica, 2700);
