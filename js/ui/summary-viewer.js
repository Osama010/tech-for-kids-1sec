// عارض الملخص داخل الصفحة: بيعرض صور summary/lN-1.jpg ثم lN-2.jpg ... لحد ما يخلص.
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
        // محاولة تانية بعد ثانية (ممكن يكون النت بطيء)، وبعدها رسالة خطأ
        if (tries < 2) setTimeout(() => add(1, tries + 1), 1000); else showError();
      }
      // لو p أكبر من 1 يبقى مفيش صفحات تانية، وده طبيعي
    };
    img.src = "summary/l" + slug + "-" + p + ".jpg";
    box.appendChild(img);
  };
  add(1, 0);
});
