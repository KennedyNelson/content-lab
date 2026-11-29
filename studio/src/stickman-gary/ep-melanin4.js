// 2026-11-29 Melanin reel v4: STICKMAN-engine rigged 2D animation (real walk cycles, limb gestures), Kalu/Battery as stickmen. English captions.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
import { W, H, INK, bind, setBoil, ease, oval as eoval, line as eline, shape as eshape, rect as erect, man, walk, drop } from './engine.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const LN = META.lines;
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const P = { ink: '#141414', yellow: '#ffd23a', red: '#d92b3a', white: '#fffaf0', cyan: '#4fd6ee', teal: '#3aa6a0', green: '#1f9a54' };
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
const FLOOR = 1300, KX = 330, BX = 760;
const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const mixc = (a, b, u) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join('') };
const KAL = { r: 120, body: '#2f56c8', tw: 60, legH: 300, torso: 230, neck: 60, shoe: '#222', skin: '#6b3f22' };
const BAT = { r: 112, body: '#2e9a6a', tw: 54, legH: 300, torso: 225, neck: 60, shoe: '#F4EFE3', skin: '#E8B98F' };
const kF = (o = {}) => ({ hair: 'quiff', hairFill: '#15110f', eye: 1, pupil: .36, ...o });
const bF = (o = {}) => ({ hair: 'part', hairFill: '#15110f', specs: true, eye: 1, pupil: .34, ...o });
const IDLE = [[-60, 110, -80, 200], [60, 110, 80, 200]];
const burnAmt = (t) => sm(pr(t, 7.9, 9.0)) * (1 - sm(pr(t, 21.6, 22.3)));
const CAM = [[0, 540, 960, 1], [1.1, 540, 960, 1], [1.35, 800, 800, 1.7], [4.0, 800, 800, 1.8], [4.3, 300, 800, 1.8], [6.7, 300, 800, 1.85], [7.2, 540, 960, 1], [8.9, 540, 960, 1.05],
  [9.1, 640, 900, 1.25], [11.5, 640, 900, 1.2], [11.9, 540, 150, .6], [15.5, 540, 150, .6], [15.9, 760, 820, 1.55], [18.4, 760, 820, 1.55], [18.75, 540, 960, 1.05], [21.2, 540, 960, 1.05], [21.5, 600, 900, 1.3], [DUR, 600, 900, 1.4]];
function camAt(t) { for (let i = 0; i < CAM.length - 1; i++) { const a = CAM[i], b = CAM[i + 1]; if (t <= b[0]) { const u = sm((t - a[0]) / (b[0] - a[0] || 1)); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u), v: Math.abs(b[1] - a[1]) * (u > 0 && u < 1 ? 1 : 0) / ((b[0] - a[0]) || 1) } } } const l = CAM[CAM.length - 1]; return { x: l[1], y: l[2], z: l[3], v: 0 } }
const shake = (t) => { let a = 0; for (const [t0, A] of [[L[2].s, 16], [1.4, 6], [L[4].s + 1.6, 10]]) if (t > t0) a += A * Math.exp(-(t - t0) * 7); return a };

