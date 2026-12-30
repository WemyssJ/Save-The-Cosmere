// Offline play, github.io only. Files are kept by what is in them (their hash), and one list says which files make up the version in use.
// The list changes only when the game is opened, and only to a version that is here in full, so two versions never mix.
'use strict';
const BASE = new URL('./', self.location.href), FILES = 'cosmere-files', STATE = 'cosmere-state';
const key = h => BASE.href + '__f/' + h, skey = n => BASE.href + '__s/' + n;
let live; // undefined: not read yet. null: nothing saved, use the network
const get = async n => { const r = await (await caches.open(STATE)).match(skey(n)); return r ? r.json() : null; };
const put = async (n, v) => (await caches.open(STATE)).put(skey(n), new Response(JSON.stringify(v)));
const drop = async n => (await caches.open(STATE)).delete(skey(n));
const hashes = m => new Set(Object.values(m.files).map(f => f[0]));
async function whole(m, core) {
  const c = new Set((await (await caches.open(FILES)).keys()).map(r => r.url.split('/').pop()));
  return Object.entries(m.files).every(([n, f]) => core && !/\.(js|html)$/.test(n) || c.has(f[0]));
}
async function online(ms) { // the front page from the site itself
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(BASE.href + 'index.html?n=' + Date.now(), { cache: 'no-store', signal: c.signal }); return r.ok ? r : null; } catch (_) { return null; } finally { clearTimeout(t); }
}
async function start(req) {
  try {
    const next = await get('next');
    if (next) {
      if (await whole(next)) { await put('live', next); const keep = hashes(next), c = await caches.open(FILES); for (const r of await c.keys()) if (!keep.has(r.url.split('/').pop())) await c.delete(r); await put('boot', 0); }
      await drop('next');
    }
    live = await get('live');
    if (live) {
      const n = (await get('boot')) || 0;
      if (n >= 2) { const r = await online(5000); if (r) { live = null; await drop('live'); await put('boot', 0); return r; } } // opened twice and never got going: use the site's copy
      if (await whole(live, true)) { await put('boot', n + 1); const r = await (await caches.open(FILES)).match(key(live.files['index.html'][0])); if (r) return r; }
      live = null; await drop('live');
    }
  } catch (_) { live = null; }
  return fetch(req);
}
async function file(req, name) {
  try {
    if (live === undefined) live = await get('live');
    const f = live && live.files[name], r = f && await (await caches.open(FILES)).match(key(f[0]));
    if (r) return r;
  } catch (_) { /* fall through to the network */ }
  return fetch(req);
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data === 'look') live = undefined; });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(BASE.href) || u.searchParams.has('n') || u.searchParams.has('dl')) return;
  const name = decodeURIComponent(u.pathname.slice(BASE.pathname.length)) || 'index.html';
  e.respondWith(r.mode === 'navigate' && name === 'index.html' ? start(r) : file(r, name));
});
