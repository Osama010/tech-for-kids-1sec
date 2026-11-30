// صفحة درس الفيديو فقط
import { SUBSCRIBE } from "../../data/config.js";
import { app, esc } from "../core/dom.js";
import { lesProg, loadProg, saveProg } from "../domain/progress.js";
import { closing } from "./components.js";
import { videoEmbed } from "./video.js";

export function renderSoon(l, prev, next) {
  try { localStorage.setItem("tfk-last", l.slug); } catch (e) {}
  const p0 = loadProg();
  const seen = !!(p0.lessons[l.slug] && p0.lessons[l.slug].quizDone);
  app.innerHTML = `
    <div class="topnav"><a class="btn ghost small" href="#/">كل الدروس</a></div>
    <div class="hdr">
      <div class="unit">${esc(l.unit)}</div>
      <h1>الدرس ${l.num} | ${esc(l.title)}</h1>
      <div class="fact">البرمجة والذكاء الاصطناعي</div>
    </div>
    <div class="group subtop"><span>اشترك في القناة عشان توصلك كل حلقة جديدة</span><a class="btn red small" href="${SUBSCRIBE}" target="_blank" rel="noopener">اشترك</a></div>
    <div class="group">
      <div class="group-label">الحلقة</div>
      ${videoEmbed(l)}
      <div class="stack">
        <button type="button" class="btn readbtn" data-sum="${l.slug}" aria-expanded="false">اقرأ الملخص</button>
        <div class="sumview" id="sumview" hidden></div>
        <a class="btn pdfbtn" href="pdfs/lesson${l.slug}.pdf" download="تلخيص-الدرس-${l.slug}.pdf" target="_blank" rel="noopener">تحميل ملخص الدرس PDF</a>
        <a class="btn ghost small" href="${l.video}" target="_blank" rel="noopener">افتحها على يوتيوب</a>
        <button type="button" class="btn ghost" id="seenbtn">${seen ? "شاهدت الدرس ✓ (دوس للإلغاء)" : "علّم الدرس إنك شاهدته"}</button>
      </div>
    </div>
    <div class="group soonbox">
      <h2>البطاقات والألعاب والاختبار</h2>
      <p class="progress">الجزء التفاعلي للدرس ده (بطاقات مصطلحات، لعبة توصيل، أسئلة محلولة واختبار) هيتضاف قريبا. اشترك في القناة عشان توصلك الإضافات.</p>
    </div>
    <div class="lessonnav">
      ${prev ? `<a class="btn ghost small" href="#/lesson/${prev.slug}">الدرس اللي قبله: ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn ghost small" href="#/lesson/${next.slug}">الدرس اللي بعده: ${esc(next.title)}</a>` : "<span></span>"}
    </div>
    <div class="closing">فكرة وإعداد: مهندس اسامه حسن عسس.</div>`;
  document.getElementById("seenbtn").onclick = () => {
    const p = loadProg();
    const lp = lesProg(p, l.slug);
    const v = !lp.quizDone;
    lp.flashDone = lp.matchDone = lp.quizDone = lp.examDone = v;
    saveProg(p);
    renderSoon(l, prev, next);
  };
  window.scrollTo(0, 0);
}

/* ---------- Lesson ---------- */
