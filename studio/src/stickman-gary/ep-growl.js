// 2026-12-11 Professor Kaalu EVERYDAY MYSTERY (clean family, Hindi voice): why your stomach growls in a quiet room.
// Facts: between meals a cyclic "housekeeping" wave (migrating motor complex) sweeps leftovers and bacteria onward, about every 1.5-2 h (Colorado State VIVO; Wikipedia gives 90-230 min);
// eating interrupts it (Colorado State; Scientific American); growls are louder when empty because nothing muffles them, and can happen full or empty (Scientific American);
// motilin-driven phase III contractions can signal hunger (Deloose & Tack, AJP-GI 2016); see a doctor if it comes with pain, vomiting etc. (Cleveland Clinic).
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const { pr, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .75 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[20], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[18], neck: 58 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, glasses: true, specs: true, eye: 1, pupil: .34, brow: .2, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], desk: [[-90, 90, -20, 165], [90, 90, 40, 165]], belly: [[-90, 80, -5, 150], [90, 80, 5, 150]],
  point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-120, 10, -230, -20], [60, 100, 70, 195]], up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]],
  think: [[-60, 100, -70, 195], [90, 70, 24, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]], shush: [[-60, 100, -70, 195], [80, 40, 12, -85]], stop: [[-60, 100, -70, 195], [120, 20, 150, -120]] };
// ---------- characters & props ----------
function talk(cx, cy, s, mood, t, a) { // eyes + mouth that follows the voice
  c.save(); c.translate(cx, cy); c.scale(s, s); const blink = (t % 3.1) > 3.0 ? .12 : 1; c.fillStyle = PAL.ink; c.strokeStyle = PAL.ink; c.lineWidth = 6; c.lineCap = 'round';
  [-30, 30].forEach(ex => { c.beginPath(); c.ellipse(ex, 0, mood === 'shock' ? 13 : 10, (mood === 'shock' ? 18 : 13) * blink, 0, 0, 7); c.fill() });
  if (mood === 'angry') { c.beginPath(); c.moveTo(-46, -26); c.lineTo(-14, -14); c.moveTo(46, -26); c.lineTo(14, -14); c.stroke() }
  if (mood === 'sad') { c.beginPath(); c.moveTo(-44, -18); c.lineTo(-18, -28); c.moveTo(44, -18); c.lineTo(18, -28); c.stroke() }
  c.beginPath(); if (a > .12) { c.ellipse(0, 46, 10 + 16 * a, 5 + 22 * a, 0, 0, 7); c.fill() } else if (mood === 'happy' || mood === 'proud') { c.arc(0, 20, 28, .15 * Math.PI, .85 * Math.PI); c.stroke() } else if (mood === 'sad' || mood === 'angry') { c.arc(0, 56, 24, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() } else { c.moveTo(-16, 42); c.lineTo(16, 42); c.stroke() } c.restore() }
const STOM = (x, y) => { c.beginPath(); c.moveTo(x - 70, y - 190); c.bezierCurveTo(x - 20, y - 200, x - 20, y - 130, x + 10, y - 120); c.bezierCurveTo(x + 90, y - 190, x + 210, y - 100, x + 195, y + 30); c.bezierCurveTo(x + 180, y + 170, x + 20, y + 200, x - 80, y + 165); c.bezierCurveTo(x - 130, y + 145, x - 160, y + 170, x - 200, y + 190); c.lineTo(x - 215, y + 115); c.bezierCurveTo(x - 160, y + 80, x - 140, y + 40, x - 100, y + 25); c.bezierCurveTo(x - 60, y + 5, x - 80, y - 90, x - 75, y - 130); c.closePath() };
function broom(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-12, -230, 24, 300, '#B5753A', 7, INK, 0); rect(-46, 62, 92, 34, '#334FB4', 7, INK, 0); shape([[-46, 96], [46, 96], [78, 200], [-78, 200]], '#F5D06A', 7, INK, 0); for (let i = -3; i <= 3; i++) line([[i * 13, 108], [i * 22, 196]], 4, '#B98F2E', 0); c.restore() }
function stomach(x, y, s, mood, t, a, o = {}) { // personified stomach, sanitation-worker cap + broom
  c.save(); c.translate(x, y); const wob = o.wob ? Math.sin(t * 18) * .035 : 0; c.scale(s * (1 + wob), s * (1 - wob));
  if (o.broom) broom(235, 0, 1, .2 + (o.sweep ? Math.sin(t * 5) * .28 : 0));
  STOM(0, 0); c.fillStyle = '#F4A08C'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(130, -55, 16, 46, -.5, 0, 7); c.fill();
  if (o.broom) line([[170, 40], [240, 10]], 16, INK, 1);
  if (o.cap) { c.beginPath(); c.ellipse(70, -142, 92, 54, .12, Math.PI, 0); c.fillStyle = '#334FB4'; c.fill(); c.lineWidth = 8; c.stroke(); rect(66, -146, 140, 22, '#334FB4', 7, INK, 0) }
  talk(40, -10, 1.15, mood, t, a); c.restore() }
