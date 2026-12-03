// عارض الملخص داخل الصفحة: بيحاول يعرض صور summary/lN-1.jpg ثم lN-2.jpg ...
// ولو مفيش صور للدرس بيعرض التلخيص المكتوب من ملف بيانات الدرس.
import { loadLesson } from "../../data/lessons.js";

document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".readbtn");
  if (!b) return;
  const box = document.getElementById("sumview");
  if (!box) return;
  if (!box.hidden) {
    box.hidden = true; b.textContent = "اقرأ الملخص"; b.setAttribute("aria-expanded", "false");
    return;
  }
  box.hidden = false; b.textContent = "اقفل الملخص"; b.setAttribute("aria-expanded", "true");
  const slug = b.dataset.sum;
  // لو الصفحات اتحمّلت قبل كده، سيبها زي ما هي
  if (box.dataset.slug === slug && box.dataset.ok === "1") return;
  box.dataset.slug = slug; box.dataset.ok = "0"; box.innerHTML = "";

  const status = document.createElement("p");
  status.className = "sumstatus";
  status.textContent = "جاري تحميل الملخص...";
  box.appendChild(status);

  const showError = () => {
    status.className = "sumerr";
    status.innerHTML = 'مش قادر أحمّل الملخص. <button type="button" class="sumretry">جرّب تاني</button> أو استخدم زرار التحميل.';
    status.querySelector(".sumretry").onclick = () => { box.dataset.slug = ""; b.click(); b.click(); };
  };

  // لو مفيش صور ملخص للدرس، اعرض التلخيص المكتوب من ملف البيانات
  const showData = () => {
    loadLesson(slug).then((d) => {
      if (box.dataset.slug !== slug) return;
      if (d && Array.isArray(d.summary) && d.summary.length) {
        box.dataset.ok = "1";
        status.remove();
        const wrap = document.createElement("div");
        wrap.className = "sumdata";
        d.summary.forEach((sec) => {
          const h = document.createElement("h3");
          h.textContent = sec.h;
          wrap.appendChild(h);
          const ul = document.createElement("ul");
          (sec.items || []).forEach((it) => {
            const li = document.createElement("li");
            li.textContent = it;
            ul.appendChild(li);
          });
          wrap.appendChild(ul);
        });
        box.appendChild(wrap);
      } else {
        showError();
      }
    }).catch(() => showError());
  };

  const add = (p, tries) => {
    const img = document.createElement("img");
    img.alt = "ملخص الدرس " + slug + " - صفحة " + p;
    img.className = "sumpage";
    img.decoding = "async";
    img.style.display = "none";
    img.onload = () => {
      img.style.display = "";
      if (p === 1) { box.dataset.ok = "1"; status.remove(); }
      add(p + 1, 0);
    };
    img.onerror = () => {
      img.remove();
      if (p === 1) {
        // محاولة تانية بعد ثانية (ممكن يكون النت بطيء)، وبعدها التلخيص المكتوب أو رسالة خطأ
        if (tries < 2) setTimeout(() => add(1, tries + 1), 1000); else showData();
      }
      // لو p أكبر من 1 يبقى مفيش صفحات تانية، وده طبيعي
    };
    img.src = "summary/l" + slug + "-" + p + ".jpg";
    box.appendChild(img);
  };
  add(1, 0);
});
