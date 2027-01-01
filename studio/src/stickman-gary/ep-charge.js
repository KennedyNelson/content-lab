// Facts: E = mc2 (Wikipedia Mass-energy equivalence); a ~15 Wh phone battery holds ~54,000 J -> 54,000 / (3e8)^2 ~ 6e-13 kg = ~0.6 nanograms (DERIVED, approximate). Energy stored in a battery adds mass by E/c2 in principle.
// 2027-01-01 Professor Kaalu, RAGE-BAIT BANTER + PHYSICS (English): does a fully charged phone weigh more than a dead one?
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
const KAL = { ...KALU_LOOKS[30], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[25], neck: 62 };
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

// ---------- world: workshop ----------
const FLOOR = 1560;
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#1F4E5C'); g.addColorStop(1, '#2F7579'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  // pegboard dots
  c.fillStyle = 'rgba(246,239,223,.10)'; for (let x = 60; x < 1080; x += 70) for (let y = 330; y < 1150; y += 70) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill() }
  // hanging lamp (gentle sway)
  const sw = Math.sin(t * .9) * 10; line([[540, 150], [540 + sw, 330]], 6, INK, 0); c.save(); c.translate(540 + sw, 330); c.fillStyle = '#F5B63A'; c.beginPath(); c.moveTo(-80, 40); c.lineTo(-40, -30); c.lineTo(40, -30); c.lineTo(80, 40); c.closePath(); c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.restore();
  c.save(); c.globalAlpha = .22; spot(540 + sw, 700, 430, 520, '246,225,160'); c.restore();
  // shelf with jars
  rect(60, 720, 250, 16, '#8A5A3B', 6, INK, 0); [[100, '#E8553D'], [170, '#2FA37A'], [240, '#8FA3F0']].forEach(([x, col]) => rect(x, 650, 50, 70, col, 5, INK, 0));
  rect(780, 720, 250, 16, '#8A5A3B', 6, INK, 0); [[820, '#F5B63A'], [890, '#E8553D'], [960, '#2FA37A']].forEach(([x, col]) => rect(x, 650, 50, 70, col, 5, INK, 0));
  // floor
  rect(-600, FLOOR, 2300, 900, '#7A5A46', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1);
  // table
  rect(250, 1180, 580, 26, '#B27B4A', 8, INK, 1); rect(290, 1206, 26, 354, '#8A5A3B', 6, INK, 0); rect(764, 1206, 26, 354, '#8A5A3B', 6, INK, 0);
}
function phone(x, y, w, h, pct, o = {}) { // x,y = top-left; pct 0..100
  c.save(); c.translate(x, y); c.rotate(o.rot || 0);
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(5, 8, w, h, 16); c.fill();
  c.fillStyle = '#20243A'; c.beginPath(); c.roundRect(0, 0, w, h, 16); c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  c.fillStyle = pct > 0 ? '#122040' : '#0A0C14'; c.beginPath(); c.roundRect(7, 10, w - 14, h - 20, 10); c.fill();
  if (pct > 0) { c.fillStyle = pct > 30 ? '#2FA37A' : '#E8553D'; const bw = (w - 40) * pct / 100; c.beginPath(); c.roundRect(20, h * .5 - 14, Math.max(8, bw), 28, 8); c.fill(); c.lineWidth = 4; c.strokeStyle = PAL.cream; c.beginPath(); c.roundRect(20, h * .5 - 14, w - 40, 28, 8); c.stroke(); txt(pct + '%', w / 2, h * .28, Math.min(46, w * .34), PAL.cream, { w: 900, font: FONT.body }) }
  else { txt('0%', w / 2, h * .5, Math.min(40, w * .3), '#5A6078', { w: 900, font: FONT.body }) }
  c.restore();
}
function scale(x, y, w, reading, o = {}) { // x,y = platform top-left; digital scale
  rect(x, y + 14, w, 22, '#C9CED6', 6, INK, 0); rect(x - 10, y + 36, w + 20, 70, '#E6E9EE', 7, INK, 0); rect(x + w * .2, y + 50, w * .6, 42, '#1B2A26', 5, INK, 0);
  txt(reading, x + w / 2, y + 72, Math.min(34, w * .2), o.col || '#7CF0B0', { w: 900, font: FONT.mono });
}
function bolt(x, y, s, col = '#F5B63A') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(10, -50); c.lineTo(-24, 6); c.lineTo(-2, 6); c.lineTo(-12, 50); c.lineTo(26, -8); c.lineTo(2, -8); c.closePath(); c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); c.restore() }
function battIcon(x, y, w, h, f, col = '#2FA37A') { c.save(); c.translate(x, y); c.lineWidth = 8; c.strokeStyle = PAL.cream; c.beginPath(); c.roundRect(0, 0, w, h, 16); c.stroke(); c.fillStyle = PAL.cream; c.beginPath(); c.roundRect(w + 4, h * .3, 16, h * .4, 5); c.fill(); c.fillStyle = col; c.beginPath(); c.roundRect(10, 10, Math.max(10, (w - 20) * f), h - 20, 9); c.fill(); c.restore() }
// ---------- scenes ----------
function tableTop(t, a, b) { // two phones on two scales; a = full pct, b = dead pct
  scale(300, 1080, 190, '172.4 g'); scale(590, 1080, 190, '172.4 g'); phone(345, 880, 100, 200, a); phone(635, 880, 100, 200, b);
}
function sHook(t) {
  c.save(); cam(540, 1000, 1 + .012 * t); room(t); tableTop(t, 100, 0); c.restore();
  header(t, 'dark', '', 'PHYSICS FACT');
  X.headline(t < 2.6 ? ['FULL PHONE,', '*SAME* WEIGHT?'] : ['FULL PHONE', '*HEAVIER?!*'], W, 420, t, t < 2.6 ? -.4 : 2.6, 'dark', 112);
  txt('FULL', 395, 850, 40, PAL.cream, { w: 900, font: FONT.body, stroke: PAL.night, sw: 10 }); txt('DEAD', 685, 850, 40, PAL.cream, { w: 900, font: FONT.body, stroke: PAL.night, sw: 10 });
  P('k', t, 190, FLOOR + 80, .94, { arms: A.fold, idle: 'flat', face: { brow: .5, look: [.8, -.2] } });
  P('b', t, 890, FLOOR + 80, .94, { arms: t < 2.6 ? A.fold : A.point, idle: 'smile', face: { brow: -.1, eye: 1.1, look: [-.6, -.3] }, hop: hopAt(t, 2.7, 40) });
}
function sNope(t) {
  const u = t - T[1]; c.save(); cam(500, 1050, 1.05 + u * .016); room(t); tableTop(t, 100, 0); c.restore(); header(t, 'dark', '', 'PHYSICS FACT');
  P('k', t, 190, FLOOR + 80, 1.1, { arms: t < 6.5 ? A.head : t < 7.6 ? A.up : A.shrug, idle: 'flat', face: { brow: .9, eye: 1.45, look: [.3, -.3] }, hop: hopAt(t, 5.4, 55) + hopAt(t, 6.6, 40) + hopAt(t, 7.7, 35) });
  P('b', t, 890, FLOOR + 80, .9, { arms: A.fold, idle: 'smile', face: { brow: -.1, look: [-.6, -.3] } });
  X.stamp('NOPE!', 760, 610, { u: pr(t, 8.0, 8.4), color: 'coral', size: 100, mode: 'dark', rot: -9 });
}
function sEnergy(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .1); header(t, 'dark', 'MASS-ENERGY EQUIVALENCE · WIKIPEDIA', 'E = mc\u00b2');
  X.headline(t < 11.5 ? ['ENERGY HAS', '*MASS*'] : ['STORED ENERGY', '*WEIGHS* SOMETHING'], W, 390, t, t < 11.5 ? T[2] : 11.5, 'dark', t < 11.5 ? 116 : 92);
  const f = .15 + .85 * X.sm(pr(t, 9.6, 12.4)); battIcon(250, 700, 420, 200, f); bolt(420, 800, 1.0 + .05 * Math.sin(t * 6));
  X.leader(500, 700, 900, 640, 'STORED ENERGY (E)', 'dark', { u: pr(t, 9.7, 10.2), side: 'left' });
  txt('E = m c\u00b2', 540, 1010, 150, PAL.cream, { font: FONT.head, stroke: PAL.night, sw: 16, a: pr(t, 10.0, 10.5) });
  X.leader(620, 1020, 900, 1100, 'MASS (m)', 'dark', { u: pr(t, 10.9, 11.4), side: 'left' });
  X.stamp('GENIUS!', 800, 760, { u: pr(t, 12.2, 12.6), color: 'mint', size: 92, mode: 'dark', rot: 7 });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: A.fold, idle: 'flat', face: { brow: .6, look: [.6, -.5] } });
  P('b', t, 830, 1885, .84, { arms: t < 10.8 ? A.down : A.point, idle: 'smile', face: { brow: -.2, look: [-.5, -.4], eye: 1.15 }, hop: hopAt(t, 11.6, 40) });
}
function sAsk(t) {
  const u = t - T[3]; c.save(); cam(540, 1050, 1.04 + u * .012); room(t); tableTop(t, 100, 0); c.restore(); header(t, 'dark', '', 'PHYSICS FACT');
  P('k', t, 300, FLOOR + 80, 1.04, { arms: t < 15.3 ? A.fold : A.up, idle: 'flat', face: { brow: t < 15.3 ? .3 : .8, eye: t > 15.3 ? 1.3 : 1, look: [.5, -.2] }, hop: hopAt(t, 15.4, 50) + hopAt(t, 16.4, 40) + hopAt(t, 17.4, 40) });
  P('b', t, 880, FLOOR + 80, .94, { arms: A.hips, idle: 'smile', face: { brow: -.2, look: [-.5, -.3] } });
  X.bubble('\u00bd KG?', 230, 520, { u: pr(t, 16.3, 16.7), r: 92, color: 'blue' }); X.bubble('1 G?', 800, 520, { u: pr(t, 17.3, 17.7), r: 92, color: 'blue' });
}
function sNumber(t) {
  X.board(W, H, 'dark', t); stars2(t); header(t, 'dark', 'DERIVED FROM E = mc\u00b2', 'THE ANSWER');
  X.headline(t < 19.3 ? ['LESS THAN'] : ['ONE BILLIONTH', 'OF A *GRAM*'], W, 390, t, t < 19.3 ? T[4] - .05 : 19.3, 'dark', t < 19.3 ? 130 : 100);
  // 1 gram coin vs the speck
  const uC = pr(t, 19.0, 19.6); if (uC > 0) { c.save(); c.globalAlpha = uC; oval(250, 780, 120, 120, '#C9CED6', 8, INK, 1); txt('1 g', 250, 780, 76, PAL.ink, { font: FONT.head }); c.restore() }
  const uS = pr(t, 19.6, 20.2); if (uS > 0) { circ(800, 800, 6 * Math.min(1, uS * 1.4), PAL.amber); X.leader(800, 792, 960, 680, 'YOUR PHONE\u2019S EXTRA WEIGHT', 'dark', { u: pr(t, 19.9, 20.4), side: 'left' }) }
  X.bigNumber(0.6, 540, 960, 'dark', { u: pr(t, 19.3, 20.2), size: 170, decimals: 1 }); txt('BILLIONTH OF A GRAM  (\u2248)', 540, 1062, 38, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 19.6, 20.1) });
  txt('15 Wh BATTERY \u2248 54,000 J \u00f7 c\u00b2 (DERIVED, APPROXIMATE)', 540, 1112, 24, PAL.muteDark, { w: 700, font: FONT.mono, a: pr(t, 20.0, 20.5) });
  spot(250, 1740, 330, 420); spot(830, 1740, 330, 420);
  P('k', t, 200, 1915, .74, { arms: t < 19.4 ? A.fold : A.head, idle: 'flat', face: { brow: .5, look: [.6, -.5], eye: t > 19.4 ? 1.45 : 1 }, hop: hopAt(t, 19.5, 45) });
  P('b', t, 880, 1915, .74, { arms: t < 19.4 ? A.down : A.up, idle: 'smile', face: { brow: -.2, look: [-.5, -.4], eye: 1.1 }, hop: hopAt(t, 19.6, 45) });
}
function stars2(t) { for (let i = 0; i < 40; i++) { const x = (i * 137.5) % 1080, y = 330 + (i * 91.7) % 1100; c.save(); c.globalAlpha = .4 + .3 * Math.sin(t * 1.2 + i); circ(x, y, 2 + (i % 3), '#F6EFDF'); c.restore() } }
function sSad(t) {
  const u = t - T[5]; c.save(); cam(540, 1050, 1.04 + u * .012); room(t); tableTop(t, 100, 0); c.restore(); header(t, 'dark', '', 'PHYSICS FACT');
  
  P('k', t, 220, FLOOR + 80, 1.0, { arms: A.down, idle: 'flat', face: { brow: 1.0, eye: .85, look: [.2, .4] }, tilt: -.05 });
  P('b', t, 880, FLOOR + 80, .96, { arms: t < 23.2 ? A.shrug : A.fold, idle: 'smile', face: { brow: -.1, look: [-.6, -.3] } });
}
function sPay(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .07); header(t, 'dark', '', 'THE VERDICT');
  X.headline(['FULL PHONE,', '*HEAVIER?*'], W, 390, t, T[6], 'dark', 112);
  X.checkRows([{ text: 'Technically: heavier', kind: 'ok' }], 70, 740, 940, t, 25.0, 'dark', { h: 130 });
  X.checkRows([{ text: 'Practically: never felt', kind: 'bad' }], 70, 894, 940, t, 27.0, 'dark', { h: 130 });
  const e = .5 + .5 * Math.sin(t * 2); txt('\u2248 0.6 BILLIONTH OF A GRAM', 540, 1130, 40, PAL.muteDark, { w: 800, font: FONT.mono, a: pr(t, 28.3, 28.8) * (.8 + .2 * e) });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 27.0 ? A.hips : A.shrug, idle: 'smile', face: { brow: t < 27.0 ? -.1 : .5, look: [.6, -.5] }, hop: hopAt(t, 25.0, 35) });
  P('b', t, 830, 1885, .84, { arms: t < 27.0 ? A.point : A.up, idle: 'smile', face: { brow: -.2, look: [-.5, -.4], eye: 1.15 }, hop: hopAt(t, 25.0, 40) + hopAt(t, 27.0, 30) });
}
// ---------- captions (timed proportionally inside each line; key words amber) ----------
const PH = [
  [['Hmm... you might disagree...', ''], ['but a fully charged phone...', ''], ['weighs MORE!', 'MORE!'], ['Yes... really. More than a dead one.', 'dead']],
  [['WHAAAT?!', 'WHAAAT?!'], ['No, no, no, no...', ''], ['Weight is WEIGHT, bro.', 'WEIGHT,'], ['You cannot put electricity on a SCALE!', 'SCALE!']],
  [['Einstein would like a word...', ''], ['Energy has mass.', 'mass.'], ['E equals M C squared.', 'squared.'], ['Stored energy... weighs something!', 'weighs']],
  [['Fine... fine... go on, destroy me...', ''], ['How much heavier?', 'heavier?'], ['Half a kilo? A gram?!', 'gram?!']],
  [['Less than...', ''], ['ONE BILLIONTH', 'BILLIONTH'], ['of a GRAM!', 'GRAM!']],
  [['So... no scale on Earth...', ''], ['will EVER show it?', 'EVER'], ['Then what was the point...', '']],
  [['Technically... a full phone is heavier.', 'Technically...'], ['Practically?', 'Practically?'], ['You will never, ever feel it.', 'never,']]];
const CAP = [];
PH.forEach((ph, li) => { const s0 = L[li].start, e0 = L[li].end, tot = ph.reduce((a, p) => a + p[0].length + 6, 0); const gaps = []; (L[li].ph || []).forEach((p, i, a) => { if (i > 0) gaps.push((a[i - 1][1] + p[0]) / 2) });
  const bnd = [s0]; let acc = 0; ph.forEach((p, i) => { acc += (p[0].length + 6) / tot * (e0 - s0); if (i < ph.length - 1) { let b = s0 + acc; let best = null, bd = .4; gaps.forEach(g => { if (Math.abs(g - b) < bd && g > bnd[bnd.length - 1] + .25) { bd = Math.abs(g - b); best = g } }); bnd.push(best == null ? b : best) } }); bnd.push(e0);
  ph.forEach(([tx, k], i) => CAP.push({ s: bnd[i], e: bnd[i + 1], txt: tx, k })) });
const SC = [sHook, sNope, sEnergy, sAsk, sNumber, sSad, sPay];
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
