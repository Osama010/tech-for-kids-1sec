// الروابط (hash routes)
import { renderExam, stopExamTimer } from "../ui/exam.js";
import { renderHome } from "../ui/home.js";
import { renderLesson } from "../ui/lesson.js";
import { renderTopbar } from "../ui/topbar.js";

/* ---------- Router ---------- */
export function route() {
  document.body.setAttribute("data-view", /^#\/(lesson|exam)\//.test(location.hash || "") ? "lesson" : "home");
  renderTopbar();
  stopExamTimer();
  const h = location.hash || "#/";
  const me = h.match(/^#\/exam\/(\w+)/);
  if (me) return renderExam(me[1]);
  const m = h.match(/^#\/lesson\/(\w+)(?:\/(\w+))?/);
  if (m) renderLesson(m[1], m[2]);
  else renderHome();
}
