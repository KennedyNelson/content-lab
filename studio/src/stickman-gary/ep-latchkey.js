// 2026-12-09 Professor Kaalu EVERYDAY MYSTERY (Hindi voice): why you suddenly need to pee when you reach your front door ("latchkey" urge).
// Facts: the brain normally inhibits voiding until a suitable time (MSD Manual); the door-urge is a learned brain-bladder association, it can happen whether the bladder is full or not (Harvard Health; Cleveland Clinic, Dr Slopnick);
// fix: pause ~10 s, deep breaths, then go in (Cleveland Clinic); see a doctor if frequent / leaking (Cleveland Clinic). Pavlov = analogy only.
import { KALU_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const lerp = (a, b, u) => a + (b - a) * u;
const { pr, sm, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .75 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[17], neck: 58, skin: '#6b3f22' };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], gripR: [[-60, 100, -70, 195], [120, -90, 110, -300]], gripL: [[-120, -90, -110, -300], [60, 100, 70, 195]],
  point: [[-60, 100, -70, 195], [110, 30, 200, -60]], up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]],
  clutch: [[-90, 30, -52, -140], [90, 30, 52, -140]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]] };
// ---------- props ----------
function talk(cx, cy, s, mood, t, a, o = {}) { // eyes + mouth that opens with the voice (a = 0..1)
  c.save(); c.translate(cx, cy); c.scale(s, s); const ink = o.ink || PAL.ink, blink = (t % 3.1) > 3.0 ? .12 : 1; c.fillStyle = ink; c.strokeStyle = ink; c.lineWidth = 6; c.lineCap = 'round';
  if (!o.noEyes) [-24, 24].forEach(ex => { c.beginPath(); c.ellipse(ex, 0, mood === 'shock' ? 12 : 9, (mood === 'shock' ? 17 : 11) * blink, 0, 0, 7); c.fill() });
  if (mood === 'angry') { c.beginPath(); c.moveTo(-38, -24); c.lineTo(-10, -12); c.moveTo(38, -24); c.lineTo(10, -12); c.stroke() }
  if (mood === 'sad') { c.beginPath(); c.moveTo(-36, -16); c.lineTo(-12, -26); c.moveTo(36, -16); c.lineTo(12, -26); c.stroke() }
  const oa = Math.max(0, a); c.beginPath();
  if (oa > .12) { c.ellipse(0, 40, 8 + 12 * oa, 4 + 16 * oa, 0, 0, 7); c.fill() }
  else if (mood === 'happy' || mood === 'proud') c.arc(0, 14, 24, .15 * Math.PI, .85 * Math.PI); else if (mood === 'sad' || mood === 'angry') c.arc(0, 44, 22, 1.15 * Math.PI, 1.85 * Math.PI); else { c.moveTo(-14, 36); c.lineTo(14, 36) } c.stroke(); c.restore() }
const BLADDER = (x, y) => { c.beginPath(); c.moveTo(x, y - 170); c.bezierCurveTo(x + 40, y - 170, x + 60, y - 110, x + 70, y - 40); c.bezierCurveTo(x + 110, y + 20, x + 120, y + 110, x + 70, y + 150); c.bezierCurveTo(x + 30, y + 185, x - 30, y + 185, x - 70, y + 150); c.bezierCurveTo(x - 120, y + 110, x - 110, y + 20, x - 70, y - 40); c.bezierCurveTo(x - 60, y - 110, x - 40, y - 170, x, y - 170); c.closePath() };
function bladder(x, y, s, fill, mood, t, a = 0, squash = 0) { // personified bladder, water level fill 0..1
  c.save(); c.translate(x, y); c.scale(s * (1 + .12 * squash), s * (1 - .16 * squash)); c.translate(-x, -y);
  rect(x - 14, y + 165, 28, 60, '#E58AA0', 7, INK, 0); BLADDER(x, y); c.fillStyle = '#F7B3C2'; c.fill(); c.save(); BLADDER(x, y); c.clip();
  const ly = y + 175 - fill * 345; c.fillStyle = '#9CD3F5'; c.beginPath(); c.moveTo(x - 140, ly); for (let i = 0; i <= 28; i++) c.lineTo(x - 140 + i * 10, ly + Math.sin(i * .7 + t * 3) * 5); c.lineTo(x + 140, y + 220); c.lineTo(x - 140, y + 220); c.closePath(); c.fill(); c.restore();
  BLADDER(x, y); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x - 42, y - 60, 12, 34, .35, 0, 7); c.fill(); c.restore();
  talk(x, y - 6 * s, s * 1.15, mood, t, a) }
