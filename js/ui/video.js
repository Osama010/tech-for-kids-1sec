// مشغل الفيديو
import { esc } from "../core/dom.js";

export function videoEmbed(l) {
  const m = (l.video || "").match(/(?:[?&]v=|youtu\.be\/|embed\/)([\w-]{11})/);
  if (!m) return `<img class="watch-photo" src="${l.photo}" alt="${esc(l.photoAlt)}">`;
  return `<div class="vwrap"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?rel=0" title="${esc(l.photoAlt)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
}

/* ---------- درس فيديو فقط (التفاعلي قريبا) ---------- */
