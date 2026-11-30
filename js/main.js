// نقطة البداية: بيشغّل المظهر والروابط وعارض الملخص.
import { applyTheme } from "./core/theme.js";
import { route } from "./core/router.js";
import "./ui/summary-viewer.js";
import { initPwa } from "./core/pwa.js";

applyTheme();
if (window.matchMedia) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq.addEventListener) mq.addEventListener("change", applyTheme);
}
window.addEventListener("hashchange", route);
route();
initPwa();
