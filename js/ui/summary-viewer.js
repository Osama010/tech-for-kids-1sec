// عارض الملخص داخل الصفحة


/* عارض الملخص داخل الصفحة */
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".readbtn");
  if (!b) return;
  const box = document.getElementById("sumview");
  if (!box) return;
  const open = !box.hidden;
  if (open) { box.hidden = true; b.textContent = "اقرأ الملخص"; b.setAttribute("aria-expanded", "false"); return; }
  box.hidden = false; b.textContent = "اقفل الملخص"; b.setAttribute("aria-expanded", "true");
  if (box.dataset.slug === b.dataset.sum) return;
  box.dataset.slug = b.dataset.sum; box.innerHTML = "";
  const slug = b.dataset.sum;
  const add = (p) => {
    const img = new Image();
    img.alt = "ملخص الدرس " + slug + " - صفحة " + p;
    img.className = "sumpage";
    img.onload = () => { box.appendChild(img); add(p + 1); };
    img.onerror = () => { if (p === 1) box.innerHTML = '<p class="sumerr">مش قادر أحمّل الملخص. جرب زرار التحميل.</p>'; };
    img.src = "summary/l" + slug + "-" + p + ".jpg";
  };
  add(1);
});

