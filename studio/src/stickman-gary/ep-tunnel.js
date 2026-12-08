// 2026-12-08 Professor Kaalu WHAT IF (English): fall through a tunnel in the Earth. Ideal model: ~42 min for EVERY straight tunnel; ~28,000 km/h at the centre.
// Sources: Wikipedia "Gravity train" (2530 s, all chords equal, arrives at rest); Klotz, Am. J. Phys. 83, 231 (2015) arXiv:1308.1342 (real Earth ~38 min through the centre).
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, sm, outBack, outCubic, PAL, FONT } = X;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
const env = (sp, t) => ENV[sp][Math.floor(t * 30)] || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .75 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[16], neck: 58, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[16], neck: 58 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, brow: .2, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 60, 200, 30]], pointDown: [[-60, 100, -70, 195], [100, 80, 170, 190]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], clutch: [[-90, 30, -52, -140], [90, 30, 52, -140]],
  think: [[-60, 100, -70, 195], [90, 70, 24, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], wide: [[-140, 20, -230, -20], [140, 20, 230, -20]], palm: [[-60, 100, -70, 195], [100, 20, 130, -110]] };
// ---------- Earth cross-section ----------
function earth(cx, cy, r) {
  const ringc = (rr, col) => { c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.fillStyle = col; c.fill() };
  c.save(); c.shadowColor = 'rgba(124,149,255,.55)'; c.shadowBlur = 60; ringc(r, '#2F6FC0'); c.restore();
  // land patches on the crust rim
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); c.fillStyle = '#4FAE6A'; for (const [a, s] of [[.4, 80], [2.1, 105], [3.5, 70], [4.6, 90], [5.6, 60]]) { c.beginPath(); c.arc(cx + Math.cos(a) * r * .99, cy + Math.sin(a) * r * .99, s * r / 400, 0, 7); c.fill() } c.restore();
  ringc(r * .93, '#C4532F'); ringc(r * .55, '#F08A3A'); ringc(r * .28, '#FFD25A');
  c.lineWidth = 8; c.strokeStyle = INK; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
}
function tunnel(x1, y1, x2, y2, w) { c.save(); c.lineCap = 'butt'; c.strokeStyle = INK; c.lineWidth = w + 12; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = '#FBF3DE'; c.lineWidth = w; c.stroke(); c.restore() }
// falling mini Kalu (centre of body at x,y)
function faller(x, y, s, t, face = {}, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); P(KAL, kF({ eye: 1.25, pupil: .25, mouth: 'grin', brow: .7, ...face }), 0, 330 * s, s, { arms: A.up, legs: [[-70, -150, -90, -20 - Math.sin(t * 9) * 25], [70, -150, 90, -20 + Math.sin(t * 9) * 25]] }); c.restore() }
const E0 = { x: 540, y: 905, r: 390 };
function mainEarth(t, o = {}) { const { x, y, r } = E0; earth(x, y, r); tunnel(x, y - r - 4, x, y + r + 4, o.w || 150) }
function space(t) { X.board(W, H, 'dark', t); c.save(); for (let i = 0; i < 70; i++) { const s = Math.sin(i * 91.7) * 43758.5, f = s - Math.floor(s), g = Math.sin(i * 37.3) * 9631.1, h = g - Math.floor(g); c.globalAlpha = .25 + .5 * Math.abs(Math.sin(t * 1.3 + i)); c.fillStyle = PAL.cream; c.beginPath(); c.arc(f * W, (h * H + t * 8) % H, 2 + (i % 3), 0, 7); c.fill() } c.restore() }
function header(t, mode, tagText, src = 'AM. J. PHYS. 2015') { if (src === '' && tagText) src = 'AM. J. PHYS. 2015'; X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 217, mode) }
function shade(a = .8, h = 300) { c.save(); const g = c.createLinearGradient(0, 0, 0, 230 + h); g.addColorStop(0, `rgba(15,19,34,${a})`); g.addColorStop(.7, `rgba(15,19,34,${a * .85})`); g.addColorStop(1, 'rgba(15,19,34,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 230 + h); c.restore() }
function head(lines, t, t0, mode, size = 108, y = 330) { X.headline(lines, W, y, t, t0, mode, size) }
function presenter(t, who, arms, face, o = {}) { const k = who === 'k', px = 220; const g = c.createRadialGradient(px, 1760, 60, px, 1760, 330); g.addColorStop(0, '#FFF6E0'); g.addColorStop(.72, '#F6EFDF'); g.addColorStop(1, 'rgba(246,239,223,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(px, 1770, 300, 340, 0, 0, 7); c.fill(); P(k ? KAL : BAT, (k ? kF : bF)({ ...mouth(who, t, 'smile', 'scream'), ...face }), px, 2085, .76, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
// ---------- world: drill site at dusk ----------
const FLOOR = 1480, HOLE = { x: 540, y: 1535 };
function site(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#2B2E63'); g.addColorStop(.5, '#B5578A'); g.addColorStop(1, '#F8B86B'); c.fillStyle = g; c.fillRect(-600, -500, 2300, 2000);
  c.fillStyle = '#FFE3A1'; c.beginPath(); c.arc(820, 800, 110, 0, 7); c.fill();
  const hill = (y, col, k) => { c.fillStyle = col; c.beginPath(); c.moveTo(-600, FLOOR); for (let x = -600; x <= 1700; x += 230) c.lineTo(x, y + Math.sin(x * .011 + k) * 90); c.lineTo(1700, FLOOR); c.fill() };
  hill(1080, '#7C4A7A', 1); hill(1250, '#55356A', 3.4);
  // drill rig
  line([[40, 1360], [150, 640]], 14, INK, 1); line([[260, 1360], [150, 640]], 14, INK, 1); for (let i = 0; i < 6; i++) { const y = 1300 - i * 110, k = (y - 640) / 720; line([[150 - 110 * k, y], [150 + 110 * k, y - 60]], 7, INK, 1) }
  rect(126, 640, 48, 620, '#E39B1B', 7, INK, 1); shape([[110, 1260], [190, 1260], [150, 1360]], '#9AA3AD', 7, INK, 1);
  rect(-600, FLOOR - 120, 2300, 900, '#C98A4E', 0, INK, 0); line([[-600, FLOOR - 120], [1700, FLOOR - 120]], 9, INK, 1);
  for (let i = 0; i < 26; i++) { const x = (i * 197) % 1100 - 10, y = FLOOR - 70 + (i * 83) % 460; oval(x, y, 10 + (i % 3) * 6, 7, '#A86C3A', 0, INK, 1) }
}
function hole(t) { // in front of / between the two boys
  const { x, y } = HOLE; oval(x, y, 232, 84, '#F5B63A', 8, INK, 1); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.save(); c.strokeStyle = INK; c.lineWidth = 22; c.beginPath(); c.ellipse(x, y, 214, 72, 0, a, a + .24); c.stroke(); c.restore() }
  oval(x, y, 194, 62, '#1B1020', 7, INK, 1); c.save(); const gl = c.createRadialGradient(x, y + 14, 4, x, y + 14, 130); gl.addColorStop(0, `rgba(255,170,60,${.8 + .15 * Math.sin(t * 5)})`); gl.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = gl; c.beginPath(); c.ellipse(x, y, 190, 60, 0, 0, 7); c.fill(); c.restore()
}
function boys(t, k = {}, b = {}) {
  if (!k.hide) P(KAL, kF({ ...mouth('k', t, 'smile', 'scream'), ...k.face }), k.x || 245, FLOOR + 40, .8, { arms: k.arms || A.down, lean: (k.lean || 0) + Math.sin(t * 2) * .008, tilt: k.tilt || 0, hop: k.hop || 0 });
  if (!b.hide) P(BAT, bF({ ...mouth('b', t, 'flat', 'scream'), ...b.face }), b.x || 835, FLOOR + 40, .8, { arms: b.arms || A.down, lean: b.lean || 0, tilt: b.tilt || 0, hop: b.hop || 0 });
}
const hopAt = (t, a, d = .34, h = 30) => t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) * h : 0;
// ---------- scenes ----------
function sHook(t) { // 0 .. T1
  const { x, y, r } = E0; space(t);
  const cutB = 1.65, cutC = 3.55;
  if (t < cutB) {
    c.save(); cam(540, 960, 1 + t * .03); mainEarth(t);
    const u = clamp(t / 1.85); faller(x, lerp(y - r + 110, y - 60, u * u * .6 + u * .4), .27, t); c.restore();
    head(['FALL THROUGH', '*EARTH?*'], t, -.6, 'dark', 118, 315);
  } else if (t < cutC) {
    c.save(); cam(540, 960, 1.04 + (t - cutB) * .03); mainEarth(t); faller(x, lerp(y - 60, y + 120, pr(t, cutB, cutC)), .27, t); c.restore();
    shade(.92, 640);
    X.bigNumber(42, 540, 490, 'dark', { u: pr(t, cutB + .02, cutB + .75), size: 330 }); X.label('MINUTES', 540, 720, 'dark', { size: 110, align: 'center', font: FONT.head, weight: 400, a: pr(t, cutB + .35, cutB + .65) });
  } else {
    c.save(); cam(540, 1000, 1.12 + (t - cutC) * .035); mainEarth(t); const u = pr(t, cutC, T[1]); faller(x, lerp(y - r + 130, y + r - 80, u * u * (3 - 2 * u)), .3, t, { mouth: 'scream', open: 1, eye: 1.4 }); c.restore();
    shade(.9, 360); head(['JUST BY', '*FALLING!*'], t, cutC + .02, 'dark', 128, 320);
  }
  header(t, 'dark', 'WHAT IF', '');
}
function sShock(t) { // T1 .. T2 : Battery by the hole
  const a = T[1] - .06, two = t >= T[1] + .95; c.save();
  if (two) cam(540, 1150, 1.08 + (t - T[1] - .95) * .04); else cam(800, 1060, 1.6 + (t - a) * .04);
  site(t); hole(t); boys(t, { face: { mouth: 'grin', look: [.8, 0], brow: .5 }, arms: A.pointDown, hide: !two },
    { face: { brow: -.9, eye: 1.35, pupil: .18, look: two ? [-.6, .7] : [0, 0] }, arms: two ? A.up : A.clutch, hop: hopAt(t, T[1] + .02, .34, 36), lean: two ? .06 : 0 });
  c.restore(); header(t, 'dark');
}
function sTunnel(t) { // T2 .. T3
  const a = T[2] - .08, cut = T[2] + 1.9, jump = T[2] + 2.98;
  if (t < cut) {
    c.save(); cam(500, 1160, 1.12 + (t - a) * .028); site(t); hole(t);
    boys(t, { face: { brow: .8, look: [.8, .5], eye: 1.1 }, arms: t < T[2] + .8 ? A.wide : A.pointDown, hop: hopAt(t, T[2]), lean: t > T[2] + .8 ? .06 : 0 }, { face: { brow: -.5, look: [-.6, .8] }, arms: A.think, tilt: .05 }); c.restore();
    shade(.9, 400); header(t, 'dark'); head(['A TUNNEL', '*THROUGH EARTH*'], t, T[2] + .15, 'dark', 118);
  } else {
    const { x, y, r } = E0; space(t); c.save(); cam(540, 900, 1 + (t - cut) * .02); mainEarth(t);
    const u = pr(t, jump, T[3] + .2); faller(x, y - r - 20 + (u > 0 ? u * u * 330 : Math.sin(t * 6) * 6), .27, t); c.restore();
    header(t, 'dark', 'THE IDEAL TUNNEL', '');
    X.banner('NO AIR', 290, 320, { u: pr(t, cut + .02, cut + .35), kind: 'blue', size: 82 }); X.banner('NO FRICTION', 740, 320, { u: pr(t, cut + .4, cut + .75), kind: 'blue', size: 82 });
    if (t >= jump) { const k = pr(t, jump, jump + .35); c.globalAlpha = k; line([[x + 170, y - 120], [x + 170, y + 110]], 22, '#fff', 1); shape([[x + 132, y + 95], [x + 208, y + 95], [x + 170, y + 165]], '#fff', 7, INK, 1); X.label('GRAVITY', x + 170, y + 215, 'dark', { size: 46, align: 'center' }); c.globalAlpha = 1 }
  }
}
function sSpeed(t) { // T3 .. T4
  const a = T[3] - .08, { x, y, r } = E0; space(t);
  c.save(); const z = lerp(1.18, 1.3, pr(t, a, T[4])); cam(540, y + 40, z); mainEarth(t); const u = pr(t, a, T[3] + 1.5);
  const fy = lerp(y - 240, y, u); for (let i = 1; i <= 3; i++) { line([[x - 45, fy - 90 - i * 55], [x - 45, fy - 130 - i * 55]], 8, PAL.blue, 1); line([[x + 45, fy - 100 - i * 55], [x + 45, fy - 140 - i * 55]], 8, PAL.blue, 1) }
  faller(x, fy, .26, t, { mouth: 'scream', open: 1, eye: 1.45, pupil: .18 }); c.restore();
  shade(.95, 430);
  header(t, 'dark', 'AT THE CENTRE', 'IDEAL MODEL');
  X.bigNumber(28000, 540, 390, 'dark', { u: pr(t, T[3] + .9, T[3] + 1.9), size: 250, suffix: '+' });
  X.label('KM PER HOUR', 540, 555, 'dark', { size: 74, align: 'center', font: FONT.head, weight: 400, a: pr(t, T[3] + 1.1, T[3] + 1.5) });
  presenter(t, 'k', t < T[3] + 1 ? A.think : A.up, { brow: .7, eye: 1.15, look: [.5, -.7] }, { hop: hopAt(t, T[3] + 1.05) });
}
function farSide(t) { // sunny far side of the planet
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7EC8F2'); g.addColorStop(1, '#DDF3FF'); c.fillStyle = g; c.fillRect(-600, -500, 2300, 2900);
  for (const [x, y, s] of [[180, 560, 1], [880, 760, .8], [620, 420, .6]]) { c.fillStyle = '#fff'; for (const [dx, dy, rr] of [[-70, 10, 55], [0, -15, 80], [75, 12, 55]]) { c.beginPath(); c.arc(x + dx * s + t * 6, y + dy * s, rr * s, 0, 7); c.fill() } }
  rect(-600, 1420, 2300, 900, '#5FA862', 9, INK, 1);
}
function sFly(t) { // T4 .. T5 : Battery imagines the exit
  const a = T[4] - .06, cu = t >= T[4] + 1.65; c.save();
  if (!cu) {
    cam(540, 960, 1 + (t - a) * .03); farSide(t); oval(540, 1500, 190, 56, '#1B1020', 9, INK, 1);
    const u = outCubic(pr(t, a + .15, a + 1.55)); const by = lerp(1480, 900, u);
    c.save(); c.beginPath(); c.rect(-600, -500, 2300, 1990 + (u > .5 ? 600 : 0)); c.clip(); P(BAT, bF({ ...mouth('b', t, 'open', 'scream'), eye: 1.35, pupil: .18, brow: -.8 }), 540, by + 300, .7, { arms: A.up, legs: [[-80, -150, -120, -30], [60, -150, 100, 10]] }); c.restore();
    c.restore(); header(t, 'cream', 'BATTERY\'S FEAR', ''); head(['FLY OUT...', '*AND CRASH?*'], t, a + .1, 'cream', 118);
  } else {
    cam(835, 1070, 1.75 + (t - T[4] - 1.65) * .05); site(t); hole(t); boys(t, { hide: true }, { face: { brow: -1, eye: 1.4, pupil: .15 }, arms: A.clutch, tilt: -.06 }); c.restore(); header(t, 'dark');
  }
}
function sBrake(t) { // T5 .. T6 : you slow and stop at the exit
  const a = T[5] - .08, { x, y, r } = E0; space(t);
  const u = pr(t, T[5] + .55, T[5] + 3.1), v = Math.sin(u * Math.PI / 2); // from centre, decelerating to rest at the exit
  const fy = lerp(y, y + r - 40, v), speed = Math.round(28400 * Math.cos(u * Math.PI / 2) / 100) * 100;
  c.save(); cam(540, 920, 1.04 + (t - a) * .015); mainEarth(t);
  if (u < .95) { const k = pr(t, T[5] + .5, T[5] + .9); c.globalAlpha = k; line([[x + 150, y + 230], [x + 150, y + 40]], 20, '#fff', 1); shape([[x + 115, y + 55], [x + 185, y + 55], [x + 150, y - 5]], '#fff', 7, INK, 1); X.label('GRAVITY', x + 150, y + 270, 'dark', { size: 40, align: 'center', a: k }); c.globalAlpha = 1 }
  faller(x, fy, .26, u < 1 ? t : 0, { mouth: u > .9 ? 'smile' : 'wobble', eye: u > .9 ? 1 : 1.2 }); c.restore();
  header(t, 'dark', 'THE FAR HALF', '');
  if (u > 0 && u < 1) { head(['SLOWER...'], t, T[5] + .55, 'dark', 130, 330); X.label(speed.toLocaleString('en-US') + ' KM/H', 540, 450, 'dark', { size: 62, align: 'center', color: PAL.blueSoft }) }
  if (t < T[5] + .55) X.stamp('NOPE!', 540, 360, { u: pr(t, T[5] + .02, T[5] + .5), color: 'coral', size: 130, mode: 'dark' });
  if (u >= 1) { X.banner('STOPS AT THE EXIT', 540, 330, { u: pr(t, T[5] + 3.1, T[5] + 3.45), kind: 'green', size: 92 }); X.label('0 KM/H', 540, 450, 'dark', { size: 62, align: 'center', color: PAL.blueSoft }) }
  presenter(t, 'k', t < T[5] + .6 ? A.palm : u < 1 ? A.wide : A.point, { brow: t < T[5] + .6 ? -.4 : .6, look: [.5, -.6] }, { tilt: u > 0 && u < 1 ? .07 : 0 });
}
function sShort(t) { // T6 .. T7 : Delhi to Mumbai?
  const a = T[6] - .06, map = t >= T[6] + 1.55;
  if (!map) { c.save(); cam(800, 1090, 1.45 + (t - a) * .045); site(t); hole(t); boys(t, { hide: true }, { face: { brow: -.3, look: [0, -.8], eye: .9 }, arms: A.think, tilt: .1 }); c.restore(); header(t, 'dark'); head(['A *SHORT* ONE?'], t, T[6] + .15, 'dark', 120) }
  else {
    space(t); const cx = 540, cy = 1750, r = 1000, a1 = -Math.PI / 2 - .33, a2 = -Math.PI / 2 + .33;
    c.save(); cam(540, 960, 1 + (t - T[6] - 1.55) * .035); earth(cx, cy, r);
    const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], p2 = [cx + Math.cos(a2) * r, cy + Math.sin(a2) * r];
    for (const [p, n] of [[p1, 'MUMBAI'], [p2, 'DELHI']]) { oval(p[0], p[1], 24, 24, PAL.coral, 7, INK, 1); X.label(n, p[0], p[1] - 75, 'dark', { size: 58, align: 'center', font: FONT.head, weight: 400 }) }
    const u = pr(t, T[6] + 1.75, T[6] + 2.4); if (u > 0) tunnel(p2[0], p2[1], lerp(p2[0], p1[0], u), lerp(p2[1], p1[1], u), 34); c.restore();
    header(t, 'dark', 'TINY TRIP', ''); head(['DELHI TO', '*MUMBAI?*'], t, T[6] + 1.57, 'dark', 120);
  }
}
const rider = (p0, p1, s) => { const k = (1 - Math.cos(Math.PI * s)) / 2; return [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k)] };
function sPayoff(t) { // T7 .. end
  const a = T[7] - .08, all = t >= T[7] + 1.85; space(t);
  if (!all) {
    const cx = 540, cy = 1750, r = 1000, a1 = -Math.PI / 2 - .33, a2 = -Math.PI / 2 + .33, p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], p2 = [cx + Math.cos(a2) * r, cy + Math.sin(a2) * r];
    c.save(); cam(540, 960, 1.06 + (t - a) * .025); earth(cx, cy, r); tunnel(p2[0], p2[1], p1[0], p1[1], 42);
    const q = rider(p2, p1, pr(t, a, T[7] + 1.85)); oval(q[0], q[1], 40, 40, PAL.blue, 8, INK, 1); X.faceOn(q[0], q[1] - 2, .55, 'happy', t);
    for (const [p, n] of [[p1, 'MUMBAI'], [p2, 'DELHI']]) { oval(p[0], p[1], 24, 24, PAL.coral, 7, INK, 1); X.label(n, p[0], p[1] - 90, 'dark', { size: 50, align: 'center', font: FONT.head, weight: 400 }) } c.restore();
    header(t, 'dark', 'SAME ANSWER', '');
    if (t < T[7] + .85) head(['*SAME!*'], t, T[7] + .02, 'dark', 210, 430); else { const k = outBack(pr(t, T[7] + .85, T[7] + 1.15)); c.save(); c.translate(540, 440); c.scale(k, k); X.bigNumber(42, 0, 0, 'dark', { u: 1, size: 280 }); c.restore(); X.label('MINUTES', 540, 640, 'dark', { size: 90, align: 'center', font: FONT.head, weight: 400, a: pr(t, T[7] + .95, T[7] + 1.2) }) }
  } else {
    const cx = 540, cy = 860, r = 390, at = (g) => [cx + Math.cos(g) * r, cy + Math.sin(g) * r], top = at(-Math.PI / 2);
    c.save(); cam(540, 900, 1 + (t - T[7] - 1.85) * .012); earth(cx, cy, r);
    const ends = [at(Math.PI / 2), at(Math.PI * .13), at(Math.PI * 1.1)], cols = [PAL.blue, PAL.mint, PAL.coral];
    ends.forEach((e) => tunnel(top[0], top[1], e[0], e[1], 40));
    const s = pr(t, T[7] + 2.0, DUR - .6); ends.forEach((e, i) => { const q = rider(top, e, s); oval(q[0], q[1], 30, 30, cols[i], 8, INK, 1); X.faceOn(q[0], q[1] - 2, .42, s >= 1 ? 'proud' : 'happy', t); if (s >= 1) oval(e[0], e[1], 52, 52, null, 9, PAL.cream, 1) });
    c.restore();
    header(t, 'dark', 'PERFECTLY EVEN EARTH', '');
    head(['EVERY STRAIGHT', 'TUNNEL: *SAME TIME*'], t, T[7] + 1.87, 'dark', 100, 310);
    X.label('REAL EARTH: ABOUT 38 TO 42 MIN', 540, 1455, 'dark', { size: 34, align: 'center', font: FONT.mono, color: PAL.cream, a: pr(t, T[7] + 2.4, T[7] + 2.8) });
  }
  presenter(t, 'k', t < T[7] + .6 ? A.palm : !all ? A.shrug : t < T[7] + 3 ? A.point : A.up, { brow: t < T[7] + .6 ? -.2 : .8, look: [.6, -.5], eye: all ? 1.15 : 1 }, { hop: hopAt(t, T[7] + 3.1) });
}
const SC = [sHook, sShock, sTunnel, sSpeed, sFly, sBrake, sShort, sPayoff];
// ---------- captions (hand-synced to word timings of data/voice.wav) ----------
const CAP = [[.04, .95, 'I went to the'], [.96, 1.63, 'other side of Earth'], [1.65, 3.35, 'in 42 minutes?!', '42'], [3.6, 4.7, 'Just by FALLING!', 'FALLING!'],
  [5.2, 6.33, 'Wait... falling?'], [6.35, 6.92, 'Through WHAT, bro?!', 'WHAT,'],
  [6.95, 8.02, 'Through a TUNNEL!', 'TUNNEL!'], [8.04, 8.84, 'Straight through the planet.'], [8.86, 9.86, 'No air, no friction.'], [9.88, 10.38, 'You jump...'], [10.4, 11.46, 'gravity does EVERYTHING!', 'EVERYTHING!'],
  [11.5, 12.42, 'Speed at the centre?'], [12.44, 13.7, 'OVER 28,000', '28,000'], [13.72, 14.3, 'km an hour!'],
  [14.32, 15.35, 'Then I'], [15.37, 15.82, 'fly out'], [15.84, 16.35, 'and go SPLAT?!', 'SPLAT?!'],
  [16.38, 16.92, 'NOPE!', 'NOPE!'], [16.94, 18.05, 'Gravity pulls you back.'], [18.07, 19.42, 'Slower... slower...'], [19.44, 20.28, 'and you STOP!', 'STOP!'], [20.3, 20.84, 'Right at the exit!', 'exit!'],
  [20.9, 22.55, 'Okay... tiny trip.'], [22.57, 23.7, 'Delhi to Mumbai?'],
  [23.74, 24.55, 'SAME!', 'SAME!'], [24.57, 25.55, '42 minutes.', '42'], [25.57, 26.9, 'On a perfectly even Earth,', 'even'], [26.92, 27.75, 'every straight tunnel', 'every'], [27.77, 29.12, 'takes the same time!', 'same']];
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < SC.length; k++) if (t >= T[k] - .07) i = k;
  c.save(); SC[i](t); c.restore();
  const cp = CAP.find(q => t >= q[0] - .03 && t < q[1]); if (cp) X.caption([{ s: cp[0], e: cp[1], txt: cp[2] }], t, { test: (p) => (cp[3] || '').split(' ').includes(p) }, W, 1385);
  c.restore();
}
export const cues = [];
