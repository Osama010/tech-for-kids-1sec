// الصفحة الرئيسية
import { PLAYLIST } from "../../data/config.js";
import { LESSONS } from "../../data/lessons.js";
import { app, esc, normalizeAr } from "../core/dom.js";
import { doneCount, lessonBySlug, levelOf, loadProg, nextLevel } from "../domain/progress.js";
import { lessonPct, touchStreak } from "../domain/streak.js";
import { closing, initShare, notebooksHTML, shareHTML, subCTA } from "./components.js";

/* ---------- Home ---------- */
let homeFilter = "all";
let homeQuery = "";
export function renderHome() {
  const prog = loadProg();
  const streak = touchStreak();
  const done = doneCount(prog);
  const lvl = levelOf(prog.points);
  const nxt = nextLevel(prog.points);
  const pctLevel = nxt ? Math.min(100, Math.round(((prog.points - lvl.at) / (nxt.at - lvl.at)) * 100)) : 100;
  let lastSlug = "";
  try { lastSlug = localStorage.getItem("tfk-last") || ""; } catch (e) {}
  let cur = lessonBySlug(lastSlug);
  if (cur && prog.lessons[cur.slug] && prog.lessons[cur.slug].quizDone) {
    const nx = LESSONS.find((l) => !(prog.lessons[l.slug] && prog.lessons[l.slug].quizDone));
    cur = nx || cur;
  }
  if (!cur) cur = LESSONS.find((l) => !(prog.lessons[l.slug] && prog.lessons[l.slug].quizDone)) || LESSONS[0];
  const started = !!lastSlug || done > 0;
  const curPct = lessonPct(prog, cur.slug);

  const units = [];
  LESSONS.forEach((l) => {
    let u = units.find((x) => x.name === l.unit);
    if (!u) { u = { name: l.unit, items: [] }; units.push(u); }
    u.items.push(l);
  });

  app.innerHTML = `
    <div class="hero">
      <div>
        <h1>اتعلم البرمجة والذكاء الاصطناعي خطوة خطوة</h1>
        <p>أولى ثانوي · ${LESSONS.length} درس بالفيديو · ${LESSONS.filter((x) => !x.soon).length} منهم بالبطاقات والألعاب والاختبارات</p>
        <a class="go" href="#/lesson/${cur.slug}">${started ? "كمّل من حيث وقفت" : "ابدأ من الدرس " + cur.num} &larr;</a>
      </div>
      <a class="cont" href="#/lesson/${cur.slug}">
        <img src="${cur.photo}" alt="${esc(cur.photoAlt)}">
        <b>الدرس ${cur.num} | ${esc(cur.title)}</b>
        <small>${curPct ? "خلصت " + curPct + "% من الدرس" : "لسه ما بدأتش"}</small>
        <div class="mini"><i style="width:${curPct}%"></i></div>
      </a>
    </div>
    <div class="stats">
      <div class="stat"><b>${done} / ${LESSONS.length}</b><span>دروس مكتملة</span></div>
      <div class="stat"><b>${prog.points}</b><span>نقطة</span></div>
      <div class="stat"><b>${String.fromCodePoint(0x1f525)} ${streak}</b><span>${streak > 1 ? "أيام متتالية" : "يوم"}</span></div>
      <div class="stat"><b>${prog.badges.length}</b><span>شارات</span></div>
    </div>
    <div class="levelrow">المستوى: ${lvl.name} · ${nxt ? "فاضل " + (nxt.at - prog.points) + " نقطة لمستوى «" + nxt.name + "»" : "وصلت لأعلى مستوى، برافو!"}<div class="pbar"><span style="width:${pctLevel}%"></span></div></div>
    ${prog.badges.length ? `<div class="badges">${prog.badges.map((b) => `<span class="badge">${esc(b.name)}</span>`).join("")}</div>` : `<p class="progress">كمّل اختبار أي درس بـ 80% أو أكتر علشان تكسب أول شارة</p>`}
    <input class="searchbox" id="lsearch" type="search" placeholder="ابحث عن درس…" autocomplete="off" value="${esc(homeQuery)}">
    <div class="tabs" id="ltabs">
      <button type="button" data-f="all">الكل</button>
      <button type="button" data-f="new">لسه</button>
      <button type="button" data-f="doing">شغّال عليها</button>
      <button type="button" data-f="done">خلصتها</button>
    </div>
    <div id="lunits"></div>
    ${notebooksHTML()}
    <div class="group sub2">${subCTA()}
      <a class="btn blue" href="${PLAYLIST}" target="_blank" rel="noopener" style="margin-top:10px;">قائمة تشغيل كل الدروس</a>
    </div>
    ${shareHTML()}
    <div class="foot">
      <div class="who">مهندس : اسامه حسن عسس</div>
      <div class="bio">معيد وباحث أكاديمي في علوم الحاسب والذكاء الاصطناعي بجامعة MTI · صاحب قناة Tech for Kids</div>
      <div class="links">
        <button type="button" id="aboutmore-btn">اقرأ المزيد</button>
        <a href="https://wa.me/201556655614" target="_blank" rel="noopener">واتساب</a>
        <a href="https://www.facebook.com/OsamaAsass" target="_blank" rel="noopener">فيسبوك</a>
        <a href="https://www.youtube.com/@TechForKidsArabic" target="_blank" rel="noopener">يوتيوب</a>
      </div>
      <div class="aboutfull" id="aboutfull" hidden>
        <div class="about" style="margin-bottom:12px"><img class="about-photo" src="photos/osama.jpg" alt="مهندس اسامه حسن عسس"><div class="skills" style="margin:0">
          <span class="skill">الذكاء الاصطناعي</span><span class="skill">تعلم الآلة</span><span class="skill">التعلم العميق</span><span class="skill">الرؤية الحاسوبية</span><span class="skill">تحليل الصور الطبية</span><span class="skill">البرمجة</span><span class="skill">Excel</span><span class="skill">التدريس الجامعي</span></div></div>
        <p>أسامة حسن عسس، معيد وباحث أكاديمي في مجال علوم الحاسب والذكاء الاصطناعي، أهتم بالبحث العلمي وتطوير الحلول التقنية التي تسهم في معالجة المشكلات الواقعية باستخدام التقنيات الحديثة.</p>
        <p>تتركز اهتماماتي البحثية في مجالات الذكاء الاصطناعي، وتعلم الآلة، والتعلم العميق، والرؤية الحاسوبية، وتحليل الصور الطبية، مع اهتمام خاص بتوظيف هذه التقنيات في التطبيقات الطبية وتحسين دقة الأنظمة الذكية.</p>
        <p>شاركت في إعداد ونشر بحث علمي بعنوان <a href="https://iapress.org/index.php/soic/article/view/4003/2032" target="_blank" rel="noopener">ECG Image Classification Using Hybrid Machine Learning and Deep Learning Techniques</a> في مجلة Statistics, Optimization & Information Computing (SOIC)، والذي تناول استخدام تقنيات تعلم الآلة والتعلم العميق في تصنيف صور تخطيط القلب الكهربائي.</p>
        <p>وعلى الصعيد الأكاديمي، أهتم بالتدريس الجامعي ونقل المعرفة، ومساعدة الطلاب على تطوير مهاراتهم العلمية والعملية في مجالات البرمجة وتكنولوجيا المعلومات.</p>
      </div>
    </div>
    ${closing()}`;

  const unitsEl = document.getElementById("lunits");
  function draw() {
    const q = normalizeAr(homeQuery);
    let shown = 0;
    unitsEl.innerHTML = units.map((u) => {
      const items = u.items.filter((l) => {
        const lp = prog.lessons[l.slug] || {};
        const pct = lessonPct(prog, l.slug);
        if (homeFilter === "new" && pct > 0) return false;
        if (homeFilter === "doing" && !(pct > 0 && !lp.quizDone)) return false;
        if (homeFilter === "done" && !lp.quizDone) return false;
        if (q && !normalizeAr(l.title + " " + l.unit + " " + l.num).includes(q)) return false;
        return true;
      });
      if (!items.length) return "";
      shown += items.length;
      return `<div class="unithead"><span>${esc(u.name)}</span><small>${items.length} دروس</small></div>
        <div class="lgrid">${items.map((l) => {
          const lp = prog.lessons[l.slug] || {};
          const pct = lessonPct(prog, l.slug);
          const act = l.soon ? (lp.quizDone ? "شاهدته ✓" : "افتح الدرس") : lp.quizDone ? "راجع الدرس" : pct > 0 ? "كمّل الدرس" : "ابدأ الدرس";
          return `<a class="lcard" href="#/lesson/${l.slug}">
            <div class="lth"><img loading="lazy" src="${l.photo}" alt="${esc(l.photoAlt)}"><span class="lnum">${l.num}</span>${lp.quizDone ? '<span class="lok">&#10003;</span>' : ""}</div>
            <div class="lbd">
              <span class="lt">${esc(l.title)}</span>
              <div class="lchips">${l.soon ? "<span>فيديو</span><span class=\"soonchip\">الشرح التفاعلي قريبا</span>" : "<span>فيديو</span><span>" + l.flashcards.length + " بطاقات</span><span>لعبة</span><span>" + l.quiz.length + " سؤال</span>"}</div>
              <div class="lbar"><i style="width:${pct}%"></i></div>
              ${lp.quizBest ? `<span class="lbest">أحسن نتيجة: ${lp.quizBest}/${l.quiz.length}</span>` : ""}
              <span class="lact">${act} &larr;</span>
            </div></a>`;
        }).join("")}</div>`;
    }).join("");
    if (!shown) unitsEl.innerHTML = `<p class="empty">مفيش درس بالشكل ده. جرب كلمة تانية أو فلتر تاني.</p>`;
    document.querySelectorAll("#ltabs button").forEach((b) => b.classList.toggle("on", b.dataset.f === homeFilter));
  }
  document.getElementById("lsearch").oninput = (e) => { homeQuery = e.target.value; draw(); };
  document.querySelectorAll("#ltabs button").forEach((b) => { b.onclick = () => { homeFilter = b.dataset.f; draw(); }; });
  draw();
  initShare();
  [["nb-sum-btn","nb-sum-panel"],["nb-bank-btn","nb-bank-panel"]].forEach(([b,p]) => {
    const bb = document.getElementById(b), pp = document.getElementById(p);
    if (bb && pp) bb.onclick = () => { pp.hidden = !pp.hidden; };
  });
  const amb = document.getElementById("aboutmore-btn");
  if (amb) amb.onclick = () => {
    const f = document.getElementById("aboutfull");
    f.hidden = !f.hidden;
    amb.textContent = f.hidden ? "اقرأ المزيد" : "إخفاء التفاصيل";
  };
  window.scrollTo(0, 0);
}

