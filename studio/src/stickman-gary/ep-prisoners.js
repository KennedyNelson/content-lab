// 2026-12-28 Professor Kaalu, INTERVIEW PUZZLE (English): the 100 prisoners problem and the loop (cycle-following) strategy.
// Facts: 100 prisoners, 100 boxes, 50 opens each, all must find their own number or all die. Random guessing: (1/2)^100 ~ 7.9e-31 (about 1 in 1.3 x 10^30).
// Loop strategy: open the box with your own number, then the box named by the number you find. Wins iff no loop is longer than 50: 1 - (H100 - H50) ~ 31.18 % (Wikipedia: "31% of cases").
// Origin: Anna Gal and Peter Bro Miltersen 2003 (ICALP); optimality proof Curtin and Warshauer 2006.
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
const KAL = { ...KALU_LOOKS[27], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[23], neck: 62 };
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
const FLOOR = 1560;
function cell(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#6F6A8C'); g.addColorStop(1, '#B3A9C4'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  for (let r = 0; r < 14; r++) for (let k = -1; k < 9; k++) { const x = k * 150 + (r % 2) * 75, y = FLOOR - 1060 + r * 76; c.strokeStyle = 'rgba(30,26,52,.16)'; c.lineWidth = 4; c.strokeRect(x, y, 150, 76) }
  // barred window with a slow moon beam
  rect(720, FLOOR - 1000, 270, 370, '#1B2748', 10, INK, 0); circ(880, FLOOR - 900, 46, '#FFF3C4'); line([[790, FLOOR - 1000], [790, FLOOR - 630]], 12, '#3a3a4a', 0); line([[855, FLOOR - 1000], [855, FLOOR - 630]], 12, '#3a3a4a', 0); line([[920, FLOOR - 1000], [920, FLOOR - 630]], 12, '#3a3a4a', 0);
  c.save(); c.globalAlpha = .12 + .03 * Math.sin(t * 1.2); c.fillStyle = '#FFF3C4'; c.beginPath(); c.moveTo(720, FLOOR - 630); c.lineTo(990, FLOOR - 630); c.lineTo(760, FLOOR + 40); c.lineTo(380, FLOOR + 40); c.fill(); c.restore();
  // shelf of numbered boxes
  for (let i = 0; i < 6; i++) box(60 + i * 100, FLOOR - 500, 84, 72, [7, 3, 9, 5, 12, 41][i], { fill: '#B98A52', lw: 5 });
  line([[40, FLOOR - 420], [680, FLOOR - 420]], 12, INK, 0);
  rect(-600, FLOOR, 2300, 900, '#8A7F9E', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -3; i < 9; i++) line([[i * 230, FLOOR], [i * 330 - 140, FLOOR + 600]], 4, 'rgba(0,0,0,.14)', 0);
}
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', '', 'INTERVIEW PUZZLE');
  X.headline(['THE *100*', 'PRISONERS'], W, 390, t, -.5, 'dark', 118);
  const bw = 52, gap = 6, x0 = (W - (10 * bw + 9 * gap)) / 2, y0 = 640;
  for (let i = 0; i < 100; i++) { const u = pr(t, .05 + i * .006, .3 + i * .006); if (u <= 0) continue; const x = x0 + (i % 10) * (bw + gap), y = y0 + Math.floor(i / 10) * (bw + gap); const z = outBack(u); c.save(); c.translate(x + bw / 2, y + bw / 2); c.scale(z, z); c.translate(-bw / 2, -bw / 2); box(0, 0, bw, bw - 8, i + 1, { lw: 3, fill: i === 6 && t > 2.2 ? '#F5B63A' : '#C79A5E' }); c.restore() }
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 2.0 ? A.point : t < 3.0 ? A.hips : A.shrug, idle: 'smile', face: { brow: t < 2.9 ? .1 : .6, look: [.6, -.5], eye: t > 2.4 && t < 3.3 ? 1.25 : 1 }, hop: hopAt(t, 2.45, 40) });
  P('b', t, 830, 1885, .84, { arms: A.down, face: { brow: .3, look: [-.5, -.4] } });
}
function sRules(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .2); header(t, 'cream', 'THE PUZZLE', 'THE RULES');
  X.headline(t < 7.4 ? ['THE *RULES*'] : ['ONE MISS?'], W, 390, t, t < 7.4 ? T[1] : 8.55, 'cream', 118);
  const items = [['100', 'PRISONERS', 5.45], ['100', 'BOXES', 6.35], ['50', 'TRIES EACH', 7.3]];
  if (t < 8.55) items.forEach(([n, lab, t0], i) => { const x = 195 + i * 345; X.bubble(n, x, 740, { u: pr(t, t0, t0 + .4), r: 104, color: i === 2 ? 'blue' : 'blue' }); txt(lab, x, 900, 40, PAL.ink, { w: 800, font: FONT.body, a: pr(t, t0 + .1, t0 + .45) }) });
  if (t >= 8.55) { X.checkRows([{ text: 'ONE PRISONER MISSES', kind: 'bad' }, { text: 'EVERYONE LOSES', kind: 'bad' }], 90, 650, 900, t, 8.55, 'cream', { h: 130 }) }
  spot(190, 1730, 300, 380); spot(890, 1730, 300, 380);
  P('k', t, 190, 1900, .76, { arms: t < 8.5 ? A.fold : A.think, idle: 'smile', face: { brow: -.1, look: [.7, -.4] } });
  P('b', t, 890, 1900, .76, { arms: t < 8.5 ? A.up : A.head, idle: 'flat', face: { brow: .9, eye: t > 4.6 ? 1.3 : 1, look: [-.6, -.4] }, hop: hopAt(t, 4.62, 45) + hopAt(t, 8.6, 50) });
}
function sOdds(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .1); header(t, 'dark', 'WIKIPEDIA · 100 PRISONERS', 'RANDOM GUESSING');
  X.headline(['JUST *GUESS?*'], W, 390, t, T[2], 'dark', 118);
  const u = pr(t, 10.9, 11.5);
  if (u > 0) { c.save(); c.globalAlpha = Math.min(1, u * 3); txt('1 IN', 540, 640, 110, PAL.cream, { stroke: PAL.night, sw: 14 }); c.restore() }
  const z = outBack(pr(t, 11.0, 11.6)); if (z > 0) { c.save(); c.translate(540, 810); c.scale(z, z); txt('10', -70, 0, 250, PAL.amber, { stroke: PAL.night, sw: 24 }); txt('30', 170, -90, 130, PAL.amber, { stroke: PAL.night, sw: 18 }); c.restore() }
  txt('MORE THAN A THOUSAND', 540, 1010, 44, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 11.6, 12.0) }); txt('BILLION BILLION BILLION', 540, 1064, 44, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 11.8, 12.2) });
  txt('(1/2)^100 ≈ 7.9 × 10^-31', 540, 1130, 30, PAL.muteDark, { w: 700, font: FONT.mono, a: pr(t, 12.1, 12.5) });
  X.stamp('NOPE!', 800, 560, { u: pr(t, 12.6, 13.0), color: 'coral', size: 100, mode: 'dark', rot: -9 });
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 12.5 ? A.point : A.shrug, idle: 'flat', face: { brow: t < 12.5 ? .1 : -.4, look: [.6, -.5] }, hop: hopAt(t, 11.0, 40) });
  P('b', t, 830, 1885, .84, { arms: A.fold, idle: 'flat', face: { brow: .6, look: [-.5, -.4] } });
}
function sDead(t) {
  const u = t - T[3]; c.save(); cam(540, 1180, 1.12 + u * .02); cell(t);
  P('k', t, 190, FLOOR + 80, .94, { arms: A.hips, idle: 'flat', face: { brow: -.5, eye: .8, look: [.8, 0] } });
  P('b', t, 700, FLOOR + 80, 1.08, { arms: t < 14.7 ? A.head : t < 15.2 ? A.shrug : A.down, idle: 'flat', face: { brow: t < 14.7 ? .9 : .5, eye: t < 14.7 ? 1.45 : 1.05, look: [-.3, -.3] }, hop: hopAt(t, 13.55, 55), tilt: t > 14.8 ? .06 : 0 });
  c.restore(); header(t, 'cream', '', 'INTERVIEW PUZZLE');
  const g = outBack(pr(t, 13.6, 14.0)); if (g > 0) { c.save(); c.translate(380, 330); c.scale(g, g); txt('ALL DEAD?!', 0, 0, 150, PAL.coral, { stroke: PAL.cream, sw: 18 }); c.restore() }
}
// chain of boxes: 7 -> 3 -> 9 -> 5 -> (7)
const CH = [[7, 3], [3, 9], [9, 5], [5, 7]];
const bx = (i) => 110 + i * 235;
function sTrick(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22); header(t, 'cream', 'THE LOOP TRICK', 'THE TRICK');
  X.headline(t < 17.2 ? ['START AT *YOUR* NUMBER'] : ['FOLLOW THE *CHAIN*'], W, 390, t, t < 17.2 ? T[4] + .05 : 17.2, 'cream', 100);
  // prisoner token
  const tk = outBack(pr(t, 16.3, 16.7)); if (tk > 0) { c.save(); c.translate(540, 560); c.scale(tk, tk); txt('YOU ARE', -120, 0, 44, PAL.ink, { w: 800, font: FONT.body }); circ(90, 0, 56, PAL.blue); txt('7', 90, 4, 70, PAL.cream); c.restore() }
  const opens = [16.9, 17.9, 18.55, 19.2];
  CH.forEach(([n, nx], i) => {
    const o = pr(t, opens[i], opens[i] + .3), appear = pr(t, 16.5 + i * .12, 16.8 + i * .12);
    c.save(); c.translate(0, (1 - outCubic(appear)) * 30);
    box(bx(i), 800, 180, 160, n, { open: o, slip: nx, hl: i === 0 && t < 17.9 ? PAL.blue : null, lw: i === 0 && t < 17.9 ? 10 : 6, a: appear, slipCol: i === 3 ? '#C98410' : INK, fill: i === 3 && o > .5 ? '#F7D98B' : '#C79A5E' });
    c.restore();
    if (i < 3) { const a = pr(t, opens[i] + .25, opens[i] + .6); if (a > 0) { c.save(); c.globalAlpha = a; line([[bx(i) + 190, 880], [bx(i) + 190 + 36 * a, 880]], 10, PAL.blue, 0); c.fillStyle = PAL.blue; c.beginPath(); c.moveTo(bx(i) + 235, 880); c.lineTo(bx(i) + 212, 862); c.lineTo(bx(i) + 212, 898); c.fill(); c.restore() } }
  });
  X.leader(bx(0) + 90, 790, 430, 690, 'YOUR OWN NUMBER', 'cream', { u: pr(t, 17.0, 17.5), side: 'right' });
  txt('THE NUMBER INSIDE = THE NEXT BOX', 540, 1090, 38, PAL.ink, { w: 800, font: FONT.body, a: pr(t, 18.2, 18.7) });
  spot(190, 1730, 300, 380); spot(890, 1730, 300, 380);
  P('k', t, 190, 1900, .76, { arms: t < 18.3 ? A.point : A.up, idle: 'smile', face: { brow: -.2, look: [.7, -.5], eye: 1.15 }, hop: hopAt(t, 16.0, 45) + hopAt(t, 19.2, 40) });
  P('b', t, 890, 1900, .76, { arms: A.fold, idle: 'smile', face: { brow: .4, look: [-.6, -.4] } });
}
function sLoop(t) {
  const u = t - T[5]; c.save(); cam(540, 1180, 1.14 + u * .02); cell(t);
  P('k', t, 190, FLOOR + 80, .94, { arms: t < 21.8 ? A.point : A.hips, idle: 'smile', face: { brow: -.3, look: [.8, 0] } });
  P('b', t, 700, FLOOR + 80, 1.08, { arms: t < 21.2 ? A.head : t < 22.2 ? A.up : A.think, idle: 'smile', face: { brow: .9, eye: 1.4, look: [-.3, -.3] }, hop: hopAt(t, 20.3, 55) + hopAt(t, 21.9, 45) });
  c.restore(); header(t, 'cream', '', 'THE TRICK');
  // loop badge: chain 7 3 9 5 closes into a ring
  const bu = outBack(pr(t, 20.5, 21.0)); if (bu > 0) { c.save(); c.translate(540, 360); c.scale(bu, bu); c.lineWidth = 16; c.strokeStyle = PAL.mint; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.stroke(); [7, 3, 9, 5].forEach((n, i) => { const a = -Math.PI / 2 + i * Math.PI / 2; circ(Math.cos(a) * 130, Math.sin(a) * 130, 44, i === 0 ? PAL.blue : PAL.cream); c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.arc(Math.cos(a) * 130, Math.sin(a) * 130, 44, 0, 7); c.stroke(); txt(String(n), Math.cos(a) * 130, Math.sin(a) * 130 + 4, 50, i === 0 ? PAL.cream : INK) }); txt('LOOP', 0, 4, 64, PAL.cream, { stroke: INK, sw: 14 }); c.restore() }
  X.stamp('GENIUS!', 800, 640, { u: pr(t, 22.0, 22.4), color: 'mint', size: 96, rot: 8 });
}
function sPayoff(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .08); header(t, 'dark', 'GÁL & MILTERSEN 2003', 'THE ODDS');
  X.headline(t < 25.9 ? ['LOOPS UNDER *51?*'] : ['THE *ODDS*'], W, 390, t, t < 25.9 ? T[6] + .1 : 25.9, 'dark', 108);
  // ring of 50 vs 100 boxes: two arcs
  const a = pr(t, 23.4, 24.3);
  if (t < 26.3) { c.save(); c.translate(540, 760); c.lineWidth = 26; c.lineCap = 'round'; c.strokeStyle = 'rgba(246,239,223,.16)'; c.beginPath(); c.arc(0, 0, 140, 0, 7); c.stroke(); c.strokeStyle = PAL.mint; c.beginPath(); c.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * .5 * outCubic(a)); c.stroke(); c.restore();
  txt('50', 540, 750, 110, PAL.cream, { a: a }); txt('MAX LOOP', 540, 832, 34, PAL.muteDark, { w: 800, font: FONT.body, a: pr(t, 24.0, 24.5) });
  X.checkRows([{ text: 'EVERYONE LIVES', kind: 'ok' }], 90, 980, 900, t, 24.9, 'dark', { h: 120 }) }
  const pu = pr(t, 26.4, 27.6);
  if (t >= 26.3 && t < 28.3) { X.bigNumber(31, 540, 780, 'dark', { u: pu, size: 330, suffix: '%' }); txt('OF THE TIME', 540, 960, 48, PAL.cream, { w: 800, font: FONT.body, a: pr(t, 27.4, 27.8) }); txt('≈ 31.2 %, EXACT', 540, 1030, 28, PAL.muteDark, { w: 700, font: FONT.mono, a: pr(t, 27.8, 28.2) }) }
  if (t >= 28.3) { [0, 1, 2].forEach(i => { const x = 270 + i * 270, u = outBack(pr(t, 28.4 + i * .1, 28.8 + i * .1)); c.save(); c.translate(x, 800); c.scale(u, u); circ(0, 0, 100, i === 0 ? PAL.amber : 'rgba(246,239,223,.16)'); c.lineWidth = 6; c.strokeStyle = PAL.cream; c.beginPath(); c.arc(0, 0, 100, 0, 7); c.stroke(); c.restore() }); txt('NEARLY 1 IN 3', 540, 1010, 70, PAL.cream, { a: pr(t, 29.0, 29.4), stroke: PAL.night, sw: 14 }) }
  spot(250, 1700, 330, 420); spot(830, 1700, 330, 420);
  P('k', t, 250, 1885, .84, { arms: t < 26.4 ? A.point : t < 28.3 ? A.up : A.hips, idle: 'smile', face: { brow: -.2, look: [.6, -.5], eye: t > 26.5 && t < 27.9 ? 1.3 : 1 }, hop: hopAt(t, 26.5, 50) });
  P('b', t, 830, 1885, .84, { arms: t < 26.4 ? A.fold : A.head, idle: 'smile', face: { brow: .7, look: [-.5, -.4], eye: t > 26.5 ? 1.3 : 1 }, hop: hopAt(t, 26.6, 40) });
}
// ---------- captions (timed proportionally inside each line; key words amber) ----------
const PH = [
  [['Let me save you some time...', ''], ['This famous puzzle?', ''], ['Looks IMPOSSIBLE!', 'IMPOSSIBLE!'], ["It isn't.", '']],
  [['Wait, what?', ''], ['100 prisoners,', '100'], ['100 boxes,', '100'], ['50 tries each?!', '50'], ['ONE of us fails...', 'ONE'], ['EVERYBODY dies?!', 'EVERYBODY']],
  [['Guessing?', ''], ['One chance in more than', ''], ['a thousand billion billion billion.', 'thousand'], ['Basically zero.', 'zero.']],
  [["So we're ALL DEAD?!", 'ALL DEAD?!'], ["I haven't even had lunch...", '']],
  [["But here's the trick.", 'trick.'], ['Open the box with YOUR number.', 'YOUR'], ['Inside is another number...', ''], ['open THAT box!', 'THAT'], ['Keep following the chain!', 'chain!']],
  [['Whoa, wait!', ''], ['The chain...', ''], ['it ALWAYS comes back', 'ALWAYS'], ['to my own number?!', 'number?!']],
  [['Exactly.', ''], ['Everyone lives if no loop', ''], ['is longer than 50.', '50.'], ['And that happens...', ''], ['31% of the time!', '31%'], ['From impossible...', ''], ['to nearly one in three.', 'three.']]];
