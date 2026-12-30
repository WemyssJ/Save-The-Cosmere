// What a hit leaves behind. The floor, the walls and the pillars each answer in their own way:
// stone cracks, wood splinters, earth is dug up, grass is flattened, water ripples and beads scatter.
// main.js calls these; nothing here changes the rules of a fight.
const Marks = (() => {
  'use strict';
  const TAU = Math.PI * 2, R = Math.random, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), SQ = .74;
  // t: how the floor breaks. c: chips. d: dust. w: what the walls and pillars are made of. u: planks run up and down
  const stone = (c, d, w) => ({ t: 'stone', c, d, w: w || 'stone' }), wood = (c, d, u) => ({ t: 'wood', c, d, w: 'wood', u });
  const SURF = {
    luthadel: stone(['#6a6a78', '#4c4c5a', '#8a8a94'], '#8a8890'), kredik: stone(['#3c3a42', '#55525c', '#2a282e'], '#6a666e'),
    pits: { t: 'wet', c: ['#5a6468', '#3e484c', '#78848a'], d: '#8a9aa0', w: 'stone' }, plains: stone(['#8a7c6c', '#6a5e52', '#a4968a'], '#a89a86'),
    urith: stone(['#a4705a', '#8a7a78', '#c09a80'], '#b89a86'), khol: stone(['#b4a68c', '#8c8070', '#d0c4aa'], '#c0b498'),
    ttelir: stone(['#b08a88', '#6a9a94', '#c0a464'], '#b8a89a'), docks: wood(['#a8927a', '#7a6654', '#c8b49a'], '#a89880'),
    crypt: stone(['#7a8078', '#586058', '#9aa098'], '#90968c'), elendel: stone(['#a06a4a', '#8a7a5a', '#b88a64'], '#a8886a'),
    roughs: { t: 'earth', c: ['#9a5a3a', '#7a4630', '#b87a54'], d: '#b87e58', w: 'wood' }, bilm: stone(['#6a7680', '#525e68', '#94a0a8'], '#8a949c'),
    shadesmar: stone(['#5a4a78', '#40345a', '#8a78aa'], '#7a6c98'), ire: stone(['#6a86b0', '#4a6490', '#a4bcd8'], '#90a4c4'),
    wall: stone(['#d8d8dc', '#b4b6bc', '#f0f0f0'], '#d4d6dc'), sea: { t: 'gravel', c: ['#6a5ab0', '#4a8ac0', '#a060a8', '#7a8088'], d: '#7a7890', w: 'stone' },
    celeb: wood(['#7a5a3e', '#54402e', '#a07c58'], '#8a7460'), integ: stone(['#d0dce0', '#a8b8c0', '#f0f8f8'], '#d0dce0'),
    forest: { t: 'earth', c: ['#5a4632', '#6a5a2e', '#3e3226', '#7a8a3e'], d: '#6a5a44', w: 'wood' }, home9: { t: 'grass', c: ['#5a7a3a', '#4a3a28', '#7a9a4a'], d: '#6a6a48', w: 'wood' },
    spore: wood(['#8a7a62', '#62584a', '#b0a084'], '#948670', 1), crim: wood(['#a8704c', '#7a4a32', '#c89870'], '#a0785c'), midn9: wood(['#3a3634', '#262424', '#5a5450'], '#5a5654')
  };
  let H = null, old = [], live = [], bits = [], wall = [], key = '', S = SURF.luthadel, rm = null, tmp = null, nCut = 0;
  const host = h => { H = h; };
  // a new room starts clean
  function sync() { const q = H.room(); if (q !== rm) { rm = q; old = []; live = []; bits = []; wall = []; nCut = 0; moved.clear(); } const k = H.key(); if (k !== key) { key = k; S = SURF[k] || SURF.luthadel; } }
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w)); c.height = Math.max(2, Math.ceil(h)); return c; };
  const inPit = (x, y) => (rm.pits || []).some(q => x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]);
  // new marks go in under the bodies that already lie there
  function under(draw) {
    const g = H.layer(); g.save(); g.beginPath(); g.rect(0, 0, rm.w, rm.h); for (const q of rm.pits || []) g.rect(q[0], q[1], q[2], q[3]); g.clip('evenodd');
    g.globalCompositeOperation = 'destination-over'; g.imageSmoothingQuality = 'high'; draw(g); g.restore();
  }
  // ---- small paintings, made once
  const pics = {};
  const pic = (n, w, h, f) => pics[n] || (pics[n] = (() => { const c = mk(w * 1.5, h * 1.5), g = c.getContext('2d'); g.scale(1.5, 1.5); g.translate(w / 2, h / 2); g.lineCap = g.lineJoin = 'round'; f(g); c.uw = w; c.uh = h; return c; })());
  const put = (g, c, x, y, s, a, sy) => { g.save(); g.translate(x, y); if (a) g.rotate(a); g.scale(s, s * (sy || 1)); g.drawImage(c, -c.uw / 2, -c.uh / 2, c.uw, c.uh); g.restore(); };
  const blob = (g, r, n, j) => { g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU, d = r * (1 - j + R() * j * 2); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); };
  const scorch = v => pic('sc' + v, 200, 200, g => {
    for (let i = 0; i < 70; i++) { const a = R() * TAU, d = Math.pow(R(), .7) * 74, s = 9 + R() * 20 * (1 - d / 110); g.save(); g.translate(Math.cos(a) * d, Math.sin(a) * d); g.rotate(a); g.globalAlpha = .26 * (1 - d / 105); g.fillStyle = i % 5 ? '#0c0706' : '#2c1a10'; g.scale(1.5, 1); blob(g, s, 9, .22); g.fill(); g.restore(); }
    g.strokeStyle = '#0c0706'; for (let i = 0; i < 26; i++) { const a = R() * TAU, d = 34 + R() * 26, l = 14 + R() * 24; g.globalAlpha = .2 + R() * .2; g.lineWidth = 1.5 + R() * 3; g.beginPath(); g.moveTo(Math.cos(a) * d, Math.sin(a) * d); g.lineTo(Math.cos(a + .06) * (d + l), Math.sin(a + .06) * (d + l)); g.stroke(); }
    g.fillStyle = '#8a8078'; for (let i = 0; i < 22; i++) { const a = R() * TAU, d = R() * 46; g.globalAlpha = .1 + R() * .14; g.save(); g.translate(Math.cos(a) * d, Math.sin(a) * d); blob(g, 2 + R() * 4, 6, .3); g.fill(); g.restore(); }
  });
  const fork = (g, x, y, a, l, w, n) => { g.lineWidth = w; g.beginPath(); g.moveTo(x, y); const st = 5; for (let i = 0; i < st; i++) { a += (R() - .5) * .8; x += Math.cos(a) * l / st; y += Math.sin(a) * l / st; g.lineTo(x, y); if (n > 0 && R() < .55) { g.stroke(); fork(g, x, y, a + (R() < .5 ? .7 : -.7), l * .5, w * .55, n - 1); g.lineWidth = w; g.beginPath(); g.moveTo(x, y); } } g.stroke(); };
  const burnt = v => pic('bt' + v, 200, 200, g => { for (const [c, o, al] of [['#4a3626', 4, .25], ['#0a0708', 0, .75]]) { g.strokeStyle = c; g.globalAlpha = al; for (let i = 0; i < 6; i++) fork(g, 0, 0, i / 6 * TAU + R() * .5, 66 + R() * 24, 2.6 + o, 2); } g.globalAlpha = .5; g.fillStyle = '#0a0708'; blob(g, 13, 11, .25); g.fill(); });
  const frost = v => pic('fr' + v, 200, 200, g => {
    for (let i = 0; i < 46; i++) { const a = R() * TAU, d = Math.pow(R(), .8) * 66, q = 14 + R() * 22, X = Math.cos(a) * d, Y = Math.sin(a) * d * SQ, G = g.createRadialGradient(X, Y, 0, X, Y, q); G.addColorStop(0, '#dcf2ff2c'); G.addColorStop(1, '#bfe2f400'); g.fillStyle = G; g.fillRect(X - q, Y - q, q * 2, q * 2); }
    for (let i = 0; i < 150; i++) { const a = R() * TAU, d = Math.pow(R(), .6) * 78, l = 4 + R() * 12, b = a + (R() - .5) * 1.7; g.globalAlpha = (.2 + R() * .4) * (1 - d / 100); g.strokeStyle = i % 4 ? '#e8f8ff' : '#9ccbe4'; g.lineWidth = .7 + R() * 1.5; g.beginPath(); g.moveTo(Math.cos(a) * d, Math.sin(a) * d * SQ); g.lineTo(Math.cos(a) * d + Math.cos(b) * l, Math.sin(a) * d * SQ + Math.sin(b) * l * SQ); g.stroke(); }
  });
  const chipped = (m, v) => pic('ch' + m + v, 40, 40, g => {
    g.globalAlpha = .85; if (m === 'wood') { g.rotate(Math.PI / 2 * (v % 2) + .1); for (let i = 0; i < 5; i++) { const y = (i - 2) * 2.6, l = 7 + R() * 8; g.strokeStyle = i % 2 ? '#1c120c' : '#c8a47c'; g.lineWidth = i % 2 ? 2.6 : 1.3; g.beginPath(); g.moveTo(-l, y); g.lineTo(l * .8, y + R() * 2 - 1); g.stroke(); } return; }
    g.fillStyle = '#d4ccbe'; g.globalAlpha = .24; g.save(); g.translate(.8, 1.6); blob(g, 8.6, 17, .16); g.fill(); g.restore(); g.globalAlpha = .82; g.fillStyle = '#16131a'; blob(g, 7, 13, .24); g.fill(); g.fillStyle = '#4a4650'; g.globalAlpha = .6; g.save(); g.translate(1, 2); blob(g, 3.6, 7, .3); g.fill(); g.restore();
    g.strokeStyle = '#16131a'; g.globalAlpha = .7; for (let i = 0; i < 4; i++) fork(g, 0, 0, R() * TAU, 11 + R() * 7, 1.2, 1);
  });
  // ---- the floor itself, broken: pieces of the room's own painting, moved and tipped
  function broken(x, y, r) {
    const B = H.floor(); if (!B || !B.c.width || B.c.width < 9) return; const z = H.low ? 1 : 1.6, N = Math.ceil(r * 2.7), T = Math.ceil(N * z), h = N / 2; if (!tmp) tmp = mk(T, T); if (tmp.width !== T) tmp.width = tmp.height = T;
    const g = tmp.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, T, T); g.setTransform(z, 0, 0, z, T / 2, T / 2); g.lineJoin = g.lineCap = 'round';
    const soft = S.t === 'earth' || S.t === 'grass' || S.t === 'gravel' || S.t === 'wet', P = [];
    if (S.t === 'wood') { // planks: long pieces along the grain, snapped in the middle
      const n = 5, hw = r * .82, st = hw * 2 / n; for (let i = 0; i < n; i++) { const v0 = -hw + i * st, v1 = v0 + st, L = r * (1.02 - Math.abs(i - 2) * .17) * (.85 + R() * .3), m = (R() - .5) * r * .3, j = () => (R() - .5) * 11; const A = [[-L, v0 + 2], [m - 3 + j(), v0 + 1], [m + j(), (v0 + v1) / 2], [m - 3 + j(), v1 - 1], [-L + 7, v1 - 2]], C = [[L, v0 + 2], [m + 6 + j(), v0 + 1], [m + 7 + j(), (v0 + v1) / 2], [m + 6 + j(), v1 - 1], [L - 7, v1 - 2]]; for (const q of [A, C]) P.push(q.map(([a, b]) => S.u ? [b * .9, a * SQ] : [a, b * SQ])); }
    } else { const n = clamp(Math.round(r / 7), 6, 11), a0 = R() * TAU, an = [], r1 = [], r2 = []; for (let i = 0; i < n; i++) { an.push(a0 + (i + (R() - .5) * .8) / n * TAU); r1.push(r * (.2 + R() * .34)); r2.push(r * (R() < .3 ? .5 + R() * .16 : .72 + R() * .34)); }
      const at = (i, d) => [Math.cos(an[i % n]) * d[i % n], Math.sin(an[i % n]) * d[i % n] * SQ]; const jag = (p, q, f) => [(p[0] + q[0]) / 2 + (R() - .5) * r * f, (p[1] + q[1]) / 2 + (R() - .5) * r * f * SQ], J1 = an.map((_, i) => jag(at(i, r1), at(i, r2), .16)), J2 = an.map((_, i) => jag(at(i, r2), at(i + 1, r2), .26)); for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (R() < .12 && r > 34) { P.push([at(i, r1), J1[i], jag(J1[i], J1[j], .2), J1[j], at(i + 1, r1)]); } else if (R() < .4) { P.push([at(i, r1), J1[i], J1[j], at(i + 1, r1)], [J1[i], at(i, r2), J2[i], at(i + 1, r2), J1[j]]); } else P.push([at(i, r1), J1[i], at(i, r2), J2[i], at(i + 1, r2), J1[j], at(i + 1, r1)]); if (i % 2 === 0) P.push([[0, 0], at(i, r1), at(i + 1, r1)].concat(i + 2 <= n ? [at(i + 2, r1)] : [])); } }
    const path = q => { g.beginPath(); q.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b)); g.closePath(); };
    g.fillStyle = soft ? S.t === 'grass' ? '#2a2014' : '#1c1510' : '#0b090d'; g.globalAlpha = soft ? .6 : .78; for (const q of P) { path(q); g.fill(); } g.globalAlpha = 1;
    // cracks run on past the broken part
    if (!soft && S.t !== 'wood') { g.strokeStyle = '#0b090d'; g.globalAlpha = .6; for (let i = 0; i < 7; i++) { const a = R() * TAU, d = r * .72; g.save(); g.scale(1, SQ); fork(g, Math.cos(a) * d, Math.sin(a) * d, a, r * (.3 + R() * .28), 2.2, 1); g.restore(); } g.globalAlpha = 1; }
    for (const q of P) {
      let cx = 0, cy = 0; for (const [a, b] of q) { cx += a / q.length; cy += b / q.length; } const d = Math.hypot(cx, cy) / r, push = (1 - d) * r * .06 + 1, ox = cx / (r || 1) * push * 2 + (R() - .5) * 3, oy = cy / (r || 1) * push * 2 + (R() - .5) * 3, k = soft ? .84 + R() * .08 : .9 + R() * .05, rot = (R() - .5) * (S.t === 'wood' ? .07 : .13);
      g.save(); g.translate(cx + ox, cy + oy); g.rotate(rot); g.scale(k, k); g.translate(-cx, -cy); path(q); g.save(); g.clip(); g.drawImage(B.c, (x - h + B.m) * B.k, (y - h + B.mt) * B.k, N * B.k, N * B.k, -h, -h, N, N);
      const lit = R(); g.globalAlpha = lit < .5 ? .1 + lit * .3 : (lit - .5) * .34; g.fillStyle = lit < .5 ? '#0a080c' : '#fff4e0'; g.fillRect(-h, -h, N, N); g.restore();
      g.lineWidth = 1.3; g.globalAlpha = soft ? .1 : .17; g.strokeStyle = S.t === 'wood' ? S.c[2] : '#efe8dc'; g.beginPath(); q.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b - .5)); g.stroke(); g.restore();
    }
    if (soft) for (let i = 0; i < r * .5; i++) { const a = R() * TAU, d = r * (.25 + R() * .85); g.save(); g.translate(Math.cos(a) * d, Math.sin(a) * d * SQ); g.globalAlpha = .75; g.fillStyle = '#100c0a'; g.save(); g.translate(0, 1.4); blob(g, 2 + R() * 3, 6, .3); g.fill(); g.restore(); g.fillStyle = S.c[Math.floor(R() * S.c.length)]; blob(g, 1.6 + R() * 2.6, 6, .3); g.fill(); g.restore(); }
    if (S.t === 'grass') { g.lineWidth = 1.6; for (let i = 0; i < 46; i++) { const a = R() * TAU, d = r * (.7 + R() * .4), l = 9 + R() * 11; g.strokeStyle = i % 3 ? '#7e9a4e' : '#3e5428'; g.globalAlpha = .55; g.beginPath(); g.moveTo(Math.cos(a) * d, Math.sin(a) * d * SQ); g.quadraticCurveTo(Math.cos(a) * (d + l * .6), Math.sin(a) * (d + l * .6) * SQ - 2, Math.cos(a + .1) * (d + l), Math.sin(a + .1) * (d + l) * SQ); g.stroke(); } }
    { const m = g.createRadialGradient(0, 0, 0, 0, 0, r * .8); m.addColorStop(0, '#08060a66'); m.addColorStop(1, '#08060a00'); g.save(); g.scale(1, SQ); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1; g.fillStyle = m; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
    g.globalAlpha = 1; under(q => { q.globalAlpha = .94; q.drawImage(tmp, x - h, y - h, N, N); });
  }
  // ---- chips that fly, land and stay
  function chips(x, y, n, f, up) { if (H.low || H.calm) n = Math.ceil(n / 3); for (let i = 0; i < n && bits.length < 46; i++) { const a = R() * TAU, v = (40 + R() * 120) * f; bits.push({ x, y, z: up || 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v * SQ, vz: (90 + R() * 130) * Math.min(1.3, f), a: R() * TAU, va: (R() - .5) * 14, s: 2 + R() * 3.4, w: S.t === 'wood' ? 2.4 : 1.2, c: S.c[Math.floor(R() * S.c.length)], n: 0, p: 1 + R() * 9 | 0 }); } }
  const bit = (g, q, sh) => { g.save(); g.translate(q.x, q.y - (sh ? 0 : q.z)); g.rotate(q.a); g.scale(q.w, 1); const p = q.p, s = q.s, P = () => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, d = s * (.75 + ((p * (i + 3)) % 7) / 14); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); }; g.fillStyle = q.c; P(); g.fill(); g.strokeStyle = '#0c0a0e'; g.globalAlpha *= .55; g.lineWidth = .9; g.stroke(); g.restore(); };
  const near = (k, x, y, d) => old.some(q => q[0] === k && Math.hypot(q[1] - x, (q[2] - y) / SQ) < d);
  const water = (x, y, r, soft) => { const e = H.env(), W = e === 'forest' ? '#cfe8ea' : e === 'spore' ? '' : e === 'shadesmar' || e === 'ire' || e === 'sea' ? 'bead' : ''; if (!W) return; if (soft) { ripple(x, y, r, W === 'bead' ? '#a89ad8' : W); return; } if (W === 'bead') { const c = ['#7a5ac0', '#4a8ad0', '#b060a8', '#5ab8a8']; for (let i = 0; i < 4; i++) H.spark(x, y, 4, c[i], 220, .5, 4.5); } else { H.spark(x, y, 12, W, 200, .45, 3); } ripple(x, y, r, W === 'bead' ? '#a89ad8' : W); };
  const ripple = (x, y, r, c) => { for (let i = 0; i < (H.low ? 1 : 3); i++) live.push({ k: 'rip', x, y, r: r * (1 - i * .2), c, t: -i * .13, l: .8 }); };
  function hit(kind, x, y, r, o) {
    if (!H || !rm && !H.room()) return; sync(); if (H.bare()) return; o = o || {}; x = clamp(x, 6, rm.w - 6); y = clamp(y, 6, rm.h - 6); if (inPit(x, y)) return water(x, y, r);
    if (kind === 'blunt') {
      r = clamp(r, 20, 120); jolt(x, y, .25 + r / 120, 110 + r * 2.4); const full = near('blunt', x, y, r * .62); H.smoke(x, y, Math.ceil(r / 13), r / 95, r * 1.7, S.d); if (S.t === 'wet') { ripple(x, y, r * 1.3, '#c4dce4'); H.spark(x, y, 9, '#c4dce4', 230, .4, 3); }
      chips(x, y, Math.round(r / (full ? 12 : 6)), .6 + r / 110); if (!full) { old.push(['blunt', x, y]); broken(x, y, r); }
    } else if (kind === 'fire') {
      r = clamp(r, 18, 130); jolt(x, y, .15 + r / 110, 80 + r * 2.2); if (!near('fire', x, y, r * .55)) { old.push(['fire', x, y]); under(g => { g.globalAlpha = S.t === 'wet' ? .5 : .9; put(g, scorch(R() * 3 | 0), x, y, r / 92, S.t === 'wood' ? 0 : R() * TAU, SQ); }); }
      if (S.t === 'wet') H.smoke(x, y, 5, .6, 40, '#dfe8ea'); else if (live.length < 40) live.push({ k: 'hot', x, y, r, t: 0, l: S.t === 'wood' || S.t === 'grass' ? 2.6 : 1.5, s: R() * 99 }); if (r > 50) chips(x, y, 5, .9);
    } else if (kind === 'ice') { r = clamp(r, 18, 110); const q = live.find(z => z.k === 'ice' && Math.hypot(z.x - x, z.y - y) < r * .7); if (q) { q.t = Math.min(q.t, .3); return; } if (live.length < 40) live.push({ k: 'ice', x, y, r, v: R() * 2 | 0, a: R() * TAU, t: 0, l: 8 }); }
    else if (kind === 'bolt') { r = clamp(r, 20, 110); jolt(x, y, .5, 190); if (near('bolt', x, y, r * .6)) return; old.push(['bolt', x, y]); under(g => { g.globalAlpha = .85; put(g, burnt(R() * 3 | 0), x, y, r / 80, R() * TAU, 1); }); chips(x, y, 4, .8); if (S.t === 'wet') ripple(x, y, r, '#c4dcff'); }
    else if (kind === 'cut') { // a line in the floor, from the blade
      if (nCut > 44 || S.t === 'wet') return; nCut++; const l = o.l || r, a = o.a || 0, b = o.b || 0; under(g => { g.translate(x, y); g.rotate(a); g.lineCap = 'round'; const E9 = (w, c, al, dy) => { g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.moveTo(-l / 2, dy); g.quadraticCurveTo(0, b - w + dy, l / 2, dy); g.quadraticCurveTo(0, b + w + dy, -l / 2, dy); g.fill(); }; const s = S.t === 'earth' || S.t === 'grass' || S.t === 'gravel' ? 2 : 1; E9(1.5 * s, '#0b090d', .72, 0); E9(2.4 * s, S.c[S.c.length > 2 ? 2 : 0], .6, 1.3); }); if (R() < .5) chips(x, y, 2, .5);
    }
  }
  // ---- walls and pillars: x, y is where the thing stopped. False when it stopped in the open
  function wallAt(x, y, kind, big) {
    if (!H || !H.room()) return false; sync(); if (H.bare()) return false; const W = rm.w, h = rm.h, G = H.G(); let q = null, X = x, Y = y;
    const P = G && G.pil.find(p => !p.gem && Math.hypot(p.x - x, p.y - y) < p.r + 9);
    if (P) { const a = Math.atan2(y - P.y, x - P.x); q = { P, back: Math.sin(a) < -.45, dx: Math.cos(a) * P.r * .62, dy: -12 - R() * 30 }; X = x; Y = y - 10; }
    else { if (H.open()) return false; const T = y <= 3, B = y >= h - 3, L = x <= 3, E = x >= W - 3; if (!(T || B || L || E)) return false; if ((G.doors || G.dd || []).some(d => Math.hypot(d.x - x, d.y - y) < 54)) return false; q = { x: L ? -7 : E ? W + 7 : x, y: T ? -16 - R() * 24 : B ? h + 6 : y - 6 }; X = clamp(x, 4, W - 4); Y = clamp(y, 4, h - 4); }
    const m = S.w, c = m === 'wood' ? ['#b48c64', '#6a4a30'] : S.c; H.spark(X, Y, big ? 7 : 3, c[0], 170, .3, 2.8); H.smoke(X, Y, big ? 3 : 1, big ? .34 : .2, 24, m === 'wood' ? '#9a8468' : S.d); if (R() < (big ? 1 : .4)) chips(X, Y, big ? 4 : 1, .45, 12);
    if (q.back) return true; const cx = P ? P.x + q.dx : q.x, cy = P ? P.y + q.dy : q.y; for (const w of wall) if (Math.abs(w.cx - cx) < 15 && Math.abs(w.cy - cy) < 13) { if (!w.k && kind) w.k = kind; w.s = Math.min(1.25, w.s + .06); return true; }
    if (wall.length > 44) wall.shift(); wall.push(Object.assign(q, { cx, cy, k: kind || '', m, v: R() * 4 | 0, s: big ? 1 : .62 + R() * .25, a: m === 'wood' ? 0 : R() * TAU })); return true;
  }
  const wDraw = (g, w, x, y) => { if (w.k === 'fire' || w.k === 'bolt') { g.save(); g.globalAlpha *= .8; put(g, scorch(w.v % 3), x, y, .2 * w.s, w.a); g.restore(); } if (w.k === 'ice') { g.save(); g.globalAlpha *= .8; put(g, frost(w.v % 2), x, y, .2 * w.s, w.a); g.restore(); } else put(g, chipped(w.m, w.v), x, y, w.s, w.a); };
  // ---- what stands near a hit feels it: plants sway, crates and vases hop, stone shudders and sheds dust, lamps flutter
  const BEND = new Set(['tree', 'vine', 'ropes', 'mast', 'tent', 'stall', 'crystalv']), STIFF = new Set(['house', 'bunker', 'cabin', 'gatet', 'well', 'car', 'mesa', 'mesa9', 'wallh', 'tower', 'pillarb', 'log', 'hatch', 'crystal', 'crystals', 'rocks', 'graves', 'tomb', 'boiler', 'statue']);
  const kindOf = (o, w) => w === 'pil' ? S.w === 'wood' && (key === 'forest' || key === 'home9') || H.env() === 'ttelir' ? 'bend' : 'stiff' : w === 'bld' ? BEND.has(o[0]) ? 'bend' : STIFF.has(o[0]) ? 'stiff' : 'hop' : 'hop';
  let moved = new Map(), brush = 0;
  function feel(o, k, dx, p) { const q = moved.get(o); if (q && q.t < .5 && q.p * Math.exp(-2 * q.t) > p) return false; moved.set(o, { k, t: 0, d: dx < 0 ? -1 : 1, p: Math.min(1.1, p) }); return true; }
  function jolt(x, y, p, r) {
    if (!H || !H.room()) return; sync(); const G = H.G(); if (H.bare() || !G || p < .05) return; let dust = 0; if (H.calm) p *= .35;
    const at = (o, X, Y, w) => { const d = Math.hypot(X - x, Y - y); if (d > r) return; const f = p * (1 - d / r * .85), k = kindOf(o, w); if (!feel(o, k, X - x, f) || f < .34 || dust > 5) return; if (k === 'stiff') { dust++; H.smoke(X, Y - (w === 'pil' ? 62 : 30), 1, .34, 14, S.d); if (f > .55 && bits.length < 40) bits.push({ x: X + (R() - .5) * 26, y: Y + 8, z: 58, vx: (R() - .5) * 30, vy: 6, vz: 0, a: R() * TAU, va: 6, s: 2 + R() * 2, w: 1.2, c: S.c[0], n: 0, p: 1 + R() * 9 | 0 }); } else if (k === 'bend') { dust++; H.spark(X, Y - 60, 3, key === 'forest' ? '#8a9a4a' : S.c[0], 60, .9, 3); } };
    for (const q of G.pil) if (!q.b9 && !q.gem) at(q, q.x, q.y, 'pil'); for (const b of rm.bld || []) at(b, b[1], b[2], 'bld'); for (const u of G.urns || []) at(u, u.x, u.y, 'urn'); let n = 0; for (const q of G.gems || []) if (n++ < 40) at(q, q.x, q.y, 'gem');
    H.lamps().forEach(([X, Y], i) => { const d = Math.hypot(X - x, Y - y); if (d < r * 1.3 && G.ember && G.ember[i] > .3) G.ember[i] = Math.max(.24, G.ember[i] * (1 - p * .8 * (1 - d / r / 1.3))); });
    if (p > .5) for (const q of (rm.pits || []).slice(0, 6)) { const X = clamp(x, q[0] + 14, q[0] + q[2] - 14), Y = clamp(y, q[1] + 12, q[1] + q[3] - 12), d = Math.hypot(X - x, Y - y); if (d < r * .8 && live.length < 30) water(X, Y, Math.min(46, q[2] * .4, q[3] * .5), 1); }
    if (p > .8 && !H.open()) for (let i = 0; i < 4; i++) H.smoke(clamp(x + (R() - .5) * 340, 10, rm.w - 10), 6, 1, .4, 20, S.d);
  }
  // draws something, moved by what it feels. bx, by: where it stands
  function sway(g, o, bx, by, f) { const q = moved.size && moved.get(o); if (!q) return f(); const t = q.t, p = q.p; g.save(); g.translate(bx, by); if (q.k === 'bend') g.transform(1, 0, -q.d * p * .17 * Math.sin(t * 8.5) * Math.exp(-1.9 * t), 1, 0, 0); else if (q.k === 'stiff') { g.translate(p * 2.1 * Math.sin(t * 58) * Math.exp(-7 * t), 0); } else { const z = Math.exp(-4.6 * t); g.translate(0, -Math.abs(Math.sin(t * 13)) * p * 11 * z); g.rotate(q.d * p * .16 * Math.sin(t * 17) * z); } g.translate(-bx, -by); f(); g.restore(); }
  const hop = o => { const q = moved.size && moved.get(o); return q ? Math.abs(Math.sin(q.t * 13)) * q.p * 13 * Math.exp(-4.6 * q.t) : 0; };
  function tick(dt) {
    if (!H || !H.room()) return; sync(); for (const [o, q] of moved) if ((q.t += dt) > (q.k === 'bend' ? 2.6 : 1.1)) moved.delete(o);
    // leaves and cloth brush against you as you pass
    if ((brush -= dt) < 0) { brush = .12; const G = H.G(), p = G.p; if (G && p && Math.hypot(p.vx || 0, p.vy || 0) + Math.abs(p.mv || 0) * 100 > 20) { for (const q of G.pil) if (!q.b9 && !q.gem && !moved.has(q) && Math.hypot(q.x - p.x, q.y - p.y) < q.r + 24 && kindOf(q, 'pil') === 'bend') feel(q, 'bend', q.x - p.x, .2); for (const b of rm.bld || []) if (BEND.has(b[0]) && !moved.has(b) && Math.hypot(b[1] - p.x, b[2] - p.y) < 46) feel(b, 'bend', b[1] - p.x, .22); } }
    for (let i = live.length - 1; i >= 0; i--) if ((live[i].t += dt) > live[i].l) live.splice(i, 1);
    for (let i = bits.length - 1; i >= 0; i--) { const q = bits[i]; q.vz -= 620 * dt; q.z += q.vz * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt; if (q.x < 3 || q.x > rm.w - 3) { q.vx *= -.5; q.x = clamp(q.x, 3, rm.w - 3); } if (q.y < 3 || q.y > rm.h - 3) { q.vy *= -.5; q.y = clamp(q.y, 3, rm.h - 3); }
      if (q.z <= 0) { q.z = 0; if (q.n++ < 1) { q.vz = 50 + R() * 40; q.vx *= .4; q.vy *= .4; q.va *= .4; } else { bits.splice(i, 1); if (!inPit(q.x, q.y)) under(g => { bit(g, q, 1); g.globalAlpha = .4; g.fillStyle = '#08060a'; g.beginPath(); g.ellipse(q.x + 1, q.y + q.s * .6, q.s * q.w, q.s * .7, 0, 0, TAU); g.fill(); }); } } }
  }
  // things on the floor and on the outer walls
  function floor(g, seen) {
    if (!rm) return; for (const q of live) { if (q.t < 0 || !seen(q.x, q.y, q.r + 20)) continue; const f = q.t / q.l;
      if (q.k === 'ice') { g.save(); g.globalAlpha = Math.min(1, q.t * 5) * Math.min(1, (1 - f) * 2.2) * .85; put(g, frost(q.v), q.x, q.y, q.r / 88, q.a, 1); g.restore(); }
      else if (q.k === 'rip') { g.save(); g.globalAlpha = (1 - f) * .6; g.strokeStyle = q.c; g.lineWidth = 2.6 * (1 - f) + .6; g.beginPath(); g.ellipse(q.x, q.y, q.r * (.2 + f * .9), q.r * (.2 + f * .9) * .6, 0, 0, TAU); g.stroke(); g.restore(); }
      else { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const a = q.s + i * 2.4, d = q.r * (.12 + ((i * 7 + q.s) % 5) / 9), al = (1 - f) * (.45 + .4 * Math.sin(q.t * (5 + i) + i)); if (al <= 0) continue; g.globalAlpha = al * .8; g.fillStyle = i % 3 ? '#ff8a2a' : '#ffc46a'; g.beginPath(); g.ellipse(q.x + Math.cos(a) * d, q.y + Math.sin(a) * d * SQ, 2.6 - f, 1.7 - f * .6, a, 0, TAU); g.fill(); } g.restore(); } }
    for (const w of wall) if (!w.P && seen(w.x, w.y, 30)) wDraw(g, w, w.x, w.y);
  }
  const pillar = (g, P) => { for (const w of wall) if (w.P === P) wDraw(g, w, P.x + w.dx, P.y + w.dy); };
  const air = (g, seen) => { for (const q of bits) if (seen(q.x, q.y, 20)) bit(g, q); };
  return { host, hit, jolt, sway, hop, wall: wallAt, tick, floor, pillar, air, get moved() { return moved; }, get n() { return [old.length, live.length, bits.length, wall.length, nCut]; }, SURF };
})();
if (typeof window !== 'undefined') window.Marks = Marks;
