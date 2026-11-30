// الكويز
import { esc, normalizeAr } from "../core/dom.js";
import { awardQuiz } from "../domain/progress.js";
import { subCTA } from "./components.js";

/* ---------- Quiz (3 أنواع أسئلة + نقط وسلسلة) ---------- */
export function initQuiz(l) {
  const wrap = document.getElementById("quiz");
  const prog = document.getElementById("qprog");
  const doneEl = document.getElementById("qdone");
  const n = l.quiz.length;
  const answers = new Array(n).fill(null); // true = صح، false = غلط

  const typeLabel = { mcq: "اختيار من متعدد", tf: "صح أو خطأ", fill: "أكمل الفراغ" };
  let points = 0;
  let streak = 0;
  const chipP = document.getElementById("chip-points");
  const chipS = document.getElementById("chip-streak");
  const pfill = document.getElementById("pbar-fill");

  function confetti() {
    const colors = ["#0d9488", "#14b8a6", "#2dd4bf", "#f59e0b", "#fbbf24"];
    for (let i = 0; i < 60; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.background = colors[i % colors.length];
      c.style.insetInlineStart = Math.random() * 100 + "vw";
      c.style.animationDelay = Math.random() * 0.8 + "s";
      c.style.animationDuration = 2.2 + Math.random() * 1.6 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4500);
    }
  }

  function answeredCount() {
    return answers.filter((a) => a !== null).length;
  }

  function applyResult(ok) {
    if (ok) {
      points += 10;
      streak += 1;
    } else {
      streak = 0;
    }
    chipP.textContent = "النقط: " + points;
    chipS.textContent =
      "السلسلة: " + streak + (streak >= 3 ? " " + String.fromCodePoint(0x1f525) : "");
    pfill.style.width = (answeredCount() / n) * 100 + "%";
  }

  wrap.innerHTML = l.quiz.map((q, qi) => {
    let body = "";
    if (q.type === "mcq") {
      body = `<div class="opts">${q.options
        .map((o, oi) => `<button type="button" class="opt" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`)
        .join("")}</div>`;
    } else if (q.type === "tf") {
      body = `<div class="tfrow">
        <button type="button" class="opt" data-q="${qi}" data-tf="1">صح</button>
        <button type="button" class="opt" data-q="${qi}" data-tf="0">خطأ</button>
      </div>`;
    } else {
      body = `<div class="fillrow">
          <input type="text" inputmode="text" placeholder="اكتب الإجابة هنا" data-fill="${qi}" aria-label="إجابة السؤال ${qi + 1}">
          <button type="button" class="btn small" data-check="${qi}">تحقق</button>
        </div>
        <div class="fill-answer" id="fans-${qi}"></div>`;
    }
    return `<div class="q">
      <span class="qtype ${q.type}">${typeLabel[q.type]}</span>
      <p class="qtext">${qi + 1}. ${esc(q.q)}</p>
      ${body}
    </div>`;
  }).join("");

  function score() {
    return answers.reduce((s, a) => (a === true ? s + 1 : s), 0);
  }

  function maybeDone() {
    const c = answeredCount();
    prog.textContent = c > 0 && c < n ? `جاوبت ${c} من ${n}` : "";
    if (c === n) {
      const s = score();
      awardQuiz(l.slug, s, n);
      if (s === n) confetti();
      doneEl.innerHTML = `<div class="score" style="margin-top:12px">
        <p>نتيجتك: ${s} من ${n} (${s * 10} نقطة)${
          s === n
            ? " — ممتاز! جاهز للدرس اللي بعده"
            : s >= n / 2
              ? " — كويس، راجع النقط اللي غلطت فيها"
              : " — اتفرج على الحلقة تاني وجرب مرة كمان"
        }</p>
        <button type="button" class="btn" id="qretry">أعد الاختبار</button>
      </div>
      ${subCTA()}`;
      document.getElementById("qretry").onclick = () => location.reload();
    }
  }

  wrap.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;

    if (b.dataset.o !== undefined) {
      const qi = +b.dataset.q;
      if (answers[qi] !== null) return;
      const q = l.quiz[qi];
      const oi = +b.dataset.o;
      answers[qi] = oi === q.correct;
      applyResult(answers[qi]);
      wrap.querySelectorAll(`button[data-q="${qi}"]`).forEach((x) => {
        const xo = +x.dataset.o;
        if (xo === q.correct) x.classList.add("right"), (x.textContent = q.options[xo] + " ✓");
        else if (xo === oi) x.classList.add("wrong"), (x.textContent = q.options[xo] + " ✗");
        else x.classList.add("dim");
      });
      maybeDone();
      return;
    }

    if (b.dataset.tf !== undefined) {
      const qi = +b.dataset.q;
      if (answers[qi] !== null) return;
      const q = l.quiz[qi];
      const picked = b.dataset.tf === "1";
      answers[qi] = picked === q.answer;
      applyResult(answers[qi]);
      wrap.querySelectorAll(`button[data-q="${qi}"]`).forEach((x) => {
        const xt = x.dataset.tf === "1";
        if (xt === q.answer) x.classList.add("right"), (x.textContent = (xt ? "صح" : "خطأ") + " ✓");
        else if (xt === picked) x.classList.add("wrong"), (x.textContent = (xt ? "صح" : "خطأ") + " ✗");
        else x.classList.add("dim");
      });
      maybeDone();
      return;
    }

    if (b.dataset.check !== undefined) {
      const qi = +b.dataset.check;
      if (answers[qi] !== null) return;
      const q = l.quiz[qi];
      const inp = wrap.querySelector(`input[data-fill="${qi}"]`);
      const val = normalizeAr(inp.value || "");
      const ok = q.accept.some((a) => normalizeAr(a) === val) && val !== "";
      answers[qi] = ok;
      applyResult(ok);
      const fans = document.getElementById("fans-" + qi);
      inp.disabled = true;
      b.disabled = true;
      if (ok) {
        fans.className = "fill-answer good";
        fans.textContent = "إجابة صحيحة ✓";
        inp.style.borderColor = "#22c55e";
        inp.style.background = "rgba(34,197,94,.15)";
      } else {
        fans.className = "fill-answer bad";
        fans.textContent = "إجابة غلط ✗ الإجابة الصح: " + q.answer;
        inp.style.borderColor = "#ef4444";
        inp.style.background = "rgba(239,68,68,.12)";
      }
      maybeDone();
    }
  });

  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset && e.target.dataset.fill !== undefined) {
      e.preventDefault();
      const btn = wrap.querySelector(`button[data-check="${e.target.dataset.fill}"]`);
      if (btn) btn.click();
    }
  });
}