function germ(x, y, r, col, mood, t) { for (let i = 0; i < 9; i++) { const an = i / 9 * 6.283 + t * .4; line([[x + Math.cos(an) * r, y + Math.sin(an) * r], [x + Math.cos(an) * (r + 16), y + Math.sin(an) * (r + 16)]], 6, INK, 0) } oval(x, y, r, r, col, 6, INK, 1); X.faceOn(x, y - 3, r / 60, mood, t) }
function crumb(x, y, r, k) { const col = ['#E9A23B', '#7BAF4A', '#C96A45', '#F0D9A0'][k % 4]; shape([[x - r, y + 4], [x - r * .4, y - r], [x + r * .8, y - r * .6], [x + r, y + r * .5], [x - r * .2, y + r]], col, 5, INK, 1) }
function tube(yc, r, xw, o = {}) { // gut tube side cut; xw = positions of squeezing waves
  const pinch = (x) => xw.reduce((a, w) => a + Math.exp(-Math.pow((x - w) / 85, 2)), 0) * r * .62;
  const top = [], bot = []; for (let x = -40; x <= 1120; x += 20) { const p = pinch(x), w = Math.sin(x / 90) * 10; top.push([x, yc - r + p + w]); bot.push([x, yc + r - p + w]) }
  c.beginPath(); top.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); [...bot].reverse().forEach(q => c.lineTo(...q)); c.closePath(); c.fillStyle = o.fill || '#FBD3C7'; c.fill();
  for (const side of [top, bot]) { c.beginPath(); side.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.lineWidth = 38; c.strokeStyle = '#E98C7C'; c.lineJoin = 'round'; c.stroke(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke() } }
