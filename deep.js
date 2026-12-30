// Save the Cosmere: the four deep powers. Only rules here, nothing is drawn (deepfx.js does that), so it runs without a screen.
// Breath and the Drab, the strain on an oath, Midnight Essence, and what a shade's touch does.
(function (root) {
'use strict';
const D = typeof module !== 'undefined' ? require('./data.js') : root.Data, R = Math.random, TAU = Math.PI * 2, hyp = Math.hypot;
let E = null; // what the engine lends
const MID = 10, WTH = 7, WNX = 5; // seconds: out of your body, until the first heart withers, and between the next ones
const plain = run => !run.pro && !run.last;

// ---- Breath. Spend all of it and you are a Drab
const drab = run => plain(run) && (run.brx || 0) > 0 && !(run.breath > 0) ? 1 : 0;
const DEAR = 50; // the First Heightening: less than that won't wake a cloak
// the blow that would have ended you. Your cloak takes every Breath you hold, and stops it
function cloak(G) { const run = G.run, p = G.p; if (!plain(run) || run.drb9 || !(run.breath >= DEAR)) return false;
  const n = run.breath, t = D.tierOf(n); run.drb9 = 1; run.breath = 0; run.brx = Math.max(run.brx || 0, n); E.rebuild(G); run.hp = Math.min(E.maxHp(run), 1 + Math.min(3, t)); p.inv = 2.6; G.eb.length = 0; G.wth = null;
  for (const e of G.en) if (!e.dead && !e.under) { if (!e.boss) e.stuck = Math.max(e.stuck || 0, 2.4); else e.chill = Math.max(e.chill || 0, 3); }
  G.fx('drab9', p.x, p.y, { n }); return true; }

// ---- the oath. 0: kept. 1: strained, your spren is dim and slow. 2: broken, and it will not answer
const broke = run => (run.oth || 0) > 1 && plain(run), KEEP = 3;
function strain(G, why, n) { const run = G.run; if (!E.ord(run) || !plain(run)) return false; const was = run.oth || 0; run.oth = Math.min(2, was + (n || 1)); run.othN = 0; run.light = 0; if (run.oth > 1) { G.plate = 0; G.plateT = 25; } if (G.S) E.rebuild(G); G.fx('oath9', G.p.x, G.p.y, { l: run.oth, was, why }); return true; }
function mend(G, all) { const run = G.run; if (!(run.oth > 0)) return false; const was = run.oth; run.oth = all ? 0 : was - 1; run.othN = 0; E.rebuild(G); G.fx('oathup', G.p.x, G.p.y, { l: run.oth, was }); return true; }
function cleared(G) { const run = G.run; if (run.oth > 0 && E.ord(run) && !G.boss && (run.othN = (run.othN || 0) + 1) >= KEEP) mend(G); }

// ---- Midnight Essence. Stand in it, and it takes your shape. You go with it. Your body does not
const sea = G => D.SECTORS[E.world(G.run)].env === 'spore' && plain(G.run);
function pool(G) { const W = G.w, H = G.h, p = G.p, home = (G.run.room.kind || '').includes('midn'); if (!sea(G) || G.room.k !== 'fight' || !(home || R() < .7)) return;
  for (let i = 0; i < 50; i++) { const x = 70 + R() * (W - 140), y = 90 + R() * (H - 190); if (hyp(x - p.x, y - p.y) < 140 || hyp(x - W / 2, y - 60) < 90 || E.inPit(G, x, y, 40) || E.hitPillar(G, x, y, 50)) continue; G.mpl = { x, y, r: 30, k: 0, t: R() * 9 }; G.spo = (G.spo || []).filter(q => hyp(q.x - x, q.y - y) > 75); return; } }
function leave(G) { const p = G.p, m = G.mid; G.mpl = null; G.mid = { x: p.x, y: p.y, w: 1, t: 0, hc: .3, sh: 1, gd: 0, ang: p.ang, f: Math.cos(p.ang) < 0 ? -1 : 1, away: 0 }; G.decoy = null; p.dash = 0; p.trail.length = 0; if (G.nb && E.sheathe) E.sheathe(G); G.eb = G.eb.filter(b => hyp(b.x - p.x, b.y - p.y) > 150); G.fx('midin', p.x, p.y); }
// how: home (you walked back), room (nobody is left), hurt (they found your body), dry (it drank everything)
function back(G, how, who) { const p = G.p, m = G.mid, run = G.run; if (!m) return; const x = p.x, y = p.y; G.mid = null; if (G.decoy && G.decoy.body) G.decoy = null; p.x = m.x; p.y = m.y; p.vx = p.vy = 0; p.dash = 0; p.trail.length = 0; p.inv = how === 'hurt' ? 0 : Math.max(p.inv || 0, .9); G.fx('midout', m.x, m.y, { x, y, how });
  if (how === 'hurt') E.ouch(G, who || 'midn'); else if (how === 'dry') { G.prch = 4; if (run.hp > 1) { run.hp--; run.by = 'midn'; G.hurtN = (G.hurtN || 0) + 1; } } }
function midnight(G, dt) { const p = G.p, m = G.mid, q = G.mpl;
  if (G.prch > 0) G.prch -= dt;
  if (!m) { if (!q || G.state !== 'play') return; q.t += dt; const near = hyp(p.x - q.x, p.y - q.y) < q.r + 4 && !(p.dash > 0) && !(p.air > 0) && !(p.under > 0), still = hyp(p.vx || 0, p.vy || 0) < 26; if (near && !q.in) { q.in = 1; G.fx('midtip', q.x, q.y); } if (!near) q.in = 0; const was = q.k; q.k = Math.max(0, Math.min(1, q.k + (near && still ? dt / .85 : -dt * 1.6))); if (!(was > 0) && q.k > 0) G.fx('midrise', q.x, q.y); if (q.k >= 1) leave(G); return; }
  if (G.state !== 'play') return back(G, 'room'); m.t += dt; m.w -= dt / MID; p.cool = Math.max(p.cool || 0, .2); G.wth = null;
  if (!G.decoy || !G.decoy.body) G.decoy = { x: m.x, y: m.y, t: 9, body: 1 }; G.decoy.t = 9;
  // it fights with its hands
  if ((m.hc -= dt) <= 0) { let b = null, d = 1e9; for (const e of G.en) if (E.solid(e)) { const l = hyp(e.x - p.x, e.y - p.y) - e.r; if (l < d) { d = l; b = e; } } if (b && d < 58) { m.hc = .27; m.n = (m.n || 0) + 1; m.ca = Math.atan2(b.y - p.y, b.x - p.x); p.ang = m.ca; m.ct = 0; G.fx('midclaw', b.x, b.y, { a: m.ca, n: m.n, e: b }); for (const e of G.en.slice()) if (E.solid(e) && hyp(e.x - p.x, e.y - p.y) - e.r < 62 && Math.cos(Math.atan2(e.y - p.y, e.x - p.x) - m.ca) > .3) E.hurt(G, e, E.base(G) * (e.boss ? 2.4 : 3), 'mid'); if (G.mid !== m || G.state !== 'play') return; } }
  if (m.ct !== undefined) m.ct += dt;
  // your body can't do anything about anything
  if (m.gd > 0) m.gd -= dt; const found = w => { if (m.gd > 0) return false; if (m.sh) { m.sh = 0; m.gd = 1.3; m.w = Math.max(.05, m.w - .12); G.fx('midheld', m.x, m.y); return false; } back(G, 'hurt', w); return true; }; // the threads round it stop one blow, and it costs water
  if (m.t > 1.2) { for (let i = G.eb.length - 1; i >= 0; i--) { const b = G.eb[i]; if (b && hyp(b.x - m.x, b.y - m.y) < 13 + (b.r || 5)) { G.eb.splice(i, 1); if (found(b.by || 'midn')) return; } } for (const e of G.en) if (E.solid(e) && !(e.born > 0) && !(e.stuck > 0) && hyp(e.x - m.x, e.y - m.y) < e.r + 9 && found(e.boss ? e.b : e.s || e.k)) return; }
  const l = hyp(p.x - m.x, p.y - m.y); if (l > 70) m.away = 1; if (m.away && l < 30) return back(G, 'home');
  if (m.w < .3 && !m.wn) { m.wn = 1; G.fx('midlow', p.x, p.y); } if (m.w <= 0) back(G, 'dry'); }

// ---- the shades. Their touch does not cut. It withers, and only silver stops it
const rings = G => (G.sil || []).length > 0;
function touch(G) { const p = G.p; if (!plain(G.run) || !rings(G) || G.state !== 'play' || p.inv > 0 || p.air > 0) return false; p.inv = 1; if (G.wth) G.wth.t += 1.5; else G.wth = { t: 0, l: WTH, n: 0, a: 0 }; G.fx('wither9', p.x, p.y, { n: G.wth.n }); return true; }
function cure(G) { if (!G.wth) return; G.wth = null; G.fx('cure9', G.p.x, G.p.y); }
function wither(G, dt) { const w = G.wth, p = G.p; if (!w) return; if (G.state !== 'play') return cure(G); w.a += dt; for (const c of G.sil || []) if (hyp(p.x - c.x, p.y - c.y) < c.r + 4) return cure(G); if (G.run.silver && w.a > 3.5) return cure(G);
  if ((w.t += dt) >= w.l) { w.t = 0; w.l = WNX; w.n++; p.inv = 0; w.go = 1; E.ouch(G, 'ghost'); } }

function tick(G, dt) { const run = G.run; if (!plain(run)) return; if (run.breath > (run.brx || 0)) run.brx = run.breath;
  if (!G.dp9 && G.state === 'play') { G.dp9 = 1; pool(G); } midnight(G, dt); wither(G, dt); const d = drab(run); if (G.drb !== d) { if (G.drb !== undefined) G.fx(d ? 'drabon' : 'draboff', G.p.x, G.p.y); G.drb = d; } }
const speed = G => (G.mid ? 1.3 : 1) * (G.prch > 0 ? .72 : 1) * (G.wth ? .93 : 1);
root.Deep = { bind: e => { E = e; }, tick, drab, cloak, strain, mend, cleared, broke, touch, speed, back, MID, KEEP, DEAR, put: pool, leave };
if (typeof module !== 'undefined') module.exports = root.Deep;
})(typeof window !== 'undefined' ? window : globalThis);
