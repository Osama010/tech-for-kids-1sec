// المظهر الفاتح والداكن

/* ---------- Theme, top bar, streak ---------- */
export const THEME_KEY = "tfk-theme";
export function themeMode() { try { return localStorage.getItem(THEME_KEY) || "auto"; } catch (e) { return "auto"; } }
export function applyTheme() {
  const m = themeMode();
  const dark = m === "dark" || (m === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}
export function themeLabel() {
  const m = themeMode();
  return m === "auto" ? "تلقائي" : m === "dark" ? "داكن" : "فاتح";
}
