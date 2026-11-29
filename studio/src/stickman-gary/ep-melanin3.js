// 2026-11-29 Melanin reel v3: COMIC ART motion graphics with the owner's Kalu & Battery sprites. Shot-based: walk-in, push-ins, whip-pan,
// sun timelapse + clock, jumping/steam, animated UV diagram, spin to show burnt back, crown drop, thrown cream bottle. English captions only.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const LN = META.lines; const W = 1080, H = 1920;
let c, groups = [], WD = [];
const loadImg = (n) => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = `/refs/characters/sprites/${n}.png` });
const IM = {};
for (const n of ['kalu_front', 'kalu_head', 'kalu_laugh', 'kalu_shock', 'kalu_side', 'kalu_back', 'bat_front', 'bat_head', 'bat_laugh', 'bat_shock', 'bat_side', 'bat_back',
  'bat_front_burn', 'bat_head_burn', 'bat_laugh_burn', 'bat_shock_burn', 'bat_side_burn', 'bat_back_burn']) IM[n] = await loadImg(n);
export function init(cx, w) { c = cx; bindT(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const P = { ink: '#15110f', yellow: '#ffd23a', red: '#d92b3a', white: '#fffaf0', cyan: '#4fd6ee', teal: '#3aa6a0', green: '#1f9a54' };
const LW = 10;
const stroke = (w = LW) => { c.lineWidth = w; c.strokeStyle = P.ink; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() };
const ell = (x, y, rx, ry, fill, lw = LW) => { c.beginPath(); c.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const rr = (x, y, w, h, r, fill, lw = LW) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const poly = (pts, fill, lw = LW) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const ln = (x1, y1, x2, y2, w = LW, col = P.ink) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke() };
function dots(col, x0, y0, x1, y1, step, maxR, dir = [.6, .8]) {
  c.fillStyle = col; const d0 = x0 * dir[0] + y0 * dir[1], d1 = x1 * dir[0] + y1 * dir[1];
  for (let y = y0, r = 0; y < y1 + step; y += step * .87, r++) for (let x = x0 + (r % 2 ? step / 2 : 0); x < x1 + step; x += step) { const k = clamp((x * dir[0] + y * dir[1] - d0) / (d1 - d0)); if (k < .05) continue; c.beginPath(); c.arc(x, y, maxR * k, 0, 7); c.fill() }
}
function burst(x, y, r1, r2, n, fill, rot = 0, lw = LW) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * Math.PI * 2, r = i % 2 ? r1 : r2; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) } c.closePath(); c.fillStyle = fill; c.fill(); if (lw) stroke(lw) }
function txtI(s, x, y, size, col = P.white, ink = P.ink, align = 'center') { c.save(); c.font = `900 ${size}px Inter`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = ink; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function sound(s, x, y, size, rot, t0, t, hold = 1.0, fill = P.yellow, col = P.red) {
  const u = t - t0; if (u < 0 || u > hold) return; const z = back(clamp(u / .14)) * (1 + .04 * Math.sin(u * 45)) * (1 - pr(u, hold - .15, hold));
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(z, z); const k = Math.max(1, s.length / 4.2); burst(0, 0, size * .55 * k, size * .9 * k, 11, fill, u * 2); txtI(s, 0, 0, size, col); c.restore();
}
const wordT = (w, d = 0, ln) => { const q = WD.find(x => (ln == null || x.line === ln) && x.w.replace(/[^\w]/g, '').toLowerCase() === w.toLowerCase()); return q ? q.s : d };
const L = LN.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
const FOOT = 1560, SC = .84, KX = 350, BX = 730;

// ---------- camera ----------
const CAM = [[0, 540, 1060, 1], [1.1, 540, 1060, 1], [1.4, 730, 930, 1.75], [3.45, 730, 930, 1.85], [3.72, 350, 930, 1.85], [6.2, 350, 940, 1.9], [6.9, 540, 1060, 1], [7.64, 540, 1060, 1],
  [9.2, 540, 1040, 1.05], [9.4, 620, 1000, 1.25], [11.9, 620, 1000, 1.2], [12.3, 540, 366, .62], [15.9, 540, 366, .62], [16.2, 700, 980, 1.5], [19.4, 700, 980, 1.5], [19.7, 540, 1060, 1],
  [22.1, 540, 1060, 1], [22.4, 560, 1000, 1.3], [DUR, 560, 1000, 1.4]];
function camAt(t) { for (let i = 0; i < CAM.length - 1; i++) { const a = CAM[i], b = CAM[i + 1]; if (t <= b[0]) { const u = sm((t - a[0]) / (b[0] - a[0] || 1)); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u), v: Math.abs(b[1] - a[1]) * (u > 0 && u < 1 ? 1 : 0) / ((b[0] - a[0]) || 1) } } } const l = CAM[CAM.length - 1]; return { x: l[1], y: l[2], z: l[3], v: 0 } }
const shake = (t) => { let a = 0; for (const [t0, A] of [[L[2].s, 22], [1.4, 8], [L[0].s + 1.7, 10], [L[4].s + 1.9, 12], [L[6].s + .75, 14]]) if (t > t0) a += A * Math.exp(-(t - t0) * 7); return a * Math.sin(t * 83) };

