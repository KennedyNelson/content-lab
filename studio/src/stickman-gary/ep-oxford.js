// 2026-12-18 Professor Kaalu CRAZY FACT (history; English voice + English captions; character-free kit boards): Oxford teaching is older than the Aztec capital and empire.
// Facts and sources: episodes/2026-12-18-oxford/script.json. Buildings are illustrations; 930 years is our subtraction (1096 to 2026).
import { W, H, INK, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const L = META.lines, T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const CAPS = CAPJ.map(([s, e, txt]) => ({ s, e, txt }));
const KEYS = /^[A-Z0-9]{3,}[!?.]*$/;
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const poly = (pts, fill, lw = 0, col = INK) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.lineJoin = 'round'; c.strokeStyle = col; c.stroke() } };
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
// ---------- cast (illustrations) ----------
// Oxford hall: base at (x,y) bottom centre. caps = graduation mortarboard on the tower.
function hall(x, y, s, mood, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = o.a == null ? 1 : o.a;
  rr(-270, -36, 540, 36, 8, '#8A93C4', 7);
  rr(-240, -250, 480, 214, 8, '#2F3F8F', 8);
  for (let i = 0; i < 6; i++) rr(-210 + i * 76, -236, 34, 190, 6, PAL.cream, 5);
  poly([[-270, -250], [0, -400], [270, -250]], '#E9E4D4', 8);
  faceOn(0, -300, 1.55, mood, t);
  rr(-52, -560, 104, 170, 8, '#2F3F8F', 8); poly([[-70, -560], [0, -640], [70, -560]], '#C5495F', 7); circ(0, -490, 28, PAL.cream, 6);
  c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, -490); c.lineTo(0, -508); c.moveTo(0, -490); c.lineTo(12, -486); c.stroke();
  if (o.caps) for (const [cx, cy] of [[-150, -255], [0, -405], [150, -255]]) { c.save(); c.translate(cx, cy - 20 - Math.sin(t * 5 + cx) * 4); poly([[-46, 0], [0, -20], [46, 0], [0, 20]], INK); rr(-24, 10, 48, 20, 6, INK); c.strokeStyle = PAL.amber; c.lineWidth = 5; c.beginPath(); c.moveTo(46, 0); c.lineTo(46, 28); c.stroke(); c.restore() }
  c.restore();
}
function faceOn(x, y, s, mood, t) { X.faceOn(x, y, s, mood, t, { ink: INK }) }
// Aztec stepped pyramid (the capital's temple). ghost = dotted outline only.
function pyramid(x, y, s, mood, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = o.a == null ? 1 : o.a;
  const lv = [[460, 0], [380, 1], [300, 2], [220, 3]], h = 74;
  if (o.ghost) { c.setLineDash([16, 14]); c.lineWidth = 7; c.strokeStyle = PAL.coral }
  lv.forEach(([w, i]) => { const yy = -(i + 1) * h; if (o.ghost) { c.beginPath(); c.roundRect(-w / 2, yy, w, h, 6); c.stroke() } else rr(-w / 2, yy, w, h, 6, ['#D4825A', '#C9744A', '#BE6A42', '#B05F3A'][i], 7) });
  if (o.ghost) { c.beginPath(); c.roundRect(-70, -4 * h - 64, 140, 64, 6); c.stroke(); c.setLineDash([]) } else { rr(-70, -4 * h - 64, 140, 64, 6, '#8E3B2A', 7); rr(-34, -4 * h - 52, 68, 52, 4, '#3A1A12'); rr(-26, -4 * h, 52, 4 * h, 0, 'rgba(246,239,223,.55)') }
  if (!o.ghost) X.faceOn(0, -2.1 * h, 1.3, mood, t, { ink: INK });
  c.restore();
}
function kid(x, y, s, t, i) { c.save(); c.translate(x, y + Math.abs(Math.sin(t * 8 + i)) * -8); c.scale(s, s); rr(-18, 0, 36, 56, 12, ['#E8553D', '#2FA37A', '#F5B63A', '#334FB4'][i % 4], 5); circ(0, -14, 20, '#F3CDA8', 5); rr(14, 14, 24, 30, 4, PAL.cream, 4); c.restore() }
function waves(y, t, w = W) { c.save(); c.fillStyle = '#3F78C9'; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 30) c.lineTo(x, y + Math.sin(x * .02 + t * 1.6) * 10); c.lineTo(w, y + 260); c.lineTo(0, y + 260); c.closePath(); c.fill(); c.restore() }
const K = (t, a, b) => pr(t, a, b);
// year display: amber, pops in (no count-up, no thousands comma)
function year(n, x, y, mode, u, size = 250) { if (u <= 0) return; c.save(); c.translate(x, y); const z = lerp(.85, 1, outBack(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3); c.font = `${size}px ${FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = mode === 'dark' ? PAL.night : PAL.cream; c.strokeText(String(n), 0, 0); c.fillStyle = PAL.amber; c.fillText(String(n), 0, 0); c.restore() }
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .008, 540, 1000);
  X.headline(['OXFORD *OLDER*', 'THAN THE AZTECS?!'], W, 300, t, -.2, 'dark', 104);
  const a = outBack(K(t, .3, .9)), b = outBack(K(t, 4.6, 5.1) > 0 || t > 1.3 ? K(t, 1.2, 1.8) : 0);
  rr(60, 1330, 960, 14, 7, 'rgba(246,239,223,.22)');
  if (a > 0) hall(300, 1330, .72 * a, t < 4 ? 'smug' === 'x' ? 'happy' : 'happy' : 'proud', t);
  if (b > 0) pyramid(790, 1330, .78 * b, t < 4.8 ? 'shock' : 'shock', t);
  const u = K(t, 4.0, 4.6);
  if (u > 0) { X.label('OLDER', 300, 640, 'dark', { align: 'center', size: 70, color: PAL.amber, a: u }); c.save(); c.globalAlpha = u; c.strokeStyle = PAL.amber; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(300, 690); c.lineTo(300, 740); c.stroke(); c.restore() }
  X.leader(300, 1010, 70, 840, 'OXFORD UNIVERSITY', 'dark', { u: K(t, 2.6, 3.3), size: 30 }); X.leader(790, 1060, 760, 960, 'AZTEC EMPIRE', 'dark', { u: K(t, 4.8, 5.5), size: 30 });
  c.restore();
}
function s1096(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); c.save(); cam(1 + (t - t0) * .009, 540, 1000);
  X.tag('OXFORD · ENGLAND', 70, 190, 'cream', K(t, t0, t0 + .3));
  X.headline(['Teaching *began*'], W, 350, t, t0 + .5, 'cream', 118);
  year(1096, 540, 760, 'cream', K(t, 9.1, 9.6), 270);
  rr(60, 1330, 960, 14, 7, 'rgba(27,30,46,.2)');
  hall(540, 1330, .78, t < 7.6 ? 'shock' : 'happy', t);
  const kids = [[160, 0], [300, 1], [840, 2], [930, 3]]; kids.forEach(([x, i]) => { const u = K(t, 8.0 + i * .12, 9.3); if (u > 0) kid(lerp(x < 500 ? -60 : 1140, x, outCubic(u)), 1290, 1, t, i) });
  if (t > 7.24) X.stamp('NO WAY!', 830, 560, { u: K(t, 7.24, 7.64), rot: 8, size: 70, color: 'coral', mode: 'cream' });
  X.source('SMITHSONIAN MAG.', W, 1660, 'cream', K(t, 9.4, 9.9));
  c.restore();
}
function s1325(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .009, 540, 1000);
  X.tag('MEANWHILE · MEXICO', 70, 190, 'dark', K(t, t0, t0 + .3));
  X.headline(['The Aztec capital', '*didn\'t exist*'], W, 330, t, t0 + .3, 'dark', 100);
  waves(1250, t);
  const appear = K(t, 13.7, 14.2);
  if (appear < 1) pyramid(540, 1300, .95, 'sad', t, { ghost: true, a: 1 - appear });
  if (t > 11.74) X.leader(700, 1020, 960, 880, 'TENOCHTITLAN', 'dark', { u: K(t, 11.74, 12.4), side: 'left', size: 32 });
  if (appear > 0) { pyramid(540, 1300, .95 * outBack(appear), 'happy', t); year(1325, 540, 760, 'dark', K(t, 13.76, 14.2), 250); X.label('FOUNDED', 540, 905, 'dark', { align: 'center', size: 52, color: PAL.amber, a: K(t, 14.1, 14.5) }) }
  c.restore();
}
const yx = (yr) => 120 + (yr - 1000) / 400 * 840;
function s229(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .26); c.save(); cam(1 + (t - t0) * .009, 540, 1000);
  X.headline(['Do the *maths*'], W, 310, t, t0 + .3, 'cream', 124);
  const ay = 1250; rr(100, ay, 880, 12, 6, PAL.ink);
  for (const yr of [1000, 1100, 1200, 1300, 1400]) { rr(yx(yr) - 3, ay - 16, 6, 40, 3, PAL.ink); X.label(String(yr), yx(yr), ay + 60, 'cream', { align: 'center', size: 30, weight: 700, a: .7 }) }
  hall(yx(1096), ay - 8, .34, 'happy', t); X.label('1096', yx(1096), ay + 120, 'cream', { align: 'center', size: 56, color: PAL.blue });
  const gh = K(t, 19.6, 20.2);
  pyramid(yx(1325), ay - 8, .36, 'sad', t, { ghost: true, a: 1 - gh * .0 }); X.label('1325', yx(1325), ay + 120, 'cream', { align: 'center', size: 56, color: PAL.coral });
  const u = sm(K(t, 16.0, 17.2));
  if (u > 0) { const x0 = yx(1096), x1 = lerp(x0, yx(1325), u); c.save(); c.strokeStyle = PAL.amber; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, ay - 190); c.lineTo(x1, ay - 190); c.stroke(); c.beginPath(); c.moveTo(x0, ay - 220); c.lineTo(x0, ay - 160); c.moveTo(x1, ay - 220); c.lineTo(x1, ay - 160); c.stroke(); c.restore() }
  X.bigNumber(229, 540, 700, 'cream', { u: K(t, 16.36, 17.4), size: 280 }); X.label('YEARS', 540, 880, 'cream', { align: 'center', size: 68, color: PAL.amber, a: K(t, 17.76, 18.2) });
  if (t > 19.0) X.label('NOT BUILT YET', yx(1325), ay - 330, 'cream', { align: 'center', size: 36, color: PAL.coral, a: K(t, 19.0, 19.5) });
  const kk = K(t, 18.3, 19); if (kk > 0) for (let i = 0; i < 3; i++) kid(yx(1096) - 120 + i * 40, ay - 60, .6, t, i);
  c.restore();
}
function s1521(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', 0); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.tag('THEN · 1521', 70, 190, 'dark', K(t, t0, t0 + .3));
  year(1521, 540, 430, 'dark', K(t, 21.92, 22.4), 260);
  X.label('THE CITY IS CAPTURED', 540, 620, 'dark', { align: 'center', size: 50, a: K(t, 22.9, 23.5) });
  const ay = 800; X.label('AZTEC EMPIRE · 1428 → 1521', 110, ay + 100, 'dark', { size: 38, a: K(t, 23.7, 24.1) }); X.bar(110, ay + 150, 860, 84, K(t, 23.9, 24.6) * 93 / 930, 'dark', { color: PAL.coral });
  X.label('~93 YEARS', 110 + 93 / 930 * 860 + 30, ay + 192, 'dark', { size: 44, color: PAL.coral, a: K(t, 24.4, 24.9) });
  X.label('OXFORD · 1096 → TODAY', 110, ay + 330, 'dark', { size: 38, a: K(t, 24.9, 25.3) }); X.bar(110, ay + 380, 860, 84, sm(K(t, 25.0, 25.9)), 'dark', { color: PAL.mint });
  X.label('~930 YEARS AND COUNTING', 540, ay + 540, 'dark', { align: 'center', size: 48, color: PAL.amber, a: K(t, 25.5, 26) });
  c.restore();
}
function sPay(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['Empires *rise*', 'and fall.'], W, 300, t, t0 + .2, 'cream', 112);
  rr(60, 1360, 960, 14, 7, 'rgba(27,30,46,.2)');
  const sink = K(t, 27.3, 28.2); pyramid(190, 1360 + sink * 260, .5, sink > 0 ? 'sad' : 'happy', t, { a: 1 - sink * .8 });
  hall(640, 1400, .84, t < 28.6 ? 'happy' : 'proud', t, { caps: t > 28.9 });
  if (t > 29.0) X.poster('STILL TEACHING', 540, 640, { u: K(t, 29.0, 29.5), size: 140 });
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], s1096, 'cream'], [T[2], s1325, 'dark'], [T[3], s229, 'cream'], [T[4], s1521, 'dark'], [T[5], sPay, 'cream']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
