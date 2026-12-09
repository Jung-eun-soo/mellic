/* MELLIC 오프라인 저장 (자동 생성 — tools/make_sw.py). 처음 한 번 열 때 전시에 필요한 파일을 모두 기기에 저장하고,
   이후에는 인터넷 없이 기기에 저장된 파일로 실행한다. 파일이 바뀌면 VERSION이 바뀌어 새로 저장된다. */
const VERSION = 'aed21c84f2';
const CACHE = 'mellic-' + VERSION;
const FILES = ["./", "assets/archive-01.jpg", "assets/archive-02.jpg", "assets/archive-03.jpg", "assets/archive-04.jpg", "assets/archive-05.jpg", "assets/archive-06.jpg", "assets/archive-07.jpg", "assets/archive-08.jpg", "assets/carousel-01.jpg", "assets/carousel-02.jpg", "assets/carousel-03.jpg", "assets/carousel-04.jpg", "assets/core-shell.png", "assets/day-1-1.jpg", "assets/day-1-2.jpg", "assets/day-1-3.jpg", "assets/day-1-4.jpg", "assets/day-1-5.jpg", "assets/day-2-1.jpg", "assets/day-2-2.jpg", "assets/day-2-3.jpg", "assets/day-2-4.jpg", "assets/day-2-5.jpg", "assets/day-3-1.jpg", "assets/day-3-2.jpg", "assets/day-3-3.jpg", "assets/day-3-4.jpg", "assets/day-3-5.jpg", "assets/day-4-1.jpg", "assets/day-4-2.jpg", "assets/day-4-3.jpg", "assets/day-4-4.jpg", "assets/day-4-5.jpg", "assets/dessert-center.png", "assets/dessert-left.png", "assets/dessert-right.png", "assets/done-cube-poster.jpg", "assets/intro-02.jpg", "assets/loading-poster-tumble.jpg", "assets/loading-poster.jpg", "assets/logo-black.png", "assets/mellic-logo.svg", "assets/memory-photo.jpg", "assets/mt-1.jpg", "assets/mt-2.jpg", "assets/mt-3.jpg", "assets/mt-4.jpg", "assets/photo-1.jpg", "assets/preview-center.png", "assets/profile-01.jpg", "assets/profile-02.jpg", "assets/profile-03.jpg", "assets/profile-04.jpg", "assets/profile-04.png", "assets/profile-thumb-01.jpg", "assets/profile-thumb-02.jpg", "assets/profile-thumb-03.jpg", "assets/section-center.png", "assets/start-pile-poster.jpg", "assets/start-poster.jpg", "assets/story-01.jpg", "assets/story-02.jpg", "assets/story-03.jpg", "assets/story-04.jpg", "fonts/Pretendard-Medium.subset.woff2", "fonts/Pretendard-Regular.subset.woff2", "fonts/Pretendard-SemiBold.subset.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/printer-36390.js", "manifest.webmanifest", "media/button-flame.mp4", "media/done-cube.mp4", "media/loading-loop.mp4", "media/loading-pile.mp4", "media/loading-tumble.mp4", "media/start-loop.mp4", "media/start-pile.mp4", "tt/d1a-after/000.webp", "tt/d1a-after/071.webp", "tt/d1a/000.webp", "tt/d1a/071.webp", "tt/d1b-after/000.webp", "tt/d1b-after/071.webp", "tt/d1b/000.webp", "tt/d1b/071.webp", "tt/d1c/000.webp", "tt/d1c/071.webp", "tt/d2a/000.webp", "tt/d2a/071.webp", "tt/d2b/000.webp", "tt/d2b/071.webp", "tt/d2c/000.webp", "tt/d2c/071.webp", "tt/d3a/000.webp", "tt/d3a/071.webp", "tt/d3b/000.webp", "tt/d3b/071.webp", "tt/d3c/000.webp", "tt/d3c/071.webp", "tt/d4a/000.webp", "tt/d4a/071.webp", "tt/d4b/000.webp", "tt/d4b/071.webp", "tt/d4c/000.webp", "tt/d4c/071.webp", "tts/d1a-0.webp", "tts/d1a-1.webp", "tts/d1a-2.webp", "tts/d1a-3.webp", "tts/d1a-4.webp", "tts/d1a-5.webp", "tts/d1a-after-0.webp", "tts/d1a-after-1.webp", "tts/d1a-after-2.webp", "tts/d1a-after-3.webp", "tts/d1a-after-4.webp", "tts/d1a-after-5.webp", "tts/d1b-0.webp", "tts/d1b-1.webp", "tts/d1b-2.webp", "tts/d1b-3.webp", "tts/d1b-4.webp", "tts/d1b-5.webp", "tts/d1b-after-0.webp", "tts/d1b-after-1.webp", "tts/d1b-after-2.webp", "tts/d1b-after-3.webp", "tts/d1b-after-4.webp", "tts/d1b-after-5.webp", "tts/d1c-0.webp", "tts/d1c-1.webp", "tts/d1c-2.webp", "tts/d1c-3.webp", "tts/d1c-4.webp", "tts/d1c-5.webp", "tts/d2a-0.webp", "tts/d2a-1.webp", "tts/d2a-2.webp", "tts/d2a-3.webp", "tts/d2a-4.webp", "tts/d2a-5.webp", "tts/d2b-0.webp", "tts/d2b-1.webp", "tts/d2b-2.webp", "tts/d2b-3.webp", "tts/d2b-4.webp", "tts/d2b-5.webp", "tts/d2c-0.webp", "tts/d2c-1.webp", "tts/d2c-2.webp", "tts/d2c-3.webp", "tts/d2c-4.webp", "tts/d2c-5.webp", "tts/d3a-0.webp", "tts/d3a-1.webp", "tts/d3a-2.webp", "tts/d3a-3.webp", "tts/d3a-4.webp", "tts/d3a-5.webp", "tts/d3a-hf-0.webp", "tts/d3a-hf-1.webp", "tts/d3a-hf-2.webp", "tts/d3a-hf-3.webp", "tts/d3a-hf-4.webp", "tts/d3a-hf-5.webp", "tts/d3b-0.webp", "tts/d3b-1.webp", "tts/d3b-2.webp", "tts/d3b-3.webp", "tts/d3b-4.webp", "tts/d3b-5.webp", "tts/d3c-0.webp", "tts/d3c-1.webp", "tts/d3c-2.webp", "tts/d3c-3.webp", "tts/d3c-4.webp", "tts/d3c-5.webp", "tts/d4a-0.webp", "tts/d4a-1.webp", "tts/d4a-2.webp", "tts/d4a-3.webp", "tts/d4a-4.webp", "tts/d4a-5.webp", "tts/d4b-0.webp", "tts/d4b-1.webp", "tts/d4b-2.webp", "tts/d4b-3.webp", "tts/d4b-4.webp", "tts/d4b-5.webp", "tts/d4c-0.webp", "tts/d4c-1.webp", "tts/d4c-2.webp", "tts/d4c-3.webp", "tts/d4c-4.webp", "tts/d4c-5.webp", "vendor/three.module.min.js"];
const TOTAL_BYTES = 25387412;

