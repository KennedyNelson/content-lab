// 2026-12-21 Professor Kaalu EVERYDAY MYSTERY (Hindi voice, English captions; Kalu + Battery): why cold weather makes you pee.
// Facts and sources: episodes/2026-12-21-coldpee/script.json. Body, kidneys, vessels and tanks are cartoon illustrations.
import { W, H, INK, bind, man, shape, line, rect, oval, setBoil } from './engine.js';
import * as X from './explain.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const T = META.lines.map(l => l.start);
let c, NOW = 0;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const ell = (x, y, rx, ry, fill, lw = 0, rot = 0, col = INK) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function zoom(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
// ---------- characters ----------
const env = (sp) => (ENV[sp] && ENV[sp][Math.floor(NOW * 30)]) || 0;
const KAL = { ...KALU_LOOKS[24], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[21], neck: 62 };
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 20, 190, -80]], pointL: [[-110, 20, -190, -80], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -165, -20], [100, 70, 165, -20]], think: [[-60, 100, -70, 195], [90, 70, 24, -55]],
  hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-100, -40, -70, -200], [100, -40, 70, -200]], hug: [[-100, 80, 45, 55], [100, 95, -45, 75]], stop: [[-60, 100, -70, 195], [130, 0, 220, -30]] };
function P(who, x, y, s, o = {}) {
  const L = who === 'k' ? KAL : BAT, t = NOW, e = env(who);
  const m = e > .12 ? { mouth: e > .78 ? 'scream' : 'open', open: .25 + .75 * e } : { mouth: o.idle || 'smile' };
  const face = { hair: who === 'k' ? undefined : L.hair, hairFill: L.hairFill, eye: 1, pupil: .34, brow: .2, ...(who === 'b' ? { specs: true } : {}), ...m, ...(o.face || {}) };
  const xx = x + (o.cold ? Math.sin(t * 40) * 4 : 0), hop = o.hop || 0, lean = o.lean || 0;
  man({ ...L, x: xx, y, s, face, arms: o.arms || A.down, legs: o.legs, tilt: o.tilt || 0, hop, lean });
  const hx = xx + lean * L.torso * s, hy = y - hop + s * (-L.legH - L.torso + 18 - L.neck - L.r * .72), r = L.r;
  c.save(); c.translate(hx, hy); c.scale(s, s); c.rotate(o.tilt || 0);
  if (who === 'k') { // woollen cap
    shape([[-r * .95, -r * .42], [-r * .86, -r * 1.02], [-r * .4, -r * 1.34], [r * .4, -r * 1.34], [r * .86, -r * 1.02], [r * .95, -r * .42]], '#E3A21F', 7, INK, 1);
    rr(-r * 1.0, -r * .66, r * 2, r * .3, 16, '#C77F12', 7); circ(0, -r * 1.46, r * .2, '#F6EFDF', 7);
  } else { // earmuffs
    c.lineWidth = 12; c.strokeStyle = INK; c.beginPath(); c.arc(0, -r * .1, r * 1.12, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
    ell(-r * .98, r * .02, r * .24, r * .33, '#EC6A52', 7); ell(r * .98, r * .02, r * .24, r * .33, '#EC6A52', 7);
  }
  c.restore();
  if (o.scarf !== false) { const nx = xx + lean * L.torso * s, ny = y - hop - s * (L.legH + L.torso - 4); c.save(); c.translate(nx, ny); c.scale(s, s); const col = who === 'k' ? '#8FD6B8' : '#F2C230';
    shape([[-88, -20], [0, -4], [88, -20], [92, 24], [0, 50], [-92, 24]], col, 7, INK, 1); shape([[24, 34], [76, 26], [90, 164], [40, 170]], col, 7, INK, 1); c.restore() }
}
// quiet hurry-dance legs
const dance = (t) => { const a = Math.sin(t * 9); return [[-10 + a * 12, -150, -55 + a * 30, -Math.max(0, a) * 34], [10 + a * 12, -150, 55 + a * 30, -Math.max(0, -a) * 34]] };
// ---------- world: winter night bedroom ----------
const FL = 1680;
function room(t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, FL); g.addColorStop(0, '#5C5A93'); g.addColorStop(.55, '#8D86BC'); g.addColorStop(1, '#B9A9C9'); c.fillStyle = g; c.fillRect(-500, -500, 2100, FL + 500);
  // window with winter night
  rr(640, 690, 340, 380, 20, '#1F2A55', 12); circ(890, 770, 48, '#F6EFDF'); circ(912, 755, 44, '#1F2A55');
  for (let i = 0; i < 26; i++) circ(662 + (i * 89) % 300, 710 + ((i * 53 + t * 26) % 340), 5, 'rgba(255,255,255,.85)');
  line([[810, 690], [810, 1070]], 10, INK, 0); line([[640, 880], [980, 880]], 10, INK, 0); rr(620, 1066, 380, 26, 10, '#6B4A3A', 8);
  // clock
  circ(150, 760, 86, '#F6EFDF', 10); line([[150, 760], [150 + 40, 760 - 24]], 10, INK, 0); line([[150, 760], [150, 760 - 62]], 7, INK, 0); txt('2 AM', 150, 880, 40, '#F6EFDF', { stroke: INK, sw: 9 });
  // floor and rug
  c.fillStyle = '#8A5E48'; c.fillRect(-500, FL, 2100, 700); line([[-500, FL], [1600, FL]], 10, INK, 0); ell(540, FL + 130, 420, 70, '#C65D3B', 8);
  // bed with razai
  if (o.bed !== false) { rr(-70, 1360, 90, 340, 16, '#6B4A3A', 9); rr(-30, 1520, 400, 90, 20, '#F6EFDF', 9); shape([[-30, 1500], [150, 1440], [300, 1500], [390, 1500], [400, 1660], [-30, 1660]], '#C4314B', 9, INK, 1.5);
    for (let i = 0; i < 4; i++) line([[20 + i * 95, 1520], [60 + i * 95, 1650]], 6, '#F2C230', 1) }
}
function spot(x, y, rx, ry) { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, 'rgba(255,246,222,.9)'); g.addColorStop(1, 'rgba(255,246,222,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore() }
// ---------- body pieces ----------
function drop(x, y, s, col, mood) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -62); c.bezierCurveTo(16, -34, 40, -6, 40, 14); c.arc(0, 14, 40, 0, Math.PI); c.bezierCurveTo(-40, -6, -16, -34, 0, -62); c.fillStyle = col; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); if (mood) X.faceOn(0, 8, .72, mood, NOW + x * .01, { ink: INK }); c.restore() }
function kidney(x, y, s, mood) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(20, -130); c.bezierCurveTo(130, -130, 130, 130, 20, 130); c.bezierCurveTo(-70, 130, -100, 70, -45, 30); c.bezierCurveTo(-20, 10, -20, -10, -45, -30); c.bezierCurveTo(-100, -70, -70, -130, 20, -130); c.fillStyle = '#B5543F'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); X.faceOn(35, -25, 1.15, mood, NOW, { ink: INK }); c.restore() }
function bladder(x, y, s, fill, mood) { c.save(); c.translate(x, y); c.scale(s, s); const path = () => { c.beginPath(); c.moveTo(0, -120); c.bezierCurveTo(130, -110, 150, 60, 40, 120); c.lineTo(18, 160); c.lineTo(-18, 160); c.lineTo(-40, 120); c.bezierCurveTo(-150, 60, -130, -110, 0, -120) };
  path(); c.fillStyle = '#F7D9E3'; c.fill(); c.save(); path(); c.clip(); const top = 160 - fill * 270; c.fillStyle = '#F5C445'; c.beginPath(); c.moveTo(-160, top); for (let i = 0; i <= 8; i++) c.lineTo(-160 + i * 40, top + Math.sin(NOW * 5 + i) * 7); c.lineTo(160, 200); c.lineTo(-160, 200); c.fill(); c.restore(); path(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); if (mood) X.faceOn(0, -20, 1.2, mood, NOW, { ink: INK }); c.restore() }
