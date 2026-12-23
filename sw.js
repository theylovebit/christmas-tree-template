/* Lets the site open with bad or no internet after the first visit.
   Pages, styles and scripts: newest from the internet, saved copy if that fails or takes over 4 seconds.
   Pictures and fonts: saved copy first, because they never change.
   Spotify and other websites are left alone. */
// Change this number after you replace a picture, so visitors get the new one.
const CACHE = 'christmas-1';
const FILES = [
  "./",
  "apple-touch-icon.png",
  "css/style.css",
  "fonts/caveat-latin-500-normal.woff2",
  "fonts/caveat-latin-700-normal.woff2",
  "fonts/caveat-latin-ext-500-normal.woff2",
  "fonts/caveat-latin-ext-700-normal.woff2",
  "icon-192.png",
  "index.html",
  "js/ambience.js",
  "js/art.js",
  "js/bunnies.js",
  "js/content.js",
  "js/core.js",
  "js/coupons.js",
  "js/game-bears.js",
  "js/game-cake.js",
  "js/game-chocolate.js",
  "js/game-cola.js",
  "js/game-kit.js",
  "js/game-merge.js",
  "js/intro.js",
  "js/land-data.js",
  "js/letter.js",
  "js/main.js",
  "js/moon.js",
  "js/navigation.js",
  "js/open-when.js",
  "js/places.js",
  "js/scene.js",
  "js/secrets.js",
  "js/shop.js",
  "js/snack-box.js",
  "js/songs.js",
  "js/sounds.js",
  "js/watchlist.js",
  "manifest.webmanifest",
  "ornaments/acorn.svg",
  "ornaments/bauble-dots.svg",
  "ornaments/bauble-stripes.svg",
  "ornaments/bauble-zigzag.svg",
  "ornaments/bell.svg",
  "ornaments/candle.svg",
  "ornaments/candy-cane.svg",
  "ornaments/cocoa.svg",
  "ornaments/cookie.svg",
  "ornaments/drum.svg",
  "ornaments/gift.svg",
  "ornaments/gingerbread.svg",
  "ornaments/holly.svg",
  "ornaments/icicle.svg",
  "ornaments/lantern.svg",
  "ornaments/mitten.svg",
  "ornaments/pinecone.svg",
  "ornaments/robin.svg",
  "ornaments/santa-hat.svg",
  "ornaments/sleigh.svg",
  "ornaments/snowflake.svg",
  "ornaments/snowman.svg",
  "ornaments/star.svg",
  "ornaments/stocking.svg",
  "ornaments/train.svg",
  "ornaments/tree.svg",
  "ornaments/wreath.svg",
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(c => Promise.allSettled(FILES.map(f => c.add(f)))) // a missing file does not stop the rest
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function newestFirst(req) {
  const cache = await caches.open(CACHE);
  const saved = () => cache.match(req, { ignoreSearch: true });
  const net = fetch(req).then(res => {
    if (res.ok) cache.put(req.url.split('?')[0], res.clone());
    return res;
  });
  try {
    const slow = new Promise(r => setTimeout(r, 4000)).then(saved);
    return (await Promise.race([net, slow])) || (await net);
  } catch (err) {
    return (await saved()) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\.(webp|png|jpg|svg|woff2)$/.test(url.pathname))
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
  else e.respondWith(newestFirst(e.request));
});
