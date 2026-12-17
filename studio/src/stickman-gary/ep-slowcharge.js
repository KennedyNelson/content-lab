// 2026-12-17 Professor Kaalu EVERYDAY MYSTERY (tech in the pocket; Hindi voice, English captions, character-free): why the last part of a phone charge is slow.
// Facts and sources: episodes/2026-12-17-slowcharge/script.json. The seat hall is a metaphor; seat counts and meters are illustrative.
import { W, H, INK, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const L = META.lines;
const T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const BLUE = '#4F6BE0', TEAL = '#35C2B0', TEALD = '#1F8F83';
const CAPS = CAPJ.map(([s, e, txt]) => ({ s, e, txt }));
const KEYS = /PURPOSE|ZOOM|TORTOISE|PARTICLES|SEAT|EMPTY|FULL|KNEES|LEGS|TAKEN|FORCE|METAL|DAMAGE|GUARD|SAVE|LIAR|36|LONG/;
// ---------- helpers ----------
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.fillStyle = col; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.a != null) c.globalAlpha = o.a; c.fillText(s, x, y); c.restore() };
const stroke = (pts, lw, col = INK) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() };
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
// face: moods happy | laugh | flat | shock | sad | smug | curious | angry ; a = mouth open 0..1 (speech)
function face(x, y, s, mood, t, a = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const blink = (t % 2.7) > 2.6 ? .12 : 1; c.lineCap = 'round';
  for (const ex of [-38, 38]) {
    c.save(); c.translate(ex, 0);
    if (mood === 'laugh') { c.beginPath(); c.arc(0, 4, 20, 1.15 * Math.PI, 1.85 * Math.PI); c.lineWidth = 9; c.strokeStyle = INK; c.stroke() }
    else if (mood === 'smug') { c.scale(1, blink); circ(0, 0, 22, '#fff', 6); circ(8, 6, 11, INK); rr(-26, -26, 52, 24, 4, 'rgba(255,255,255,0)'); stroke([[-26, -10], [26, -10]], 12, INK) }
    else if (mood === 'flat') { c.scale(1, blink); circ(0, 0, 22, '#fff', 6); circ(0, 6, 10, INK); stroke([[-26, -6], [26, -6]], 10, INK) }
    else { c.scale(1, blink); circ(0, 0, mood === 'shock' ? 27 : 23, '#fff', 6); circ(mood === 'curious' ? 7 : 0, 3, mood === 'shock' ? 8 : 12, INK) }
    c.restore()
  }
  const brow = (a1, b1, a2, b2) => { stroke([[a1, b1], [a2, b2]], 9); stroke([[-a1, b1], [-a2, b2]], 9) };
  if (mood === 'angry') brow(-62, -48, -18, -30); else if (mood === 'sad') brow(-62, -30, -20, -50); else if (mood === 'shock') brow(-60, -56, -20, -62); else if (mood === 'curious') { stroke([[-60, -44], [-20, -48]], 9); stroke([[20, -58], [60, -46]], 9) } else if (mood === 'smug') brow(-60, -44, -20, -48); else if (mood !== 'laugh' && mood !== 'flat') brow(-58, -42, -22, -44);
  c.beginPath(); c.fillStyle = '#5A1F2B'; c.strokeStyle = INK; c.lineWidth = 9;
  if (mood === 'laugh') { c.ellipse(0, 52, 34, 28 + 8 * Math.abs(Math.sin(t * 14)), 0, 0, 7); c.fill(); c.stroke() }
  else if (a > .1) { c.ellipse(0, 58, 16 + 22 * a, 8 + 30 * a, 0, 0, 7); c.fill(); c.stroke() }
  else if (mood === 'flat') { stroke([[-26, 54], [26, 54]], 9) }
  else if (mood === 'sad' || mood === 'angry') { c.arc(0, 78, 28, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() }
  else if (mood === 'shock') { c.ellipse(0, 60, 15, 21, 0, 0, 7); c.fill(); c.stroke() }
  else if (mood === 'smug') { c.arc(0, 40, 32, .2 * Math.PI, .7 * Math.PI); c.stroke() }
  else { c.arc(0, 36, 32, .15 * Math.PI, .85 * Math.PI); c.stroke() }
  c.restore();
}
// ---------- cast ----------
// lithium ion buddy (illustration)
function ion(x, y, r, mood, t, o = {}) {
  const b = Math.sin(t * 9 + (o.i || 0) * 1.7) * r * .07 * (o.still ? 0 : 1); c.save(); c.translate(x, y + b);
  if (o.legs) { stroke([[-r * .4, r * .7], [-r * .6 + Math.sin(t * 14 + (o.i || 0)) * r * .35, r * 1.45]], r * .2); stroke([[r * .4, r * .7], [r * .6 - Math.sin(t * 14 + (o.i || 0)) * r * .35, r * 1.45]], r * .2) }
  circ(0, 0, r, o.col || TEAL, Math.max(4, r * .11)); face(0, -r * .08, r / 92, mood, t, o.a || 0); c.restore();
}
function phone(x, y, s, mood, t, pct, o = {}) {
  c.save(); c.translate(x, y + Math.sin(t * 2) * 5); c.scale(s, s); c.rotate(o.rot || 0);
  rr(-220, -400, 440, 800, 64, '#2A3154', 14, o.dark ? PAL.cream : INK); rr(-196, -368, 392, 736, 40, '#10142A');
  rr(-60, -352, 120, 26, 13, '#2A3154');
  txt(Math.round(pct) + '%', 0, -230, 130, pct >= 79.5 ? PAL.amber : PAL.cream);
  rr(-130, -130, 260, 120, 20, null, 10, PAL.cream); rr(134, -100, 24, 60, 8, PAL.cream); rr(-116, -116, 232 * clamp(pct / 100), 92, 12, pct >= 79.5 ? PAL.amber : PAL.mint);
  rr(-150, 40, 300, 230, 90, '#E9E4D4', 0); face(0, 135, 1.5, mood, t, o.a || 0); c.restore();
}
function tortoise(x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); const k = Math.sin(t * 7) * 10;
  for (const lx of [-70, 50]) rr(lx + (lx < 0 ? k : -k), 30, 40, 60, 18, '#8BC48A', 8);
  circ(130, -10, 52, '#8BC48A', 9); face(134, -16, .55, 'smug', t, 0);
  c.beginPath(); c.ellipse(0, 20, 120, 100, 0, Math.PI, 2 * Math.PI); c.closePath(); c.fillStyle = '#2FA37A'; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
  for (const a of [-60, 0, 60]) stroke([[a * .7, -72 + Math.abs(a) * .3], [a, 14]], 7); c.restore();
}
function seat(x, y, s, dark) { c.save(); c.translate(x, y); c.scale(s, s); rr(-58, -62, 116, 100, 24, dark ? '#7A2E45' : '#C5495F', 8); rr(-66, 28, 132, 34, 14, dark ? '#5E2236' : '#9E3349', 8); c.restore() }
// hall of seats; filled = how many are taken. returns seat positions
function hall(filled, t, o = {}) {
  const pos = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) pos.push([140 + k * 160, (o.y || 690) + r * 190]);
  const order = [7, 2, 15, 20, 0, 11, 4, 18, 9, 13, 23, 1, 16, 5, 21, 8, 3, 19, 10, 14, 6, 22, 12, 17];
  pos.forEach(([x, y]) => seat(x, y, 1, o.dark));
  order.slice(0, Math.floor(filled)).forEach(i => { const [x, y] = pos[i]; ion(x, y - 28, 52, (i % 3 === 0) ? 'smug' : (i % 3 === 1) ? 'happy' : 'flat', t, { i, still: false }) });
  return { pos, free: order.slice(Math.floor(filled)).map(i => pos[i]) };
}
function guard(x, y, s, mood, t, o = {}) {
  const a = o.a != null ? o.a : env('g', t); c.save(); c.translate(x, y - a * 10); c.scale(s, s);
  for (const k of [-1, 0, 1]) { stroke([[-190, k * 80], [-240, k * 80]], 22, PAL.cream); stroke([[190, k * 80], [240, k * 80]], 22, PAL.cream) }
  rr(-190, -180, 380, 360, 50, '#3A4170', 14, PAL.cream);
  rr(-150, -250, 300, 78, 20, '#1B1E2E', 10, PAL.cream); rr(-190, -186, 380, 30, 12, '#1B1E2E', 6, PAL.cream); circ(0, -214, 22, PAL.amber, 5);
  face(0, -30, 1.7, mood, t, a);
  const up = o.stop || 0; stroke([[190, 60], [300, 60 - up * 120]], 40, PAL.cream); circ(312, 52 - up * 130, 52, SKINC, 10);
  c.restore();
}
const SKINC = '#F3CDA8';
function lump(x, y, s, a) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(a); for (const [px, py, pr_] of [[0, 0, 40], [30, -22, 26], [-32, 14, 28], [14, 32, 24]]) circ(px, py, pr_, '#C3C9D6', 7); circ(-10, -12, 10, '#F1F3F8'); c.restore() }
function lumpOld(x, y, s, a) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(a); c.beginPath(); [[0, -62], [20, -22], [58, -30], [34, 6], [52, 40], [6, 24], [-30, 52], [-28, 10], [-60, -12], [-18, -20]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = '#C3C9D6'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore() }
const P = (i, k) => L[i].ph[k][0], E = (i, k) => L[i].ph[k][1];
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .009, 540, 950);
  const fast = pr(t, 0, 1.9), slow = pr(t, 1.9, 5.8); const pct = fast < 1 ? lerp(46, 80, fast) : 80 + slow * 3;
  phone(540, 1050, 1.04, t < 1.55 ? 'curious' : t < 2.95 ? 'shock' : 'smug', t, pct, { dark: true, a: 0 });
  if (t > 1.99) { X.label('SPEED:', 130, 640, 'dark', { size: 40, a: pr(t, 2, 2.3) }); X.gauge(160, 800, 105, lerp(.92, .12, sm(pr(t, 2.2, 3.4))), 'dark', { u: pr(t, 2, 2.4), value: '' }) }
  if (t > 3.6) tortoise(890 - (t - 3.6) * 20, 1350, .9, t);
  c.restore(); X.headline(['Slows down', '*on purpose?!*'], W, 290, t, -.4, 'dark', 112);
}
function sRace(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .22); c.save(); cam(1 + (t - t0) * .009, 540, 900);
  X.headline(['Same phone,', '*two speeds*'], W, 300, t, t0, 'cream', 108);
  const u1 = sm(pr(t, P(1, 0), E(1, 1))), u2 = pr(t, P(1, 2), E(1, 4) + .2);
  X.label('20% → 80%', 110, 650, 'cream', { size: 56 }); X.bar(110, 710, 860, 90, u1, 'cream', { color: PAL.mint });
  if (u1 > .98) X.label('ZOOM!', 970, 650, 'cream', { align: 'right', size: 56, color: PAL.mint });
  X.label('80% → 100%', 110, 940, 'cream', { size: 56 }); X.bar(110, 1000, 860, 90, u2 * .45, 'cream', { color: PAL.amber });
  ion(150 + u1 * 780, 850, 44, 'laugh', t, { legs: u1 < 1 });
  if (t > P(1, 2)) ion(150 + u2 * 390, 1170, 46, 'sad', t, { legs: true, col: '#E9B44C' });
  if (t > P(1, 4)) { const k = pr(t, P(1, 4), E(1, 4) + .2); tortoise(lerp(-160, 860, k), 1300, 1.05, t) }
  c.restore();
}
function sPart1(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tag('PART #1 · INSIDE THE BATTERY', 70, 190, 'dark', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .009, 540, 950);
  X.headline(['Tiny *ions* move'], W, 340, t, t0 + .1, 'dark', 108);
  rr(60, 620, 300, 760, 40, 'rgba(246,239,223,.08)', 10, PAL.cream); rr(720, 620, 300, 760, 40, 'rgba(246,239,223,.08)', 10, PAL.cream);
  for (let i = 0; i < 6; i++) { rr(750, 690 + i * 112, 240, 24, 12, '#6B7399', 0) ; rr(90, 690 + i * 112, 240, 24, 12, '#8A5A3A', 0) }
  X.label('OTHER SIDE', 210, 1430, 'dark', { align: 'center', size: 36 }); X.label('GRAPHITE SHELVES', 870, 1430, 'dark', { align: 'center', size: 34, color: '#8FA3F0' });
  const go = P(2, 2);
  for (let i = 0; i < 5; i++) { const u = clamp((t - (go - 1.2) - i * .42) / 1.5); const y = 690 + i * 112 - 40; const x = lerp(210, 870, sm(u)); ion(x, y - Math.sin(u * Math.PI) * 60, 46, u >= 1 ? 'happy' : t > P(2, 4) ? 'curious' : 'laugh', t, { i, legs: u > 0 && u < 1 }) }
  if (t > go) X.label('LITHIUM IONS', 540, 560, 'dark', { align: 'center', size: 52, color: TEAL, a: pr(t, go, go + .3) });
  c.restore();
}
function sEmpty(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .26); c.save(); cam(1 + (t - t0) * .012, 540, 950);
  X.headline(['Empty *hall!*'], W, 300, t, t0, 'cream', 130);
  const h = hall(lerp(0, 8, pr(t, t0 + .9, T[4])), t, {});
  const spots = [[460, 850], [780, 1040], [300, 1230], [620, 660]]; const k = Math.max(0, t - t0) / .9, i = Math.floor(k) % 4, u = sm(k % 1); const a = spots[i], b = spots[(i + 1) % 4];
  ion(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 130, 96, t < t0 + 1.3 ? 'shock' : 'laugh', t, { a: env('c', t), legs: true });
  c.restore();
}
function sFull(t) {
  const t0 = T[4]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); X.tag('PART #2 · AFTER ~80%', 70, 190, 'cream', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .008, 540, 950);
  X.headline(['Almost *full*'], W, 340, t, t0 + .05, 'cream', 124);
  const h = hall(lerp(15, 22, sm(pr(t, t0 + .2, P(4, 2)))), t, {});
  if (t > P(4, 2)) {
    const goal = h.free[h.free.length - 1]; const u = pr(t, P(4, 2), E(4, 5) + .3);
    const x = lerp(60, goal[0], sm(u)), y = 600 + (goal[1] - 628) * sm(clamp(u * 1.5)) + Math.abs(Math.sin(t * 8)) * -22;
    ion(x, y, 74, u < .9 ? 'sad' : 'shock', t, { a: env('n', t), legs: true, col: '#E9B44C' });
    X.label('last seat?', goal[0], goal[1] + 100, 'cream', { align: 'center', size: 36, color: PAL.coral, a: pr(t, P(4, 5), P(4, 5) + .3) });
  }
  c.restore();
}
function sSqueeze(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .28); c.save(); cam(1 + (t - t0) * .014, 540, 950);
  X.headline(['No *space!*'], W, 300, t, t0, 'cream', 130);
  for (const x of [190, 890]) { seat(x, 1120, 2.6, false); ion(x, 1040, 130, x < 500 ? 'smug' : 'flat', t, { i: x }) }
  const taken = pr(t, P(5, 2), P(5, 2) + .25);
  const push = Math.sin(t * 6) * 26; ion(540 + push, 1010 + taken * -20, 140, taken ? 'shock' : 'sad', t, { a: env('c', t), legs: true, col: '#E9B44C' });
  if (t > P(5, 3)) { ion(540, 650, 90, 'angry', t, { a: 0 }); X.label('TAKEN!', 540, 510, 'cream', { align: 'center', size: 80, color: PAL.coral, a: pr(t, P(5, 3), P(5, 3) + .25) }) }
  c.restore();
}
function sPlate(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .006, 540, 950);
  X.headline(['Force it =', '*metal*'], W, 290, t, t0, 'dark', 112);
  rr(720, 640, 300, 860, 40, 'rgba(246,239,223,.08)', 10, PAL.cream);
  for (let i = 0; i < 7; i++) { rr(750, 710 + i * 110, 240, 22, 11, '#6B7399'); for (let k = 0; k < 2; k++) ion(805 + k * 120, 680 + i * 110, 36, 'flat', t, { i: i * 2 + k, still: true }) }
  const pl = pr(t, P(6, 2), E(6, 4) + .5);
  for (let i = 0; i < 12; i++) { const u = clamp(pl * 14 - i); if (u > 0) lump(690 - (i % 3) * 38, 715 + (i * 5 % 12) * 56, outBack(u) * .9, i * 1.3) }
  for (let i = 0; i < 9; i++) { const u = ((t - t0) * .7 + i / 9) % 1; if (pl < 1) ion(lerp(60, 600, u), 730 + (i * 4 % 9) * 85, 46, i % 2 ? 'shock' : 'sad', t, { i, legs: true }) }
  X.label('“LITHIUM PLATING”', 380, 1440, 'dark', { align: 'center', size: 46, color: PAL.amber, a: pr(t, P(6, 3), P(6, 3) + .4) });
  if (t > P(6, 5)) X.poster('LASTING DAMAGE', 540, 555, { u: pr(t, P(6, 5), P(6, 5) + .4), size: 110 });
  c.restore();
}
function sGuard(t) {
  const t0 = T[7]; X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .14); c.save(); cam(1 + (t - t0) * .008, 540, 900);
  X.headline(['The *bouncer*'], W, 300, t, t0, 'dark', 124);
  X.label('CHARGING CURRENT', 110, 500, 'dark', { size: 42 }); X.bar(110, 550, 860, 70, lerp(1, .18, sm(pr(t, P(7, 3), E(7, 5)))), 'dark', { color: PAL.mint });
  guard(540, 1000, 1, t < P(7, 3) ? 'angry' : t < P(7, 5) ? 'smug' : 'happy', t, { stop: 1 - sm(pr(t, P(7, 3) - .2, P(7, 3))) });
  if (t < P(7, 3)) for (let i = 0; i < 4; i++) ion(150 + i * 260, 1360 + (i % 2) * 20, 58, 'shock', t, { i });
  else for (let i = 0; i < 5; i++) { const u = ((t - P(7, 3)) * .42 + i / 5) % 1; ion(lerp(-60, 1140, u), 1360, 56, 'happy', t, { i, legs: true }) }
  if (t > P(7, 5)) X.stamp('GENIUS!', 850, 760, { u: pr(t, P(7, 5), P(7, 5) + .4), rot: 8, size: 72, color: 'mint', mode: 'dark' });
  c.restore();
}
function sLie(t) {
  const t0 = T[8]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .008, 540, 950);
  X.headline(['Is 100%', '*really* full?'], W, 280, t, t0, 'dark', 108);
  const big = sm(pr(t, P(8, 4) - .1, P(8, 4) + .35));
  c.save(); c.translate(-big * 290, big * 90);
  phone(540, 1020, lerp(.95, .58, big), t < P(8, 2) ? 'curious' : t < P(8, 3) ? 'proud' === 'x' ? 'happy' : 'smug' : 'shock', t, t < P(8, 2) ? lerp(94, 99, pr(t, t0, P(8, 2))) : 100, { dark: true });
  c.restore();
  if (t > P(8, 3)) X.stamp('LIAR!', lerp(800, 250, big), lerp(760, 760, big), { u: pr(t, P(8, 3), P(8, 3) + .35), rot: -9, size: 96, mode: 'dark' });
  if (big > 0) {
    X.label('STILL DRAWING POWER', 760, 640, 'dark', { align: 'center', size: 32, a: big });
    X.label('+', 620, 920, 'dark', { align: 'center', size: 90, color: PAL.amber, a: big });
    X.bigNumber(36, 790, 930, 'dark', { u: pr(t, P(8, 4), P(8, 4) + .9) });
    X.label('MINUTES', 780, 1100, 'dark', { align: 'center', size: 56, color: PAL.amber, a: big });
    X.label('ONE TEST · iPHONE 13 PRO MAX', 540, 1385, 'dark', { align: 'center', size: 34, a: pr(big, .92, 1) });
    X.label('(ANDROID AUTHORITY, 2022)', 540, 1440, 'dark', { align: 'center', size: 30, a: pr(big, .92, 1) * .8 });
  }
  c.restore();
}
function sPay(t) {
  const t0 = T[9]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .3); c.save(); cam(1 + (t - t0) * .009, 540, 950);
  X.headline(['Not lazy.', '*Smart!*'], W, 290, t, t0, 'cream', 130);
  const g = sm(pr(t, P(9, 2), P(9, 2) + .5));
  if (g > 0) { c.save(); c.translate(540, 1030); c.scale(outBack(g), outBack(g)); c.beginPath(); c.moveTo(0, -470); c.lineTo(400, -330); c.bezierCurveTo(400, 140, 250, 350, 0, 470); c.bezierCurveTo(-250, 350, -400, 140, -400, -330); c.closePath(); c.fillStyle = 'rgba(47,163,122,.28)'; c.fill(); c.lineWidth = 14; c.strokeStyle = PAL.mint; c.stroke(); c.restore() }
  phone(540, 1040, .74, t < P(9, 1) ? 'flat' : t < P(9, 3) ? 'smug' : 'laugh', t, 80, {});
  ion(150, 1300, 70, 'happy', t, { i: 1 }); ion(930, 1300, 70, 'laugh', t, { i: 4 });
  if (t > P(9, 3)) X.poster('LONG LIFE!', 540, 610, { u: pr(t, P(9, 3), P(9, 3) + .4), size: 120 });
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], sRace, 'cream'], [T[2], sPart1, 'dark'], [T[3], sEmpty, 'cream'], [T[4], sFull, 'cream'], [T[5], sSqueeze, 'cream'], [T[6], sPlate, 'dark'], [T[7], sGuard, 'dark'], [T[8], sLie, 'dark'], [T[9], sPay, 'cream']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
