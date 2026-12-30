// Saving the whole game for offline play. Only on github.io (and the Home Screen app made from it); everywhere else can is false.
// The page does the downloading, because a phone stops service workers early. sw.js then serves the files. Saves are never touched here.
(function (root) {
'use strict';
const can = typeof location !== 'undefined' && /\.github\.io$/.test(location.hostname) && 'serviceWorker' in navigator && 'caches' in root && !!(root.crypto && crypto.subtle);
const BASE = can ? new URL('./', location.href).href : '', FLAG = 'cosmere-offline', FILES = 'cosmere-files', STATE = 'cosmere-state';
const O = { can, st: 'none', pct: 0, slow: () => false, tell: () => { } }; // st: none, saving, waiting, full, ready, updating, updated
const key = h => BASE + '__f/' + h, sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async n => { const r = await (await caches.open(STATE)).match(BASE + '__s/' + n); return r ? r.json() : null; };
const put = async (n, v) => (await caches.open(STATE)).put(BASE + '__s/' + n, new Response(JSON.stringify(v)));
const say = (st, pct) => { O.st = st; if (pct !== undefined) O.pct = pct; try { O.tell(); } catch (_) { /* the page is busy */ } };
O.flag = () => { try { return localStorage.getItem(FLAG); } catch (_) { return 'no'; } };
O.setFlag = v => { try { localStorage.setItem(FLAG, v); } catch (_) { /* private mode */ } };
O.list = async () => { const r = await fetch(BASE + 'files.json?n=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('list'); return r.json(); };
O.need = async m => { // the files of a version that are not on this phone
  const have = new Set((await (await caches.open(FILES)).keys()).map(r => r.url.split('/').pop())), seen = new Set(), out = [];
  for (const [n, f] of Object.entries(m.files)) if (!have.has(f[0]) && !seen.has(f[0])) { seen.add(f[0]); out.push([n, f[0], f[1]]); }
  return out;
};
O.size = l => l.reduce((a, f) => a + f[2], 0);
O.mb = n => n < 95e3 ? 'under 0.1 MB' : n < 9.95e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.round(n / 1e6) + ' MB';
async function one([n, h]) {
  const r = await fetch(BASE + n + '?dl=' + h, { cache: 'no-store' }); if (!r.ok) throw new Error('net');
  const b = await r.arrayBuffer(), d = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
  if (d !== h) throw new Error('changed');
  try { await (await caches.open(FILES)).put(key(h), new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Content-Length': b.byteLength } })); }
  catch (e) { throw new Error('full'); }
}
async function pull(m, st) { // fetch what is missing. Waits out a lost connection, and starts again from where it was
  const all = O.size(Object.entries(m.files).map(([, f]) => [0, 0, f[1]])), q = await O.need(m), total = O.size(q), before = st === 'saving' ? all - total : 0, sum = before + total; let done = before, stop = null, odd = 0;
  say(st, sum ? Math.floor(done / sum * 100) : 100);
  const work = async i => {
    let wait = 1000, f;
    while (!stop) {
      if (i && O.slow()) { await sleep(1500); continue; }
      if (!f && !(f = q.shift())) return;
      try { await one(f); done += f[2]; f = null; wait = 1000; if (!stop) say(st, Math.min(99, Math.floor(done / sum * 100))); }
      catch (e) {
        if (e.message === 'full') { stop = e; break; }
        if (e.message === 'changed' && ++odd > 6) { stop = e; break; }
        if (e.message !== 'changed') say('waiting');
        await Promise.race([sleep(wait), new Promise(r => addEventListener('online', r, { once: true }))]); wait = Math.min(3e4, wait * 2);
      }
    }
  };
  await Promise.all([0, 1, 2].map(work)); if (stop) throw stop;
  if ((await O.need(m)).length) return pull(m, st);
}
const reg = async () => { await navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE, updateViaCache: 'none' }); await navigator.serviceWorker.ready; const c = navigator.serviceWorker.controller; if (c) c.postMessage('look'); };
let busy = null;
const run = (f) => busy || (busy = f().finally(() => { busy = null; }));
O.busy = () => !!busy;
O.save = (m, quiet) => run(async () => { // the whole game, or whatever part of it is missing
  O.setFlag('yes'); try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (_) { /* not offered here */ }
  for (let i = 0; ; i++) {
    try {
      if (!m) m = await O.list();
      await pull(m, 'saving');
      if (m.v === O.version) { await put('live', m); await put('boot', 0); await reg(); say('ready', 100); if (!quiet) O.tell('ready'); } else { await put('next', m); await reg(); say('updated', 100); }
      return true;
    } catch (e) {
      if (e.message === 'full') { say('full'); return false; }
      if (i > 20) { say('none'); return false; }
      say('waiting'); m = null; await sleep(Math.min(6e4, 4000 * (i + 1)));
    }
  }
});
O.update = m => run(async () => { try { await pull(m, 'updating'); await put('next', m); await reg(); say('updated', 100); return true; } catch (e) { say(e.message === 'full' ? 'full' : 'ready'); return false; } });
O.boot = async version => { // each time the game opens
  O.version = version; if (!can || O.flag() !== 'yes') return;
  try {
    await put('boot', 0); await reg(); const l = await get('live');
    if (l && l.v === version && !(await O.need(l)).length) return say('ready', 100);
  } catch (_) { /* fetch it again below */ }
  O.save(null, true);
};
root.Off9 = O;
})(typeof window !== 'undefined' ? window : globalThis);