function sunPos(t) { const a = L[1].e + .1, b = L[2].s - .1; if (t < a) return [880, 430 + Math.sin(t * 2) * 8]; if (t > b) return [880, 400 + Math.sin(t * 2) * 8]; const u = (t - a) / (b - a); if (u < .3) return [lerp(880, 1500, u / .3), 430]; const v = (u - .3) / .7; return [lerp(-500, 880, sm(v)), lerp(430, 400, v) - 250 * Math.sin(Math.PI * v)] }
function cloud(x, y, s) { for (const [a, b, r] of [[0, 0, 70], [80, -20, 90], [170, 10, 70], [90, 30, 80]]) eoval(x + a * s, y + b * s, r * s, r * .7 * s, '#fff', 5, INK, 1.4) }
function park(t) {
  const hot = sm(pr(t, 7.9, 9.2)); const SKY = mixc('#BFE4F5', '#FFB46A', hot), G1 = mixc('#6FBB55', '#A9B84A', hot), G2 = mixc('#8FD16A', '#C2C455', hot);
  c.fillStyle = SKY; c.fillRect(-1500, -1500, 4200, FLOOR + 1500); c.fillStyle = G1; c.beginPath(); c.ellipse(260, FLOOR - 110, 560, 230, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(860, FLOOR - 90, 620, 300, 0, Math.PI, 0); c.fill();
  c.fillStyle = G2; c.fillRect(-1500, FLOOR - 100, 4200, 2600); eline([[-1500, FLOOR - 100], [2700, FLOOR - 104]], 5, '#4b8f3a');
  for (let i = 0; i < 3; i++) cloud(((i * 560 + t * (30 + i * 10)) % 1900) - 500, 300 + (i % 2) * 140, .9 - i * .1);
  const [sx, sy] = sunPos(t); eoval(sx, sy, 72, 72, '#FFD84A', 7, INK, 2); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .8; eline([[sx + Math.cos(a) * 88, sy + Math.sin(a) * 88], [sx + Math.cos(a) * 130, sy + Math.sin(a) * 130]], 6, INK, 2) }
  if (hot > .4) { eline([[sx - 38, sy - 30], [sx - 8, sy - 20]], 7, INK, 1); eline([[sx + 38, sy - 30], [sx + 8, sy - 20]], 7, INK, 1) }
  for (const x of [-60, 1010]) { eline([[x, FLOOR - 80], [x + 6, FLOOR - 400]], 12, '#6B4A2B', 2); eoval(x, FLOOR - 480, 150, 125, mixc('#58B15E', '#9aa83e', hot), 7, INK, 2.4) }
}
function steam(x, y, t, a) { c.save(); c.globalAlpha = .65 * a; c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const px = x - 90 + i * 60, ph = (t * .9 + i * .27) % 1; c.beginPath(); c.moveTo(px, y - ph * 120); c.bezierCurveTo(px + 20, y - 40 - ph * 120, px - 20, y - 80 - ph * 120, px, y - 120 - ph * 120); c.stroke() } c.restore() }
function sweat(x, y, t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i * .33) % 1; drop(x + (i - 1) * 80, y + ph * 90, .9, '#6FB7E8') } c.restore() }
function dust(x, t, dir) { for (let i = 0; i < 5; i++) { const u = ((t * 3 + i * .2) % 1); c.save(); c.globalAlpha = .55 * (1 - u); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - dir * (u * 70 + i * 14), FLOOR - 10 - u * 40, 10 + u * 22, 0, 7); c.fill(); c.restore() } }
function tomato(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, 0, 70, 62, '#e5372b'); ell(-22, -20, 16, 10, 'rgba(255,255,255,.55)', 0); poly([[0, -58], [-26, -78], [-8, -52], [-40, -48], [-6, -42], [-14, -22], [0, -40], [14, -22], [6, -42], [40, -48], [8, -52], [26, -78]], '#2c9a3e', 6); c.restore() }
function crown(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); poly([[-70, 40], [-90, -40], [-35, 0], [0, -60], [35, 0], [90, -40], [70, 40]], P.yellow, 9); ell(0, -62, 12, 12, P.red, 5); ell(-90, -44, 11, 11, P.red, 5); ell(90, -44, 11, 11, P.red, 5); c.restore() }
function bottle(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(-34, -50, 68, 100, 14, '#ffffff'); rr(-22, -76, 44, 30, 8, '#ff7a2b'); ell(0, 8, 20, 20, '#ffd23a', 6); c.restore() }
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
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


