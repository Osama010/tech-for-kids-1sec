// الشريط العلوي
import { SUBSCRIBE } from "../../data/config.js";
import { app } from "../core/dom.js";
import { THEME_KEY, applyTheme, themeLabel, themeMode } from "../core/theme.js";
import { levelOf, loadProg } from "../domain/progress.js";

export function renderTopbar() {
  let bar = document.getElementById("tbar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "tbar";
    bar.className = "tbar";
    document.body.insertBefore(bar, document.getElementById("app"));
  }
  const p = loadProg();
  const lvl = levelOf(p.points);
  bar.innerHTML = `<div class="tbar-in">
    <a class="logo" href="#/"><i>T4K</i> Tech for Kids</a>
    <span class="tpill pts">${String.fromCodePoint(0x2b50)} ${p.points} نقطة</span>
    <span class="tpill lvl">${lvl.name}</span>
    <button type="button" class="tpill" id="theme-btn" title="المظهر">${String.fromCodePoint(0x25d0)} ${themeLabel()}</button>
    <a class="tpill sub" href="${SUBSCRIBE}" target="_blank" rel="noopener">اشترك</a>
  </div>`;
  document.getElementById("theme-btn").onclick = () => {
    const order = ["auto", "light", "dark"];
    const next = order[(order.indexOf(themeMode()) + 1) % 3];
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme();
    renderTopbar();
  };
}
