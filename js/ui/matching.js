// لعبة التوصيل
import { esc } from "../core/dom.js";
import { awardOnce } from "../domain/progress.js";

/* ---------- Matching ---------- */
export function initMatching(l) {
  const wrap = document.getElementById("match");
  const wrongEl = document.getElementById("mwrong");
  const doneEl = document.getElementById("mdone");
  const defs = l.matching
    .map((p, i) => ({ def: p.def, pair: i }))
    .sort((a, b) => ((a.pair * 7 + 3) % 11) - ((b.pair * 7 + 3) % 11));
  let selected = null;
  const matched = new Set();

  function draw() {
    wrap.innerHTML = `
      <div class="mcol">${l.matching
        .map((p, i) => `<button type="button" class="opt term${selected === i ? " selected" : ""}${matched.has(i) ? " right" : ""}" data-t="${i}">${esc(p.term)}${matched.has(i) ? " ✓" : ""}</button>`)
        .join("")}</div>
      <div class="mcol">${defs
        .map((d) => `<button type="button" class="opt${matched.has(d.pair) ? " right" : ""}" data-d="${d.pair}">${esc(d.def)}${matched.has(d.pair) ? " ✓" : ""}</button>`)
        .join("")}</div>`;
  }
  draw();

  wrap.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    wrongEl.style.display = "none";
    if (b.dataset.t !== undefined) {
      const i = +b.dataset.t;
      if (matched.has(i)) return;
      selected = i;
      draw();
      return;
    }
    if (b.dataset.d !== undefined && selected !== null) {
      const pair = +b.dataset.d;
      if (matched.has(pair)) return;
      if (pair === selected) {
        matched.add(pair);
        selected = null;
        draw();
        if (matched.size === l.matching.length) {
          awardOnce(l.slug, "matchDone", 15);
          doneEl.innerHTML = `<div class="score" style="margin-top:12px">
            <p>برافو! وصلت كل مصطلح بتعريفه الصح</p>
            <button type="button" class="btn" id="mretry">العبها من الأول</button>
          </div>`;
          document.getElementById("mretry").onclick = () => {
            matched.clear();
            doneEl.innerHTML = "";
            draw();
          };
        }
      } else {
        wrongEl.style.display = "block";
      }
    }
  });
}

