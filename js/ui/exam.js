// محاكي الامتحان
import { app, esc, normalizeAr } from "../core/dom.js";
import { awardExam, lessonBySlug } from "../domain/progress.js";
import { loadLesson } from "../../data/lessons.js";
import { renderHome } from "./home.js";

/* ---------- Exam mode (محاكي الوزارة) ---------- */
let examTimer = null;
export function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }
export async function renderExam(slug) {
  const meta = lessonBySlug(slug);
  if (!meta) return renderHome();
  if (meta.soon) { location.hash = "#/lesson/" + slug; return; }
  const h0 = location.hash;
  app.innerHTML = `<p class="progress" style="padding:60px 20px;text-align:center">جاري تحميل الامتحان...</p>`;
  const l = await loadLesson(slug);
  if (location.hash !== h0) return;
  if (!l || !l.quiz || !l.quiz.length) { location.hash = "#/lesson/" + slug; return; }
  const n = l.quiz.length;
  const totalSec = n * 60; // دقيقة لكل سؤال
  let left = totalSec;
  const picks = new Array(n).fill(null); // mcq: رقم الاختيار، tf: true/false، fill: نص

  app.innerHTML = `
    <div class="topnav"><a class="btn ghost small" href="#/lesson/${l.slug}">ارجع للدرس</a></div>
    <div class="hdr">
      <div class="unit">محاكي الامتحان — على نمط الوزارة</div>
      <h1>امتحان الدرس ${l.num} | ${esc(l.title)}</h1>
      <div class="fact">${n} سؤال في ${n} دقيقة</div>
      <p class="intro">زي امتحان الوزارة بالظبط: جاوب على كل الأسئلة من غير مساعدات، واضغط "سلّم الامتحان" قبل ما الوقت يخلص. التصحيح والدرجة هيظهروا بعد التسليم.</p>
    </div>
    <div class="exambar">
      <span class="chip timer" id="timer"></span>
      <button type="button" class="btn red small" id="submit-exam">سلّم الامتحان</button>
    </div>
    <div id="examq">${l.quiz.map((q, qi) => {
      let body = "";
      if (q.type === "mcq") {
        body = `<div class="opts">${q.options.map((o, oi) => `<button type="button" class="opt" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}</div>`;
      } else if (q.type === "tf") {
        body = `<div class="tfrow">
          <button type="button" class="opt" data-q="${qi}" data-tf="1">صح</button>
          <button type="button" class="opt" data-q="${qi}" data-tf="0">خطأ</button>
        </div>`;
      } else {
        body = `<div class="fillrow"><input type="text" placeholder="اكتب الإجابة هنا" data-fill="${qi}" aria-label="إجابة السؤال ${qi + 1}"></div>`;
      }
      return `<div class="q" id="eq-${qi}">
        <span class="qtype ${q.type}">${{ mcq: "اختيار من متعدد", tf: "صح أو خطأ", fill: "أكمل الفراغ" }[q.type]}</span>
        <p class="qtext">السؤال ${qi + 1}: ${esc(q.q)}</p>
        ${body}
        <div class="fill-answer" id="enote-${qi}"></div>
      </div>`;
    }).join("")}</div>
    <div id="examdone"></div>`;

  const timerEl = document.getElementById("timer");
  function tick() {
    const m = Math.floor(left / 60);
    const s = left % 60;
    timerEl.textContent = "الوقت المتبقي: " + m + ":" + (s < 10 ? "0" : "") + s;
    timerEl.classList.toggle("low", left <= 60);
    if (left <= 0) { finish(true); return; }
    left--;
  }
  tick();
  examTimer = setInterval(tick, 1000);

  const wrap = document.getElementById("examq");
  wrap.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.id === "submit-exam") return;
    const qi = +b.dataset.q;
    if (b.dataset.o !== undefined) {
      picks[qi] = +b.dataset.o;
      wrap.querySelectorAll(`button[data-q="${qi}"]`).forEach((x) => x.classList.toggle("picked", +x.dataset.o === picks[qi]));
    } else if (b.dataset.tf !== undefined) {
      picks[qi] = b.dataset.tf === "1";
      wrap.querySelectorAll(`button[data-q="${qi}"]`).forEach((x) => x.classList.toggle("picked", (x.dataset.tf === "1") === picks[qi]));
    }
  });

  let done = false;
  function finish(timeout) {
    if (done) return;
    done = true;
    clearInterval(examTimer);
    // اقرأ إجابات الفراغات
    wrap.querySelectorAll("input[data-fill]").forEach((inp) => { picks[+inp.dataset.fill] = inp.value || ""; inp.disabled = true; });
    wrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
    document.getElementById("submit-exam").disabled = true;

    let score = 0;
    l.quiz.forEach((q, qi) => {
      let ok = false;
      if (q.type === "mcq") ok = picks[qi] === q.correct;
      else if (q.type === "tf") ok = picks[qi] === q.answer;
      else ok = q.accept.some((a) => normalizeAr(a) === normalizeAr(String(picks[qi] || ""))) && normalizeAr(String(picks[qi] || "")) !== "";
      if (ok) score++;
      const note = document.getElementById("enote-" + qi);
      const card = document.getElementById("eq-" + qi);
      if (ok) { note.className = "fill-answer good"; note.textContent = "إجابة صحيحة ✓"; card.classList.add("ex-right"); }
      else {
        note.className = "fill-answer bad";
        const right = q.type === "mcq" ? q.options[q.correct] : q.type === "tf" ? (q.answer ? "صح" : "خطأ") : q.answer;
        note.textContent = (picks[qi] === null || picks[qi] === "" ? "مجاوبتش ✗ " : "إجابة غلط ✗ ") + "الصح: " + right;
        card.classList.add("ex-wrong");
      }
    });

    awardExam(l.slug, score, n);
    const pct = Math.round((score / n) * 100);
    const grade = pct >= 85 ? "ممتاز" : pct >= 65 ? "جيد جدًا" : pct >= 50 ? "جيد" : "محتاج تراجع الدرس تاني";
    const d = document.getElementById("examdone");
    d.innerHTML = `<div class="score" style="margin-top:14px">
      <p style="font-size:18px; font-weight:800;">${timeout ? "خلص الوقت! " : ""}نتيجتك: ${score} من ${n} (${pct}%) — ${grade}</p>
      <p class="progress">راجع التصحيح فوق: الأخضر إجاباتك الصح، والأحمر اللي محتاج تراجعه.</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a class="btn" href="#/exam/${l.slug}">أعد المحاكي</a>
        <a class="btn ghost small" href="#/lesson/${l.slug}">ارجع للدرس</a>
        <a class="btn ghost small" href="#/">كل الدروس</a>
      </div>
    </div>`;
    d.scrollIntoView({ behavior: "smooth" });
    if (score === n) {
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
  }
  document.getElementById("submit-exam").onclick = () => finish(false);
  window.scrollTo(0, 0);
}

