/* Il 24: grande animazione che finisce nel punto interrogativo, e li' resta. Si muovono solo posizione e trasparenza. */
let timerVigilia = [];

function vigilia() {
  const p = A.pacchi[23], a = $("#apertura");
  timerVigilia.forEach(clearTimeout);
  a.innerHTML = `<div class="raggi"></div><div class="onda"></div><div class="onda due"></div>
    ${A.scena.replaceAll("#C0C0C1", p.colore).replaceAll("#C0C0C2", p.nastro)}
    <div class="scoppi">${particelle(44)}</div><div class="lampo"></div>
    <div class="finale">
      <div class="in-alto">${testata(24, C[24].etichetta)}</div>
      <div class="mezzo"><div class="palpito">${A.disegni.mistero}</div><p>${testoSicuro(C[24].attesa)}</p></div>
      <div class="in-basso">${INDIETRO}
      </div>
    </div>`;
  /* il numero 24 sul pacco */
  const NS = "http://www.w3.org/2000/svg", base = a.querySelector(".coperchio-g").previousElementSibling;
  const tondo = document.createElementNS(NS, "circle"), numero = document.createElementNS(NS, "text");
  Object.entries({ cx: 300, cy: 525, r: 66, fill: "#F5EBDD", stroke: "#D4AC62", "stroke-width": 7 }).forEach(([k, v]) => tondo.setAttribute(k, v));
  Object.entries({ x: 300, y: 550, "text-anchor": "middle", "font-family": "Playfair Display", "font-size": 76, fill: "#4A1020" }).forEach(([k, v]) => numero.setAttribute(k, v));
  numero.textContent = "24";
  base.append(tondo, numero);

  const esci = () => { timerVigilia.forEach(clearTimeout); a.onclick = null; a.hidden = true; a.classList.remove("gran"); };
  a.querySelector(".indietro").onclick = e => { e.stopPropagation(); esci(); };
  a.onclick = null;
  a.classList.remove("apre", "gran"); a.hidden = false; a.getBoundingClientRect(); a.classList.add("gran");
  // dopo il botto un tocco porta subito alla fine
  timerVigilia = [setTimeout(() => a.onclick = () => a.getAnimations({ subtree: true })
    .filter(x => Number.isFinite(x.effect.getComputedTiming().endTime)).forEach(x => x.finish()), 4800)];
}

function particelle(quante) {
  const segni = ["♥", "✦", "●", "✦", "♥", "▮"], colori = ["#D4AC62", "#F5EBDD", "#E0555F", "#D4AC62", "#F5EBDD", "#4E9B7C"];
  return Array.from({ length: quante }, (_, i) => {
    const angolo = i * 137.5 * Math.PI / 180, raggio = 28 + (i * 17) % 38;
    return `<i style="--x:${(Math.cos(angolo) * raggio * 1.1).toFixed(1)}vw;--y:${(Math.sin(angolo) * raggio).toFixed(1)}vh;--giro:${(i % 2 ? 1 : -1) * (180 + i * 11)}deg;` +
      `--ritardo:${(i % 7) * 40}ms;color:${colori[i % 6]};font-size:${12 + (i * 5) % 22}px">${segni[i % 6]}</i>`;
  }).join("");
}