function waveLines(x, y, t, a, n = 3, col = PAL.coral) { c.save(); c.globalAlpha = a; for (const d of [-1, 1]) for (let i = 0; i < n; i++) { const r = 150 + i * 42 + ((t * 40) % 42); c.beginPath(); c.arc(x, y, r, d < 0 ? Math.PI - .4 : -.4, d < 0 ? Math.PI + .4 : .4); c.lineWidth = 10; c.strokeStyle = col; c.lineCap = 'round'; c.globalAlpha = a * (1 - i * .25); c.stroke() } c.restore() }
function doorCross(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); rect(-80, -80, 160, 160, '#2FA37A', 10, INK, 0); rect(-14, -56, 28, 112, PAL.cream, 0, INK, 0); rect(-56, -14, 112, 28, PAL.cream, 0, INK, 0); c.restore() }
function brainIcon(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); oval(-55, 0, 112, 104, '#F2A0B8', 8); oval(55, 0, 112, 104, '#F2A0B8', 8); for (const [dx, dy] of [[-90, -40], [-40, -62], [40, -62], [90, -36], [-110, 22], [110, 22]]) { c.lineWidth = 5; c.strokeStyle = 'rgba(160,70,100,.7)'; c.beginPath(); c.arc(dx, dy, 22, .3, 3.4); c.stroke() } X.faceOn(0, 18, 1.15, 'shock', t); c.restore() }
// ---------- library (new world) ----------
const DESK = 1215;
function libraryBG(t) {
  const g = c.createLinearGradient(0, 0, 0, 1900); g.addColorStop(0, '#CFE3D6'); g.addColorStop(1, '#A9C9B8'); c.fillStyle = g; c.fillRect(-600, -400, 2300, 2700);
  for (const sx of [-250, 800]) { rect(sx, 470, 520, 760, '#8A5A36', 9, INK, 0); for (let row = 0; row < 4; row++) { const by = 640 + row * 175; rect(sx + 18, by, 484, 18, '#6B4426', 0, INK, 0); let bx = sx + 30; for (let i = 0; bx < sx + 470; i++) { const bw = 30 + ((i * 37 + row * 11) % 26), bh = 105 + ((i * 53 + row * 29) % 45); rect(bx, by - bh, bw, bh, ['#C4314B', '#334FB4', '#E39B1B', '#2E8B57', '#7B3F8C', '#EFE2C4'][(i + row) % 6], 4, INK, 0); bx += bw + 4 } } }
  // tall window + clock
  rect(380, 560, 320, 420, '#BFE0F5', 10, INK, 0); line([[540, 560], [540, 980]], 8, INK, 0); line([[380, 770], [700, 770]], 8, INK, 0);
  oval(540, 480, 56, 56, '#F9F3E6', 8, INK, 0); line([[540, 480], [540, 442]], 6, INK, 0); line([[540, 480], [540 + Math.cos(t * 1.4 - 1.57) * 40, 480 + Math.sin(t * 1.4 - 1.57) * 40]], 4, PAL.coral, 0);
}
function desk() { rect(-600, DESK, 2300, 50, '#B5753A', 8, INK, 0); rect(-600, DESK + 50, 2300, 900, '#8A5A36', 0, INK, 0); for (let i = -2; i < 7; i++) line([[i * 270 + 40, DESK + 55], [i * 270 + 40, 2300]], 5, 'rgba(0,0,0,.25)', 0) }
function lamp(x) { line([[x, DESK], [x, DESK - 120]], 10, INK, 0); shape([[x - 70, DESK - 110], [x - 40, DESK - 175], [x + 40, DESK - 175], [x + 70, DESK - 110]], '#2FA37A', 8, INK, 0) }
function book(x) { shape([[x - 110, DESK - 6], [x, DESK - 28], [x + 110, DESK - 6], [x, DESK + 8]], '#F9F3E6', 6, INK, 0); line([[x, DESK - 28], [x, DESK + 8]], 5, INK, 0) }
function header(t, mode, tagText, src) { X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 217, mode) }
function head(lines, t, t0, mode, size = 108, y = 340) { X.headline(lines, W, y, t, t0, mode, size) }
function presenter(t, arms, face, o = {}) { if (o.light) { const g = c.createRadialGradient(220, 1640, 20, 220, 1640, 470); g.addColorStop(0, 'rgba(246,239,223,.95)'); g.addColorStop(.55, 'rgba(246,239,223,.7)'); g.addColorStop(1, 'rgba(246,239,223,0)'); c.fillStyle = g; c.fillRect(-250, 1170, 940, 940) }
  P(KAL, kF({ ...mouth('k', t, 'smile', 'scream'), ...face }), 215, 2085, .98, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
const hop = (t, a, h = 34) => t >= a && t < a + .36 ? Math.sin((t - a) / .36 * Math.PI) * h : 0;
// ---------- scenes ----------
function sHook(t) { // 0 .. T1 : silent library, then the growl
  const close = t >= 2.31, hit = t >= 2.9;
  c.save(); if (!close) cam(540, 920, 1.16 + t * .025); else cam(555, 955, 1.55 + (t - 2.31) * .028);
  libraryBG(t);
  if (!close) P(BAT, bF({ look: hit ? [.9, 0] : [0, .7], brow: hit ? .8 : 0, mouth: 'flat' }), 200, 1475, .8, { arms: A.desk, tilt: hit ? .1 : 0 });
  P(KAL, kF({ ...mouth('k', t, hit ? 'flat' : 'smile'), eye: hit ? 1.28 : 1, pupil: hit ? .2 : .34, brow: hit ? .9 : .1, look: hit ? [-.8, 0] : [0, .5] }), 560, 1475, .9, { arms: hit ? A.belly : A.desk, hop: hop(t, 2.9, 22) });
  if (!close) P({ hair: 'bun', hairFill: '#2A1D16', body: '#E0B02F', tw: 54, torso: 222, legH: 290, r: 110, shoe: '#222', skin: '#EBC49A', neck: 58 }, { hair: 'bun', hairFill: '#2A1D16', eye: 1, pupil: .34, look: hit ? [-.9, 0] : [0, .7], brow: hit ? .7 : 0, mouth: 'flat' }, 890, 1475, .8, { arms: A.desk, tilt: hit ? -.1 : 0 });
  desk(); if (!close) { lamp(375); book(200); book(890) } book(560);
  if (hit && t < 4.9) { const a = pr(t, 2.9, 3.05) * (1 - pr(t, 4.5, 4.9)); waveLines(560, 1140, t, a, 2) }
  c.restore();
  header(t, 'cream', 'EVERYDAY MYSTERY', '');
  c.save(); c.fillStyle = 'rgba(246,239,223,.94)'; c.beginPath(); c.roundRect(56, 262, 968, 300, 34); c.fill(); c.restore();
  head(['SILENT ROOM?', 'STOMACH *GROWLS!*'], t, -.6, 'cream', 104, 348);
}
function sTease(t) { // T1 .. T2 : Battery teases
  const a = T[1] - .05, yell = t >= 6.55;
  c.save(); cam(385, 975, yell ? 1.66 : 1.5 + (t - a) * .03); libraryBG(t);
  P(KAL, kF({ eye: 1.2, pupil: .2, brow: .9, look: [-.9, 0], mouth: 'flat' }), 545, 1475, .86, { arms: A.belly });
  P(BAT, bF({ ...mouth('b', t, 'smile', 'scream'), brow: .8, look: [.8, 0] }), 235, 1475, .86, { arms: yell ? A.point : A.shush, tilt: .08, lean: .06, hop: hop(t, a, 30) });
  desk(); book(250); book(545);
  c.restore(); header(t, 'cream');
}
function sReframe(t) { // T2 .. T3 : the stomach answers
  const a = T[2] - .08, broomOn = t >= 9.56; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .22); header(t, 'cream', 'THE ACCUSED', '');
  if (!broomOn) head(['ONLY *HUNGER*?'], t, a + .05, 'cream', 130, 350); else head(["I'M *CLEANING!*"], t, 9.56, 'cream', 130, 350);
  const u = outBack(pr(t, a, a + .45));
  stomach(500, 900, 1.45 * u, broomOn ? 'proud' : 'angry', t, env('s', t), { cap: true, broom: broomOn, sweep: broomOn });
  if (t >= 8.93) X.stamp('NOPE!', 840, 600, { u: pr(t, 8.93, 9.4), color: 'coral', size: 84, mode: 'cream' });
  if (broomOn) for (let i = 0; i < 4; i++) { const v = ((t - 9.56) * .7 + i / 4) % 1; c.save(); c.globalAlpha = Math.sin(v * Math.PI); crumb(720 + v * 300, 1215 - Math.sin(v * Math.PI) * 60 - i * 6, 18, i); c.restore() }
}
function sLeft(t) { // T3 .. T4 : part 1, what is left behind
  const a = T[3] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); header(t, 'cream', 'PART 1: AFTER FOOD', 'COLORADO STATE');
  if (t < 13.09) head(['THE FOOD *MOVES ON*'], t, a + .05, 'cream', 100, 340); else head(['BUT WHAT *STAYS*?'], t, 13.09, 'cream', 108, 340);
  const u = outCubic(pr(t, a, a + .5));
  c.save(); c.translate((1 - u) * 220, 0); tube(765, 165, []); c.restore();
  const fx = lerp(330, 1300, pr(t, 11.5, 13.3)); if (t < 13.3) { oval(fx, 775, 125, 92, '#E9A23B', 8, INK, 2); for (const [dx, dy, k] of [[-50, -20, 1], [30, 10, 2], [-5, 38, 3], [55, -34, 1]]) crumb(fx + dx, 775 + dy, 22, k); X.faceOn(fx, 765, .9, 'happy', t) }
  if (t >= 13.09) { [[170, 840], [320, 690], [470, 850], [640, 700], [800, 845], [930, 720]].forEach(([x, y], i) => { const v = outBack(pr(t, 13.4 + i * .12, 13.8 + i * .12)); if (v > 0) crumb(x, y + Math.sin(t * 2 + i) * 5, 30 * v, i) }) }
  if (t >= 14.05) X.leader(320, 700, 300, 545, 'LEFTOVER BITS', 'cream', { u: pr(t, 14.05, 14.5), size: 32 });
  if (t >= 14.88) { const v = outBack(pr(t, 14.88, 15.25)); germ(260, 770, 48 * v, '#9BD66B', 'happy', t); germ(560, 780, 62 * v, '#C6A8F0', 'proud', t); germ(850, 760, 46 * v, '#9BD66B', 'shock', t); X.leader(580, 830, 620, 1000, 'GERMS', 'cream', { u: pr(t, 15.0, 15.4), size: 34 }) }
  presenter(t, t < 11.7 ? A.stop : t < 13.09 ? A.point : t < 14.05 ? A.shrug : A.point, { brow: t < 14.05 ? .5 : .8, look: [.7, -.4] }, { hop: hop(t, T[3] + .02), tilt: t >= 13.09 && t < 14.05 ? .08 : 0 });
}
function sWave(t) { // T4 .. T5 : part 2, the cleaning wave
  const a = T[4] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .24); header(t, 'cream', 'PART 2: THE SWEEP', 'COLORADO STATE');
  head(['THE *CLEANING* WAVE'], t, a + .05, 'cream', 104, 340);
  if (t >= 16.96) { X.poster('~1.5 TO 2 HOURS', 540, 495, { u: pr(t, 16.96, 17.4), size: 112 }); X.label('between meals (varies by person)', 540, 590, 'cream', { size: 34, align: 'center', a: pr(t, 17.3, 17.7) }) }
  const go = t >= 18.43, xw = go ? lerp(60, 1130, pr(t, 18.43, 21.4)) : -400;
  tube(850, 150, go ? [xw] : []);
  [[200, 920], [330, 800], [450, 930], [590, 790], [720, 915], [840, 810]].forEach(([x, y], i) => { const px = Math.max(x, go ? xw + 120 + (i % 3) * 55 : x), py = go && xw + 110 > x ? 850 + (i % 3 - 1) * 55 : y; if (px < 1130) { if (i % 2) germ(px, py, 34, '#9BD66B', go && xw + 150 > x ? 'shock' : 'happy', t); else crumb(px, py, 30, i) } });
  if (go) { X.faceOn(xw, 690, 1.1, 'angry', t); broom(xw - 20, 830, .62, .7 + Math.sin(t * 6) * .18) }
  if (t >= 19.71) X.chip('EVERYTHING, MOVE ON!', 640, 1080, { size: 40, center: true, mode: 'cream' });
  presenter(t, t < 16.9 ? A.up : t < 18.4 ? A.think : t < 19.7 ? A.point : A.stop, { brow: .6, look: [.7, -.4] }, { hop: hop(t, 16.31) });
}
function sLoud(t) { // T5 .. T6 : why so loud
  const a = T[5] - .08; X.board(W, H, 'dark', t); header(t, 'dark', 'WHY SO LOUD?', 'SCIENTIFIC AMERICAN');
  head(['JUST *AIR* + *WATER*'], t, a + .05, 'dark', 112, 340);
  const xw = 120 + ((t - a) * 260) % 840; tube(780, 150, [xw], { fill: '#5B3A52' });
  c.save(); c.fillStyle = 'rgba(111,183,214,.75)'; c.beginPath(); c.moveTo(0, 845); for (let x = 0; x <= 1080; x += 30) c.lineTo(x, 845 + Math.sin(x / 70 + t * 4) * 12); c.lineTo(1080, 885); c.lineTo(0, 885); c.closePath(); c.fill(); c.restore();
  [[170, 760, 34], [360, 730, 24], [520, 790, 44], [700, 735, 28], [880, 775, 38]].forEach(([x, y, r], i) => { const px = x + Math.sin(t * 2.4 + i) * 22; c.save(); c.globalAlpha = pr(t, 22.0 + i * .12, 22.3 + i * .12); c.beginPath(); c.arc(px, y + Math.sin(t * 3 + i * 2) * 12, r, 0, 7); c.lineWidth = 7; c.strokeStyle = PAL.cream; c.stroke(); c.restore() });
  if (t >= 20.66) waveLines(540, 780, t, pr(t, 20.7, 21.0), 3);
  if (t >= 23.8) { X.banner('NO FOOD TO MUFFLE IT', 540, 1005, { u: pr(t, 23.8, 24.2), kind: 'blue', size: 74 }); X.label('growls can happen anytime, loudest when empty', 540, 1092, 'dark', { size: 30, align: 'center', a: pr(t, 24.3, 24.7) }) }
  presenter(t, t < 21.79 ? A.head : t < 23.8 ? A.shush : A.up, { brow: .8, look: [.7, -.4] }, { light: true, hop: hop(t, 20.66) });
}
function sBite(t) { // T6 .. T7 : one bite stops the cleaning
  const a = T[6] - .08, stopped = t >= 28.08; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); header(t, 'cream', 'THE SECRET', 'SCIENTIFIC AMERICAN');
  if (t < 26.26) head(['PSST... A *SECRET*'], t, a + .05, 'cream', 112, 340); else if (!stopped) head(['YOU *EAT*...'], t, 26.26, 'cream', 132, 340);
  stomach(450, 920, 1.3 * outBack(pr(t, a, a + .4)), stopped ? 'sad' : t >= 27.2 ? 'shock' : 'proud', t, env('s', t), { cap: true, broom: !stopped, sweep: t < 26.9 });
  if (stopped) broom(850, 1010, .9, 1.45);
  if (t >= 26.45 && t < 28.08) { const u = pr(t, 26.45, 27.35), x = lerp(1180, 340, outCubic(u)), y = lerp(420, 700, u) - Math.sin(u * Math.PI) * 60; shape([[x - 85, y + 55], [x, y - 90], [x + 85, y + 55]], '#E9A23B', 9, INK, 2); for (const [dx, dy] of [[-30, 20], [10, -20], [35, 30]]) oval(x + dx, y + dy, 9, 9, '#8A5A36', 0, INK, 0) }
  if (stopped) { X.banner('CLEANING STOPS', 540, 390, { u: pr(t, 28.08, 28.48), kind: 'red', size: 104 }) }
}
function sShop(t) { // T7 .. T8 : genius: cleaning only while the shop is shut
  const a = T[7] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); header(t, 'cream', 'THE CLEVER TRICK', '');
  head(['SHOP *SHUT*?', 'THEN CLEAN!'], t, a + .05, 'cream', 100, 335);
  const u = outBack(pr(t, a, a + .45)); c.save(); c.translate(540, 1100); c.scale(u, u);
  rect(-330, -520, 660, 520, '#C96A45', 10, INK, 0); rect(-290, -400, 580, 400, '#9AA7B0', 8, INK, 0); const sh = lerp(150, 235, outCubic(pr(t, 30.53, 31.03))); for (let y = -400; y < -400 + sh; y += 34) line([[-290, y], [290, y]], 6, INK, 0); rect(-290, -400 + sh, 580, 18, '#6B7780', 6, INK, 0);
  stomach(-30, -95, .5, 'proud', t, 0, { cap: true, broom: true, sweep: true });
  for (let i = 0; i < 8; i++) shape([[-340 + i * 85, -520], [-255 + i * 85, -520], [-297 + i * 85, -450]], i % 2 ? '#F6EFDF' : '#334FB4', 6, INK, 0); c.restore();
  if (t >= 31.25) X.stamp('GENIUS!', 800, 610, { u: pr(t, 31.25, 31.73), color: 'blue', size: 88, mode: 'cream' });
  presenter(t, t < 30.53 ? A.up : t < 31.25 ? A.pointL : A.up, { brow: .8, look: [.7, -.4] }, { hop: hop(t, 29.77, 44) + hop(t, 31.25) });
}
function sTwist(t) { // T8 .. T9 : the same wave can make you feel hungry
  const a = T[8] - .08; X.board(W, H, 'dark', t); header(t, 'dark', 'BONUS TWIST', 'DELOOSE & TACK 2016');
  head(['SAME WAVE CAN', 'FEEL LIKE *HUNGER*'], t, a + .05, 'dark', 100, 335);
  stomach(320, 925, .98 * outBack(pr(t, a, a + .45)), 'happy', t, 0, { cap: true, wob: t >= 33.32 });
  if (t >= 33.32) { for (let i = 0; i < 4; i++) { const v = ((t - 33.32) * .8 + i / 4) % 1, x = lerp(420, 700, v), y = lerp(820, 690, v) - Math.sin(v * Math.PI) * 60; c.save(); c.globalAlpha = Math.sin(v * Math.PI); oval(x, y, 17, 17, '#F5B63A', 0, INK, 0); c.restore() } }
  if (t >= 33.63) brainIcon(790, 680, 1.05 * outBack(pr(t, 33.63, 34.13)), t);
  if (t >= 33.94) X.chip('"FEEL HUNGRY!"', 780, 885, { size: 46, center: true, mode: 'dark', color: PAL.amber });
  presenter(t, t < 33.32 ? A.shush : t < 35.4 ? A.point : A.shrug, { brow: .6, look: [.7, -.4] }, { light: true, tilt: t < 33.32 ? -.07 : 0 });
}
function sDoctor(t) { // T9 .. T10
  const a = T[9] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .22); header(t, 'cream', 'WHEN TO WORRY', 'CLEVELAND CLINIC');
  head(['GROWLING *PLUS*...'], t, a + .05, 'cream', 108, 340);
  X.checkRows([{ text: 'Pain', kind: 'warn' }], 150, 500, 780, t, 37.93, 'cream', { h: 120 });
  X.checkRows([{ text: 'Vomiting', kind: 'warn' }], 150, 650, 780, t, 38.41, 'cream', { h: 120 });
  if (t >= 39.78) { doorCross(540, 930, outBack(pr(t, 39.78, 40.23))); X.label('SEE A DOCTOR', 540, 1065, 'cream', { size: 56, align: 'center', a: pr(t, 39.88, 40.23) }) }
  presenter(t, t < 37.93 ? A.stop : t < 39.23 ? A.think : t < 39.78 ? A.shrug : A.point, { brow: -.2, look: [.7, -.4] }, { hop: hop(t, 36.74, 26) });
}
function sPayoff(t) { // T10 .. end : blame shift
  const a = T[10] - .1, fin = t >= 43.34; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .22); header(t, 'cream', 'THE REAL ANSWER', '');
  if (!fin) head(["DON'T CALL ME", '*GREEDY!*'], t, a + .05, 'cream', 118, 340); else head(["I'M YOUR", '*CLEANER!*'], t, 43.34, 'cream', 142, 345);
  c.save(); cam(540, 960, 1 + (t - a) * .012);
  stomach(490, 960, 1.5 * outBack(pr(t, a, a + .4)), fin ? 'proud' : 'angry', t, env('s', t), { cap: true, broom: true, sweep: fin });
  c.restore();
}
// ---------- captions (hand-synced to the phrase times printed by asm.py) ----------
const CAP = [[.03, 1.3, 'Ever noticed...', ''], [1.35, 2.25, 'the whole room is silent...', 'silent...'], [2.31, 2.98, 'and right then', ''], [2.98, 3.45, 'your STOMACH', 'STOMACH'], [3.49, 4.55, 'starts talking?!', 'talking?!'],
  [5.0, 5.9, 'Ohooo!', ''], [5.96, 6.5, 'Somebody is...', ''], [6.57, 7.35, 'HUNGRY?!', 'HUNGRY?!'],
  [8.08, 8.9, 'Just hunger?', ''], [8.93, 9.5, 'Oh NO!', 'NO!'], [9.56, 10.85, "I'm SWEEPING!", 'SWEEPING!'],
  [10.9, 11.65, 'Thing one!', ''], [11.72, 12.95, 'The food moved ahead...', ''], [13.09, 13.98, 'but what stayed behind?', 'behind?'], [14.05, 14.8, 'Leftover bits...', 'Leftover'], [14.88, 15.68, 'and GERMS!', 'GERMS!'],
  [16.28, 16.9, 'Thing two!', ''], [16.96, 18.35, 'About every 1.5 to 2 hours', '1.5 2'], [18.43, 19.65, 'a STRONG WAVE rises...', 'STRONG WAVE'], [19.71, 20.62, '"Push it all ahead!"', ''],
  [20.66, 21.7, 'But why so LOUD?!', 'LOUD?!'], [21.79, 22.38, 'Because inside...', ''], [22.41, 23.4, 'only air and water!', 'air water!'], [23.8, 25.25, 'No food to muffle the sound!', 'muffle'],
  [25.29, 26.18, 'And hear a secret...', 'secret...'], [26.26, 27.5, 'You ate ANYTHING?!', 'ANYTHING?!'], [28.08, 29.2, 'Cleaning... OFF.', 'OFF.'],
  [29.73, 30.45, 'Amazing, right?!', ''], [30.53, 31.18, 'Shop is shut...', 'shut...'], [31.25, 32.01, "that's cleaning time!", 'cleaning'],
  [32.63, 33.23, 'And listen!', ''], [33.32, 33.88, 'This same wave', 'wave'], [33.94, 35.33, 'can even make you feel', ''], [35.4, 36.21, 'HUNGRY!', 'HUNGRY!'],
  [36.68, 37.23, 'But wait!', ''], [37.29, 37.91, 'Growling with...', ''], [37.97, 38.41, 'PAIN?!', 'PAIN?!'], [38.45, 39.18, 'VOMITING?!', 'VOMITING?!'], [39.23, 39.78, "then it's no joke...", ''], [39.86, 40.43, 'DOCTOR!', 'DOCTOR!'],
  [40.5, 41.33, 'Warning!', ''], [41.42, 42.78, "Don't call me greedy...", 'greedy...'], [43.34, 44.98, "I'm your CLEANER!", 'CLEANER!']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sTease, sReframe, sLeft, sWave, sLoud, sBite, sShop, sTwist, sDoctor, sPayoff];
const CY = [1560, 1560, 1360, 1180, 1180, 1180, 1360, 1180, 1180, 1180, 1420];
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < SC.length; k++) if (t >= T[k] - .08) i = k;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