function head_(lines, t, t0, mode, size = 108, y = 340) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  const close = t >= 3.15; room(t); c.save(); if (close) zoom(1.16 + (t - 3.15) * .012, 620, 1420); else zoom(1 + t * .012, 540, 1250);
  spot(600, 1420, 420, 520);
  P('k', 620, 1750, .92, { cold: true, legs: dance(t), arms: t < 3.15 ? A.hug : A.shrug, face: t < 3.15 ? { eye: .9, look: [-.8, 0], brow: -.5 } : { eye: 1.3, pupil: .22, brow: .7 }, idle: 'wobble', hop: close ? Math.abs(Math.sin(t * 9)) * 16 : 0 });
  c.restore(); hud(t, 'dark', '', '');
  head_(['COLD OUTSIDE...', 'BATHROOM *AGAIN?!*'], t, -.7, 'dark', 112);
}
function sNot(t) {
  const t0 = T[1], close = t >= 7.45; room(t, { bed: false }); c.save(); zoom(close ? 1.1 + (t - 7.45) * .012 : 1 + (t - t0) * .012, 540, 1300);
  const bx = lerp(1300, 790, outCubic(pr(t, t0 - .1, t0 + .6)));
  spot(540, 1400, 620, 520);
  P('k', 270, 1760, .78, { cold: true, arms: A.hug, face: { brow: -.5, look: [.8, 0] }, idle: 'frown' });
  P('b', bx, 1760, .8, { arms: close ? A.up : t > 6.2 ? A.stop : A.pointL, flip: false, face: { look: [-.8, 0], brow: close ? .6 : .2 }, hop: close ? Math.abs(Math.sin((t - 7.45) * 6)) * 22 : 0 });
  bladder(540, 800, .85 * outBack(pr(t, t0, t0 + .4)), .7, t < 7.4 ? 'sad' : 'proud');
  c.restore(); hud(t, 'dark', 'THE TWIST', '');
  head_(['NOT A *WEAK*', 'BLADDER!'], t, t0, 'dark', 112);
  if (t > 6.2) X.stamp('NOPE!', 850, 745, { u: pr(t, 6.2, 6.6), color: 'coral', size: 76, rot: 9, mode: 'dark' });
}
// simple torso cutaway with skin vessels and core
function torso(t, squeeze, crowd) {
  c.save(); shape([[400, 520], [680, 520], [800, 620], [830, 1060], [730, 1060], [710, 790], [700, 1110], [380, 1110], [370, 790], [350, 1060], [250, 1060], [280, 620]], '#EBC49A', 9, INK, 1);
  ell(540, 850, 120, 190, 'rgba(232,85,61,.18)', 6, 0, PAL.coral);
  const w = lerp(30, 8, squeeze);
  for (const d of [-1, 1]) { c.lineCap = 'round'; c.strokeStyle = '#D6453D'; c.lineWidth = w; for (const x0 of [240, 185]) { c.beginPath(); c.moveTo(540 + d * x0, 650); c.quadraticCurveTo(540 + d * (x0 + 30), 830, 540 + d * (x0 + 10), 1020); c.stroke() } }
  // blood drops leaving the skin for the core
  for (let i = 0; i < 12; i++) { const d = i % 2 ? 1 : -1, sx = 540 + d * (190 + (i % 3) * 25), sy = 660 + (i * 71) % 330; const u = sm(pr(t, T[2] + 1.0 + i * .12, T[2] + 2.2 + i * .12) * 1) * (squeeze > 0 ? 1 : 0); const ex = 540 + ((i % 4) - 1.5) * 52, ey = 750 + Math.floor(i / 4) * 95;
    drop(lerp(sx, ex, crowd ? 1 : u), lerp(sy, ey, crowd ? 1 : u) + Math.sin(t * 6 + i) * 4, .5, '#E8553D', crowd || u > .9 ? 'shock' : null) }
  c.restore();
}
function presenter(who, o = {}) { const x = o.x || 830; P(who, x, 1900, o.s || .68, o) }
function sPart1(t) {
  const t0 = T[2]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .3); const z2 = t >= 10.45; c.save(); zoom(z2 ? 1.1 + (t - 10.45) * .012 : 1 + (t - t0) * .012, 540, 820);
  c.translate(0, 35); torso(t, sm(pr(t, t0 + 1.0, t0 + 1.6)), false); c.restore();
  hud(t, 'cream', 'PART 1 · SKIN', 'THE CONVERSATION · SBS');
  head_(['BLOOD VESSELS', '*SQUEEZE*'], t, t0, 'cream', 96, 350);
  if (z2) X.leader(540, 880, 700, 1150, 'BLOOD GOES INSIDE', 'cream', { u: pr(t, 10.6, 11.2), side: 'left', size: 34 });
  presenter('b', { arms: z2 ? A.pointL : A.point, face: { look: [-.6, -.6], brow: .4 } });
}
function sCrowd(t) {
  const t0 = T[3], close = t >= 14.0; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .28); c.save(); zoom(close ? 1.18 + (t - 14) * .012 : 1.02 + (t - t0) * .012, 540, 850);
  c.translate(0, 35); torso(t, 1, true); c.restore(); hud(t, 'cream', 'PART 1 · SKIN', '');
  head_(['*RUSH HOUR*', 'INSIDE!'], t, t0, 'cream', 100, 350);
  P('k', 300, 1925, close ? .72 : .66, { arms: close ? A.head : A.shrug, face: { eye: 1.35, pupil: .2, brow: .8, look: [.7, -.7] }, hop: t > 13.3 && t < 13.7 ? Math.sin(pr(t, 13.3, 13.7) * Math.PI) * 40 : 0 });
}
function sKidney(t) {
  const t0 = T[4], p2 = t >= 16.6; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .26); c.save(); zoom(1 + (p2 ? (t - 16.6) : (t - t0)) * .012 + (p2 ? .03 : 0), 540, 800);
  if (!p2) { c.save(); X.gauge(540, 880, 300, lerp(.3, .93, sm(pr(t, t0 + .5, t0 + 1.5))), 'cream', { u: pr(t, t0, t0 + .5), left: 'LOW', right: 'HIGH', value: 'PRESSURE ↑' }); c.restore(); for (let i = 0; i < 5; i++) drop(300 + i * 120, 1060 + Math.sin(t * 9 + i) * 8, .6, '#E8553D', 'shock') }
  else {
    const dump = t >= 17.45;
    kidney(330, 790 + Math.sin(t * 20) * (dump ? 3 : 4), 1.25, 'shock'); X.leader(330, 930, 120, 1040, 'KIDNEY', 'cream', { u: pr(t, 16.7, 17.2) });
    bladder(790, 840, 1.05, lerp(.25, .9, sm(pr(t, 17.6, 19.2))), null); X.leader(790, 1000, 960, 1100, 'BLADDER', 'cream', { u: pr(t, 17.8, 18.3), side: 'left' });
    c.save(); c.strokeStyle = INK; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(420, 850); c.bezierCurveTo(540, 900, 600, 640, 780, 690); c.stroke(); c.strokeStyle = '#F6E3A0'; c.lineWidth = 20; c.stroke(); c.restore();
    if (dump) for (let i = 0; i < 5; i++) { const u = ((t * .8 + i / 5) % 1); const bx = (1 - u) ** 3 * 420 + 3 * (1 - u) ** 2 * u * 540 + 3 * (1 - u) * u * u * 600 + u ** 3 * 780, by = (1 - u) ** 3 * 850 + 3 * (1 - u) ** 2 * u * 900 + 3 * (1 - u) * u * u * 640 + u ** 3 * 690; drop(bx, by, .42, '#F5C445', null) }
    if (dump) txt('"TOO MUCH WATER!"', 540, 560, 66, PAL.coral, { stroke: PAL.cream, a: pr(t, 17.45, 17.7) });
  }
  c.restore(); hud(t, 'cream', 'PART 2 · KIDNEYS', 'SBS · SCIENCEABC');
  head_(p2 ? ['KIDNEYS *PANIC*'] : ['PRESSURE', 'GOES *UP*'], t, p2 ? 16.6 : t0, 'cream', 96, 350);
  presenter('b', { x: p2 ? 850 : 210, arms: p2 ? (t >= 17.45 ? A.head : A.shrug) : A.point, face: { brow: .5, look: [p2 ? -.6 : .6, -.6] } });
}
function sSignal(t) {
  const t0 = T[5], z2 = t >= 21.85, z3 = t >= 23.5; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .34); c.save(); zoom(z2 ? 1.08 + (t - 21.85) * .012 : 1 + (t - t0) * .012, 540, 820);
  const q = sm(pr(t, 22.5, 23.4)), cx = 400;
  // the messenger: an envelope with a face, its volume bars drop
  c.save(); c.translate(cx, 800 + Math.sin(t * 3) * 8); c.rotate(lerp(0, -.09, q)); rr(-230, -140, 460, 290, 26, '#FFFBF1', 10); line([[-222, -130], [0, 20], [222, -130]], 9, INK, 0); X.faceOn(0, 70, 1.3, q > .5 ? 'sad' : 'happy', t, { ink: INK }); c.restore();
  txt('"SAVE WATER!"', cx, 600, lerp(70, 40, q), PAL.blue, { a: lerp(1, .45, q) });
  for (let i = 0; i < 5; i++) { const on = i < Math.round(lerp(5, 1.4, q)); rr(730 + i * 52, 930 - (i + 1) * 62, 38, (i + 1) * 62, 12, on ? PAL.blue : 'rgba(27,30,46,.12)', 0) }
  txt('SIGNAL', 850, 975, 38, PAL.ink);
  c.restore(); hud(t, 'cream', 'PART 3 · HORMONE', 'SBS · SCIENCEABC');
  head_(['THE "SAVE WATER"', 'SIGNAL *DROPS*'], t, t0, 'cream', 92, 350);
  if (z2) X.label('CALLED VASOPRESSIN', 400, 1060, 'cream', { align: 'center', size: 38, color: PAL.blue, a: pr(t, 21.9, 22.3) });
  if (z3) X.stamp('DOUBLE HIT!', 660, 1110, { u: pr(t, 23.55, 23.95), color: 'coral', size: 64, rot: -7 });
  presenter('b', { x: 210, arms: z3 ? A.up : z2 ? A.shrug : A.think, face: { brow: z3 ? .7 : .1, look: [.6, -.5] } });
}
function tank(x, yb, w, h, lineY, level, title, mode) {
  rr(x - w / 2, yb - h, w, h, 22, '#FFFBF1', 0); c.fillStyle = '#5BB3E8'; c.fillRect(x - w / 2 + 6, yb - level, w - 12, level - 6);
  c.save(); c.beginPath(); c.moveTo(x - w / 2 + 6, yb - level); for (let i = 0; i <= 10; i++) c.lineTo(x - w / 2 + 6 + i * (w - 12) / 10, yb - level + Math.sin(NOW * 4 + i) * 5); c.lineTo(x + w / 2 - 6, yb - level + 20); c.lineTo(x - w / 2 + 6, yb - level + 20); c.fillStyle = '#5BB3E8'; c.fill(); c.restore();
  rr(x - w / 2, yb - h, w, h, 22, null, 10);
  c.save(); c.setLineDash([20, 14]); c.lineWidth = 8; c.strokeStyle = PAL.coral; c.beginPath(); c.moveTo(x - w / 2 - 24, yb - lineY); c.lineTo(x + w / 2 + 24, yb - lineY); c.stroke(); c.restore();
  txt(title, x, yb + 56, 52, mode);
}
function sTrick(t) {
  const t0 = T[6], wow = t >= 26.4; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .3); c.save(); zoom(wow ? 1.06 + (t - 26.4) * .012 : 1 + (t - t0) * .012, 540, 850);
  tank(290, 1075, 330, 460, 330, 250, 'WARM', PAL.ink);
  const q = sm(pr(t, 25.9, 27.0)); tank(790, 1075, lerp(330, 190, q), 460, 330, lerp(250, 435, q), 'COLD', PAL.blue);
  txt('SAME WATER', 540, 560, 54, PAL.ink, { a: pr(t, 24.9, 25.3) });
  if (wow) txt('FULL!', 830, 575, 70, PAL.coral, { stroke: PAL.cream, a: pr(t, 26.9, 27.2) });
  c.restore(); hud(t, 'cream', 'THE TRICK', '');
  head_(wow ? ['JUST *LESS ROOM*'] : ['NO *EXTRA*', 'WATER!'], t, wow ? 26.4 : t0, 'cream', 100, 350);
  if (t > 27.65) X.stamp('FOOLED!', 540, 780, { u: pr(t, 27.65, 28.05), color: 'coral', size: 100, rot: -9 });
  presenter('b', { x: wow ? 830 : 220, arms: t > 27.65 ? A.up : wow ? A.pointL : A.stop, face: { brow: .6, eye: wow ? 1.2 : 1 }, hop: t > 27.65 && t < 28.1 ? Math.sin(pr(t, 27.65, 28.1) * Math.PI) * 40 : 0 });
}
function glass(x, y, s, f, tilt = 0) { c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(-70, -200); c.lineTo(70, -200); c.lineTo(54, 0); c.lineTo(-54, 0); c.fill(); const h = 180 * f; c.fillStyle = '#5BB3E8'; c.beginPath(); c.moveTo(-54 - h / 200 * 16, -h); c.lineTo(54 + h / 200 * 16, -h); c.lineTo(54, -4); c.lineTo(-54, -4); c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-70, -200); c.lineTo(-54, 0); c.lineTo(54, 0); c.lineTo(70, -200); c.stroke(); c.restore() }
function sNoWater(t) {
  const t0 = T[7], z2 = t >= 30.8; room(t, { bed: false }); c.save(); zoom(z2 ? 1.14 + (t - 30.8) * .012 : 1 + (t - t0) * .012, 540, 1350);
  spot(520, 1400, 560, 520);
  P('k', 470, 1780, .9, { arms: z2 ? A.hips : A.stop, face: { eye: z2 ? 1 : 1.2, brow: z2 ? -.2 : .6 }, idle: 'grin', hop: t < t0 + .4 ? Math.sin(pr(t, t0, t0 + .4) * Math.PI) * 50 : 0 });
  glass(800, 1500 + sm(pr(t, 29.6, 30.6)) * 40, 1.1, .7, sm(pr(t, 29.6, 30.6)) * 2.3);
  c.restore(); hud(t, 'dark', 'KALU\'S PLAN', '');
  head_(['NO MORE', '*WATER?!*'], t, t0, 'dark', 118);
}
function sThirst(t) {
  const t0 = T[8], z2 = t >= 34.25; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .3); c.save(); zoom(z2 ? 1.06 + (t - 34.25) * .012 : 1 + (t - t0) * .012, 540, 850);
  glass(330, 1010, 1.8, .22); glass(760, 1010, 1.8, .9);
  txt('THIRST', 330, 1080, 58, PAL.ink); txt('LOW', 330, 1148, 46, PAL.coral, { a: pr(t, t0 + 1.2, t0 + 1.6) });
  txt('NEED', 760, 1080, 58, PAL.ink, { a: pr(t, 34.25, 34.6) }); txt('STILL THERE', 760, 1148, 46, PAL.blue, { a: pr(t, 34.5, 34.9) });
  c.restore(); hud(t, 'cream', 'DON\'T FALL FOR IT', 'THE CONVERSATION');
  head_(z2 ? ['STILL *DRINK*'] : ['COLD HIDES', 'YOUR *THIRST*'], t, z2 ? 34.25 : t0, 'cream', 96, 350);
  if (t < 33.1) X.stamp('NOPE!', 760, 640, { u: pr(t, t0 + .05, t0 + .45), color: 'coral', size: 80, rot: 8 });
  P('b', 540, 1915, .66, { arms: z2 ? A.up : A.stop, face: { brow: -.3 } });
}
function sDoctor(t) {
  const t0 = T[9], z2 = t >= 39.7; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .24); c.save(); zoom(1 + (t - t0) * .008, 540, 850);
  head_(['SEE A *DOCTOR*', 'IF...'], t, t0 - .4, 'cream', 100, 350);
  X.checkRows([{ text: 'It burns', kind: 'bad' }], 80, 640, 920, t, t0 + .55, 'cream', { h: 130 });
  X.checkRows([{ text: 'You see blood', kind: 'bad' }], 80, 800, 920, t, t0 + 1.4, 'cream', { h: 130 });
  X.checkRows([{ text: 'No stop, even when warm', kind: 'warn' }], 80, 960, 920, t, t0 + 2.3, 'cream', { h: 130 });
  c.restore(); hud(t, 'cream', 'NOT JUST THE COLD', 'SCIENCEABC · INDIA TV');
  presenter('b', { x: z2 ? 540 : 850, s: z2 ? .7 : .66, arms: z2 ? A.stop : A.pointL, face: { brow: -.4, look: [z2 ? 0 : -.7, z2 ? 0 : -.7] }, idle: 'flat' });
}
function sEnd(t) {
  const t0 = T[10], z2 = t >= 42.9, z3 = t >= 44.4; room(t); c.save(); zoom(z3 ? 1.12 + (t - 44.4) * .012 : z2 ? 1.07 : 1 + (t - t0) * .012, 620, 1420);
  spot(600, 1420, 460, 540);
  P('k', 630, 1750, .92, { cold: !z3, arms: z3 ? A.hips : z2 ? A.shrug : A.hug, face: z3 ? { eye: 1, brow: .3 } : z2 ? { eye: 1.3, pupil: .22, brow: .8 } : { brow: -.3, look: [-.8, 0] }, idle: z3 ? 'grin' : 'wobble', hop: z3 && t < 44.9 ? Math.sin(pr(t, 44.4, 44.9) * Math.PI) * 50 : 0 });
  c.restore(); hud(t, 'dark', '', '');
  if (!z3) head_(['NOT *WEAKNESS?!*'], t, z2 ? 42.9 : t0, 'dark', 112);
  else if (t >= 45.35) head_(['SMART', '*BODY!*'], t, 45.35, 'dark', 128);
  if (t >= 44.4 && t < 45.35) head_(['MY BODY IS...'], t, 44.4, 'dark', 112);
}
const SC = [sHook, sNot, sPart1, sCrowd, sKidney, sSignal, sTrick, sNoWater, sThirst, sDoctor, sEnd];
const ST = [0, T[1] - .1, T[2] - .06, T[3] - .04, T[4] - .04, T[5] - .06, T[6] - .08, T[7] - .06, T[8] - .03, T[9] - .08, T[10] - .08];
const CY = [595, 595, 1250, 1215, 1235, 1235, 1235, 595, 1235, 1235, 595];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  NOW = t; setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  X.caption(CAPS, t, { test: (p) => /^["']?[A-Z]{3,}(-[A-Z]+)?[!?.,:…"']*$/.test(p) }, W, CY[i]);
  c.restore();
}