function brain(x, y, s, t, a, o = {}) { // bouncer brain: cap, sunglasses, STOP hand
  c.save(); c.translate(x, y); c.scale(s, s);
  const sw = o.wave ? Math.sin(t * 7) * .12 : 0;
  line([[-120, 20], [-190, 70], [-215, 150]], 14, INK, 1); c.save(); c.translate(190, -40); c.rotate(.08 + sw); line([[-60, 130], [-10, 50]], 14, INK, 1); oval(0, -10, 62, 70, '#F2A0B8', 8); for (let i = -2; i <= 1; i++) line([[i * 22 + 6, -48], [i * 22 + 14, -88]], 14, INK, 1); c.restore();
  line([[-60, 150], [-70, 260]], 14, INK, 1); line([[60, 150], [70, 260]], 14, INK, 1);
  oval(-55, 0, 120, 112, '#F2A0B8', 8); oval(55, 0, 120, 112, '#F2A0B8', 8);
  for (const [dx, dy] of [[-80, -50], [-20, -70], [-110, 10], [-40, -10], [40, -60], [90, -30], [100, 20], [30, 0]]) { c.lineWidth = 5; c.strokeStyle = 'rgba(160,70,100,.7)'; c.beginPath(); c.arc(dx, dy, 24, .3, 3.4); c.stroke() }
  c.fillStyle = '#1B1E2E'; c.beginPath(); c.ellipse(0, -96, 118, 42, 0, Math.PI, 0); c.fill(); rect(-40, -112, 140, 22, '#1B1E2E', 6, INK, 0); // cap
  rect(-102, -34, 90, 52, '#111', 7, INK, 0); rect(12, -34, 90, 52, '#111', 7, INK, 0); line([[-12, -22], [12, -22]], 8, INK, 0);
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-90, -28, 26, 8); c.fillRect(26, -28, 26, 8);
  talk(0, 58, 1, o.mood || 'angry', t, a, { noEyes: true }); c.restore() }
function keyProp(x, y, s, rot, t, mood, face = true) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-6, 20, 210, 34, '#F5B63A', 7, INK, 0); for (const dx of [120, 160, 190]) rect(dx, 52, 22, 44, '#F5B63A', 6, INK, 0);
  oval(0, 0, 84, 84, '#F5B63A', 8); oval(0, 0, 54, 54, '#F9F3E6', 7); c.restore();
  if (face) { const fx = x + Math.cos(rot) * 0, fy = y; X.faceOn(fx, fy + 4, s * 1.0, mood, t) } }
function door(x, y, w, h, t, lit) { // front door with number plate + lock
  rect(x - w / 2 - 22, y - h - 22, w + 44, h + 22, '#8A5A36', 8, INK, 0); rect(x - w / 2, y - h, w, h, '#B5532E', 8, INK, 0);
  rect(x - w / 2 + 40, y - h + 50, w - 80, h * .36, '#C96A45', 6, INK, 0); rect(x - w / 2 + 40, y - h * .5, w - 80, h * .4, '#C96A45', 6, INK, 0);
  rect(x + w / 2 - 110, y - h * .52, 34, 120, '#F5B63A', 6, INK, 0); oval(x + w / 2 - 93, y - h * .52 - 18, 30, 30, '#F5B63A', 6, INK, 0); oval(x + w / 2 - 93, y - h * .38, 11, 11, INK, 0, INK, 0);
  rect(x - 55, y - h - 100, 110, 62, '#F6EFDF', 6, INK, 0); c.save(); c.font = `${52}px ${FONT.head}`; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('4B', x, y - h - 68); c.restore();
  rect(x - w / 2 - 20, y - 14, w + 40, 30, '#3E7F6E', 6, INK, 0) }
