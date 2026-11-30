// الأسئلة المحلولة
import { esc } from "../core/dom.js";

/* ---------- Solved questions ---------- */
export function initSolved(l) {
  const wrap = document.getElementById("solved");
  const prog = document.getElementById("sprog");
  const open = l.solved.map(() => false);
  wrap.innerHTML = l.solved.map((s, i) => `
    <div class="sq">
      <div class="sq-top"><span class="sq-num">س${i + 1}</span><p class="sq-q">${esc(s.q)}</p></div>
      <button type="button" class="sq-btn" data-i="${i}">أظهر الإجابة</button>
      <p class="sq-a" data-a="${i}" hidden>${esc(s.a)}</p>
    </div>`).join("");
  wrap.addEventListener("click", (e) => {
    const b = e.target.closest(".sq-btn");
    if (!b) return;
    const i = +b.dataset.i;
    open[i] = !open[i];
    b.textContent = open[i] ? "إخفاء الإجابة" : "أظهر الإجابة";
    wrap.querySelector(`[data-a="${i}"]`).hidden = !open[i];
    const n = open.filter(Boolean).length;
    if (prog) prog.textContent = n === l.solved.length
      ? "راجعت كل الإجابات، يلا اختبر نفسك تحت"
      : `فتحت ${n} من ${l.solved.length} إجابات`;
  });
}

