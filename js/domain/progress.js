// النقط والتقدم والشارات والمستويات (التخزين t4k-progress-v1)
import { LESSONS } from "../../data/lessons.js";

/* ---------- التقدم والنقاط والشارات ---------- */
export const STORE_KEY = "t4k-progress-v1";
export function loadProg() {
  try {
    const p = JSON.parse(localStorage.getItem(STORE_KEY));
    if (p && typeof p === "object") return p;
  } catch (e) {}
  return { points: 0, lessons: {}, badges: [] };
}
export function saveProg(p) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
}
export function lesProg(p, slug) {
  if (!p.lessons[slug]) p.lessons[slug] = { quizBest: 0, examBest: 0, matchDone: false, flashDone: false, quizDone: false, examDone: false };
  return p.lessons[slug];
}
export function addBadge(p, id, name) {
  if (!p.badges.some((b) => b.id === id)) p.badges.push({ id, name });
}
export const LEVELS = [
  { at: 0, name: "مبتدئ" },
  { at: 100, name: "مجتهد" },
  { at: 250, name: "متفوق" },
  { at: 450, name: "بطل المنهج" },
];
export function levelOf(points) {
  let l = LEVELS[0];
  for (const x of LEVELS) if (points >= x.at) l = x;
  return l;
}
export function nextLevel(points) {
  for (const x of LEVELS) if (points < x.at) return x;
  return null;
}
export function doneCount(p) {
  return LESSONS.filter((l) => {
    const x = p.lessons[l.slug];
    return x && x.quizDone;
  }).length;
}
export function lessonBySlug(slug) {
  return LESSONS.find((l) => l.slug === slug);
}
export function awardQuiz(slug, score, total) {
  const p = loadProg();
  const lp = lesProg(p, slug);
  const l = lessonBySlug(slug);
  if (score > (lp.quizBest || 0)) {
    p.points += (score - (lp.quizBest || 0)) * 10;
    lp.quizBest = score;
  }
  if (score / total >= 0.8 && !lp.quizDone) {
    lp.quizDone = true;
    addBadge(p, "lesson-" + slug, "بطل الدرس " + l.num + " " + String.fromCodePoint(0x1f3c5));
  }
  if (doneCount(p) === LESSONS.length) addBadge(p, "all", "بطل المنهج كله " + String.fromCodePoint(0x1f3c6));
  saveProg(p);
}
export function awardExam(slug, score, total) {
  const p = loadProg();
  const lp = lesProg(p, slug);
  const l = lessonBySlug(slug);
  if (score > (lp.examBest || 0)) {
    p.points += (score - (lp.examBest || 0)) * 15;
    lp.examBest = score;
  }
  if (score / total >= 0.6 && !lp.examDone) {
    lp.examDone = true;
    addBadge(p, "exam-" + slug, "ناجح في امتحان الدرس " + l.num + " " + String.fromCodePoint(0x1f393));
  }
  saveProg(p);
}
export function awardOnce(slug, key, pts) {
  const p = loadProg();
  const lp = lesProg(p, slug);
  if (!lp[key]) {
    lp[key] = true;
    p.points += pts;
    saveProg(p);
  }
}