function wcSign(x, y, s, a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); rect(-90, -90, 180, 180, '#2F55B8', 10, INK, 0); c.font = `${96}px ${FONT.head}`; c.fillStyle = PAL.cream; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('WC', 0, 6); c.restore() }
function bell(x, y, s, t, ring) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(ring ? Math.sin(t * 16) * .22 : 0); c.beginPath(); c.moveTo(-90, 80); c.bezierCurveTo(-90, -10, -60, -90, 0, -90); c.bezierCurveTo(60, -90, 90, -10, 90, 80); c.closePath(); c.fillStyle = '#F5B63A'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); rect(-110, 80, 220, 26, '#F5B63A', 8, INK, 0); oval(0, 126, 24, 24, INK, 0, INK, 0); c.restore() }
function sparkRing(x, y, t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 5; i++) { const an = -1.1 + i * .55; line([[x + Math.cos(an) * 90, y + Math.sin(an) * 90], [x + Math.cos(an) * 130, y + Math.sin(an) * 130]], 8, '#F5B63A', 1) } c.restore() }
// ---------- corridor (new world: apartment landing at dusk) ----------
const FLOOR = 1500;
function corridorBG(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#E8C9A2'); g.addColorStop(1, '#D9A777'); c.fillStyle = g; c.fillRect(-600, -400, 2300, FLOOR + 400);
  rect(-600, FLOOR, 2300, 800, '#5A4636', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -3; i < 8; i++) line([[i * 260 + 90, FLOOR], [i * 330 - 60, FLOOR + 600]], 4, 'rgba(0,0,0,.25)', 0);
  rect(-600, FLOOR - 230, 2300, 24, '#B8895F', 0, INK, 0);
  // other doors (dim)
  for (const dx of [-120, 1160]) { rect(dx - 130, FLOOR - 650, 260, 650, '#9AA7B0', 7, INK, 0); rect(dx - 90, FLOOR - 600, 180, 220, '#B6C2CA', 5, INK, 0) }
  // wall lamp + glow
  const gl = c.createRadialGradient(560, 760, 10, 560, 760, 420); gl.addColorStop(0, 'rgba(255,230,150,.55)'); gl.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = gl; c.fillRect(100, 340, 920, 840);
  rect(536, 690, 48, 40, '#5A4636', 6, INK, 0); oval(560, 760, 40, 46, '#FFE9A8', 7, INK, 0);
  door(780, FLOOR, 380, 760, t);
  // potted plant
  rect(88, FLOOR - 120, 90, 120, '#2B3F7A', 7, INK, 0); for (const [dx, dy] of [[-40, -190], [0, -230], [40, -180]]) line([[133, FLOOR - 120], [133 + dx, FLOOR + dy]], 16, '#2E8B57', 1) }
