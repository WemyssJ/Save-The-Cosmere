// The painted boss effects: cracked floors, ground slams, death bursts and broken pieces.
// main.js calls these; nothing here changes the rules of a fight.
const BossFx = (() => {
  'use strict';
  const TAU = Math.PI * 2, R = Math.random, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches;
  // light: which cracked floor and death burst. bits: which cells of ui/bx_bits.webp come off them
  // bits, by cell: 0 steel plate, 1 pale stone, 2 wooden spike, 3 dark cloth, 4 violet crystal, 5 brass plate, 6 carved stone, 7 steel spike, 8 leather, 9 amber crystal, 10 bolt, 11 dark stone
  const LOOK = {
    static: { light: 'blue', sky: 'ash', bits: [0, 7, 10, 3] },
    dial: { light: 'violet', sky: 'storm', bits: [2, 8, 1, 4] },
    mother: { light: 'gold', sky: 'light', bits: [1, 6, 11] },
    fuse: { light: 'red', sky: 'ash', bits: [8, 10, 5] },
    null: { light: 'violet', sky: 'storm', bits: [3, 4] },
    alonoe: { light: 'blue', sky: 'light', bits: [3, 5, 9] },
    shanay: { light: 'violet', sky: 'storm', bits: [3, 4, 5] },
    shade: { light: 'blue', sky: 'storm', bits: [3, 11] },
    eater: { light: 'red', sky: 'storm', bits: [3, 4, 8] },
    retr: { light: 'gold', sky: 'light', bits: [9, 5, 1] }
  };
  const BURST = { gold: 0, red: 1, blue: 2, violet: 3 };
  const SLAM = { rocks: 0, crater: 1, dust: 2 };
  const FLOOR_A = { gold: .8, red: .6, blue: .72, violet: .85 }; // red stays quieter, because red also means danger
  const pics = {};
  function pic(n) { // null until it is decoded, so a first use never stutters
    let q = pics[n];
    if (!q) {
      q = pics[n] = { im: new Image(), ok: false, tries: 0 };
      q.im.onload = () => { const done = () => { q.ok = true; }; q.im.decode ? q.im.decode().then(done, done) : done(); };
      q.im.onerror = () => { if (q.tries++ < 5) setTimeout(() => { q.im.src = 'ui/bx_' + n + '.webp?r=' + q.tries; }, 500 * q.tries); };
      q.im.src = 'ui/bx_' + n + '.webp';
    }
    return q.ok ? q.im : null;
  }
  const look = b => LOOK[b] || LOOK.static;
  let floor = null, marks = [], bursts = [], bits = [], hpStep = 10;

  function reset(keep) { if (!keep) for (const n in pics) { pics[n].im.onload = null; delete pics[n]; } skyA = 0; floor = null; marks = []; bursts = []; bits = []; hpStep = 10; }
  function mark(kind, x, y, w, life, grow) { if (marks.length > 7) marks.shift(); marks.push({ kind, x, y, w, l: life, grow: calm ? 0 : grow, t: 0, a: R() * TAU }); }
  function fling(b, x, y, n, force) {
    const L = look(b).bits;
    for (let i = 0; i < n && bits.length < 26; i++) {
      const a = R() * TAU, v = (60 + R() * 170) * force;
      bits.push({ c: L[Math.floor(R() * L.length)], x, y, z: 26 + R() * 24, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .7, vz: 130 + R() * 170 * force, a: R() * TAU, va: calm ? 0 : (R() - .5) * 11, s: 20 + R() * 15, t: 0, n: 0 });
    }
  }
  // a boss gets angry: the floor breaks under it
  function rage(e, G) {
    const ph = e.ph || 1;
    if (!floor || floor.b !== e.b) floor = { b: e.b, x: clamp(e.x, G.w * .35, G.w * .65), y: clamp(e.y, G.h * .35, G.h * .65), a: R() * TAU, k: 0, ph };
    floor.ph = ph;
    mark('dust', e.x, e.y + e.r * .6, e.r * 6, .8, .9); fling(e.b, e.x, e.y, 6, 1);
  }
  function slam(x, y, w) { if (window.Marks) Marks.hit('blunt', x, y, w * .42); mark('rocks', x, y, w, 1.1, .16); mark('dust', x, y, w * 1.35, .6, .8); }
  function dead(e, x, y) { if (window.Marks) Marks.hit('blunt', x, y + e.r * .5, e.r * 2.2);
    const w = clamp(e.r * 9, 330, 520);
    mark('crater', x, y + e.r * .5, e.r * 4.6, 7, 0); fling(e.b, x, y, 14, 1.35);
    bursts.push({ k: BURST[look(e.b).light], x, y, w, t: 0, l: 1.15, a: R() * TAU });
  }
  function tick(dt, G) {
    if (floor) floor.k = Math.min(1, floor.k + dt * 1.6);
    const b = G.boss;
    if (b && !b.dead && b.max) { pic(look(b.b).light); const s = Math.ceil(b.hp / b.max * 10); if (s < hpStep) { if (hpStep - s < 5) fling(b.b, b.x, b.y, 2, .8); hpStep = s; } }
    for (const q of marks) q.t += dt; marks = marks.filter(q => q.t < q.l);
    for (const q of bursts) q.t += dt; bursts = bursts.filter(q => q.t < q.l);
    for (const q of bits) {
      q.t += dt; if (q.rest) continue;
      q.vz -= 640 * dt; q.z += q.vz * dt; q.x = clamp(q.x + q.vx * dt, 8, G.w - 8); q.y = clamp(q.y + q.vy * dt, 8, G.h - 8); q.a += q.va * dt;
      if (q.z <= 0) { q.z = 0; if (q.n++ < 1 && q.vz < -70) { q.vz *= -.35; q.vx *= .5; q.vy *= .5; q.va *= .5; } else q.rest = q.t; }
    }
    bits = bits.filter(q => !q.rest || q.t - q.rest < 5);
  }
  // under everybody's feet
  function under(g, G, T) {
    g.save(); g.beginPath(); g.rect(0, 0, G.w, G.h); g.clip();
    if (floor) {
      const light = look(floor.b).light, im = pic(light), gone = !G.boss || G.boss.dead;
      if (gone) floor.out = Math.min(1, (floor.out || 0) + .008);
      if (im) {
        const e = 1 - Math.pow(1 - floor.k, 3), big = floor.ph > 1, w = Math.max(G.w, G.h * .8) * (big ? 1.15 : .8) * (.35 + .65 * e);
        const al = FLOOR_A[light] * (big ? 1 : .72) * e * (1 - (floor.out || 0) * .75);
        g.save(); g.translate(floor.x, floor.y); g.rotate(floor.a);
        g.globalAlpha = al; g.drawImage(im, -w / 2, -w / 2, w, w);
        if (!gone) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * (.16 + (calm ? 0 : .1 * Math.sin(T * 2.4))); g.drawImage(im, -w / 2, -w / 2, w, w); }
        g.restore();
      }
    }
    const s = marks.length ? pic('slam') : null;
    if (s) for (const q of marks) {
      const u = q.t / q.l, w = q.w * (1 - q.grow * .5 + q.grow * (1 - (1 - u) * (1 - u)));
      g.save(); g.translate(q.x, q.y); g.scale(1, .82); g.rotate(q.a); g.globalAlpha = (q.kind === 'dust' ? .7 * (1 - u) : .95 * Math.min(1, (1 - u) * 2.2));
      g.drawImage(s, SLAM[q.kind] * 420, 0, 420, 420, -w / 2, -w / 2, w, w); g.restore();
    }
    g.restore();
  }
  // over the fighters
  function over(g) {
    const im = bits.length ? pic('bits') : null;
    if (im) for (const q of bits) { g.save(); g.translate(q.x, q.y - q.z); g.rotate(q.a); g.globalAlpha = q.rest ? clamp(5 - (q.t - q.rest), 0, 1) * .9 : 1; g.drawImage(im, q.c % 4 * 150, Math.floor(q.c / 4) * 150, 150, 150, -q.s / 2, -q.s / 2, q.s, q.s); g.restore(); }
    const b = bursts.length ? pic('burst') : null;
    if (b) for (const q of bursts) {
      const u = q.t / q.l, w = q.w * (calm ? 1 : .3 + .8 * (1 - Math.pow(1 - u, 4)));
      g.save(); g.globalCompositeOperation = 'lighter'; g.translate(q.x, q.y); g.rotate(q.a); g.globalAlpha = Math.min(1, u * 12) * Math.pow(1 - u, .8);
      g.drawImage(b, q.k * 420, 0, 420, 420, -w / 2, -w / 2, w, w); g.restore();
    }
  }
  // the last part of a fight: a painted sky fills the dark beyond the walls. Never drawn over the floor
  const SKY_Y = { storm: .08, light: .14, ash: .5 };
  const soft = typeof document !== 'undefined' ? document.createElement('canvas') : null; let skyA = 0;
  function sky(g, cv, G, T, off) { // g is in room coordinates when this is called
    const b = G.boss, on = !off && b && !b.dead && b.ph > 1 && G.state === 'play', im = b && b.ph > 0 ? pic('sky_' + look(b.b).sky) : null;
    skyA += ((on && im ? 1 : 0) - skyA) * .03; if (skyA < .01 || !im) return;
    const Q = 4, w = Math.ceil(cv.width / Q), h = Math.ceil(cv.height / Q); if (soft.width !== w || soft.height !== h) { soft.width = w; soft.height = h; }
    const s = soft.getContext('2d'), m = g.getTransform(), k = Math.max(w * 1.12 / im.width, h * 1.06 / im.height), iw = im.width * k, ih = im.height * k, dr = calm ? 0 : Math.sin(T * .12);
    s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'copy'; s.globalAlpha = 1; s.drawImage(im, (w - iw) / 2 + dr * w * .05, 0, iw, ih);
    // below the floor, start from the bright part of the picture: its own foot is nearly black
    const low = Math.round((m.d * (G.h - 10) + m.f) / Q);
    if (low < h) { s.globalCompositeOperation = 'source-over'; const y0 = SKY_Y[look(b.b).sky] * im.height, sh = Math.min(im.height - y0, (h - low) / k); s.drawImage(im, 0, y0, im.width, sh, (w - iw) / 2 + dr * w * .05, low, iw, sh * k); }
    // cut the room out of it, with a soft edge
    s.globalCompositeOperation = 'destination-out'; s.fillStyle = '#000'; s.setTransform(m.a / Q, 0, 0, m.d / Q, m.e / Q, m.f / Q);
    for (let i = 0; i < 6; i++) { const o = 34 - i * 8; s.globalAlpha = .3 + i * .14; s.fillRect(-o, -96 - o, G.w + o * 2, G.h + 100 + o * 2); }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighter'; g.globalAlpha = skyA * .95; g.drawImage(soft, 0, 0, w * Q, h * Q); g.restore();
  }
  const load = () => { pic('slam'); pic('bits'); pic('burst'); };
  return { sky, reset, load, rage, slam, dead, tick, under, over, get state() { return { floor, marks, bursts, bits }; } };
})();