const CAP = [];
PH.forEach((ph, li) => { const s0 = L[li].start, e0 = L[li].end, tot = ph.reduce((a, p) => a + p[0].length + 6, 0); const gaps = []; (L[li].ph || []).forEach((p, i, a) => { if (i > 0) gaps.push((a[i - 1][1] + p[0]) / 2) });
  const bnd = [s0]; let acc = 0; ph.forEach((p, i) => { acc += (p[0].length + 6) / tot * (e0 - s0); if (i < ph.length - 1) { let b = s0 + acc; let best = null, bd = .4; gaps.forEach(g => { if (Math.abs(g - b) < bd && g > bnd[bnd.length - 1] + .25) { bd = Math.abs(g - b); best = g } }); bnd.push(best == null ? b : best) } }); bnd.push(e0);
  ph.forEach(([tx, k], i) => CAP.push({ s: bnd[i], e: bnd[i + 1], txt: tx, k })) });
const SC = [sHook, sRules, sOdds, sDead, sTrick, sLoop, sPayoff];
const ST = [0, T[1] - .05, T[2] - .05, T[3] - .05, T[4] - .05, T[5] - .05, T[6] - .05, DUR + 1];
const CY = [1215, 1215, 1215, 1000, 1215, 1000, 1215];
export function draw(rt) {
  RT = rt; const t = rt; setBoil(Math.floor(rt * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const zb = (i === 0 || i === 1 || i === 2 || i === 4 || i === 6) ? 1 + .012 * Math.max(0, t - ST[i]) : 1; if (zb !== 1) { c.save(); cam(540, 1000, zb) } SC[i](t); if (zb !== 1) c.restore();
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
