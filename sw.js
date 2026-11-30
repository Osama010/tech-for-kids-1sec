// الخدمة اللي بتخلّي الموقع يشتغل أوفلاين.
// مهم: كل ما تعدّل في أي ملف في الموقع، غيّر الرقم هنا (v4 تبقى v5 وهكذا)
// علشان الموبايل ينزّل النسخة الجديدة.
const VERSION = "v4.1";
const CACHE = "tfk-" + VERSION;

// الملفات الأساسية اللي بتتحفظ أول ما حد يفتح الموقع
const PRECACHE = [
  "./",
  "css/about-exam.css",
  "css/base.css",
  "css/cards.css",
  "css/components.css",
  "css/install.css",
  "css/lesson-actions.css",
  "css/lesson-extra.css",
  "css/lesson.css",
  "css/match.css",
  "css/quiz.css",
  "css/theme.css",
  "css/topbar-home.css",
  "data/config.js",
  "data/lessons.js",
  "data/lessons/lesson-01.js",
  "data/lessons/lesson-02.js",
  "data/lessons/lesson-03.js",
  "data/lessons/lesson-04.js",
  "data/lessons/lesson-05.js",
  "data/lessons/lesson-06.js",
  "data/lessons/lesson-07.js",
  "data/lessons/lesson-08.js",
  "data/lessons/lesson-09.js",
  "data/lessons/lesson-10.js",
  "data/lessons/lesson-11.js",
  "data/lessons/lesson-12.js",
  "data/lessons/lesson-13.js",
  "data/lessons/lesson-14.js",
  "data/lessons/lesson-15.js",
  "data/lessons/lesson-16.js",
  "data/lessons/lesson-17.js",
  "data/lessons/lesson-18.js",
  "data/lessons/lesson-19.js",
  "data/lessons/lesson-20.js",
  "data/lessons/lesson-21.js",
  "data/lessons/lesson-22.js",
  "data/lessons/lesson-23.js",
  "data/lessons/lesson-24.js",
  "data/lessons/lesson-25.js",
  "data/lessons/lesson-26.js",
  "data/lessons/lesson-27.js",
  "data/lessons/lesson-28.js",
  "data/lessons/lesson-29.js",
  "data/lessons/lesson-30.js",
  "data/lessons/lesson-31.js",
  "data/lessons/lesson-32.js",
  "data/lessons/lesson-33.js",
  "data/lessons/lesson-34.js",
  "data/lessons/lesson-35.js",
  "data/lessons/lesson-36.js",
  "data/lessons/lesson-37.js",
  "data/lessons/lesson-38.js",
  "data/lessons/lesson-39.js",
  "data/lessons/lesson-40.js",
  "data/lessons/lesson-41.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "js/core/dom.js",
  "js/core/pwa.js",
  "js/core/router.js",
  "js/core/theme.js",
  "js/domain/progress.js",
  "js/domain/streak.js",
  "js/main.js",
  "js/ui/components.js",
  "js/ui/exam.js",
  "js/ui/flashcards.js",
  "js/ui/home.js",
  "js/ui/lesson-soon.js",
  "js/ui/lesson.js",
  "js/ui/matching.js",
  "js/ui/quiz.js",
  "js/ui/solved.js",
  "js/ui/summary-viewer.js",
  "js/ui/topbar.js",
  "js/ui/video.js",
  "manifest.webmanifest",
  "photos/1Ru7ISQRzZ8.jpg",
  "photos/41Qr5lqMeZc.jpg",
  "photos/7tNE-h_ogTY.jpg",
  "photos/8GyJxNPPgEs.jpg",
  "photos/9ZAoNOuWL14.jpg",
  "photos/AteFDuaDdXQ.jpg",
  "photos/EHeFHcj7uzk.jpg",
  "photos/EY0xpvZH_ps.jpg",
  "photos/F7_d3QuhLWA.jpg",
  "photos/FaSHOJoSeFU.jpg",
  "photos/Gj7IiwK9TlM.jpg",
  "photos/Jpf5FbVndqc.jpg",
  "photos/K1KH-Xjx_7M.jpg",
  "photos/Lc06CmrSfvA.jpg",
  "photos/NdkC7H6hP-8.jpg",
  "photos/PBxEaH0HB2I.jpg",
  "photos/UmWdlhwApVQ.jpg",
  "photos/UnEw5e9xYNc.jpg",
  "photos/WimOdNo8ulQ.jpg",
  "photos/ZZ1yLHETZsE.jpg",
  "photos/azhs2JQg6h0.jpg",
  "photos/cfuAmRsbT0w.jpg",
  "photos/d4_9xYTf8pw.jpg",
  "photos/f1ae6Gi1iq0.jpg",
  "photos/lesson10.jpg",
  "photos/lesson11.jpg",
  "photos/lesson12.jpg",
  "photos/lesson13.jpg",
  "photos/lesson14.jpg",
  "photos/lesson4.jpg",
  "photos/lesson5.jpg",
  "photos/lesson6.jpg",
  "photos/lesson7.jpg",
  "photos/lesson8.jpg",
  "photos/lesson9.jpg",
  "photos/osama.jpg",
  "photos/qr-site.png",
  "photos/rN6YzcJkDMc.jpg",
  "photos/uE5psdPmNsA.jpg",
  "photos/va9qK5Rv8RQ.jpg",
  "photos/wrhpDXHTgx8.jpg",
  "photos/wtwQZcTfqbI.jpg",
  "photos/yD6rXSJ1LiQ.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("tfk-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// الملفات بتتفتح من الحفظ فورًا، وفي الخلفية بتتحدّث من النت.
// الفيديوهات (يوتيوب) بتحتاج نت دايمًا.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: sameOrigin });
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (cached) { e.waitUntil(net); return cached; }
      const res = await net;
      if (res) return res;
      if (req.mode === "navigate") return (await cache.match("index.html")) || Response.error();
      return Response.error();
    })
  );
});