function header(t, mode, tagText, src) { X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 217, mode) }
function head(lines, t, t0, mode, size = 108, y = 340) { X.headline(lines, W, y, t, t0, mode, size) }
function presenter(t, arms, face, o = {}) { P(KAL, kF({ ...mouth('k', t, 'smile', 'scream'), ...face }), o.x || 215, 2085, .98, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
// ---------- scenes ----------
function sHook(t) { // T0 .. T1
  c.save(); const cut = t >= 5.15, kx = cut ? 470 : lerp(150, 520, outCubic(pr(t, .2, 4.9)));
  cam(cut ? 560 : 540, cut ? 990 : 1060, cut ? 1.55 + (t - 5.15) * .03 : 1.17 + t * .02); corridorBG(t);
  const walk = !cut && t < 4.9 ? Math.abs(Math.sin(t * 6)) * 14 : 0;
  P(KAL, kF({ ...mouth('k', t, 'flat'), brow: cut ? .9 : -.1, look: [.8, 0], eye: cut ? 1.2 : 1 }), kx, FLOOR - walk, .86, { arms: cut ? A.clutch : A.gripL, tilt: cut ? .04 : -.05, lean: cut ? 0 : .04, hop: cut ? Math.max(0, Math.sin((t - 5.2) * 9)) * 16 * (t < 5.55) : 0 });
  c.restore();
  header(t, 'cream', 'EVERYDAY MYSTERY', 'MSD · HARVARD · CLEVELAND CLINIC');
  c.save(); c.fillStyle = 'rgba(246,239,223,.93)'; c.beginPath(); c.roundRect(56, 262, 968, 330, 34); c.fill(); c.restore();
  head(['THAT *DOOR RUSH*', 'IS A BRAIN TRICK'], t, -.6, 'cream', 106, 358);
}
function sBladder(t) { // T1 .. T2
  const a = T[1] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); header(t, 'cream', 'THE VICTIM', '');
  head(['"I WAS *NOT* FULL!"'], t, a + .05, 'cream', 108, 335);
  const sq = pr(t, 10.67, 11.0) * (1 - pr(t, 11.1, 11.6));
  bladder(560, 800, 1.35 * outBack(pr(t, a, a + .5)), .3, t < 10.5 ? 'sad' : 'shock', t, env('b', t), sq);
  if (t >= 9.2) X.leader(480, 1000, 330, 1090, 'ONLY ~30% FULL', 'cream', { u: pr(t, 9.2, 9.8), size: 30, side: 'left' });
  if (t >= 10.55) { c.save(); c.globalAlpha = pr(t, 10.55, 10.8); for (const [dx, dy] of [[-230, 700], [-260, 800], [-230, 900]]) line([[560 + dx, dy], [560 + dx + 90, dy + 20]], 12, PAL.coral, 1); for (const [dx, dy] of [[230, 700], [260, 800], [230, 900]]) line([[560 + dx, dy], [560 + dx - 90, dy + 20]], 12, PAL.coral, 1); c.restore() }
  presenter(t, t < 10.6 ? A.shrug : A.up, { brow: .3, look: [.7, -.4] }, { hop: 0 });
}
function sBouncer(t) { // T2 .. T4 (lines 3 and 4)
  const a = T[2] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .24); header(t, 'cream', 'PART 1: THE BOUNCER', 'MSD MANUAL');
  head(['THE BRAIN *HOLDS* THE DOOR'], t, a + .05, 'cream', 96, 335);
  const bu = outBack(pr(t, 13.4, 13.95)), bs = t < 13.4 ? 0 : bu;
  if (t >= 12.5 && t < 13.4) X.label('?', 560, 880, 'cream', { size: 420, align: 'center', color: PAL.blue, font: FONT.head, weight: 400, a: pr(t, 12.5, 12.9) });
  if (bs > 0) brain(560, 800, 1.05 * bs, t, env('k', t) * .0, { wave: t > 17.3, mood: t > 17.3 ? 'angry' : 'proud' });
  if (t >= 14.2) X.leader(480, 735, 430, 600, 'FRONT OF BRAIN', 'cream', { u: pr(t, 14.2, 14.8), size: 28, side: 'left' });
  if (t >= 14.98) { // bladder below, signals pushing up, STOP shown
    bladder(850, 1085, .5 * outBack(pr(t, 14.98, 15.4)), .55, t < 17.3 ? 'sad' : 'happy', t, 0);
    for (let i = 0; i < 3; i++) { const v = (t * .7 + i / 3) % 1; if (t > 15.3) { c.save(); c.globalAlpha = Math.sin(v * Math.PI); oval(850 + Math.sin(i * 2 + t * 3) * 24, 990 - v * 110, 10, 10, PAL.blue, 0, INK, 0); c.restore() } }
    if (t >= 15.5) X.label('SIGNAL: "FULL!"', 700, 1085, 'cream', { size: 30, align: 'right', a: pr(t, 15.5, 15.9) });
    if (t >= 16.2) X.chip('"HOLD ON..."', 240, 1085, { size: 36, center: true, mode: 'cream' });
  }
  presenter(t, t < 13.4 ? A.shrug : t < 17.3 ? A.point : A.up, { brow: .5, look: [.7, -.4] }, {});
}
function sBrainTalk(t) { // T4 .. T5 (brain line)
  const a = T[3 + 1] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .3); header(t, 'cream', 'PART 1: THE BOUNCER', '');
  const go = t >= 21.03, u = outBack(pr(t, a, a + .5));
  brain(540, 850, 1.45 * u, t, env('r', t), { wave: !go, mood: go ? 'happy' : 'angry' });
  const k = t < 19.2 ? 0 : t < 20.05 ? 1 : t < 20.9 ? 2 : 3;
  if (t >= 18.5 && !go) { const pops = [18.5, 19.36, 20.23]; pops.forEach((p, i) => { if (t >= p) { const v = outBack(pr(t, p, p + .3)); c.save(); c.translate([260, 830, 260][i], [520, 470, 720][i]); c.scale(v, v); c.rotate((i - 1) * .06); c.font = `${86}px ${FONT.head}`; c.fillStyle = PAL.coral; c.lineWidth = 12; c.strokeStyle = PAL.cream; c.lineJoin = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeText('NOT YET', 0, 0); c.fillText('NOT YET', 0, 0); c.restore() } }) }
  if (go) X.banner('OKAY, GO!', 540, 1090, { u: pr(t, 21.03, 21.4), kind: 'green', size: 100 });
  presenter(t, go ? A.up : A.think, { brow: -.1, look: [.7, -.4] }, {});
}
function sHabit(t) { // T5 .. T6
  const a = T[5] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); header(t, 'cream', 'PART 2: THE HABIT', 'CLEVELAND CLINIC · HARVARD');
  head(['YOUR BRAIN *LEARNS*', 'PATTERNS'], t, a + .05, 'cream', 96, 335);
  if (t >= 22.78) { const u = outBack(pr(t, 22.78, 23.2)); X.poster('HABIT!', 540, 590, { u: pr(t, 22.78, 23.2), size: 140 }) }
  // flow: key -> door -> brain -> WC
  const keyU = outBack(pr(t, 23.27, 23.7)), wcU = pr(t, 24.34, 24.8), brU = pr(t, 25.31, 25.75), FY = 840;
  if (t >= 23.27) { keyProp(210, FY, .9 * keyU, -.25, t, t >= 26.48 ? 'proud' : 'happy', true); if (t >= 26.48) sparkRing(210, FY, t, Math.min(1, pr(t, 26.48, 26.7))) }
  if (t >= 24.34) { c.save(); c.globalAlpha = wcU; line([[330, FY], [lerp(330, 460, wcU), FY]], 9, INK, 1); c.restore(); }
  if (t >= 25.31) { brain(560, FY + 50, .5 * outBack(brU), t, 0, { mood: 'proud' }); c.save(); c.globalAlpha = brU; line([[690, FY], [790, FY]], 9, INK, 1); c.restore() }
  if (t >= 24.34) wcSign(900, FY, .8 * outBack(wcU), 1);
  if (t >= 25.31) X.label('LEARNED LINK', 560, FY + 195, 'cream', { size: 34, align: 'center', a: pr(t, 25.31, 25.7), color: PAL.blue });
  if (t >= 26.48) X.chip('KEY JINGLE = GO!', 540, FY + 280, { size: 44, center: true, mode: 'cream' });
  if (t >= 28.0) { const v = outBack(pr(t, 28.0, 28.4)); bell(880, 600, .5 * v, t, t > 28.2 && t < 29.4); X.leader(820, 650, 760, 760, "PAVLOV'S BELL (ANALOGY)", 'cream', { u: pr(t, 28.3, 28.9), size: 26, side: 'left' }) }
  presenter(t, t < 23 ? A.up : t < 26.4 ? A.point : A.hips, { brow: .5, look: [.7, -.4] }, { hop: t >= 22.14 && t < 22.5 ? Math.sin(pr(t, 22.14, 22.5) * Math.PI) * 30 : 0 });
}
function sShock(t) { // T6 .. T7
  c.save(); cam(520, 1060, 1.5 + (t - T[6]) * .035); corridorBG(t);
  P(KAL, kF({ ...mouth('k', t, 'flat', 'scream'), brow: .9, eye: 1.25, pupil: .2, look: [0, .2] }), 480, FLOOR, .9, { arms: t < 31.8 ? A.head : A.shrug, tilt: t < 31.8 ? .03 : .09, hop: Math.max(0, Math.sin((t - T[6]) * 10)) * 20 * (t < T[6] + .32) });
  c.restore(); header(t, 'cream');
}
function sGauges(t) { // T7 .. T8
  const a = T[7] - .08; X.board(W, H, 'dark', t); header(t, 'dark', 'THE TWIST', 'HARVARD HEALTH');
  head(['*FULL*? OR NOT?'], t, a + .05, 'dark', 130, 340);
  X.gauge(540, 740, 270, .3, 'dark', { u: pr(t, 34.3, 35.2), left: 'EMPTY', right: 'FULL', value: '' });
  if (t >= 35.19) X.label('BLADDER (ILLUSTRATION)', 540, 905, 'dark', { size: 34, align: 'center', a: pr(t, 35.19, 35.6) });
  if (t >= 36.33) X.stamp('NOPE!', 840, 560, { u: pr(t, 36.5, 37.0), color: 'coral', size: 74, mode: 'dark' });
  X.gauge(540, 1240, 270, .96, 'dark', { u: pr(t, 37.44, 38.4), left: 'CALM', right: 'URGENT', value: '' });
  if (t >= 37.44) X.label('URGE (YOUR BRAIN)', 540, 1405, 'dark', { size: 34, align: 'center', a: pr(t, 37.44, 37.9) });
  if (t >= 38.87) X.chip('ALARM RINGS ANYWAY', 540, 1480, { size: 46, center: true, mode: 'dark', color: PAL.amber });
}
function sFix(t) { // T8 .. T9
  const a = T[8] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); header(t, 'cream', 'THE FIX', 'CLEVELAND CLINIC');
  head(['PAUSE AT THE *DOOR*'], t, a + .05, 'cream', 104, 335);
  if (t >= 40.87) X.bigNumber(10, 540, 700, 'cream', { u: pr(t, 40.87, 41.8), suffix: ' SEC', size: 300 });
  X.checkRows([{ text: 'Breathe deep', kind: 'ok' }, { text: 'Then walk in calm', kind: 'ok' }], 120, 880, 840, t, 42.78, 'cream', { h: 108 });
  presenter(t, t < 40.8 ? A.shrug : t < 42.7 ? A.up : A.hips, { brow: .5, look: [.7, -.4] }, {});
}
function sDoctor(t) { // T9 .. T10
  const a = T[9] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .2); header(t, 'cream', 'WHEN TO WORRY', 'CLEVELAND CLINIC');
  head(['IT HAPPENS *A LOT*?'], t, a + .05, 'cream', 104, 335);
  X.checkRows([{ text: 'Happens all the time', kind: 'warn' }, { text: 'Drops leak out', kind: 'warn' }], 120, 560, 840, t, 45.2, 'cream', { h: 112 });
  if (t >= 47.81) { const u = outBack(pr(t, 47.81, 48.3)); c.save(); c.translate(540, 1010); c.scale(u, u); rect(-80, -80, 160, 160, '#2FA37A', 10, INK, 0); rect(-14, -56, 28, 112, PAL.cream, 0, INK, 0); rect(-56, -14, 112, 28, PAL.cream, 0, INK, 0); c.restore(); X.label('TELL A DOCTOR', 540, 1105, 'cream', { size: 48, align: 'center', a: pr(t, 48.0, 48.4) }) }
  presenter(t, t < 47.8 ? A.think : A.point, { brow: -.2, look: [.7, -.4] }, {});
}
function sPayoff(t) { // T10 .. end
  const a = T[10] - .1; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); header(t, 'cream', 'THE REAL ANSWER', '');
  head(['BLAME THE *KEY*'], t, a + .05, 'cream', 124, 335);
  bladder(330, 880, 1.1 * outBack(pr(t, a, a + .4)), .3, t < 52.5 ? 'happy' : 'proud', t, env('b', t));
  if (t >= 50.42) X.stamp('NOT MY FAULT!', 400, 600, { u: pr(t, 50.42, 50.95), color: 'blue', size: 62, mode: 'cream' });
  if (t >= 51.55) { const u = outBack(pr(t, 51.55, 52.1)); keyProp(790, 880, 1.15 * u, -.2, t, t >= 52.58 ? 'proud' : 'angry', true); c.save(); c.globalAlpha = pr(t, 51.7, 52.1); line([[480, 860], [620, 880]], 9, PAL.coral, 1); shape([[620, 860], [660, 880], [620, 900]], PAL.coral, 6, PAL.coral, 0); c.restore() }
  presenter(t, t < 51.5 ? A.shrug : A.point, { brow: .6, look: [.7, -.4] }, {});
}
// ---------- captions (hand-synced to the phrase times printed by asm.py) ----------
const CAP = [[.04, 1.55, "You're not gonna like this...", ''], [1.8, 3.1, 'When you open your door,', 'door,'], [3.36, 4.95, 'that sudden rush to go...', 'rush'], [5.15, 6.4, "isn't your bladder's...", ''], [6.5, 7.6, "it's your BRAIN's trick!", "BRAIN's"],
  [8.25, 9.3, "I wasn't even full...", 'full...'], [9.35, 10.6, 'I just saw the door', ''], [10.67, 11.75, 'and you SQUEEZED me!', 'SQUEEZED'], [11.84, 12.4, 'So unfair!', ''],
  [12.45, 13.35, 'Character one?!', 'one?!'], [13.4, 14.95, "The brain's bouncer...", 'bouncer...'], [14.98, 16.1, 'He keeps it waiting:', ''], [16.15, 17.25, 'hold on... hold on...', ''], [17.3, 18.3, 'until the place is RIGHT!', 'RIGHT!'],
  [18.37, 19.25, 'NOT YET...', ''], [19.36, 20.1, 'NOT YET...', ''], [20.23, 20.95, 'NOT YET...', ''], [21.03, 22.1, 'OKAY! GO!', 'GO!'],
  [22.14, 22.7, 'Number two!', ''], [22.78, 23.2, 'HABIT!', 'HABIT!'], [23.27, 24.25, 'Turn the key...', ''], [24.34, 25.2, 'go straight to the loo...', ''], [25.31, 26.4, 'so your brain LEARNED:', 'LEARNED:'], [26.48, 27.9, 'key jingle = loo time!', 'jingle'], [28.01, 29.4, "Just like Pavlov's dog...", "Pavlov's"],
  [29.48, 30.3, 'Oh man!', ''], [30.4, 31.8, 'Wait, wait... I TAUGHT it?!', 'TAUGHT'], [31.87, 32.9, 'ME?!', 'ME?!'], [33.06, 33.8, 'My own brain...', ''],
  [33.9, 35.05, 'And the funniest part...', 'funniest'], [35.19, 36.2, 'Bladder full...', ''], [36.33, 37.3, 'or half EMPTY...', 'EMPTY...'], [37.44, 38.75, "your brain doesn't CARE!", 'CARE!'], [38.87, 39.95, 'The alarm rings anyway!', 'alarm'],
  [40.04, 40.75, 'So, next time?', ''], [40.87, 42.3, 'Pause at the door 10 SECONDS', 'SECONDS'], [42.78, 43.5, 'deep breath...', ''], [43.61, 44.6, 'then walk in calm!', ''],
  [44.69, 46.3, 'But if it happens ALL the time', 'ALL'], [46.41, 47.7, 'or drops leak out...', ''], [47.8, 49.2, 'tell a doctor.', 'doctor.'],
  [49.38, 50.2, 'I told you...', ''], [50.42, 51.4, "I'M INNOCENT!", 'INNOCENT!'], [51.55, 52.5, 'The guilty one is...', ''], [52.58, 53.7, 'the KEY!', 'KEY!']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sBladder, sBouncer, sBrainTalk, sHabit, sShock, sGauges, sFix, sDoctor, sPayoff];
const ST = [0, T[1], T[2], T[4], T[5], T[6], T[7], T[8], T[9], T[10]];
const CORR = [0, 5];
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < SC.length; k++) if (t >= ST[k] - .08) i = k;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CORR.includes(i) ? 1715 : i === 6 ? 1620 : 1215);
  c.restore();
}
export const cues = [];
