// سلسلة الأيام ونسبة إنجاز الدرس

export const STREAK_KEY = "tfk-streak";
export function dayKey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
export function touchStreak() {
  let st = { last: "", n: 0 };
  try { st = JSON.parse(localStorage.getItem(STREAK_KEY)) || st; } catch (e) {}
  const now = new Date();
  const today = dayKey(now);
  if (st.last !== today) {
    const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    st = { last: today, n: st.last === dayKey(y) ? (st.n || 0) + 1 : 1 };
    try { localStorage.setItem(STREAK_KEY, JSON.stringify(st)); } catch (e) {}
  }
  return st.n || 1;
}
export function lessonPct(p, slug) {
  const x = p.lessons[slug];
  if (!x) return 0;
  return ((x.flashDone ? 1 : 0) + (x.matchDone ? 1 : 0) + (x.quizDone ? 1 : 0) + (x.examDone ? 1 : 0)) * 25;
}
