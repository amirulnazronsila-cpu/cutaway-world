/* Cutaway World: works without internet. Each file is stored under its own fingerprint, so an update downloads only what has changed. */
'use strict';
const FILES = {"app.js": "0deb7da259", "dist/baths.js": "ddc7afb866", "dist/brooklyn.js": "20e32af84c", "dist/castle.js": "3bb8645be0", "dist/cathedral.js": "d97b7c96c4", "dist/colosseum.js": "6eafc8968d", "dist/eiffel.js": "ad1cf9e5f4", "dist/gardens.js": "5bf0b14ea5", "dist/globe.js": "c2c3b302f2", "dist/greatbritain.js": "fcc3237db5", "dist/himeji.js": "7bf0f79171", "dist/kaifeng.js": "c2d39434ca", "dist/klcc.js": "c9446e0dc2", "dist/ledang.js": "4d9947c2f5", "dist/melaka.js": "b635f3cee1", "dist/parliament.js": "5da935e45c", "dist/printhouse.js": "908068a24f", "dist/pyramid.js": "4ac7062977", "dist/ranikivav.js": "799b002e21", "dist/rocket.js": "65c5957527", "dist/tower.js": "01027084cb", "dist/towerbridge.js": "ba446ad441", "dist/underground.js": "f00febfda9", "dist/victory.js": "17facb48ad", "dist/whitehouse.js": "a2293fb64e", "engine.js": "7a7abbcdea", "fonts/fonts.css": "8b0debc164", "fonts/ibm-plex-mono-latin-400-normal.woff2": "ac5ee02bf5", "fonts/ibm-plex-mono-latin-500-normal.woff2": "508790632d", "fonts/im-fell-english-latin-400-italic.woff2": "a50b0f7926", "fonts/im-fell-english-latin-400-normal.woff2": "967e40d3a7", "fonts/im-fell-english-sc-latin-400-normal.woff2": "24a39d95cd", "fonts/patrick-hand-latin-400-normal.woff2": "2fed351466", "fonts/patrick-hand-latin-ext-400-normal.woff2": "87487c8f55", "i18n/i18n.js": "4f3c9525b1", "i18n/ms/baths.js": "d497ff8a27", "i18n/ms/brooklyn.js": "bf43827988", "i18n/ms/castle.js": "ecb32d390b", "i18n/ms/cathedral.js": "3edf2d99e6", "i18n/ms/colosseum.js": "d0694045be", "i18n/ms/eiffel.js": "11a7764e3e", "i18n/ms/gardens.js": "cfe42c6aa9", "i18n/ms/globe.js": "60c11544a5", "i18n/ms/greatbritain.js": "e14fa86cb4", "i18n/ms/himeji.js": "b415cf5527", "i18n/ms/kaifeng.js": "43d4e0e46c", "i18n/ms/klcc.js": "8f9b11ab7e", "i18n/ms/ledang.js": "081cf90488", "i18n/ms/melaka.js": "e6a7a9b8b0", "i18n/ms/parliament.js": "b220885dc3", "i18n/ms/printhouse.js": "cbd3443fa4", "i18n/ms/pyramid.js": "d451e24086", "i18n/ms/ranikivav.js": "8a0e23855f", "i18n/ms/rocket.js": "1763134b0e", "i18n/ms/tower.js": "e9ba5cbaae", "i18n/ms/towerbridge.js": "c32876a1a4", "i18n/ms/underground.js": "6e1da38ef0", "i18n/ms/victory.js": "62fbfe89f6", "i18n/ms/whitehouse.js": "74c679b18d", "icons/apple-touch-icon.png": "1355d4225c", "icons/favicon-48.png": "67932d2368", "icons/icon-192.png": "21065913d4", "icons/icon-512.png": "240db5a5df", "icons/maskable-512.png": "b6d70bc923", "index.html": "b50cbdd1c5", "manifest.webmanifest": "3ca0f48654", "play/atlas.js": "b41aa5ed0f", "play/colour.js": "029f0cb741", "play/comfort.js": "0ddb38cf02", "play/daytime.js": "ad7b46b05d", "play/find.js": "3420752f4f", "play/game.js": "129304518d", "play/prizes.js": "aac63811d1", "play/quiz.js": "1b4ef8762d", "play/quizdata.js": "af0ca46cef", "play/scapes.js": "1e7473dce3", "play/sound.js": "3b2468c931", "play/story.js": "16e2dd6ad8", "play/storydata.js": "e366869ace", "play/version.js": "ac11430ede", "play/words.js": "2dfa8740b6", "play/worldmap.js": "196b4acec5", "scenes/manifest.js": "d971abbcdd", "thumbs/baths.jpg": "7aacee462c", "thumbs/brooklyn.jpg": "a19290db0e", "thumbs/castle.jpg": "54ac7b2695", "thumbs/cathedral.jpg": "d01d633a5c", "thumbs/colosseum.jpg": "14ef948275", "thumbs/door-map.jpg": "92afcd26e9", "thumbs/door-time.jpg": "5088dc4fb0", "thumbs/eiffel.jpg": "7191f50fff", "thumbs/gardens.jpg": "d8cc43fca8", "thumbs/globe.jpg": "2eba43d67d", "thumbs/greatbritain.jpg": "ec9918cf23", "thumbs/himeji.jpg": "44c364bedf", "thumbs/kaifeng.jpg": "ccb0a8c268", "thumbs/klcc.jpg": "dec39e3a06", "thumbs/ledang.jpg": "e3151db832", "thumbs/melaka.jpg": "78708f67a6", "thumbs/parliament.jpg": "a5b2bb1c94", "thumbs/printhouse.jpg": "6aa083d57b", "thumbs/pyramid.jpg": "479c095ac1", "thumbs/ranikivav.jpg": "c4e27f5fce", "thumbs/rocket.jpg": "5f45bd086a", "thumbs/tower.jpg": "4f80addd25", "thumbs/towerbridge.jpg": "22f0c9e85f", "thumbs/underground.jpg": "9ab4993542", "thumbs/victory.jpg": "9144fe39bf", "thumbs/whitehouse.jpg": "0a4cb91242"};
const SHELL = ["app.js", "engine.js", "fonts/fonts.css", "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/im-fell-english-latin-400-italic.woff2", "fonts/im-fell-english-latin-400-normal.woff2", "fonts/im-fell-english-sc-latin-400-normal.woff2", "fonts/patrick-hand-latin-400-normal.woff2", "fonts/patrick-hand-latin-ext-400-normal.woff2", "i18n/i18n.js", "icons/icon-192.png", "index.html", "manifest.webmanifest", "play/atlas.js", "play/colour.js", "play/comfort.js", "play/daytime.js", "play/find.js", "play/game.js", "play/prizes.js", "play/quiz.js", "play/quizdata.js", "play/scapes.js", "play/sound.js", "play/story.js", "play/storydata.js", "play/version.js", "play/words.js", "scenes/manifest.js"];
const CACHE = 'cutaway-world', ROOT = self.registration.scope;
const key = f => ROOT + f + '?h=' + FILES[f];
async function get(f) { /* one file into the store, unless it is there already */
  const c = await caches.open(CACHE); if (await c.match(key(f))) return;
  const r = await fetch(ROOT + f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status); await c.put(key(f), r);
}
async function tell(done, all) { for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage({ bd: 'progress', done, all }); }
let filling = null;
function fill() { /* the scenes, a few at a time; carries on next time if the connection drops */
  if (filling) return filling;
  filling = (async () => {
    const c = await caches.open(CACHE), all = Object.keys(FILES), todo = []; for (const f of all) if (!(await c.match(key(f)))) todo.push(f);
    let done = all.length - todo.length; await tell(done, all.length);
    const work = async () => { while (todo.length) { const f = todo.shift(); try { await get(f); done++; await tell(done, all.length); } catch (e) {} } };
    await Promise.all([work(), work(), work()]);
  })().finally(() => { filling = null; }); return filling;
}
self.addEventListener('install', e => e.waitUntil(Promise.all(SHELL.map(get))));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data && e.data.bd === 'fill') e.waitUntil(fill()); if (e.data && e.data.bd === 'go') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(ROOT)) return;
  const f = decodeURIComponent(u.href.slice(ROOT.length).replace(/[?#].*$/, '')) || 'index.html'; if (!FILES[f]) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(key(f)); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) { const copy = r.clone(); e.waitUntil(c.put(key(f), copy)); } return r;
  })());
});
