// 2026-12-26 Professor Kaalu, rage-bait banter (English): the "21 days to build a habit" rule is a myth.
// Facts: Lally, van Jaarsveld, Potts, Wardle, Eur. J. Social Psychology (UCL; online 2009, print 2010), 96 volunteers, 84 days; average 66 days to maximum automaticity, range 18 to 254 (254 is a prediction beyond the study);
// a single missed day had little impact; the 21-day idea comes from Maltz, Psycho-Cybernetics (1960), patients adjusting to a new face, never a habit experiment.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = [0.02, 5.4, 8.69, 15.27, 17.36];
let RT = 0;
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u;
const env = (sp) => (ENV[sp] && ENV[sp][Math.floor(RT * 30)]) || 0;
const mouth = (sp, idle = 'flat') => env(sp) > .12 ? { mouth: env(sp) > .75 ? 'scream' : 'open', open: .25 + .75 * env(sp) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[26], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[22], neck: 62 };
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-110, 30, -200, -60], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]],
  hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]], fold: [[-100, 90, 55, 70], [100, 90, -55, 80]] };
const hopAt = (t, a, h = 40) => t > a && t < a + .35 ? Math.sin(pr(t, a, a + .35) * Math.PI) * h : 0;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function circ(x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() }
function P(who, t, x, y, s, o = {}) {
  const L = who === 'k' ? KAL : BAT;
  const face = { hair: L.hair, hairFill: L.hairFill, eye: 1, pupil: .34, brow: .2, ...(who === 'b' ? { specs: true } : {}), ...mouth(who, o.idle || 'smile'), ...(o.face || {}) };
  man({ ...L, x, y, s, face, arms: o.arms || A.down, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 });
}
function spot(x, y, rx, ry, col = '246,239,223') { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, `rgba(${col},.95)`); g.addColorStop(.65, `rgba(${col},.72)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore() }
function header(t, mode, src, tagText = 'HABIT SCIENCE') { X.progress(W, 150, t / DUR, mode); X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 270, mode) }
// ---------- world: new-year home gym corner ----------
const FLOOR = 1560;
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#CBBFE2'); g.addColorStop(1, '#F2E3D3'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  // window with calm night sky and slow sparkles
  rect(60, FLOOR - 1010, 330, 430, '#1B2748', 10, INK, 0); for (let i = 0; i < 9; i++) { const sx = 100 + (i * 83) % 270, sy = FLOOR - 960 + (i * 61) % 340, a = .5 + .5 * Math.sin(t * 1.6 + i); c.globalAlpha = a; circ(sx, sy, 4 + (i % 3) * 2, '#FFE9A8'); c.globalAlpha = 1 }
  line([[225, FLOOR - 1010], [225, FLOOR - 580]], 10, INK, 0); line([[60, FLOOR - 795], [390, FLOOR - 795]], 10, INK, 0);
  // wall calendar
  rect(660, FLOOR - 980, 330, 400, '#FFFBF1', 10, INK, 0); rect(660, FLOOR - 980, 330, 82, '#C9302C', 10, INK, 0); txt('JAN', 825, FLOOR - 940, 64, '#FFFBF1');
  for (let i = 0; i < 21; i++) { const cx = 695 + (i % 7) * 44, cy = FLOOR - 860 + Math.floor(i / 7) * 72; txt(String(i + 1), cx + 12, cy, 28, INK, { w: 800, font: FONT.body }) }
  c.lineWidth = 6; c.strokeStyle = '#C9302C'; c.beginPath(); c.ellipse(707, FLOOR - 860, 28, 28, 0, 0, 7); c.stroke();
  // new-year banner on the wall
  line([[40, FLOOR - 520], [1040, FLOOR - 540]], 6, INK, 0);
  ['NEW', 'YEAR', 'NEW', 'ME'].forEach((w, i) => { const x = 160 + i * 250; shape([[x - 100, FLOOR - 525 - i * 5], [x + 100, FLOOR - 530 - i * 5], [x, FLOOR - 400 - i * 5]], ['#F5B63A', '#2FA37A', '#E8553D', '#334FB4'][i], 6, INK, 0); txt(w, x, FLOOR - 500 - i * 5, 42, '#FFFBF1') });
  rect(-600, FLOOR, 2300, 900, '#B58E6A', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -3; i < 9; i++) line([[i * 230, FLOOR], [i * 330 - 140, FLOOR + 600]], 4, 'rgba(0,0,0,.14)', 0);
  // yoga mat and dumbbells
  c.save(); c.fillStyle = '#2BA6A0'; c.beginPath(); c.roundRect(120, FLOOR + 150, 520, 66, 20); c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.restore();
  line([[880, FLOOR + 130], [1010, FLOOR + 130]], 14, INK, 0); circ(880, FLOOR + 130, 32, '#555'); circ(1010, FLOOR + 130, 32, '#555');
}
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', '', 'NEW YEAR MYTH');
  X.headline(['THE *21-DAY*', 'HABIT RULE'], W, 390, t, -.5, 'dark', 118);
  // 21 calendar boxes filling with ticks during "twenty-one days"
  const bx = 150, by = 640, bw = 112, gap = 18;
  for (let i = 0; i < 21; i++) {
    const x = bx + (i % 7) * (bw + gap), y = by + Math.floor(i / 7) * (bw + gap), u = pr(t, .9 + i * .12, 1.1 + i * .12);
    c.save(); c.globalAlpha = Math.min(1, .35 + pr(t, 0, .6)); c.fillStyle = 'rgba(246,239,223,.12)'; c.beginPath(); c.roundRect(x, y, bw, bw, 16); c.fill(); c.lineWidth = 5; c.strokeStyle = PAL.muteDark; c.stroke(); c.restore();
    txt(String(i + 1), x + 24, y + 26, 30, PAL.muteDark, { w: 800, font: FONT.body });
    if (u > 0) { c.save(); c.translate(x + bw / 2 + 4, y + bw / 2 + 8); const z = outBack(u); c.scale(z, z); line([[-26, 0], [-8, 22], [30, -26]], 14, t > 4.3 ? '#8a5a52' : PAL.mint, 1); c.restore() }
  }
  const my = pr(t, 4.3, 4.7); if (my > 0) { c.save(); c.globalAlpha = my; line([[130, 620], [960, 1040]], 22, PAL.coral, 1); line([[960, 620], [130, 1040]], 22, PAL.coral, 1); c.restore() }
  X.stamp('MYTH!', 760, 1090, { u: pr(t, 4.35, 4.75), color: 'coral', size: 100, mode: 'dark' });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 2.6 ? A.think : t < 4.3 ? A.point : A.hips, idle: 'flat', face: { brow: t < 2 ? .1 : -.4, look: [.6, -.5] }, hop: hopAt(t, 4.3, 45) });
  P('b', t, 830, 1885, .84, { arms: t < 4.3 ? A.down : A.head, face: { brow: t < 4.3 ? .1 : .8, look: [-.5, -.4], eye: t > 4.3 ? 1.3 : 1 }, hop: hopAt(t, 4.5, 35) });
}
function sGuru(t) {
  const u = t - T[1]; c.save(); cam(540, 1180, 1.12 + u * .022); room(t);
  P('k', t, 250, FLOOR + 90, .98, { arms: A.fold, idle: 'flat', face: { brow: -.5, eye: .8, look: [.8, 0] }, tilt: -.04 });
  P('b', t, 790, FLOOR + 90, 1.0, { arms: t < 6.2 ? A.up : t < 7.3 ? A.shrug : t > 8.0 ? A.point : A.up, face: { brow: .8, eye: 1.25, look: [-.5, 0] }, hop: hopAt(t, 5.45, 55) + hopAt(t, 8.05, 50), lean: t < 6.2 ? .02 : 0 });
  c.restore(); header(t, 'cream', '', 'NEW YEAR MYTH');
  const bu = outBack(pr(t, 5.4, 5.8)); if (bu > 0) { c.save(); c.translate(330, 360); c.scale(bu, bu); txt('MYTH?!', 0, 0, 150, PAL.coral, { stroke: PAL.cream, sw: 18 }); c.restore() }
  const g = outBack(pr(t, 8.0, 8.4)); if (g > 0) { c.save(); c.translate(330, 360); c.scale(g, g); txt('21 DAYS!', 0, 0, 150, PAL.blue, { stroke: PAL.cream, sw: 18 }); c.restore() }
}
function sStudy(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, t < 14.6 ? 'lavender' : 'warm', .2); header(t, 'cream', 'LALLY ET AL. · UCL', 'HABIT LAB');
  X.headline(t < 11.4 ? ['THE *LONDON* STUDY'] : ['HOW MANY *DAYS?*'], W, 390, t, t < 11.4 ? T[2] : 11.4, 'cream', 108);
  // 96 dots
  const dots = Math.round(96 * outCubic(pr(t, 9.7, 11.0)));
  for (let i = 0; i < 96; i++) { if (i >= dots) break; const x = 150 + (i % 16) * 52, y = 560 + Math.floor(i / 16) * 52; circ(x, y, 17, i === 17 ? PAL.mint : i === 83 ? PAL.coral : PAL.blue) }
  X.bigNumber(96, 880, 495, 'cream', { u: pr(t, 9.7, 11.0), size: 88, color: PAL.ink, suffix: '' });
  // ruler 0..254 days
  const rx0 = 90, rx1 = 960, ry = 1000, px = (d) => rx0 + (rx1 - rx0) * d / 254; const ru = outCubic(pr(t, 11.3, 11.9));
  c.save(); c.globalAlpha = ru; line([[rx0, ry], [rx0 + (rx1 - rx0) * ru, ry]], 12, INK, 0); [0, 50, 100, 150, 200, 250].forEach(d => { line([[px(d), ry - 14], [px(d), ry + 14]], 6, INK, 0); txt(String(d), px(d), ry + 52, 32, PAL.mute, { w: 800, font: FONT.body, a: ru }) }); c.restore();
  txt('DAYS', px(254) - 10, ry + 100, 30, PAL.mute, { w: 800, font: FONT.body, a: ru });
  // 21 myth tick (coral, crossed)
  const mu = pr(t, 12.0, 12.3); if (mu > 0) { c.save(); c.globalAlpha = mu; line([[px(21), ry - 90], [px(21), ry + 6]], 8, PAL.coral, 0); txt('21', px(21), ry - 120, 50, PAL.coral); c.restore() }
  X.bubble('18', px(18) + 10, ry - 210, { u: pr(t, 11.5, 11.9), r: 56, color: 'mint' }); if (t > 11.6) line([[px(18), ry - 150], [px(18), ry - 4]], 5, PAL.mint, 0);
  const au = pr(t, 12.5, 12.9); if (au > 0) { X.bubble('254', px(254) - 20, ry - 210, { u: au, r: 62, color: 'coral' }); c.save(); c.globalAlpha = au; line([[px(254), ry - 140], [px(254), ry - 4]], 5, PAL.coral, 0); c.restore(); txt('*PREDICTED', px(254) - 40, ry - 130, 26, PAL.mute, { w: 800, font: FONT.body, a: pr(t, 13.4, 13.8) }) }
  const gu = pr(t, 14.6, 15.0); if (gu > 0) { X.bubble('66', px(66), ry - 260, { u: gu, r: 92, color: 'amber' }); c.save(); c.globalAlpha = gu; line([[px(66), ry - 165], [px(66), ry - 4]], 8, PAL.amber, 0); c.restore(); txt('AVERAGE', px(66) + 70, ry - 40, 36, PAL.ink, { w: 800, font: FONT.body, a: pr(t, 14.9, 15.2), align: 'left' }) }
  spot(190, 1730, 300, 380);
  P('k', t, 190, 1900, .74, { arms: t < 14.0 ? A.point : A.hips, face: { brow: -.2, look: [.7, -.5], eye: t > 14.7 ? 1.2 : 1 }, hop: hopAt(t, 14.75, 45) });
  spot(890, 1730, 300, 380);
  P('b', t, 890, 1900, .74, { arms: A.fold, face: { brow: t > 12.3 ? .7 : .1, look: [-.6, -.5], eye: t > 12.5 ? 1.25 : 1 } });
}
function sReact(t) {
  const u = t - T[3]; c.save(); cam(540, 1130, 1.24 + u * .03); room(t);
  P('b', t, 640, FLOOR + 70, 1.1, { arms: t < 16.1 ? A.head : t < 16.9 ? A.shrug : A.think, face: { brow: .9, eye: t < 16.1 ? 1.4 : 1.1, look: [-.3, -.3] }, hop: hopAt(t, 15.35, 60) + hopAt(t, 16.55, 40), tilt: t > 16.5 ? .08 : 0 });
  P('k', t, 190, FLOOR + 70, .92, { arms: A.hips, face: { brow: -.5, eye: .8, look: [.8, 0] } });
  c.restore(); header(t, 'cream', '', 'NEW YEAR MYTH');
  const z = outBack(pr(t, 15.3, 15.7)); c.save(); c.translate(540, 290); c.scale(z, z); txt('66', 0, 0, 270, PAL.amber, { stroke: PAL.night, sw: 24 }); txt('DAYS', 0, 150, 80, PAL.cream, { stroke: PAL.night, sw: 18 }); c.restore();
}
function sMiss(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22); header(t, 'cream', 'UCL · BPS DIGEST', 'HABIT LAB');
  if (t < 21.0) X.headline(t < 19.2 ? ['STREAK *GOING*'] : ['MISS *ONE* DAY?'], W, 390, t, t < 19.2 ? T[4] : 19.2, 'cream', 118);
  const bx = 120, by = 600, bw = 112, gap = 18, miss = 8;
  for (let i = 0; i < 14; i++) {
    const x = bx + (i % 7) * (bw + gap), y = by + Math.floor(i / 7) * (bw + gap), u = pr(t, 17.6 + i * .09, 17.8 + i * .09);
    c.save(); c.fillStyle = i === miss ? 'rgba(232,85,61,.14)' : 'rgba(27,30,46,.07)'; c.beginPath(); c.roundRect(x, y, bw, bw, 16); c.fill(); c.lineWidth = 5; c.strokeStyle = i === miss ? PAL.coral : PAL.mute; if (i === miss) c.setLineDash([14, 10]); c.stroke(); c.restore();
    txt(String(i + 1), x + 24, y + 26, 30, PAL.mute, { w: 800, font: FONT.body });
    if (u > 0 && i !== miss) { c.save(); c.translate(x + bw / 2 + 4, y + bw / 2 + 8); const z = outBack(u); c.scale(z, z); line([[-26, 0], [-8, 22], [30, -26]], 14, PAL.mint, 1); c.restore() }
    if (i === miss && u > 0) { c.save(); c.translate(x + bw / 2, y + bw / 2 + 6); c.globalAlpha = u; txt('MISSED', 0, 0, 30, PAL.coral, { w: 800, font: FONT.body }); c.restore() }
  }
  // habit strength bar keeps rising past the missed box
  const f = lerp(.18, .62, pr(t, 17.8, 21.0)) - (t > 19.5 && t < 19.9 ? .02 * Math.sin(pr(t, 19.5, 19.9) * Math.PI) : 0);
  X.label('HABIT STRENGTH', 120, 1090, 'cream', { size: 34, align: 'left' }); X.bar(120, 1120, 840, 40, f, 'cream', { color: PAL.mint });
  X.leader(560, 1040, 640, 1000, 'LITTLE IMPACT', 'cream', { u: pr(t, 20.2, 20.8), side: 'left' });
  if (t >= 21.0) X.poster('START AGAIN', 540, 400, { u: pr(t, 21.0, 21.35), size: 140 });
  spot(190, 1730, 300, 380);
  P('k', t, 190, 1900, .76, { arms: t < 19.3 ? A.think : t < 20.4 ? A.point : A.hips, idle: 'smile', face: { brow: -.2, look: [.7, -.5], eye: 1.1 }, hop: hopAt(t, 19.35, 45) });
  spot(890, 1730, 300, 380);
  P('b', t, 890, 1900, .76, { arms: t < 18.9 ? A.hips : t < 20.5 ? A.up : A.think, idle: 'smile', face: { brow: t < 19 ? .4 : -.3, look: [-.6, -.4] }, hop: hopAt(t, 20.5, 40) });
}
// ---------- captions ----------
const CAP = [[.1, 2.0, "You're not gonna like this...", ''], [2.1, 2.8, 'That famous', ''], [2.8, 3.7, '21 DAYS', '21'], [3.75, 4.3, 'habit rule?', ''], [4.3, 5.1, 'Total MYTH.', 'MYTH.'],
  [5.4, 6.1, 'MYTH?!', 'MYTH?!'], [6.2, 7.3, 'Bro, every guru says it!', ''], [7.35, 8.0, 'New year, new me,', ''], [8.05, 8.8, '21 DAYS!', '21'],
  [9.7, 11.4, '96 people, tracked in London', '96'], [11.5, 12.45, '18 days for some', '18'], [12.5, 14.0, '254 for others!', '254'], [14.05, 14.65, 'And the average?', ''], [14.7, 15.4, 'SIXTY-SIX!', 'SIXTY-SIX!'],
  [15.4, 16.4, 'SIXTY-SIX?!', 'SIXTY-SIX?!'], [16.45, 17.4, "So I'm not lazy?", 'lazy?'],
  [17.9, 19.25, 'Okay, you ARE a bit lazy.', ''], [19.3, 20.25, 'But miss ONE day?', 'ONE'], [20.3, 20.95, "Doesn't MATTER!", 'MATTER!'], [20.97, 21.9, 'Start again tomorrow.', '']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sGuru, sStudy, sReact, sMiss];
const ST = [0, T[1] - .05, T[2] - .05, T[3] - .05, T[4] - .06, DUR + 1];
const CY = [1215, 1400, 1215, 1000, 1215];
export function draw(rt) {
  RT = rt; const t = rt; setBoil(Math.floor(rt * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const zb = (i === 0 || i === 2 || i === 4) ? 1 + .012 * Math.max(0, t - ST[i]) : 1; if (zb !== 1) { c.save(); cam(540, 1000, zb) } SC[i](t); if (zb !== 1) c.restore();
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
