// قايمة الدروس. LESSONS = بيانات البطاقات الخفيفة لكل الدروس (من catalog.js).
// محتوى الدرس الكامل (بطاقات، ألعاب، كويز) بيتحمل لوحده لما تفتح صفحة الدرس عن طريق loadLesson.
// درس جديد: اعمل ملف lessons/lesson-XX.js وضيف بياناته في catalog.js.
import { CATALOG } from "./catalog.js";

export const LESSONS = CATALOG;

const cache = {};
export async function loadLesson(slug) {
  if (cache[slug]) return cache[slug];
  const meta = CATALOG.find((l) => l.slug === slug);
  if (!meta) return null;
  if (meta.soon) return meta;
  try {
    const mod = await import(`./lessons/lesson-${slug}.js`);
    const full = Object.assign({}, meta, mod.default);
    cache[slug] = full;
    return full;
  } catch (e) {
    return meta;
  }
}
