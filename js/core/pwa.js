// تثبيت الموقع كتطبيق + تشغيل الخدمة اللي بتخلّيه يشتغل أوفلاين.
const DISMISS_KEY = "tfk-install-dismissed";
let deferred = null;

const standalone = () =>
  (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const dismissed = () => { try { return localStorage.getItem(DISMISS_KEY) === "1"; } catch (e) { return false; } };

function removeBar() { const b = document.getElementById("install-bar"); if (b) b.remove(); }

function showBar(mode) {
  if (document.getElementById("install-bar") || standalone() || dismissed()) return;
  const bar = document.createElement("div");
  bar.id = "install-bar";
  bar.className = "install-bar";
  const icon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>';
  const msg = mode === "ios"
    ? '<span class="ib-txt">علشان تثبّته: دوس على زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية»</span>'
    : '<span class="ib-txt">ثبّت الموقع على موبايلك وذاكر حتى من غير نت</span><button type="button" class="ib-btn" id="ib-install">' + icon + ' ثبّت التطبيق</button>';
  bar.innerHTML = msg + '<button type="button" class="ib-x" id="ib-close" aria-label="إغلاق">×</button>';
  document.body.appendChild(bar);
  document.getElementById("ib-close").onclick = () => {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {}
    removeBar();
  };
  const btn = document.getElementById("ib-install");
  if (btn) btn.onclick = async () => {
    if (!deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch (e) {}
    deferred = null;
    removeBar();
  };
}

export function initPwa() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    showBar("android");
  });
  window.addEventListener("appinstalled", () => { deferred = null; removeBar(); });
  if (isIOS() && !standalone()) setTimeout(() => showBar("ios"), 2500);
}
