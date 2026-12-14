// 2026-12-14 Professor Kaalu, coding lane (English): why 0.1 + 0.2 prints 0.30000000000000004.
// Facts: binary floating point (IEEE 754 double). 1/10 repeats forever in base 2 (0.000110011001100...), so it is rounded; stored 0.1 = 0.1000000000000000055..., stored 0.2 = 0.200000000000000011...
// The sum prints 0.30000000000000004 (15 zeros then 4). Money is kept in whole smallest units (integers) to avoid this.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .7 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[21], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[19], neck: 56 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .36, brow: .1, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-110, 30, -200, -60], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]],
  hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]], phone: [[-60, 100, -70, 195], [100, 60, 90, -20]], cross: [[-100, 90, 38, 62], [100, 90, -38, 74]] };
const hopAt = (t, a, h = 40) => t > a && t < a + .35 ? Math.sin(pr(t, a, a + .35) * Math.PI) * h : 0;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
const mono = (s, x, y, size, col, o = {}) => txt(s, x, y, size, col, { w: 700, font: FONT.mono, align: 'left', ...o });
function panel(x, y, w, h, fill = '#141A30') { c.save(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x + 8, y + 12, w, h, 30); c.fill(); c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, 30); c.fill(); c.restore() }
function dots(x, y) { [['#E8553D', 0], ['#F5B63A', 34], ['#2FA37A', 68]].forEach(([col, dx]) => { c.fillStyle = col; c.beginPath(); c.arc(x + dx, y, 10, 0, 7); c.fill() }) }
// ---------- world: hostel room at 2 AM, warm lamp ----------
const FLOOR = 1500;
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#C9B8A0'); g.addColorStop(1, '#E3D3B6'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  rect(-600, FLOOR, 2300, 900, '#8C6A4E', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -3; i < 9; i++) line([[i * 230, FLOOR], [i * 320 - 130, FLOOR + 650]], 4, 'rgba(0,0,0,.2)', 0);
  rect(70, 640, 300, 340, '#1B2450', 10, INK, 0); c.fillStyle = '#F6EFDF'; c.beginPath(); c.arc(290, 720, 40, 0, 7); c.fill(); c.fillStyle = '#1B2450'; c.beginPath(); c.arc(308, 710, 34, 0, 7); c.fill(); for (const [sx, sy] of [[120, 700], [170, 790], [110, 880], [250, 850], [320, 930], [200, 690]]) { c.fillStyle = '#F6EFDF'; c.beginPath(); c.arc(sx, sy, 4, 0, 7); c.fill() } line([[220, 640], [220, 980]], 8, INK, 0);
  rect(800, 700, 200, 250, '#F6EFDF', 8, INK, 0); oval(900, 830, 48, 62, '#2FA37A', 7); oval(900, 762, 28, 24, '#2FA37A', 7); for (const q of [-1, 1]) for (const dy of [-26, 6, 38]) line([[900 + q * 48, 830 + dy], [900 + q * 78, 814 + dy]], 7, INK, 0); line([[900, 772], [900, 890]], 5, INK, 0);
  // lamp
  line([[1030, FLOOR], [1030, 1120]], 12, INK, 0); shape([[975, 1120], [1085, 1120], [1065, 1040], [995, 1040]], '#E8553D', 7, INK, 0);
  const lg = c.createRadialGradient(1030, 1150, 20, 1030, 1150, 420); lg.addColorStop(0, 'rgba(255,225,150,.5)'); lg.addColorStop(1, 'rgba(255,225,150,0)'); c.fillStyle = lg; c.fillRect(610, 730, 840, 840);
}
function header(t, mode, src) { X.progress(W, 150, t / DUR, mode); X.tag('CODE MYSTERY', 56, 186, mode); if (src) X.source(src, W, 270, mode) }
function presenter(who, t, arms, face, o = {}) { const L = who === 'k' ? KAL : BAT, F = who === 'k' ? kF : bF; P(L, F({ ...mouth(who, t, 'smile', 'scream'), ...face }), o.x || 215, o.y || 1895, o.s || .76, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
function spot(x, y, rx, ry) { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, 'rgba(246,239,223,.95)'); g.addColorStop(.65, 'rgba(246,239,223,.75)'); g.addColorStop(1, 'rgba(246,239,223,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore() }
// the uninvited digit
function four(x, y, s, t, mood = 'happy') { c.save(); c.translate(x, y); c.scale(s, s); line([[-50, 150], [-70, 260], [-120, 265]], 16, INK, 1); line([[60, 150], [75, 260], [125, 265]], 16, INK, 1); const w = Math.sin(t * 9) * 22; line([[-130, 40], [-215, -10 + w], [-230, -80 + w]], 16, INK, 1);
  c.font = `460px ${FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 26; c.strokeStyle = INK; c.strokeText('4', 0, 0); c.fillStyle = PAL.amber; c.fillText('4', 0, 0); c.restore();
  X.faceOn(x + 30 * s, y - 40 * s, 1.5 * s, mood, t) }
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); header(t, 'cream', '');
  X.headline(['YOUR COMPUTER', "*CAN'T* ADD?"], W, 390, t, -.6, 'cream', 124);
  const z = 1 + .035 * pr(t, 0, 3.9); c.save(); c.translate(540, 740); c.scale(z, z); c.translate(-540, -740);
  panel(80, 580, 920, 340); dots(130, 626); mono('>>> 0.1 + 0.2', 140, 720, 84, PAL.cream);
  txt(t < 2.0 ? '= ?' : '= ???', 540, 840, 120, PAL.amber); c.restore();
  presenter('b', t, t < 1.6 ? A.think : t < 3.0 ? A.point : A.shrug, { brow: t < 1.6 ? -.2 : .7, look: [.5, -.4], eye: t > 1.6 ? 1.2 : 1 }, { hop: hopAt(t, 1.62, 45), x: 270, y: 1885, s: .97, tilt: t < 1.6 ? -.06 : .03 });
  presenter('k', t, t < 1.9 ? A.down : A.head, { mouth: t < 1.9 ? 'flat' : 'wobble', brow: t < 1.9 ? 0 : .8, look: [-.6, -.3], eye: t < 1.9 ? .9 : 1.25 }, { x: 810, y: 1885, s: .97 });
}
function sEasy(t) {
  const a = T[1] - .4, u = t - a; c.save(); cam(540, 1070, 1.1 + u * .025); room(t);
  P(KAL, kF({ ...mouth('k', t, 'grin', 'scream'), brow: -.5, eye: t > 6.1 ? .8 : 1, eyes: t > 6.25 ? 'closed' : undefined }), 340, FLOOR, .92, { arms: t < 4.55 ? A.down : t < 6.1 ? A.point : A.hips, hop: hopAt(t, 4.62) + hopAt(t, 6.15, 30), tilt: t > 6.1 ? -.08 : 0 });
  P(BAT, bF({ mouth: 'flat', brow: .1, eye: .75, look: [-.9, 0] }), 800, FLOOR, .9, { arms: A.cross });
  c.restore(); header(t, 'cream', '');
  const q = outBack(pr(t, 5.3, 5.7)); if (q > 0) { c.save(); c.translate(540, 460); c.scale(q, q); panel(-390, -130, 780, 260); txt('OBVIOUSLY 0.3', 0, 6, 112, PAL.cream); c.restore() }
}
const OUT = '0.30000000000000004';
function sRun(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', 'PYTHON 3');
  X.headline(['*RUN* IT'], W, 420, t, T[2], 'dark', 130);
  panel(50, 560, 980, 540, '#05081A'); dots(100, 612);
  const typed = '>>> 0.1 + 0.2'; mono(typed.slice(0, Math.max(3, Math.floor(pr(t, T[2] + .1, 8.2) * typed.length))), 92, 710, 62, PAL.cream);
  // output digits: "0.3" then 15 zeros one by one then the 4
  let n = 0; if (t >= 8.35) n = 3; if (t >= 8.9) n = 3 + Math.floor(pr(t, 8.9, 10.05) * 15); const four4 = t >= 10.5;
  c.save(); c.font = `700 74px ${FONT.mono}`; const cw = c.measureText('0').width; const x0 = 540 - cw * OUT.length / 2;
  if (n) mono(OUT.slice(0, n), x0, 860, 74, PAL.cream);
  if (four4) { const z = outBack(pr(t, 10.5, 10.85)); c.save(); c.translate(x0 + cw * 18.5, 860); c.scale(1.9 * z, 1.9 * z); mono('4', -cw / 2, 0, 74, PAL.amber); c.restore() }
  c.restore();
  if (t >= 8.9) { const z = Math.max(0, n - 3); txt(z + (z === 1 ? ' ZERO' : ' ZEROS'), 540, 1010, 100, PAL.blueSoft) }
  spot(230, 1640, 300, 400);
  presenter('b', t, t < 8.8 ? A.point : t < 10.1 ? A.think : A.up, { brow: t > 10.1 ? .8 : .1, look: [.6, -.6], eye: t > 10.1 ? 1.25 : 1 }, { hop: hopAt(t, 10.5, 55) });
}
function sFour(t) {
  const a = T[3] - .06, u = t - a; c.save(); cam(540, 1060, 1.22 + u * .035); room(t);
  P(KAL, kF({ ...mouth('k', t, 'wobble', 'scream'), brow: .8, eye: 1.3, pupil: t > 12.4 ? .18 : .3, look: [.9, 0] }), 370, FLOOR, .95, { arms: t < 11.85 ? A.down : t < 12.4 ? A.head : A.point, hop: hopAt(t, 11.9) + hopAt(t, 12.45, 30), lean: t > 11.85 && t < 12.4 ? -.08 : 0 });
  const slide = outCubic(pr(t, a + .05, a + .8)); four(lerp(1250, 745, slide), FLOOR - 250 - Math.abs(Math.sin(t * 6)) * (t > 12.4 ? 26 : 8), .92, t, t > 13.1 ? 'proud' : 'happy');
  c.restore(); header(t, 'cream', '');
  txt('A FOUR?!', 540, 440, 150, PAL.blue, { stroke: PAL.cream, sw: 18, a: pr(t, 11.85, 12.05) });
  if (t >= 13.0) X.stamp('UNINVITED!', 800, 860, { u: pr(t, 13.0, 13.45), color: 'coral', size: 84, mode: 'cream' });
}
function sHalves(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .24); header(t, 'cream', 'PYTHON DOCS');
  X.headline(t < 16.9 ? ['BUILT FROM *HALVES*'] : ['*ONE TENTH?*'], W, 390, t, t < 16.9 ? T[4] - .1 : 16.9, 'cream', 108);
  const rows = [[2, '1/2', 13.95], [4, '1/4', 15.45], [8, '1/8', 15.85], [16, '1/16  ...and so on', 16.25]];
  rows.forEach(([n, lab, at], i) => { const u = outCubic(pr(t, at, at + .4)); if (u <= 0 || t >= 16.9) return; const y = 510 + i * 150; for (let k = 0; k < n; k++) { const w = 880 / n; rect(100 + k * w, y, (w - 8) * u, 80, k === 0 ? PAL.blue : '#D9D2F3', 5, INK, 0) } X.label(lab, 100, y + 110, 'cream', { size: 40 }) });
  if (t >= 16.9) { // zoom on the number line: 1/16 + 1/32 + 1/256 + 1/512 creeps toward 0.1 and never lands
    const parts = [1 / 16, 1 / 32, 1 / 256, 1 / 512, 1 / 4096, 1 / 8192]; const sx = 100, sw = 880 / .125; let acc = 0;
    line([[100, 760], [990, 760]], 9, INK, 0); parts.forEach((p, i) => { const u = outCubic(pr(t, 16.9 + i * .11, 17.1 + i * .11)); if (u <= 0) return; rect(sx + acc * sw, 660, Math.max(5, p * sw * u - 3), 100, i % 2 ? '#8FA3F0' : PAL.blue, i > 3 ? 0 : 5, INK, 0); acc += p });
    const tx = sx + .1 * sw; line([[tx, 560], [tx, 790]], 10, PAL.coral, 0); txt('0.1', tx, 525, 74, PAL.coral); X.label('0', 100, 815, 'cream', { size: 40, align: 'center' });
    const bin = '0.000110011001100110011...'; mono(bin.slice(0, Math.floor(pr(t, 16.95, 17.8) * bin.length)), 110, 920, 52, PAL.ink);
    X.label('in binary it repeats forever', 540, 985, 'cream', { size: 42, align: 'center', a: pr(t, 17.2, 17.5) });
    if (t >= 17.35) X.banner('NEVER FITS!', 540, 1085, { kind: 'red', u: pr(t, 17.35, 17.7) }) }
  presenter('b', t, t < 15.4 ? A.point : t < 16.9 ? A.up : t < 17.35 ? A.think : A.shrug, { brow: t < 16.9 ? -.1 : .6, look: [.7, -.6], eye: t > 17.35 ? 1.2 : 1 }, { hop: hopAt(t, 17.4) });
}
function sRound(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); header(t, 'cream', 'CHECKED IN PYTHON');
  X.headline(t < 21.6 ? ['SO IT GETS *ROUNDED*'] : ['HELLO, *FOUR!*'], W, 390, t, t < 21.6 ? T[5] : 21.6, 'cream', 108);
  const join = outCubic(pr(t, 20.45, 21.2));
  [['0.1 is stored as', '0.1000000000000000055', T[5] + .1, 520], ['0.2 is stored as', '0.2000000000000000111', T[5] + .5, 760]].forEach(([lab, num, at, y], i) => { const u = pr(t, at, at + .4); if (u <= 0 || join >= 1) return; const yy = lerp(y, 640, join); c.save(); c.globalAlpha = 1 - join; panel(70, yy, 940, 200); X.label(lab, 120, yy + 55, 'dark', { size: 40 }); mono(num + '…', 120, yy + 135, 60, PAL.cream); c.restore() });
  if (t >= 19.2 && t < 20.45) txt('a hair TOO BIG', 540, 1050, 96, PAL.coral, { a: pr(t, 19.2, 19.45) });
  if (join > 0) { const z = outBack(join); c.save(); c.translate(540, 760); c.scale(z, z); panel(-480, -130, 960, 260); c.font = `700 74px ${FONT.mono}`; const cw = c.measureText('0').width, x0 = -cw * OUT.length / 2; mono(OUT.slice(0, 18), x0, 0, 74, PAL.cream); const f = t >= 21.65 ? outBack(pr(t, 21.65, 21.95)) : 0; c.save(); c.translate(x0 + cw * 18.5, 0); c.scale(1 + .9 * f, 1 + .9 * f); mono('4', -cw / 2, 0, 74, f ? PAL.amber : PAL.cream); c.restore(); c.restore() }
  presenter('b', t, t < 19.2 ? A.think : t < 20.45 ? A.point : t < 21.6 ? A.cross : A.up, { brow: .3, look: [.7, -.6] }, { hop: hopAt(t, 21.7, 55) });
}
function sMoney(t) {
  const a = T[6] - .1, u = t - a; c.save(); cam(540, 1060, 1.2 + u * .04); room(t);
  P(KAL, kF({ ...mouth('k', t, 'wobble', 'scream'), brow: .9, eye: 1.3, pupil: .18, look: [.7, t > 23 ? 0 : .5] }), 300, FLOOR, .95, { arms: t < 22.9 ? A.phone : t < 23.9 ? A.head : A.shrug, hop: hopAt(t, 23.0) + hopAt(t, 24.0, 34), tilt: t < 22.9 ? .08 : 0 });
  c.restore(); header(t, 'cream', '');
  const q = outBack(pr(t, a + .1, a + .5)); c.save(); c.translate(785, 830); c.rotate(.06 + Math.sin(t * 7) * .012); c.scale(q * .86, q * .86); panel(-270, -250, 540, 500, '#141A30'); txt('MY WALLET', 0, -170, 60, PAL.blueSoft); txt('₹0.30000', 0, -40, 98, PAL.cream); txt('000000000004', 0, 70, 72, PAL.amber); txt('(a made-up bad app)', 0, 180, 30, PAL.muteDark, { w: 800, font: FONT.body }); c.restore();
  if (t >= 23.9) txt('WRONG TOO?!', 540, 440, 140, PAL.coral, { stroke: PAL.cream, sw: 18, a: pr(t, 23.9, 24.1) });
}
function coin(x, y, v, u) { if (u <= 0) return; c.save(); c.translate(x, y - (1 - outCubic(u)) * 90); c.globalAlpha = Math.min(1, u * 3); oval(0, 0, 112, 112, '#F5B63A', 9); oval(0, 0, 86, 86, '#FFD77A', 4); txt(v, 0, -10, 96, PAL.ink); txt('PAISE', 0, 52, 34, PAL.ink); c.restore() }
function sWhole(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); header(t, 'cream', '');
  X.headline(t < 27.5 ? ['*GOOD* MONEY APPS'] : ['COUNT *WHOLE* NUMBERS'], W, 390, t, t < 27.5 ? T[7] - .1 : 27.5, 'cream', 108);
  coin(190, 700, '10', pr(t, 25.6, 26.0)); if (t >= 26.1) txt('+', 365, 700, 120, PAL.ink); coin(540, 700, '20', pr(t, 26.25, 26.65)); if (t >= 26.9) txt('=', 715, 700, 120, PAL.ink); coin(890, 700, '30', pr(t, 27.0, 27.4));
  if (t >= 27.6) { X.label('whole numbers only, no decimals', 540, 890, 'cream', { size: 42, align: 'center', a: pr(t, 27.6, 27.9) }); txt('10 + 20 = 30', 540, 1020, 130, PAL.mint) }
  const out = outCubic(pr(t, 28.5, 29.2)); if (t >= 27.8) four(lerp(880, 990, out), 1700, .62, t, t >= 28.5 ? 'sad' : 'shock');
  if (t >= 28.5) X.stamp('NO FOURS!', 800, 1440, { u: pr(t, 28.5, 28.95), color: 'mint', size: 80, mode: 'cream' });
  presenter('b', t, t < 27.5 ? A.point : t < 28.5 ? A.up : A.hips, { brow: -.3, look: [.6, -.5] }, { hop: hopAt(t, 27.6) });
  presenter('k', t, t < 28.5 ? A.think : A.up, { mouth: 'smile', brow: -.2, look: [-.5, -.5] }, { x: 520 });
}
// ---------- captions (synced to asm.py phrase times) ----------
const CAP = [[0, .86, "Here's the hard truth...", 'truth...'], [.9, 1.58, 'your computer', ''], [1.6, 1.94, "CAN'T", "CAN'T"], [1.96, 3.35, 'add 0.1 and 0.2!', '0.1 0.2!'],
  [4.59, 6.05, "Oh please, that's 0.3,", '0.3,'], [6.12, 6.9, 'you genius!', ''],
  [6.92, 7.92, 'Oh really?', ''], [7.96, 8.78, 'Run it. Point three...', 'Run'], [8.84, 9.98, 'then FIFTEEN zeros?!', 'FIFTEEN'], [10.1, 10.86, 'and then a FOUR!', 'FOUR!'],
  [11.4, 12.36, 'A... a FOUR?!', 'FOUR?!'], [12.4, 13.85, 'Who INVITED that four?!', 'INVITED'],
  [13.9, 15.44, 'See, computers build with halves,', 'halves,'], [15.46, 16.2, 'quarters, eighths,', ''], [16.22, 16.88, 'and so on...', ''], [16.92, 17.32, 'and one tenth?', 'tenth?'], [17.35, 18.12, 'NEVER fits!', 'NEVER'],
  [18.18, 19.86, 'So it gets rounded, a hair', 'rounded,'], [19.9, 20.4, 'too big.', 'big.'], [20.45, 21.62, 'Add two of those... hello,', ''], [21.68, 22.15, 'FOUR!', 'FOUR!'],
  [22.2, 22.75, 'Oh no...', ''], [22.9, 23.9, 'my money?!', 'money?!'], [23.93, 25.05, 'Is THAT wrong too?!', 'wrong'],
  [25.6, 26.78, 'Good apps?', ''], [26.82, 27.52, 'They count money in...', ''], [27.56, 28.44, 'WHOLE numbers!', 'WHOLE'], [28.48, 29.3, 'No fours.', 'fours.']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sEasy, sRun, sFour, sHalves, sRound, sMoney, sWhole];
const ST = [0, T[1] - .4, T[2] - .04, T[3] - .04, T[4] - .04, T[5] - .03, T[6] - .1, T[7] - .06, DUR + 1];
const CY = [985, 1640, 1180, 1640, 1200, 1200, 1640, 1190];
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
