// أجزاء مشتركة: بطاقة التقدم، المشاركة، قايمة الحلقات، بطاقة الاشتراك، الخاتمة
import { PLAYLIST, SUBSCRIBE } from "../../data/config.js";
import { LESSONS } from "../../data/lessons.js";
import { esc } from "../core/dom.js";
import { doneCount, levelOf, loadProg, nextLevel } from "../domain/progress.js";

export function progCardHTML() {
  const p = loadProg();
  const lvl = levelOf(p.points);
  const nxt = nextLevel(p.points);
  const pct = nxt ? Math.min(100, Math.round(((p.points - lvl.at) / (nxt.at - lvl.at)) * 100)) : 100;
  const done = doneCount(p);
  return `<div class="progcard">
    <div class="progrow">
      <span class="chip points-chip">${String.fromCodePoint(0x2b50)} ${p.points} نقطة</span>
      <span class="chip level-chip">المستوى: ${lvl.name}</span>
      <span class="chip done-chip">خلصت ${done} من ${LESSONS.length} دروس</span>
    </div>
    <div class="pbar big"><span style="width:${pct}%"></span></div>
    <p class="progress">${nxt ? "فاضل " + (nxt.at - p.points) + " نقطة لمستوى «" + nxt.name + "»" : "وصلت لأعلى مستوى، برافو!"}</p>
    ${p.badges.length ? `<div class="badges">${p.badges.map((b) => `<span class="badge">${esc(b.name)}</span>`).join("")}</div>` : `<p class="progress">كمّل اختبار أي درس بـ 80% أو أكتر علشان تكسب أول شارة</p>`}
  </div>`;
}
export function shareHTML() {
  return `<div class="group">
    <div class="group-label">شارك الموقع</div>
    <div class="sharebox">
      <img class="qr" src="photos/qr-site.png" alt="كود QR للموقع">
      <div class="shareside">
        <p>ابعت الموقع لزمايلك بضغطة، أو خليهم يصوّروا الكود ده بالموبايل.</p>
        <button type="button" class="btn" id="share-btn">شارك الموقع</button>
        <button type="button" class="btn ghost small" id="copy-btn">انسخ اللينك</button>
      </div>
    </div>
    <p class="progress" id="share-msg"></p>
  </div>`;
}
export function initShare() {
  const url = location.href.split("#")[0];
  const msg = document.getElementById("share-msg");
  const sb = document.getElementById("share-btn");
  const cb = document.getElementById("copy-btn");
  if (sb) sb.onclick = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: "دروس البرمجة والذكاء الاصطناعي", url }); } catch (e) {}
    } else if (navigator.clipboard) {
      try { await navigator.clipboard.writeText(url); msg.textContent = "اللينك اتنسخ، ابعته لزمايلك"; } catch (e) { msg.textContent = url; }
    } else { msg.textContent = url; }
  };
  if (cb) cb.onclick = async () => {
    try { await navigator.clipboard.writeText(url); msg.textContent = "اللينك اتنسخ، ابعته لزمايلك"; }
    catch (e) { msg.textContent = url; }
  };
}
export function episodesHTML() {
  return `<div class="group">
    <div class="group-label">الحلقات</div>
    <p style="margin-bottom:12px; font-size:14.5px;">كل حلقات شرح المنهج على قناة Tech for Kids. اتفرج على الحلقة من هنا، واشتراكك في القناة بيوصلك كل حلقة جديدة أول ما تنزل.</p>
    <div class="episodes">${LESSONS.map((l) => `
      <div class="epcard">
        <img src="${l.photo}" alt="${esc(l.photoAlt)}">
        <div class="epbody">
          <p class="eptitle">الدرس ${l.num} | ${esc(l.title)}</p>
          ${l.video ? `<a class="btn red small" href="${l.video}" target="_blank" rel="noopener">اتفرج على الحلقة</a>` : `<span class="soon">الحلقة قريبًا</span>`}
        </div>
      </div>`).join("")}
    </div>
    <a class="btn blue" href="${PLAYLIST}" target="_blank" rel="noopener" style="margin-top:10px;">قائمة تشغيل كل الدروس</a>
  </div>`;
}

export function notebooksHTML() {
  return `<div class="group">
    <div class="group-label">المذكرات</div>
    <p style="margin-bottom:12px; font-size:14.5px;">مذكرتا المنهج: الملخص الكامل وبنك الأسئلة المحلولة. اطلب نسختك من المهندس مباشرة.</p>
    <div class="notebooks">
      <div class="nbcard">
        <span class="nbicon">PDF</span>
        <p class="nbtitle">ملخص المنهج</p>
        <p class="nbmeta">الترم الأول كامل · 55 صفحة</p>
        <button type="button" class="btn blue small" id="nb-sum-btn">اطلب الملخص</button>
        <div class="nbreq" id="nb-sum-panel" hidden>
          <p class="nbphone">تواصل مع المهندس: <b dir="ltr">01556655614</b></p>
          <a class="btn green small" href="https://wa.me/201556655614?text=%D8%A3%D8%B1%D9%8A%D8%AF+%D9%85%D9%84%D8%AE%D8%B5+%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%AC+%D8%A3%D9%88%D9%84%D9%89+%D8%AB%D8%A7%D9%86%D9%88%D9%8A+-+%D8%A7%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D8%A9+%D9%88%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1+%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A" target="_blank" rel="noopener">اطلب على واتساب</a>
        </div>
      </div>
      <div class="nbcard">
        <span class="nbicon">PDF</span>
        <p class="nbtitle">بنك الأسئلة المحلولة</p>
        <p class="nbmeta">أسئلة الدروس بالإجابات · 120 صفحة</p>
        <button type="button" class="btn red small" id="nb-bank-btn">اطلب بنك الأسئلة</button>
        <div class="nbreq" id="nb-bank-panel" hidden>
          <p class="nbphone">تواصل مع المهندس: <b dir="ltr">01556655614</b></p>
          <a class="btn green small" href="https://wa.me/201556655614?text=%D8%A3%D8%B1%D9%8A%D8%AF+%D8%A8%D9%86%D9%83+%D8%A7%D9%84%D8%A3%D8%B3%D8%A6%D9%84%D8%A9+%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%88%D9%84%D8%A9+%D8%A3%D9%88%D9%84%D9%89+%D8%AB%D8%A7%D9%86%D9%88%D9%8A+-+%D8%A7%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D8%A9+%D9%88%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1+%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A" target="_blank" rel="noopener">اطلب على واتساب</a>
        </div>
      </div>
    </div>
  </div>`;
}

export function subCTA() {
  return `<div class="sub">
    <p>اشترك في القناة عشان توصلك كل حلقة جديدة أول ما تنزل</p>
    <a class="btn red" href="${SUBSCRIBE}" target="_blank" rel="noopener">اشترك في قناة Tech for Kids</a>
  </div>`;
}

export function closing() {
  return `<div class="closing">فكرة وإعداد: مهندس اسامه حسن عسس. الصفحة دي مرجعك لكل دروس المنهج: أي درس جديد بينزل بيتضاف هنا على نفس اللينك.</div>
  <div class="visits">عدد زيارات الموقع: <img src="https://hits.dwyl.com/osama010/tech-for-kids-1sec.svg?style=flat-square&color=0d9488" alt="عدد الزيارات"></div>`;
}