// ---------- world ----------
const burnAmt = (t) => sm(pr(t, 8.0, 9.2)) * (1 - sm(pr(t, 23.4, 24.2)));
function sunPos(t) { const a = 7.64, b = 9.34; if (t < a) return [880, 330 + Math.sin(t * 2) * 8]; if (t > b) return [880, 300 + Math.sin(t * 2) * 8]; const u = (t - a) / (b - a); if (u < .3) return [lerp(880, 1500, u / .3), 330 - 140 * (u / .3)]; const v = (u - .3) / .7; return [lerp(-500, 880, sm(v)), lerp(400, 300, v) - 160 * Math.sin(Math.PI * v)] }
function bgWorld(t) {
  const day = pr(t, 7.64, 9.0), hot = sm(pr(t, 8.0, 9.4));
  const g = c.createLinearGradient(0, -1500, 0, FOOT); const mix = (a, b, u) => a.map((v, i) => Math.round(lerp(v, b[i], u)));
  const top = mix([88, 190, 245], [255, 120, 40], hot), bot = mix([200, 240, 255], [255, 205, 90], hot);
  g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${bot})`); c.fillStyle = g; c.fillRect(-2000, -1600, 4600, FOOT + 1600);
  const [sx, sy] = sunPos(t);
  c.save(); c.globalAlpha = .35 + .2 * hot; for (let i = 0; i < 18; i++) { const a0 = t * .15 + i / 18 * Math.PI * 2, a1 = a0 + .12; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 3000 * Math.cos(a0), sy + 3000 * Math.sin(a0)); c.lineTo(sx + 3000 * Math.cos(a1), sy + 3000 * Math.sin(a1)); c.closePath(); c.fillStyle = '#fff6b0'; c.fill() } c.restore();
  // clouds
  for (let i = 0; i < 4; i++) { const cx = ((i * 520 + t * (28 + i * 9)) % 2400) - 700, cy = 380 + (i % 2) * 150 + i * 25; c.fillStyle = `rgba(255,255,255,${.9 - hot * .4})`; for (const [dx, dy, r] of [[0, 0, 60], [70, -20, 75], [140, 0, 58], [70, 25, 55]]) { c.beginPath(); c.arc(cx + dx, cy + dy, r, 0, 7); c.fill() } }
  // hills (parallax scroll during walk-in)
  const scr = (1.15 - Math.min(t, 1.15)) * 260 + t * 6;
  for (const [col, base, amp, fq, f] of [['#7ccf6a', 1280, 110, .004, .5], ['#5fb957', 1400, 90, .006, .8]]) { c.beginPath(); c.moveTo(-2000, FOOT); for (let x = -2000; x <= 2600; x += 40) c.lineTo(x, base - amp * Math.sin((x + scr * f) * fq) - amp * .4 * Math.sin((x + scr * f) * fq * 2.3)); c.lineTo(2600, FOOT); c.closePath(); c.fillStyle = col; c.fill(); stroke(8) }
  c.fillStyle = '#e0b86a'; c.fillRect(-2000, FOOT - 6, 4600, 2400); c.fillStyle = P.ink; c.fillRect(-2000, FOOT - 6, 4600, 14);
  c.save(); c.beginPath(); c.rect(-2000, FOOT + 8, 4600, 2400); c.clip(); dots('rgba(120,70,20,.35)', -2000, FOOT, 2600, FOOT + 600, 30, 9, [0, 1]); c.restore();
  // sun
  c.save(); c.translate(sx, sy); c.rotate(t * .5); burst(0, 0, 118, 165, 14, P.yellow, 0); c.restore(); ell(sx, sy, 100, 100, '#ffe25a');
  const mad = hot > .3 ? 1 : 0; ell(sx - 30, sy - 12, 8, 12, P.ink, 0); ell(sx + 30, sy - 12, 8, 12, P.ink, 0); c.beginPath(); if (mad) { c.moveTo(sx - 36, sy + 34); c.quadraticCurveTo(sx, sy + 6, sx + 36, sy + 34); ln(sx - 50, sy - 36, sx - 12, sy - 26, 9); ln(sx + 50, sy - 36, sx + 12, sy - 26, 9) } else c.arc(sx, sy + 8, 34, .15 * Math.PI, .85 * Math.PI); c.lineWidth = 8; c.strokeStyle = P.ink; c.lineCap = 'round'; c.stroke();
}

// ---------- puppets ----------
const BODY = { k: { f: 'kalu_front', shirt: 371, h: { n: 'kalu_head', l: 'kalu_laugh', s: 'kalu_shock' }, hs: { kalu_head: 488, kalu_laugh: 492, kalu_shock: 501 } },
  b: { f: 'bat_front', shirt: 341, h: { n: 'bat_head', l: 'bat_laugh', s: 'bat_shock' }, hs: { bat_head: 443, bat_laugh: 449, bat_shock: 464 } } };
function shadow(x, y, w, a) { c.save(); c.globalAlpha = a; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, FOOT + 6, w, 22, 0, 0, 7); c.fill(); c.restore() }
function sprite(name, x, y, o = {}) { // feet-anchored full sprite
  const im = IM[name], s = SC * (o.s || 1); c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.sx || 1) * (o.flip ? -1 : 1), s * (o.sy || 1)); if (o.alpha != null) c.globalAlpha = o.alpha; c.drawImage(im, -im.width / 2, -im.height); c.restore();
}
function front(who, x, y, face, burn, o = {}) {
  const B = BODY[who]; const pass = (suffix, alpha) => {
    const body = IM[B.f + suffix], hn = B.h[face] + suffix, head = IM[hn], ratio = B.shirt / B.hs[B.h[face]];
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(SC * (o.sx || 1), SC * (o.sy || 1)); c.globalAlpha = alpha; c.translate(-body.width / 2, -body.height); c.drawImage(body, 0, 0);
    const hw = head.width * ratio, hh = head.height * ratio; c.save(); c.translate(body.width / 2, B.shirt); c.rotate(o.tilt || 0); c.translate(-body.width / 2, -B.shirt); c.drawImage(head, (body.width - hw) / 2, 0, hw, hh); c.restore(); c.restore();
  };
  if (who === 'b' && burn > 0) { pass('', 1); pass('_burn', burn) } else pass('', 1);
}
function steam(x, y, t, a) { c.save(); c.globalAlpha = .65 * a; c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const px = x - 90 + i * 60, ph = (t * .9 + i * .27) % 1; c.beginPath(); c.moveTo(px, y - ph * 120); c.bezierCurveTo(px + 20, y - 40 - ph * 120, px - 20, y - 80 - ph * 120, px, y - 120 - ph * 120); c.stroke() } c.restore() }
function sweat(x, y, t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i * .33) % 1, sx = x + (i - 1) * 70, sy = y + ph * 70; c.beginPath(); c.moveTo(sx, sy - 20); c.quadraticCurveTo(sx + 14, sy + 4, sx, sy + 14); c.quadraticCurveTo(sx - 14, sy + 4, sx, sy - 20); c.fillStyle = P.cyan; c.fill(); stroke(5) } c.restore() }
function dust(x, t0, t, dir) { for (let i = 0; i < 6; i++) { const u = (t - t0 - i * .08); if (u < 0 || u > .5) continue; c.save(); c.globalAlpha = .6 * (1 - u / .5); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - dir * (i * 22 + u * 40), FOOT - 6 - u * 60, 14 + u * 22, 0, 7); c.fill(); c.restore() } }
function tomato(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, 0, 70, 62, '#e5372b'); ell(-22, -20, 16, 10, 'rgba(255,255,255,.55)', 0); poly([[0, -58], [-26, -78], [-8, -52], [-40, -48], [-6, -42], [-14, -22], [0, -40], [14, -22], [6, -42], [40, -48], [8, -52], [26, -78]], '#2c9a3e', 6); c.restore() }
function crown(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); poly([[-70, 40], [-90, -40], [-35, 0], [0, -60], [35, 0], [90, -40], [70, 40]], P.yellow, 9); ell(0, -62, 12, 12, P.red, 5); ell(-90, -44, 11, 11, P.red, 5); ell(90, -44, 11, 11, P.red, 5); c.restore() }
function bottle(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(-34, -50, 68, 100, 14, '#ffffff'); rr(-22, -76, 44, 30, 8, '#ff7a2b'); ell(0, 8, 20, 20, '#ffd23a', 6); c.restore() }

// ---------- knowledge diagram (screen space) ----------
function panelK(t) {
  const s0 = L[3].s - .25, e0 = L[3].e + .15; if (t < s0 || t > e0) return; const ts = t - s0;
  const z = back(ts / .3) * (1 - pr(t, e0 - .2, e0)); if (z <= .01) return;
  const x0 = 50, y0 = 70, w = 980, h = 940; c.save(); c.translate(W / 2, y0 + h / 2); c.scale(z, z); c.translate(-W / 2, -(y0 + h / 2));
  rr(x0, y0, w, h, 28, P.white, 12); c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, 28); c.clip(); dots('rgba(80,150,200,.2)', x0, y0, x0 + w, y0 + h, 30, 9, [.2, 1]); c.fillStyle = P.teal; c.fillRect(x0, y0, w, 120); c.restore(); stroke(12);
  txtI('MELANIN = SUN SHIELD', W / 2, y0 + 62, 70, P.white);
  const cols = [{ cx: 290, name: 'LIGHT SKIN', n: 3, tag: 'UV GETS IN!', tagC: P.red, skin: '#f0c391', deep: '#d9a06a' }, { cx: 790, name: 'DARK SKIN', n: 11, tag: 'UV BLOCKED!', tagC: P.green, skin: '#a8683a', deep: '#7a4a28' }];
  cols.forEach((C, ci) => {
    txtI(C.name, C.cx, y0 + 175, 54, P.white);
    const sy = y0 + 520, sh = 270, sx = C.cx - 200, sw = 400, stopY = ci ? sy + 8 : sy + 200;
    // sun mini + rays
    const sun = (x, y) => { c.save(); c.translate(x, y); c.rotate(ts * 1.2); burst(0, 0, 36, 54, 10, P.yellow, 0, 6); c.restore(); ell(x, y, 32, 32, '#ffe25a', 6) }; sun(C.cx, y0 + 250);
    c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 14); c.clip(); c.fillStyle = C.skin; c.fillRect(sx, sy, sw, sh); c.fillStyle = C.deep; c.fillRect(sx, sy + 190, sw, 90);
    const glow = ci ? 0 : clamp(Math.sin(ts * 5)) * clamp((ts - 2) / .5); if (glow > 0) { c.fillStyle = `rgba(255,40,40,${.5 * glow})`; c.fillRect(sx, sy + 150, sw, 130) } c.restore(); rr(sx, sy, sw, sh, 14, null, 10);
    const show = clamp((ts - .6) / 1.0); for (let i = 0; i < C.n; i++) { if (i / C.n > show) continue; const col = i % (ci ? 6 : 3), row = Math.floor(i / (ci ? 6 : 3)); const mx = sx + 40 + col * (ci ? 64 : 140) + (row % 2) * 24, my = sy + 34 + row * 50 + (ci ? 0 : 56); const pop = 1 + .25 * Math.max(0, Math.sin((ts - 1.2 - i * .05) * 14)) * (ts > 1.2 && ts < 1.6 ? 1 : 0); ell(mx, my, 17 * pop, 13 * pop, '#3a1f10', 4) }
    const rs = clamp((ts - 1.3) / .4); if (rs > 0) for (let i = 0; i < 4; i++) { const rx = sx + 50 + i * 100, ph = (ts * .95 + i * .25) % 1, ry0 = y0 + 300, yy = ry0 + ph * (stopY - ry0);
      ln(rx, ry0 - 10, rx, yy - 30, 7, '#ffb800'); poly([[rx - 17, yy - 40], [rx + 17, yy - 40], [rx, yy]], P.yellow, 5);
      if (ci && ph > .93) { c.save(); burst(rx, stopY, 20, 40, 7, '#fff', ts * 8, 5); c.restore() } }
    const tg = clamp((ts - 2.6) / .25); if (tg > 0) { c.save(); c.translate(C.cx, sy + sh + 70); c.scale(back(tg), back(tg)); rr(-190, -40, 380, 80, 16, P.white, 8); txtI(C.tag, 0, 2, 44, C.tagC, P.ink); c.restore() }
  });
  const f = clamp((ts - 3.3) / .3); if (f > 0) { c.save(); c.translate(W / 2, y0 + h - 40); c.scale(back(f), back(f)); txtI('NATURAL SUNSCREEN', 0, 0, 56, P.yellow); c.restore() }
  c.restore();
}

// ---------- main draw ----------
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const cm = camAt(t), sh = shake(t); const burn = burnAmt(t);
  c.translate(W / 2 + sh * .6, H / 2 + sh * .4); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  bgWorld(t);
  const bt = (i) => t - L[i].s, talk = (sp) => { const i = L.findIndex(l => t >= l.s - .03 && t < l.e + .08 && l.sp === sp); return i >= 0 ? env(sp, t) : 0 };
  const tk = talk('k'), tb = talk('b');
  // ---- positions / views per phase ----
  const walk = clamp(t / 1.15), wk = walk < 1;
  let kx = KX, bx = BX, ky = FOOT, by = FOOT, kview = 'front', bview = 'front', kface = 'n', bface = 'n', krot = 0, brot = 0, ksx = 1, bsx = 1, ksy = 1, bsy = 1, ktilt = 0, btilt = 0;
  if (wk) { const e = sm(walk); kx = lerp(-160, KX, e); bx = lerp(1240, BX, e); kview = bview = 'side'; ky = FOOT - Math.abs(Math.sin(t * 15)) * 26; by = FOOT - Math.abs(Math.sin(t * 15 + 1)) * 26; krot = Math.sin(t * 15) * .05; brot = -Math.sin(t * 15 + 1) * .05 }
  else { const pop = Math.max(0, 1 - (t - 1.15) * 5); ksy = 1 - .09 * Math.sin(pop * 3.14) + .06 * pop; bsy = ksy; ksx = 1 + .06 * pop; bsx = ksx }
  // faces
  if (t >= L[0].s && t < L[0].e) { bface = (L[0].e - t < .9) ? 'l' : 'n'; btilt = Math.sin(t * 7) * .03 * tb }
  if (t >= L[1].s) { kface = (t >= L[1].e - 1.0 && t < L[1].e + .6) ? 'l' : 'n'; ktilt = Math.sin(t * 7) * .03 * tk }
  // L1 afterwards both look up (stand idle) — idle sway
  const idle = Math.sin(t * 3) * .012; if (!wk) { krot += idle; brot += -idle }
  // timelapse: sway nervously, Battery colour comes in via burn
  // L2 Battery hops screaming
  let hop = 0, bshift = 0;
  if (t >= L[2].s - .05 && t < L[2].e + .35) { const u = t - L[2].s; hop = Math.abs(Math.sin(Math.PI * clamp(u / .8))) * 300 * (u < 2.4 ? 1 : Math.max(0, 1 - (u - 2.4) * 3)); bshift = 120 * Math.sin(u * 3.2) * (u < 2.4 ? 1 : 0); bface = 's'; btilt = Math.sin(u * 22) * .06; bsy = 1 + (hop < 20 ? -.06 : .05); kface = 'l'; ktilt = Math.sin(u * 20) * .03 }
  if (t >= L[2].e + .35 && t < L[3].s) { bface = 's' }
  // L3 narrator: both small, bob; Battery looks pained
  if (t >= L[3].s - .3 && t < L[4].s) { bface = 's'; kface = 'n'; btilt = Math.sin(t * 5) * .04 }
  // L4 Kalu: Battery spins to show back
  let bspin = 0; const tBack = wordT('back', L[4].s + 2.0, 4), tGl = wordT('glasses', L[4].s + .8, 4);
  if (t >= L[4].s - .05 && t < L[5].s) { bface = 's'; kface = (t > L[4].e - 1) ? 'l' : 'n'; ktilt = Math.sin(t * 8) * .03 * tk; bspin = sm(pr(t, tBack - .15, tBack + .3)) * (1 - sm(pr(t, tBack + 1.2, tBack + 1.5))) }
  // L5 Battery apologises (bow), Kalu smirks
  if (t >= L[5].s - .05 && t < L[6].s) { bface = 'n'; kface = 'l'; brot = .22 * Math.sin(Math.PI * clamp((t - L[5].s) / 1.6)) * (t < L[5].s + 1.6 ? 1 : 0) + Math.sin(t * 4) * .01; bsx = 1 }
  // L6 Kalu throws cream, Battery catches, both laugh
  const tc = wordT('cream', L[6].s + .8, 6);
  if (t >= L[6].s - .05) { kface = 'l'; bface = t > tc + .7 ? 'l' : 'n'; ktilt = Math.sin(t * 9) * .03; if (t > tc + .6) { const u = t - tc - .6; by = FOOT - Math.abs(Math.sin(u * 9)) * 40 * Math.max(0, 1 - u * .6); ky = FOOT - Math.abs(Math.sin(u * 9 + 1)) * 40 * Math.max(0, 1 - u * .6) } }
  // draw order: shadows, puppets
  shadow(kx, 0, 130 * (1 - ((FOOT - ky) / 300) * .3), .22); shadow(bx + bshift, 0, 130 * (1 - hop / 700), .22 * (1 - hop / 400));
  if (kview === 'side') sprite('kalu_side', kx, ky, { rot: krot }); else front('k', kx, ky, kface, 0, { rot: krot, sx: ksx, sy: ksy, tilt: ktilt });
  if (bview === 'side') { sprite('bat_side', bx, by, { rot: brot }) }
  else if (bspin > 0) { const w = Math.cos(bspin * Math.PI), showBack = bspin > .5; const nm = 'bat_back'; sprite(nm, bx, by, { sx: Math.max(.05, Math.abs(w)), alpha: 1 }); sprite(nm + '_burn', bx, by, { sx: Math.max(.05, Math.abs(w)), alpha: burn }) }
  else front('b', bx + bshift, by - hop, bface, burn, { rot: brot, sx: bsx, sy: bsy, tilt: btilt });
  if (wk) { dust(kx, 0.2 + Math.floor(t * 3) / 3, t, 1); dust(bx, 0.2 + Math.floor(t * 3) / 3, t, -1) }
  // heat FX on Battery
  if (burn > .3 && !bview.startsWith('s') && t < L[6].s + .6) { steam(bx + bshift, FOOT - 780 - hop, t, burn * (t < L[3].s ? .9 : .55)); sweat(bx + bshift + 140, FOOT - 800 - hop, t, burn) }
  // tomato pop on "tomato"
  { const tt = wordT('tomato', L[2].s + 1.4, 2); const u = t - tt; if (u > -.1 && u < 1.4) { const k = back(clamp((u + .1) / .25)) * (1 - pr(u, 1.1, 1.4)); tomato(bx + bshift, FOOT - 960 - hop - Math.sin(u * 5) * 18, k * 1.1) } }
  // L4 stickers on Battery
  { const u = t - tGl; if (u > 0 && u < 1.5) { const k = back(u / .2) * (1 - pr(u, 1.3, 1.5)); c.save(); c.translate(bx - 70, FOOT - 860); c.scale(k, k); rr(-130, -34, 260, 68, 14, '#fff', 7); txtI('EYES SAFE', 0, 2, 40, P.green); c.restore() } }
  { const u = t - tBack; if (u > .1 && u < 1.8) { const k = back((u - .1) / .2) * (1 - pr(u, 1.6, 1.8)); c.save(); c.translate(bx, FOOT - 450); c.rotate(-.1); c.scale(k, k); burst(0, 0, 130, 190, 10, '#fff', 0, 8); txtI('NO SHIELD!', 0, 0, 52, P.red); c.restore() } }
  // L5 crown + confetti
  { const tk2 = wordT('King', L[5].s + 1.8, 5); const u = t - tk2; if (u > -.05) { const yy = FOOT - 930 - lerp(320, 0, back(clamp((u + .05) / .35))); crown(kx, yy, 1.1); if (u > .1 && u < 2) for (let i = 0; i < 26; i++) { const a = i * 2.4, sp = 160 + (i * 37) % 260, px = kx + Math.cos(a) * sp * u * .8, py = FOOT - 950 + Math.sin(a) * sp * u * .6 + 520 * u * u * .5; c.save(); c.translate(px, py); c.rotate(u * 6 + i); c.fillStyle = ['#ff4d6d', '#ffd23a', '#4fd6ee', '#7ddf64'][i % 4]; c.fillRect(-8, -5, 16, 10); c.restore() } } }
  // L6 cream bottle flight
  { const u = t - (tc - .15); if (u > 0 && u < .55) { const k = u / .55; bottle(lerp(kx + 90, bx - 60, k), FOOT - 560 - Math.sin(k * Math.PI) * 260, k * 14, 1) }
    if (t > tc + .38) { const u2 = t - tc - .38; c.save(); c.globalAlpha = clamp(1 - (u2 - 1.6) * 1.2); for (const [dx, dy, r] of [[-30, -500, 40], [40, -430, 34], [-10, -380, 26], [60, -540, 22]]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(bx + dx, FOOT + dy + u2 * 18, r * clamp(u2 * 6), 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = P.ink; c.stroke() } c.restore() } }
  // ----- sounds (world) -----
  sound('HA!', KX + 60, FOOT - 880, 90, -.12, L[1].e - .75, t, .9);
  sound('SIZZLE!', bx - 50, FOOT - 1020, 96, .1, L[2].s + .1, t, 1.0, '#ffd9a0');
  sound('OUCH!', KX + 100, FOOT - 1000, 96, -.1, L[2].s + 1.4, t, .9, P.white);
  sound('SPLAT!', bx + 40, FOOT - 1010, 90, .08, tc + .35, t, .9);
  sound('HAHA!', 330, FOOT - 1150, 100, -.06, L[6].e - .6, t, .9);
  c.restore();
  // ---------- screen-space overlays ----------
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  // speed lines on push-ins and whip pan
  const sp1 = Math.exp(-(t - 1.15) * 5) * (t > 1.15 ? 1 : 0), sp2 = Math.exp(-(t - 3.5) * 5) * (t > 3.5 ? 1 : 0), sp3 = Math.exp(-(t - 16.1) * 5) * (t > 16.1 ? 1 : 0), spd = Math.max(sp1, sp2, sp3);
  if (spd > .05) { c.save(); c.globalAlpha = .5 * spd; c.strokeStyle = '#fff'; c.lineWidth = 6; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2 + .05, r1 = 520 + (i * 53) % 160, r2 = 1500; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1); c.lineTo(W / 2 + Math.cos(a) * r2, H / 2 + Math.sin(a) * r2); c.stroke() } c.restore() }
  if (cm.v > 400) { c.save(); c.globalAlpha = .5; c.strokeStyle = '#fff'; c.lineWidth = 12; for (let i = 0; i < 14; i++) { const y = 120 + i * 130 + (i * 71) % 60; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke() } c.restore() }
  // hook banner
  { const a = 1.3, u = t - a; if (u > 0 && u < 2.2) { const k = back(u / .2) * (1 - pr(u, 2.0, 2.2)); c.save(); c.translate(W / 2, 250); c.rotate(-.05); c.scale(k, k); rr(-420, -90, 840, 180, 16, P.white, 12); txtI('WHY SO DARK?!', 0, 4, 100, P.red); c.restore() } }
  // clock + sticker during timelapse
  { const a = L[1].e + .1, b = L[2].s - .05; const u = pr(t, a, a + .2) * (1 - pr(t, b - .2, b)); if (u > 0) { c.save(); c.globalAlpha = u; c.translate(W / 2, 270); ell(0, 0, 130, 130, P.white, 12); for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; ln(Math.sin(an) * 104, -Math.cos(an) * 104, Math.sin(an) * 120, -Math.cos(an) * 120, 6) }
      const sp = (t - a) / (b - a), hand = (ang, len, w) => ln(0, 0, Math.sin(ang) * len, -Math.cos(ang) * len, w); hand(sp * Math.PI * 4, 95, 8); hand(sp * Math.PI * 4 / 12, 60, 12); ell(0, 0, 10, 10, P.red, 0); c.restore();
      c.save(); c.globalAlpha = u; c.translate(W / 2, 480); c.rotate(-.04); rr(-380, -80, 760, 160, 10, P.yellow, 12); txtI('2 HOURS LATER...', 0, 4, 84, P.ink, P.yellow); c.restore() } }
  panelK(t);
  // orange heat vignette after burn
  if (burn > 0) { const g = c.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(255,90,0,0)'); g.addColorStop(1, `rgba(255,70,0,${.35 * burn})`); c.fillStyle = g; c.fillRect(0, 0, W, H) }
  c.restore();
  captions(groups, t, /(melanin|tomato|burns?|King|sun|dark|cream|back)/i, 1790);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.lineWidth = 22; c.strokeStyle = P.ink; c.strokeRect(11, 11, W - 22, H - 22); c.restore();
}
export const cues = [];
