// صفحة الدرس التفاعلي وصفحات أجزائه
import { SUBSCRIBE } from "../../data/config.js";
import { LESSONS, loadLesson } from "../../data/lessons.js";
import { app, esc } from "../core/dom.js";
import { loadProg } from "../domain/progress.js";
import { closing } from "./components.js";
import { initFlashcards } from "./flashcards.js";
import { renderHome } from "./home.js";
import { renderSoon } from "./lesson-soon.js";
import { initMatching } from "./matching.js";
import { initQuiz } from "./quiz.js";
import { initSolved } from "./solved.js";
import { videoEmbed } from "./video.js";

export async function renderLesson(slug, part) {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  if (i < 0) return renderHome();
  try { localStorage.setItem("tfk-last", slug); } catch (e) {}
  const prev = LESSONS[i - 1];
  const next = LESSONS[i + 1];
  if (LESSONS[i].soon) return renderSoon(LESSONS[i], prev, next);
  const h0 = location.hash;
  app.innerHTML = `<p class="progress" style="padding:60px 20px;text-align:center">جاري تحميل الدرس...</p>`;
  const l = await loadLesson(slug);
  if (location.hash !== h0) return;
  if (!l || !l.quiz) return renderHome();

  app.innerHTML = `
    <div class="topnav"><a class="btn ghost small" href="#/">كل الدروس</a></div>
    <div class="hdr">
      <div class="unit">${esc(l.unit)}</div>
      <h1>الدرس ${l.num} | ${esc(l.title)}</h1>
      <div class="fact">البرمجة والذكاء الاصطناعي</div>
      <p class="intro">اتفرج على الحلقة، اقلب بطاقات المصطلحات، العب لعبة التوصيل، اقرأ الملخص وراجع الأسئلة المحلولة، وفي الآخر اختبر نفسك.</p>
    </div>

    <div class="group subtop"><span>اشترك في القناة عشان توصلك كل حلقة جديدة</span><a class="btn red small" href="${SUBSCRIBE}" target="_blank" rel="noopener">اشترك</a></div>
    <div class="group">
      <div class="group-label">الحلقة</div>
      ${videoEmbed(l)}
      <div class="stack">
        <button type="button" class="btn readbtn" data-sum="${l.slug}" aria-expanded="false">اقرأ الملخص</button>
        <div class="sumview" id="sumview" hidden></div>
        <div class="actbar">
          <a class="tile tq" href="#/lesson/${l.slug}/quiz"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.1-1.5 2.4M12 17.5v.01"/><circle cx="12" cy="12" r="10"/></svg><span>اختبر نفسك (الكويز)</span></a>
          <a class="tile t1" href="#/lesson/${l.slug}/cards"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg><span>بطاقات المصطلحات</span></a>
          <a class="tile t2" href="#/lesson/${l.slug}/match"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.5 7H13a3 3 0 0 1 3 3v4.5"/></svg><span>لعبة التوصيل</span></a>
          <a class="tile t3" href="#/lesson/${l.slug}/solved"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M9 9l2 2 4-4M9 15h6"/></svg><span>أسئلة محلولة</span></a>
        </div>
        <a class="btn pdfbtn" href="pdfs/lesson${l.slug}.pdf" download="تلخيص-الدرس-${l.slug}.pdf" target="_blank" rel="noopener">تحميل ملخص الدرس PDF</a>
        ${l.video ? `<a class="btn ghost small" href="${l.video}" target="_blank" rel="noopener">افتحها على يوتيوب</a>` : ""}
      </div>
    </div>

    <div class="group panel" id="pn-fl" hidden>
      <h2>بطاقات المصطلحات</h2>
      <div class="fcards" id="fcards"></div>
      <p class="progress" id="fprog"></p>
    </div>

    <div class="group panel" id="pn-mt" hidden>
      <h2>لعبة التوصيل</h2>
      <p class="progress">دوس على المصطلح، وبعدها دوس على تعريفه الصح</p>
      <div class="match" id="match"></div>
      <p class="progress bad" id="mwrong" style="display:none">مش دي، جرب تاني</p>
      <div id="mdone"></div>
    </div>

    <div class="group">
      <h2>أهم النقط في الدرس</h2>
      <ul class="points">${l.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>

    <div class="group panel" id="pn-sv" hidden>
      <h2>أسئلة محلولة للمراجعة</h2>
      <p class="progress">ذاكر الإجابات دي كويس، مختلفة عن أسئلة الاختبار التفاعلي اللي تحت</p>
      <div id="solved"></div>
      <p class="progress" id="sprog"></p>
    </div>

    <div class="group">
      <h2>وضع الامتحان على نمط الوزارة</h2>
      <p class="progress">محاكي امتحان بوقت محدد على نمط امتحانات الوزارة: أسئلة من الدرس من غير مساعدات، وتصحيح كامل في الآخر. جاهز تبدأ لما تكون مذاكر كويس.</p>
      <a class="btn red" href="#/exam/${l.slug}">ابدأ محاكي الامتحان</a>
      <p class="progress" id="exbest"></p>
    </div>

    <div class="group panel" id="pn-qz" hidden>
      <h2>اختبر نفسك</h2>
      <p class="progress">${l.quiz.length} سؤال بأفكار مختلفة: اختيار من متعدد وصح أو خطأ وأكمل الفراغ</p>
      <div class="gamebar">
        <span class="chip points" id="chip-points">النقط: 0</span>
        <span class="chip streak" id="chip-streak">السلسلة: 0</span>
        <div class="pbar"><span id="pbar-fill" style="width:0%"></span></div>
      </div>
      <div id="quiz"></div>
      <p class="progress" id="qprog"></p>
      <div id="qdone"></div>
    </div>

    <div class="lessonnav">
      ${prev ? `<a class="btn ghost small" href="#/lesson/${prev.slug}">الدرس اللي قبله: ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn ghost small" href="#/lesson/${next.slug}">الدرس اللي بعده: ${esc(next.title)}</a>` : "<span></span>"}
    </div>
    <div class="closing">فكرة وإعداد: مهندس اسامه حسن عسس.</div>`;

  if (part) {
    const PM = { quiz: "pn-qz", cards: "pn-fl", match: "pn-mt", solved: "pn-sv" };
    const keep = PM[part];
    if (keep) {
      app.querySelectorAll(".group").forEach((g) => { if (g.id !== keep) g.remove(); });
      const intro = app.querySelector(".intro"); if (intro) intro.remove();
      const tn = app.querySelector(".topnav");
      if (tn) tn.innerHTML = `<a class="btn ghost small" href="#/lesson/${l.slug}">&larr; رجوع للدرس</a><a class="btn ghost small" href="#/">كل الدروس</a>`;
      const ln = app.querySelector(".lessonnav");
      if (ln) ln.innerHTML = `<a class="btn ghost small" href="#/lesson/${l.slug}">&larr; رجوع للدرس ${l.num}</a>`;
      document.getElementById(keep).hidden = false;
    }
  }
  [initFlashcards, initMatching, initSolved, initQuiz].forEach((fn) => { try { fn(l); } catch (e) {} });
  const exb = document.getElementById("exbest");
  const lp0 = loadProg().lessons[l.slug];
  if (exb && lp0 && lp0.examBest) exb.textContent = "أحسن نتيجة في المحاكي: " + lp0.examBest + " من " + l.quiz.length;
  window.scrollTo(0, 0);
}