export function draw(t) {
  setBoil(Math.floor(t * 10)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const cm = camAt(t), sh = shake(t), burn = burnAmt(t), dx = Math.sin(t * 71) * sh, dy = Math.cos(t * 93) * sh;
  c.save(); c.translate(W / 2 + dx, H / 2 + dy); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  park(t);
  const tk = talking('k', t), tb = talking('b', t), tn = talking('n', t);
  const batSkin = mixc('#E8B98F', '#E04632', burn), bsk = batSkin;
  // ---- Kalu / Battery state ----
  let kx = KX, bx = BX, ky = FLOOR, by = FLOOR, ko = { arms: IDLE }, bo = { arms: IDLE }, kfc, bfc, kflip = 1, bflip = -1, bs = .95, ks = .95;
  const sw = Math.sin(t * 3) * .015;
  kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk), brow: 0 }); bfc = bF({ mouth: tb ? 'open' : 'flat', open: flap(t, tb), brow: 0 });
  if (t < L[0].s) { // walk in from both sides
    const u = sm(clamp(t / (L[0].s - .05))); kx = lerp(-200, KX, u); bx = lerp(1300, BX, u); const kw = walk(t * 9, .9), bw = walk(t * 9 + 1.3, .9);
    ko = { ...kw }; bo = { ...bw }; ky = FLOOR - 0; kfc = kF({ mouth: 'smile', look: [.7, 0] }); bfc = bF({ mouth: 'smile', look: [-.7, 0] }) }
  // L0: Battery taunts, points at Kalu
  if (t >= L[0].s && t < L[1].s) { const u = t - L[0].s; bo = { arms: [[-60, 110, -80, 200], [70, 20 + Math.sin(u * 9) * 14, 190 + Math.sin(u * 9) * 10, -30 + Math.sin(u * 12) * 12]], lean: -.06, tilt: Math.sin(u * 5) * .06 }; bfc = bF({ mouth: tb ? 'open' : 'grin', open: flap(t, tb), brow: .6, look: [-.8, 0] }); kfc = kF({ mouth: 'flat', brow: -.6, look: [.9, .1] }); ko = { arms: [[-60, 110, -70, 200], [60, 110, 50, 190]], lean: .02 } }
  // L1: Kalu answers, points up at the sun
  if (t >= L[1].s && t < L[1].e + .6) { const u = t - L[1].s; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .5, look: [.5, -.4] }); ko = { arms: [[-60, 110, -80, 200], [70, 0, 120 + Math.sin(u * 6) * 14, -150 - Math.sin(u * 8) * 16]], lean: .04, tilt: Math.sin(u * 5) * .05 }; bfc = bF({ mouth: 'flat', brow: .3, look: [-.4, -.5] }); bo = { arms: [[-60, 110, -50, 180], [60, 110, 60, 180]] } }
  // wait/timelapse: arms on hips, both squint at sun, Battery reddens
  if (t >= L[1].e + .6 && t < L[2].s) { const u = t - L[1].e; ko = { arms: [[-80, 70, -40, 160], [80, 70, 40, 160]], lean: sw }; bo = { arms: [[-80, 70, -40, 160], [80, 70, 40, 160]], lean: -sw }; kfc = kF({ mouth: 'flat', brow: -.2, look: [.4, -.6], eye: .8 }); bfc = bF({ mouth: 'wobble', brow: .6, look: [-.4, -.6], eye: .8 }) }
  // L2: Battery runs around screaming, hops, flailing
  let hop = 0;
  if (t >= L[2].s - .05 && t < L[3].s + .1) { const u = t - L[2].s; const run = u < 2.3; if (run) { const ph = u * 11; bx = BX + 190 * Math.sin(u * 3.0); hop = Math.abs(Math.sin(ph / 2)) * 150; bo = { arms: [[60, -60 - Math.sin(ph) * 30, 90, -230 + Math.sin(ph) * 40], [-60, -60 + Math.sin(ph) * 30, -90, -230 - Math.sin(ph) * 40]], tilt: Math.sin(ph) * .12, ...walk(ph, .7) , arms: [[60, -60 - Math.sin(ph) * 30, 90, -230 + Math.sin(ph) * 40], [-60, -60 + Math.sin(ph) * 30, -90, -230 - Math.sin(ph) * 40]] }; bo.hop = 0; bflip = Math.cos(u * 3.0) > 0 ? -1 : 1 }
    bfc = bF({ mouth: 'scream', open: flap(t, tb), brow: .9, eye: 1.25, pupil: .2 }); kfc = kF({ mouth: 'smile', brow: .2, look: [.9, 0] }); ko = { arms: [[-60, 110, -80, 200], [60, 20, 110, -60]], lean: .03 + Math.sin(u * 6) * .02 } }
  // L3 narrator: both stand, Battery rubs his back, Kalu proud arms up
  if (t >= L[3].s - .3 && t < L[4].s) { ko = { arms: [[-60, 110, -30, 190], [60, 110, 30, 190]], lean: sw }; kfc = kF({ mouth: 'smile', brow: .3, look: [-.5, -.5] }); bo = { arms: [[-60, 60, -110, -10], [60, 110, 80, 200]], tilt: Math.sin(t * 7) * .04, lean: .04 }; bfc = bF({ mouth: 'wobble', brow: .8, eye: 1.2, pupil: .22 }) }
  // L4: Kalu pokes Battery, Battery winces
  const tBack = wordT('back', L[4].s + 2.0, 4), tGl = wordT('glasses', L[4].s + .8, 4);
  if (t >= L[4].s - .05 && t < L[5].s) { const u = t - L[4].s; const pk = sm(pr(t, tBack - .25, tBack)) * (1 - sm(pr(t, tBack + .35, tBack + .6)));
    ko = { arms: [[-60, 110, -80, 200], [60 + 20 * pk, 50, 140 + 110 * pk, 10]], lean: .03 + .1 * pk }; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .5, look: [.8, 0] });
    bo = { arms: [[-60, 110, -80, 200], [60, 70, 110, 10]], tilt: Math.sin(u * 3) * .04 + .08 * pk, lean: -.05 * pk, hop: 40 * pk * Math.abs(Math.sin(u * 20)) }; bfc = bF({ mouth: 'frown', brow: 1, eye: 1.2, pupil: .22 }); if (pk > .5) bfc = bF({ mouth: 'scream', open: .8, brow: 1, eye: 1.4, pupil: .16 }) }
  // L5: Battery bows apologising, Kalu smug; crown drops
  if (t >= L[5].s - .05 && t < L[6].s) { const u = t - L[5].s; const bow = Math.sin(Math.PI * clamp(u / 1.6)) * (u < 1.6 ? 1 : 0); bo = { arms: [[-40, 130, 20, 230], [40, 130, -20, 230]], lean: .12 * bow, tilt: .18 * bow, nod: 0 }; bfc = bF({ mouth: tb ? 'open' : 'wobble', open: flap(t, tb), brow: 1, eye: 1.1, pupil: .26, look: [-.2, .6] }); ko = { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: -.03 }; kfc = kF({ mouth: 'grin', brow: .3, eye: .8, look: [.8, .3] }) }
  // L6: Kalu throws cream, Battery catches
  const tc = wordT('cream', L[6].s + .6, 6);
  if (t >= L[6].s - .05) { const th = sm(pr(t, tc - .5, tc - .15)); ko = { arms: [[-60, 110, -80, 200], [60, 20 - 40 * th, 100 + 70 * th, -140 + 60 * th]], lean: .02 + .08 * th }; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .4, look: [.9, 0] });
    const ct = sm(pr(t, tc + .3, tc + .45)); bo = { arms: [[-60, 110, -80, 200], [60, 70 - 20 * ct, 120, 0 + 20 * ct]], lean: .02 }; bfc = bF({ mouth: t > tc + .45 ? 'smile' : 'flat', brow: t > tc + .45 ? .3 : .6, look: [-.6, 0] }); if (t > tc + .5) { hop = Math.abs(Math.sin((t - tc - .5) * 8)) * 40 * Math.max(0, 1 - (t - tc - .5) * .6) } }
  // draw
  dust(kx, t, 1); 
  if (t < L[0].s) { dust(kx, t, 1); dust(bx, t, -1) }
  c.save(); c.globalAlpha = .18; c.fillStyle = '#000'; c.beginPath(); c.ellipse(kx, FLOOR + 6, 130, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(bx, FLOOR + 6, 130 * (1 - hop / 400), 22, 0, 0, 7); c.fill(); c.restore();
  man({ ...KAL, x: kx, y: ky, s: ks, flip: kflip, ...ko, face: kfc });
  man({ ...BAT, skin: bsk, body: BAT.body, x: bx, y: by, s: bs, flip: bflip, ...bo, hop: (bo.hop || 0) + hop, face: bfc });
  if (burn > .3) { steam(bx, FLOOR - 640 * bs - hop, t, burn * (t < L[3].s ? .9 : .5)); sweat(bx + 150, FLOOR - 640 * bs - hop, t, burn) }
  // tomato
  { const tt = wordT('tomato', L[2].s + 1.4, 2); const u = t - tt; if (u > -.1 && u < 1.4) { const k = back(clamp((u + .1) / .25)) * (1 - pr(u, 1.1, 1.4)); tomato(bx, FLOOR - 820 - hop - Math.sin(u * 5) * 18, k * 1.1) } }
  { const u = t - tGl; if (u > 0 && u < 1.5) { const k = back(u / .2) * (1 - pr(u, 1.3, 1.5)); c.save(); c.translate(bx - 40, FLOOR - 780); c.scale(k, k); rr(-130, -34, 260, 68, 14, '#fff', 7); txtI('EYES SAFE', 0, 2, 40, P.green); c.restore() } }
  { const u = t - tBack; if (u > .1 && u < 1.3) { const k = back((u - .1) / .2) * (1 - pr(u, 1.1, 1.3)); c.save(); c.translate(bx + 40, FLOOR - 420); c.rotate(-.1); c.scale(k, k); burst(0, 0, 130, 190, 10, '#fff', 0, 8); txtI('NO SHIELD!', 0, 0, 52, P.red); c.restore() } }
  { const tk2 = wordT('King', L[5].s + 1.8, 5); const u = t - tk2; if (u > -.05) { const yy = FLOOR - 840 - lerp(320, 0, back(clamp((u + .05) / .35))); crown(kx, yy, 1.0); if (u > .1 && u < 2) for (let i = 0; i < 26; i++) { const a = i * 2.4, sp = 160 + (i * 37) % 260, px = kx + Math.cos(a) * sp * u * .8, py = FLOOR - 860 + Math.sin(a) * sp * u * .6 + 520 * u * u * .5; c.save(); c.translate(px, py); c.rotate(u * 6 + i); c.fillStyle = ['#ff4d6d', '#ffd23a', '#4fd6ee', '#7ddf64'][i % 4]; c.fillRect(-8, -5, 16, 10); c.restore() } } }
  { const u = t - (tc - .2); if (u > 0 && u < .5) { const k = u / .5; bottle(lerp(kx + 160, bx - 120, k), FLOOR - 640 - Math.sin(k * Math.PI) * 240, k * 12, 1) }
    if (t > tc + .3) { const u2 = t - tc - .3; c.save(); c.globalAlpha = clamp(1 - (u2 - 1.2) * 1.2); for (const [dx2, dy2, r] of [[-30, -480, 36], [40, -420, 30], [-10, -360, 24]]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(bx + dx2, FLOOR + dy2 + u2 * 18, r * clamp(u2 * 6), 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke() } c.restore() } }
  sound('SIZZLE!', bx - 50, FLOOR - 940, 96, .1, L[2].s + .1, t, 1.0, '#ffd9a0'); sound('OUCH!', KX + 100, FLOOR - 900, 96, -.1, L[2].s + 1.4, t, .9, P.white); sound('SPLAT!', bx + 40, FLOOR - 900, 90, .08, tc + .35, t, .9);
  c.restore();
  // ---- screen overlays ----
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const spd = Math.max(...[1.15, 4.0, 15.8].map(a => t > a ? Math.exp(-(t - a) * 5) : 0));
  if (spd > .05) { c.save(); c.globalAlpha = .45 * spd; c.strokeStyle = '#fff'; c.lineWidth = 6; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2 + .05, r1 = 520 + (i * 53) % 160; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r1, H / 2 + Math.sin(a) * r1); c.lineTo(W / 2 + Math.cos(a) * 1500, H / 2 + Math.sin(a) * 1500); c.stroke() } c.restore() }
  { const u = t - 1.3; if (u > 0 && u < 2.3) { const k = back(u / .2) * (1 - pr(u, 2.1, 2.3)); c.save(); c.translate(W / 2, 250); c.rotate(-.05); c.scale(k, k); rr(-420, -90, 840, 180, 16, P.white, 12); txtI('WHY SO DARK?!', 0, 4, 100, P.red); c.restore() } }
  { const a = L[1].e + .1, b = L[2].s - .05; const u = pr(t, a, a + .2) * (1 - pr(t, b - .2, b)); if (u > 0) { c.save(); c.globalAlpha = u; c.translate(W / 2, 270); ell(0, 0, 130, 130, P.white, 12); for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; ln(Math.sin(an) * 104, -Math.cos(an) * 104, Math.sin(an) * 120, -Math.cos(an) * 120, 6) }
      const sp = (t - a) / (b - a), hand = (ang, len, w) => ln(0, 0, Math.sin(ang) * len, -Math.cos(ang) * len, w); hand(sp * Math.PI * 4, 95, 8); hand(sp * Math.PI * 4 / 12, 60, 12); ell(0, 0, 10, 10, P.red, 0); c.restore();
      c.save(); c.globalAlpha = u; c.translate(W / 2, 480); c.rotate(-.04); rr(-380, -80, 760, 160, 10, P.yellow, 12); txtI('1 HOUR... 2 HOURS...', 0, 4, 66, P.ink, P.yellow); c.restore() } }
  panelK(t);
  if (burn > 0) { const g = c.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(255,90,0,0)'); g.addColorStop(1, `rgba(255,70,0,${.3 * burn})`); c.fillStyle = g; c.fillRect(0, 0, W, H) }
  c.restore();
  captions(groups, t, /(melanin|tomato|burns?|King|sun|dark|cream|back)/i, 1650);
  c.restore();
}
export const cues = [];