async function report(msg){ const cs = await self.clients.matchAll({includeUncontrolled:true}); cs.forEach(c=>c.postMessage(msg)); }

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    let done = 0;
    const queue = FILES.slice();
    const worker = async () => {
      while (queue.length) {
        const url = queue.shift();
        if (!(await cache.match(url))) {
          for (let t = 0; t < 3; t++) { // 실패하면 3번까지 다시 받기
            try { const r = await fetch(url, {cache:'reload'}); if (r.ok) { await cache.put(url, r); break; } } catch (_) {}
          }
        }
        done++; if (done % 5 === 0 || done === FILES.length) report({type:'mellic-cache', done, total:FILES.length});
      }
    };
    await Promise.all(Array.from({length:6}, worker));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('mellic-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    report({type:'mellic-cache', done:FILES.length, total:FILES.length, ready:true});
  })());
});

// 영상은 Safari가 일부분씩(Range) 요청하므로, 저장된 파일에서 그 부분만 잘라서 돌려준다
async function rangeResponse(req, res){
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const buf = await res.arrayBuffer(); const size = buf.byteLength;
  let start = m && m[1] ? +m[1] : 0, end = m && m[2] ? +m[2] : size - 1;
  if (m && !m[1] && m[2]) { start = size - +m[2]; end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), { status:206, statusText:'Partial Content', headers:{
    'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${size}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges':'bytes' }});
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // 첫 화면(index.html)은 인터넷이 되면 항상 최신본을 먼저 받고(3초 안에), 안 되면 저장본으로 연다
  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 3000);
        const r = await fetch(req.url.split('#')[0], {cache:'no-store', signal:ctl.signal}); clearTimeout(t);
        if (r.ok) { cache.put('./index.html', r.clone()); return r; }
      } catch (_) {}
      return (await cache.match('./index.html')) || (await cache.match(req, {ignoreSearch:true})) || Response.error();
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, {ignoreSearch:true}) || (req.mode === 'navigate' ? await cache.match('./index.html') : null);
    if (hit) return req.headers.get('range') ? rangeResponse(req, hit) : hit;
    try {
      const r = await fetch(req);
      if (r.ok && r.status === 200 && !req.headers.get('range')) cache.put(req, r.clone());
      return r;
    } catch (err) { return hit || Response.error(); }
  })());
});
