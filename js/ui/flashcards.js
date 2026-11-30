// بطاقات المصطلحات
import { esc } from "../core/dom.js";
import { awardOnce } from "../domain/progress.js";

/* ---------- Flashcards ---------- */
export function initFlashcards(l) {
  const wrap = document.getElementById("fcards");
  const prog = document.getElementById("fprog");
  const flipped = l.flashcards.map(() => false);
  wrap.innerHTML = l.flashcards.map((c, i) => `
    <button type="button" class="flip" data-i="${i}">
      <span class="flip-inner">
        <span class="face front">${esc(c.term)}<span class="hint">دوس علشان تشوف المعنى</span></span>
        <span class="face back">${esc(c.def)}</span>
      </span>
    </button>`).join("");
  wrap.addEventListener("click", (e) => {
    const b = e.target.closest(".flip");
    if (!b) return;
    const i = +b.dataset.i;
    flipped[i] = !flipped[i];
    b.classList.toggle("flipped", flipped[i]);
    const n = flipped.filter(Boolean).length;
    prog.textContent =
      n === l.flashcards.length
        ? "قلبت كل البطاقات، جرب لعبة التوصيل تحت"
        : n > 0
          ? `قلبت ${n} من ${l.flashcards.length} بطاقات`
          : "";
    if (n === l.flashcards.length) awardOnce(l.slug, "flashDone", 10);
  });
}

