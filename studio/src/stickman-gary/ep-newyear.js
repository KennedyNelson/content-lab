// 2026-12-30 Professor Kaalu, SPACE / WHAT-IF (English): you never celebrate New Year in the same place twice.
// Facts: Earth orbits the Sun at 29.78 km/s and travels ~940 million km per orbit (Wikipedia Earth's orbit; Space.com). The Sun moves ~230 km/s around the galaxy (Wikipedia Galactic year; Space.com says ~200),
// so ~7 billion km a year is DERIVED (230 km/s x 31.56 million s ~ 7.3e9). Different place in space = galaxy frame; relative to the Sun Earth is back at the same point of its orbit.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines; // start/end per line
const T = L.map(l => l.start);
let RT = 0;
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u;
const env = (sp) => (ENV[sp] && ENV[sp][Math.floor(RT * 30)]) || 0;
const mouth = (sp, idle = 'flat') => env(sp) > .12 ? { mouth: env(sp) > .75 ? 'scream' : 'open', open: .25 + .75 * env(sp) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[29], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[24], neck: 62 };
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-110, 30, -200, -60], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]],
  hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]], fold: [[-100, 90, 55, 70], [100, 90, -55, 80]] };
const hopAt = (t, a, h = 40) => t > a && t < a + .35 ? Math.sin(pr(t, a, a + .35) * Math.PI) * h : 0;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function circ(x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() }
function P(who, t, x, y, s, o = {}) {
  const Lk = who === 'k' ? KAL : BAT;
  const face = { hair: Lk.hair, hairFill: Lk.hairFill, eye: 1, pupil: .34, brow: .2, ...(who === 'b' ? { specs: true } : {}), ...mouth(who, o.idle || 'smile'), ...(o.face || {}) };
  man({ ...Lk, x, y, s, face, arms: o.arms || A.down, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 });
}
function spot(x, y, rx, ry, col = '246,239,223') { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, `rgba(${col},.95)`); g.addColorStop(.65, `rgba(${col},.72)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore() }
function header(t, mode, src, tagText = 'INTERVIEW PUZZLE') { X.progress(W, 150, t / DUR, mode); X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 270, mode) }
// a numbered box (drawer). open: 0..1 lid up, slip text shown when open>0.5
function box(x, y, w, h, n, o = {}) {
  const open = o.open || 0, fill = o.fill || '#C79A5E', hl = o.hl;
  c.save(); c.translate(x, y); c.globalAlpha = o.a == null ? 1 : o.a;
  c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.roundRect(5, 8, w, h, 14); c.fill();
  c.fillStyle = fill; c.beginPath(); c.roundRect(0, 0, w, h, 14); c.fill(); c.lineWidth = o.lw || 6; c.strokeStyle = hl || INK; c.stroke();
  if (open > 0) { c.fillStyle = '#FFFBF1'; c.beginPath(); c.roundRect(w * .14, h * .28, w * .72, h * .46, 8); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); if (open > .5 && o.slip != null) txt(String(o.slip), w / 2, h * .52, h * .38, o.slipCol || INK) }
  else { c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(w * .3, h * .62, w * .4, h * .1, 5); c.fill() }
  if (n != null) txt(String(n), w / 2, open > 0 ? -h * .2 : h * .3, h * (open > 0 ? .34 : .4), o.numCol || INK, { stroke: open > 0 ? 'rgba(246,239,223,.9)' : null, sw: 8 });
  c.restore();
}
// ---------- world: stone cell ----------
// ---------- world: living room at night ----------
const FLOOR = 1560;
const STARS = Array.from({ length: 60 }, (_, i) => [(i * 137.5) % 1080, (i * 91.7) % 1500, 2 + (i % 3), (i * .37) % 6.28]);
function room(t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#2B2650'); g.addColorStop(1, '#54467F'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  // window with night sky
  rect(330, 560, 420, 520, '#0F1633', 12, INK, 0);
  c.save(); c.beginPath(); c.rect(336, 566, 408, 508); c.clip();
  STARS.slice(0, 26).forEach(([x, y, r, ph]) => { c.globalAlpha = .5 + .4 * Math.sin(t * 1.4 + ph); circ(336 + (x % 408), 566 + (y % 508), r * .6, '#FFF3C4') }); c.restore();
  if (o.fire) { [[470, 700, 0], [640, 800, 1.1]].forEach(([x, y, d]) => { const u = ((t * .7 + d) % 1.6) / 1.6; c.save(); c.globalAlpha = Math.sin(Math.PI * u) * .9; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; circ(x + Math.cos(a) * 60 * u, y + Math.sin(a) * 60 * u, 6, k % 2 ? '#F5B63A' : '#E8553D') } c.restore() }) }
  line([[330, 820], [750, 820]], 8, INK, 0); line([[540, 560], [540, 1080]], 8, INK, 0);
  // string lights
  const cols = ['#E8553D', '#F5B63A', '#2FA37A', '#8FA3F0'];
  line([[-20, 330], [270, 380], [540, 400], [810, 380], [1100, 330]], 5, 'rgba(15,19,34,.6)', 0);
  [[60, 345], [180, 368], [300, 385], [420, 395], [540, 400], [660, 395], [780, 385], [900, 368], [1020, 345]].forEach(([x, y], i) => { c.save(); c.globalAlpha = .65 + .3 * Math.sin(t * 2 + i); circ(x, y + 14, 15, cols[i % 4]); c.restore() });
  // floor + rug
  rect(-600, FLOOR, 2300, 900, '#7A4E3C', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1);
  c.save(); c.globalAlpha = .9; oval(540, FLOOR + 150, 520, 90, '#B9473A', 6, INK, 2); c.restore();
}
function sofa(t, lift = 0, flame = 0) {
  const y0 = FLOOR - 30 - lift;
  if (flame > 0) [330, 750].forEach((x, i) => { const f = 1 + .25 * Math.sin(t * 30 + i * 2); c.save(); c.globalAlpha = flame; c.fillStyle = '#F5B63A'; c.beginPath(); c.moveTo(x - 36, y0 + 30); c.lineTo(x + 36, y0 + 30); c.lineTo(x, y0 + 30 + 130 * f * flame); c.fill(); c.fillStyle = '#E8553D'; c.beginPath(); c.moveTo(x - 20, y0 + 30); c.lineTo(x + 20, y0 + 30); c.lineTo(x, y0 + 30 + 80 * f * flame); c.fill(); c.restore() });
  rect(270, y0 - 330, 540, 250, '#C9573C', 8, INK, 2); // back
  rect(240, y0 - 200, 600, 170, '#E0693F', 8, INK, 2); // seat
  rect(205, y0 - 260, 110, 290, '#C9573C', 8, INK, 2); rect(765, y0 - 260, 110, 290, '#C9573C', 8, INK, 2); // arms
  line([[540, y0 - 195], [540, y0 - 35]], 6, INK, 1);
  rect(250, y0 + 22, 28, 42, INK, 0, INK, 0); rect(802, y0 + 22, 28, 42, INK, 0, INK, 0);
}
function stars(t, n = 60, a = .8) { STARS.slice(0, n).forEach(([x, y, r, ph]) => { c.save(); c.globalAlpha = a * (.45 + .4 * Math.sin(t * 1.2 + ph)); circ(x, 330 + y % 1100, r, '#F6EFDF'); c.restore() }) }
function sun(x, y, r) { const g = c.createRadialGradient(x, y, r * .3, x, y, r * 2.4); g.addColorStop(0, 'rgba(245,182,58,.55)'); g.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = g; c.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8); circ(x, y, r, '#F5B63A') }
function earthSofa(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); circ(0, 0, 34, '#3A72D8'); c.fillStyle = '#2FA37A'; c.beginPath(); c.arc(-8, -6, 14, 0, 7); c.fill(); c.beginPath(); c.arc(14, 12, 9, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = PAL.cream; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.stroke(); rect(-18, -58, 36, 18, '#E0693F', 4, PAL.cream, 0); rect(-22, -50, 8, 16, '#C9573C', 3, PAL.cream, 0); rect(14, -50, 8, 16, '#C9573C', 3, PAL.cream, 0); c.restore() }
// ---------- scenes ----------
function sHook(t) {
  const z = 1.0 + .012 * t; c.save(); cam(540, 1000, z); room(t, { fire: true }); sofa(t); c.restore();
  header(t, 'dark', '', 'SPACE FACT');
  X.headline(t < 2.6 ? ['NEW YEAR,', 'SAME *PLACE?*'] : ['NEW YEAR,', 'NEW *PLACE*'], W, 420, t, t < 2.6 ? -.4 : 2.6, 'dark', 118);
  P('k', t, 220, FLOOR + 80, .94, { arms: t < 1.3 ? A.think : t < 2.6 ? A.fold : A.up, idle: 'smile', face: { brow: t < 1.3 ? .4 : -.2, eye: t > 2.6 ? 1.35 : 1.1, look: [.7, -.4] }, hop: hopAt(t, 2.65, 45) });
  P('b', t, 860, FLOOR + 80, .94, { arms: A.down, idle: 'smile', face: { brow: .2, look: [-.6, -.3] } });
}
function sDefend(t) {
  const u = t - T[1]; c.save(); cam(540, 1050, 1.04 + u * .015); room(t); sofa(t); c.restore(); header(t, 'dark', '', 'SPACE FACT');
  P('k', t, 200, FLOOR + 80, .9, { arms: A.fold, idle: 'smile', face: { brow: .3, look: [.8, -.2] } });
  P('b', t, 700, FLOOR + 80, 1.06, { arms: t < 6.6 ? A.hips : A.shrug, idle: 'flat', face: { brow: .9, eye: 1.4, look: [-.2, -.3] }, hop: hopAt(t, 5.05, 55) + hopAt(t, 6.6, 35) });
  const g = outBack(pr(t, 5.5, 5.9)); if (g > 0) { c.save(); c.translate(380, 420); c.scale(g, g); txt('SAME SOFA!', 0, 0, 130, PAL.cream, { stroke: PAL.night, sw: 18 }); c.restore() }
}
function sOrbit(t) {
  X.board(W, H, 'dark', t); stars(t, 40, .6); header(t, 'dark', 'EARTH\u2019S ORBIT · WIKIPEDIA', 'SPACE FACT');
  X.headline(['EARTH ZOOMS AT', '*30 KM/S*'], W, 390, t, T[2], 'dark', 112);
  const cx = 540, cy = 890, R = 225; sun(cx, cy, 56);
  c.save(); c.strokeStyle = 'rgba(143,163,240,.5)'; c.lineWidth = 6; c.setLineDash([4, 18]); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.restore();
  const a = -Math.PI / 2 + (t - T[2]) * .5; earthSofa(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 1.15);
  X.leader(cx + Math.cos(a) * R + 30, cy + Math.sin(a) * R - 50, 830, 700, 'YOUR SOFA', 'dark', { u: pr(t, 8.6, 9.1), side: 'left' });
  X.bubble('30', 920, 1010, { u: pr(t, 9.6, 10.1), r: 80, color: 'blue' }); txt('KM A SECOND', 920, 1110, 30, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 9.8, 10.2) });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 10 ? A.point : A.up, idle: 'smile', face: { brow: -.1, look: [.6, -.5], eye: 1.15 }, hop: hopAt(t, 8.3, 40) });
  P('b', t, 830, 1885, .84, { arms: A.fold, idle: 'flat', face: { brow: .5, look: [-.5, -.4] } });
}
function sFeel(t) {
  const u = t - T[3]; c.save(); cam(700, 1050, 1.08 + u * .02); room(t); sofa(t); c.restore(); header(t, 'dark', '', 'SPACE FACT');
  P('k', t, 200, FLOOR + 80, .9, { arms: A.hips, idle: 'smile', face: { brow: -.2, look: [.8, -.2] } });
  P('b', t, 700, FLOOR + 80, 1.12, { arms: t < 12.8 ? A.head : t < 13.5 ? A.shrug : A.down, idle: 'flat', face: { brow: t < 12.8 ? .9 : .4, eye: t < 12.8 ? 1.45 : 1.05, look: [-.3, -.3] }, hop: hopAt(t, 11.95, 55), tilt: t > 13.4 ? .05 : 0 });
  X.stamp('NOPE!', 800, 560, { u: pr(t, 13.3, 13.7), color: 'coral', size: 100, mode: 'dark', rot: -9 });
}
function sLap(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .1); stars(t, 40, .5); header(t, 'dark', 'EARTH\u2019S ORBIT · WIKIPEDIA', 'ONE YEAR');
  X.headline(t < 16.4 ? ['SINCE LAST', '*NEW YEAR*'] : ['ONE LAP', 'ROUND THE *SUN*'], W, 390, t, t < 16.4 ? T[4] : 16.4, 'dark', 108);
  const cx = 540, cy = 810, R = 165; sun(cx, cy, 40);
  c.save(); c.strokeStyle = 'rgba(143,163,240,.28)'; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.restore();
  const f = X.sm(pr(t, 14.7, 19.3)), a = -Math.PI / 2 + Math.PI * 2 * f;
  c.save(); c.strokeStyle = '#8FA3F0'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2, a); c.stroke(); c.restore();
  earthSofa(cx + Math.cos(a) * R, cy + Math.sin(a) * R, .95);
  X.bigNumber(940, 540, 1075, 'dark', { u: pr(t, 16.5, 19.4), size: 190 }); txt('MILLION KILOMETRES', 540, 1170, 40, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 17.6, 18.2) });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 18.1 ? A.fold : A.up, idle: 'flat', face: { brow: t < 16.4 ? .2 : -.1, look: [.6, -.5], eye: t > 18.1 ? 1.35 : 1.05 }, hop: hopAt(t, 18.2, 55) });
  P('b', t, 830, 1885, .84, { arms: t < 18.1 ? A.down : A.head, idle: 'flat', face: { brow: .7, look: [-.5, -.4], eye: t > 18.2 ? 1.4 : 1 }, hop: hopAt(t, 18.3, 40) });
}
function sShip(t) {
  const u = t - T[5], lift = 70 * X.sm(pr(t, 20.4, 21.6)) + 6 * Math.sin(t * 3), fl = pr(t, 20.6, 21.0) * .9;
  c.save(); cam(540, 1050, 1.04 + u * .015); room(t, { fire: false }); sofa(t, lift, fl);
  // chips on the sofa
  [[430, -2], [520, -26], [610, 4]].forEach(([x, dy], i) => { c.save(); c.translate(x, FLOOR - 250 - lift + dy); c.rotate(.4 * i); c.fillStyle = '#F5B63A'; c.beginPath(); c.moveTo(0, -18); c.lineTo(20, 14); c.lineTo(-20, 14); c.closePath(); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); c.restore() });
  c.restore(); header(t, 'dark', '', 'SPACE FACT');
  P('k', t, 190, FLOOR + 80, .9, { arms: A.hips, idle: 'smile', face: { brow: -.3, look: [.8, -.2] } });
  P('b', t, 880, FLOOR + 80, 1.04, { arms: t < 20.9 ? A.head : t < 22.2 ? A.up : A.shrug, idle: 'flat', face: { brow: .9, eye: 1.4, look: [-.5, -.5] }, hop: hopAt(t, 20.9, 60) + hopAt(t, 22.4, 40) });
  const g = outBack(pr(t, 20.9, 21.3)); if (g > 0) { c.save(); c.translate(540, 400); c.scale(g, g); txt('A SPACESHIP?!', 0, 0, 130, PAL.cream, { stroke: PAL.night, sw: 18 }); c.restore() }
}
function galaxy(cx, cy, t, k = 1) {
  c.save(); c.translate(cx, cy); c.scale(k, .62 * k); c.rotate(t * .05);
  for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 90; i++) { const th = i * .09 + arm * Math.PI + t * .1, r = 18 + i * 3.1; c.globalAlpha = .18 + .5 * (1 - i / 90); circ(Math.cos(th) * r, Math.sin(th) * r, 5 - i * .03, i % 3 ? '#8FA3F0' : '#F6EFDF') }
  c.globalAlpha = 1; const g = c.createRadialGradient(0, 0, 4, 0, 0, 70); g.addColorStop(0, 'rgba(245,182,58,.9)'); g.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = g; c.fillRect(-70, -70, 140, 140); c.restore();
}
function sGalaxy(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .08); stars(t, 40, .5); header(t, 'dark', 'GALACTIC YEAR · WIKIPEDIA', 'SPACE FACT');
  X.headline(t < 28.4 ? ['THE SUN FLIES', '*TOO*'] : ['*NEW* PLACE', 'EVERY YEAR'], W, 390, t, t < 28.4 ? T[6] : 28.4, 'dark', 108);
  const cx = 540, cy = 730, K = 1.3; galaxy(cx, cy, t, K);
  const ang = -.35 + (t - T[6]) * .14, sx = cx + Math.cos(ang) * 235 * K, sy = cy + Math.sin(ang) * 235 * .62 * K;
  c.save(); c.strokeStyle = 'rgba(246,239,223,.35)'; c.lineWidth = 4; c.setLineDash([3, 14]); c.beginPath(); c.ellipse(cx, cy, 235 * K, 235 * .62 * K, 0, 0, 7); c.stroke(); c.restore();
  circ(sx, sy, 15, '#F5B63A'); X.leader(sx + 14, sy + 12, 850, 985, 'THE SUN (AND YOU)', 'dark', { u: pr(t, 24.2, 24.8), side: 'left' });
  if (t >= 25.6 && t < 28.4) { X.bigNumber(7, 400, 1080, 'dark', { u: pr(t, 25.6, 27.0), size: 170, suffix: '' }); txt('BILLION KM', 680, 1085, 52, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 26.4, 26.9) }); txt('A YEAR  \u00b7  \u2248 230 KM/S \u00d7 1 YEAR (DERIVED)', 540, 1170, 26, PAL.muteDark, { w: 700, font: FONT.mono, a: pr(t, 26.9, 27.4) }) }
  if (t >= 28.4) { const u = outBack(pr(t, 28.5, 28.9)); c.save(); c.translate(540, 1080); c.scale(u, u); txt('HAPPY NEW YEAR', 0, 0, 120, PAL.cream, { stroke: PAL.night, sw: 18 }); c.restore() }
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 26 ? A.point : t < 28.4 ? A.up : A.hips, idle: 'smile', face: { brow: -.2, look: [.6, -.5], eye: t > 25.6 && t < 28 ? 1.3 : 1 }, hop: hopAt(t, 25.7, 50) });
  P('b', t, 830, 1885, .84, { arms: t < 28.4 ? A.fold : A.up, idle: 'smile', face: { brow: .5, look: [-.5, -.4] }, hop: hopAt(t, 28.6, 40) + hopAt(t, 27.0, 35) + hopAt(t, 29.3, 30) });
}
// ---------- captions (timed proportionally inside each line; key words amber) ----------
const PH = [
  [['I just realized something...', ''], ['Every New Year...', ''], ['you celebrate in a place', ''], ['you have NEVER been before!', 'NEVER']],
  [["What?! I'm on my sofa!", ''], ['The SAME sofa... every single year!', 'SAME']],
  [['Your sofa is riding Earth', ''], ['around the Sun at 30 kilometres...', '30'], ['every single second.', 'second.']],
  [['Thirty kilometres a SECOND?!', 'SECOND?!'], ["But I'm sitting right here.", ''], ['I feel nothing...', 'nothing...']],
  [['Since last New Year...', ''], ['your sofa has travelled...', ''], ['NINE HUNDRED', 'HUNDRED'], ['and FORTY', 'FORTY'], ['MILLION KILOMETRES!', 'MILLION']],
  [['Hold on... so my sofa...', ''], ['is a SPACESHIP?!', 'SPACESHIP?!'], ["And I've been eating chips", ''], ['on it for YEARS?!', 'YEARS?!']],
  [['The Sun itself', ''], ['is flying around the galaxy.', ''], ['About 7 billion kilometres... a year!', '7'], ['So tomorrow at midnight...', ''], ['Happy New Year... from a brand', ''], ['new place in space.', 'new']]];
const CAP = [];
PH.forEach((ph, li) => { const s0 = L[li].start, e0 = L[li].end, tot = ph.reduce((a, p) => a + p[0].length + 6, 0); const gaps = []; (L[li].ph || []).forEach((p, i, a) => { if (i > 0) gaps.push((a[i - 1][1] + p[0]) / 2) });
  const bnd = [s0]; let acc = 0; ph.forEach((p, i) => { acc += (p[0].length + 6) / tot * (e0 - s0); if (i < ph.length - 1) { let b = s0 + acc; let best = null, bd = .4; gaps.forEach(g => { if (Math.abs(g - b) < bd && g > bnd[bnd.length - 1] + .25) { bd = Math.abs(g - b); best = g } }); bnd.push(best == null ? b : best) } }); bnd.push(e0);
  ph.forEach(([tx, k], i) => CAP.push({ s: bnd[i], e: bnd[i + 1], txt: tx, k })) });
const SC = [sHook, sDefend, sOrbit, sFeel, sLap, sShip, sGalaxy];
const ST = [0, T[1] - .05, T[2] - .05, T[3] - .05, T[4] - .05, T[5] - .05, T[6] - .05, DUR + 1];
const CY = [1215, 1215, 1170, 1215, 1170, 1215, 1170];
export function draw(rt) {
  RT = rt; const t = rt; setBoil(Math.floor(rt * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const zb = (i === 2 || i === 4 || i === 6) ? 1 + .012 * Math.max(0, t - ST[i]) : 1; if (zb !== 1) { c.save(); cam(540, 1000, zb) } SC[i](t); if (zb !== 1) c.restore();
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
