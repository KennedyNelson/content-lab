// 2026-12-20 Professor Kaalu INTERVIEW PUZZLE (English voice + English captions; character-free kit boards): two eggs, 100 floors, the 14-drop answer.
// Facts and sources: episodes/2026-12-20-eggs/script.json (Brilliant egg-dropping wiki, GeeksforGeeks puzzle 35). Tower and eggs are illustrations.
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
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
const K = (t, a, b) => pr(t, a, b);
// ---------- cast (illustrations) ----------
// egg: base at (x,yb). mood for the face; o.crack = zigzag crack; o.split = two halves apart (0..1); o.rot
function egg(x, yb, s, mood, t, o = {}) {
  c.save(); c.translate(x, yb); c.scale(s, s); c.rotate(o.rot || 0); c.globalAlpha = o.a == null ? 1 : o.a;
  const sp = (o.split || 0) * 34;
  if (sp > 1) {
    for (const d of [-1, 1]) { c.save(); c.translate(d * sp, 0); c.rotate(d * (o.split || 0) * .45); c.beginPath(); c.rect(d < 0 ? -70 : 0, -170, 70, 190); c.clip(); c.beginPath(); c.ellipse(0, -76, 58, 76, 0, 0, 7); c.fillStyle = '#FFF4DC'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.restore() }
    circ(0, -20, 26 * Math.min(1, o.split * 2), '#F5B63A', 5); c.restore(); return
  }
  c.beginPath(); c.ellipse(0, -76, 58, 76, 0, 0, 7); c.fillStyle = '#FFF4DC'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  X.faceOn(0, -92, .85, mood, t, { ink: INK });
  if (o.crack) { c.lineWidth = 7; c.lineJoin = 'round'; c.strokeStyle = INK; c.beginPath(); c.moveTo(-54, -128); c.lineTo(-28, -104); c.lineTo(-8, -138); c.lineTo(16, -106); c.lineTo(54, -134); c.stroke() }
  c.restore();
}
// tower: returns the floor->y mapper. floors 0..100 over height h
function tower(x, yb, w, h, mode, t, o = {}) {
  const fy = (f) => yb - f / 100 * h; const dark = mode === 'dark';
  c.save(); rr(x - w / 2, yb - h, w, h, 10, dark ? '#243059' : '#2F3F8F', 7, dark ? 'rgba(246,239,223,.55)' : INK);
  c.strokeStyle = 'rgba(246,239,223,.16)'; c.lineWidth = 3; for (let f = 10; f < 100; f += 10) { c.beginPath(); c.moveTo(x - w / 2 + 8, fy(f)); c.lineTo(x + w / 2 - 8, fy(f)); c.stroke() }
  rr(x - w / 2 - 20, yb, w + 40, 14, 7, dark ? 'rgba(246,239,223,.3)' : 'rgba(27,30,46,.3)');
  for (const [f, lab] of [[1, '1'], [50, '50'], [100, '100']]) X.label(lab, x - w / 2 - 34, fy(f), mode, { align: 'right', size: 34, a: .75 });
  c.restore(); return fy;
}
// ---------- scenes ----------
const TX = 700, TYB = 1390, TW = 320, TH = 760;
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .008, 540, 1000);
  X.headline(['2 *EGGS*.', '100 FLOORS.'], W, 290, t, -.2, 'dark', 118);
  const u = outBack(K(t, 0, .5)); c.save(); c.globalAlpha = clamp(u * 2); const fy = tower(TX, TYB, TW, TH, 'dark', t); c.restore();
  const e1 = outBack(K(t, .1, .6)), e2 = outBack(K(t, .3, .8));
  if (e1 > 0) egg(200, TYB, .95 * e1, t > 4.6 ? 'shock' : 'happy', t);
  if (e2 > 0) egg(360, TYB, .95 * e2, t > 4.6 ? 'shock' : 'happy', t, {});
  X.label('FIND THE LAST SAFE FLOOR', 60, 560, 'dark', { size: 34, color: PAL.blueSoft, a: K(t, 1.3, 1.9) });
  const b = K(t, 3.0, 3.6);
  if (b > 0) { const y = fy(50); c.save(); c.globalAlpha = b; c.setLineDash([18, 14]); c.lineWidth = 7; c.strokeStyle = PAL.coral; c.beginPath(); c.moveTo(TX - TW / 2 - 40, y); c.lineTo(TX + TW / 2 + 40, y); c.stroke(); c.restore(); X.label('BINARY SEARCH: 50?', 60, y - 8, 'dark', { size: 32, color: PAL.coral, a: b }) }
  if (t > 4.7) X.stamp('WRONG!', 330, 900, { u: K(t, 4.7, 5.1), rot: -8, size: 84, color: 'coral', mode: 'dark' });
  c.restore();
}
function sGoal(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.tag('INTERVIEW PUZZLE', 70, 190, 'cream', K(t, t0, t0 + .3));
  X.source('BRILLIANT · GEEKSFORGEEKS', W, 222, 'cream', K(t, t0 + .5, t0 + 1));
  X.headline(['FIND THE *HIGHEST*', 'SAFE FLOOR'], W, 360, t, t0 + .2, 'cream', 100);
  const fy = tower(TX, TYB, TW, TH, 'cream', t);
  const th = 62 + Math.sin((t - t0) * 2) * 3 * (t < 8.3 ? 1 : 0); const y = fy(th);
  const g = K(t, t0 + .6, t0 + 1.4);
  if (g > 0) { c.save(); c.globalAlpha = .38 * g; c.fillStyle = PAL.mint; c.fillRect(TX - TW / 2 + 4, y, TW - 8, TYB - y - 2); c.fillStyle = PAL.coral; c.fillRect(TX - TW / 2 + 4, fy(100) + 2, TW - 8, y - fy(100) - 2); c.restore();
    c.save(); c.globalAlpha = g; c.lineWidth = 8; c.strokeStyle = PAL.ink; c.beginPath(); c.moveTo(TX - TW / 2 - 24, y); c.lineTo(TX + TW / 2 + 24, y); c.stroke(); c.restore();
    X.label('SURVIVES', TX, lerp(y, TYB, .5), 'cream', { align: 'center', size: 40, color: PAL.cream, a: g }); X.label('BREAKS', TX, lerp(fy(100), y, .5), 'cream', { align: 'center', size: 40, color: PAL.cream, a: g }) }
  const both = K(t, 8.7, 9.2), cr = t > 8.9;
  egg(180, TYB, .95, cr ? 'sad' : 'happy', t, { crack: cr });
  egg(340, TYB, .95, cr ? 'sad' : 'happy', t, { crack: cr });
  if (t > 8.45) X.label('BOTH EGGS BROKEN', 260, 1020, 'cream', { align: 'center', size: 32, color: PAL.coral, a: K(t, 8.45, 8.9) });
  if (t > 9.3) X.label('GAME OVER', 260, 1090, 'cream', { align: 'center', size: 56, color: PAL.coral, a: K(t, 9.3, 9.7), font: FONT.head, weight: 400 });
  c.restore();
}
function sFifty(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['START AT *50*'], W, 330, t, t0 + .1, 'dark', 124);
  const fy = tower(TX, TYB, TW, TH, 'dark', t);
  const y50 = fy(50); c.save(); c.lineWidth = 8; c.strokeStyle = PAL.amber; c.beginPath(); c.moveTo(TX - TW / 2 - 24, y50); c.lineTo(TX + TW / 2 + 24, y50); c.stroke(); c.restore();
  // egg 1 falls from floor 50 (drops 10.7 to 11.07) then cracks
  const fall = K(t, 10.62, 11.07);
  if (t < 11.07) egg(TX + TW / 2 + 70, lerp(y50, TYB, fall * fall), .6, fall > 0 ? 'shock' : 'happy', t);
  else egg(TX + TW / 2 + 70, TYB, .6, 'sad', t, { split: clamp((t - 11.07) / .35) });
  if (t > 11.1) X.label('CRACK', TX + TW / 2 + 70, TYB - 190, 'dark', { align: 'center', size: 44, color: PAL.coral, a: K(t, 11.1, 11.35) });
  // egg 2 crawls floor by floor
  const crawl = K(t, 11.6, 14.0); const fl = Math.floor(1 + crawl * 49);
  if (t > 11.5) { const f = lerp(1, 49, crawl); egg(TX - TW / 2 - 90, fy(f), .42, f > 30 ? 'sad' : 'happy', t, {}); c.save(); c.strokeStyle = 'rgba(246,239,223,.5)'; c.setLineDash([10, 12]); c.lineWidth = 4; c.beginPath(); c.moveTo(TX - TW / 2 - 30, fy(1)); c.lineTo(TX - TW / 2 - 30, fy(f)); c.stroke(); c.restore() }
  if (t > 11.5) { X.label('FLOOR ' + fl, 80, 700, 'dark', { size: 52, color: PAL.blueSoft, a: K(t, 11.5, 11.9) }) }
  if (t > 12.05) X.bigNumber(50, 240, 900, 'dark', { u: K(t, 12.05, 12.9), size: 240 });
  if (t > 12.5) X.label('DROPS', 240, 1080, 'dark', { align: 'center', size: 64, color: PAL.amber, a: K(t, 12.5, 13.1) });
  c.restore();
}
function sTrick(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .26); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.tag('THE TRICK', 70, 190, 'cream', K(t, t0, t0 + .3));
  X.headline(['SHRINK THE *STEPS*'], W, 330, t, t0 + .1, 'cream', 108);
  const TXX = 760, fy = tower(TXX, TYB, 280, TH, 'cream', t);
  const mk = [[14, 15.1], [27, 16.15], [39, 17.0], [50, 17.8], [60, 18.45]]; const step = ['+13', '+12', '+11', '+10'];
  mk.forEach(([f, ts], i) => { const u = K(t, ts, ts + .35); if (u <= 0) return; const y = fy(f);
    c.save(); c.globalAlpha = clamp(u * 3); c.lineWidth = 7; c.strokeStyle = i === 0 ? PAL.amber : PAL.blue; c.beginPath(); c.moveTo(TXX - 160, y); c.lineTo(TXX + 160, y); c.stroke(); c.restore();
    X.bubble(String(f), TXX + 215, y, { u, r: i === 0 ? 50 : 42, color: i === 0 ? 'amber' : 'blue' });
    if (i > 0) { const yy = (fy(mk[i - 1][0]) + y) / 2; X.label(step[i - 1], TXX - 230, yy, 'cream', { align: 'center', size: 62, color: PAL.blue, a: u, font: FONT.head, weight: 400 }); c.save(); c.globalAlpha = u * .7; c.strokeStyle = PAL.blue; c.lineWidth = 5; c.beginPath(); c.moveTo(TXX - 170, fy(mk[i - 1][0]) - 4); c.lineTo(TXX - 170, y + 4); c.stroke(); c.restore() } });
  if (t > 15.1) { X.bigNumber(14, 270, 800, 'cream', { u: K(t, 15.1, 15.9), size: 300 }); X.label('FIRST DROP', 270, 980, 'cream', { align: 'center', size: 50, color: PAL.ink, a: K(t, 15.6, 16.1) }) }
  if (t > 18.9) X.label('STEPS KEEP SHRINKING', 250, 1190, 'cream', { align: 'center', size: 30, color: PAL.blue, a: K(t, 18.9, 19.3) });
  egg(250, TYB, .8, t > 18.9 ? 'proud' : 'happy', t);
  c.restore();
}
function sSame(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .1); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['EVERY PATH', 'COSTS *14*'], W, 310, t, t0 + .1, 'dark', 108);
  const rows = [[14, 1, 13, 20.7], [27, 2, 12, 21.5], [39, 3, 11, 22.3]]; const BX = 110, BW = 860, ROW = 230;
  rows.forEach(([f, a, b, ts], i) => { const u = K(t, ts, ts + .5); if (u <= 0) return; const y = 640 + i * ROW;
    X.label('BREAKS AT FLOOR ' + f, BX, y, 'dark', { size: 40, a: u });
    const w1 = BW * a / 14 * u, w2 = BW * b / 14 * u; c.save(); c.globalAlpha = clamp(u * 2);
    rr(BX, y + 38, Math.max(8, w1), 80, 20, '#7C95FF'); rr(BX + BW * a / 14, y + 38, w2, 80, 20, PAL.coral); c.restore();
    X.label(`${a} + ${b} = 14`, BX + BW / 2, y + 78, 'dark', { align: 'center', size: 44, color: PAL.night, a: K(t, ts + .3, ts + .7) }) });
  if (t > 22.76) X.label('ALWAYS 14. NEVER MORE.', 540, 1330, 'dark', { align: 'center', size: 50, color: PAL.amber, a: K(t, 22.76, 23.3) });
  X.label('EGG 1 DROPS', 110, 1400, 'dark', { size: 28, color: '#7C95FF', a: K(t, 21, 21.4) }); X.label('EGG 2 CHECKS', 640, 1400, 'dark', { size: 28, color: PAL.coral, a: K(t, 21, 21.4) });
  c.restore();
}
function sPay(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.source('BRILLIANT · GEEKSFORGEEKS', W, 222, 'cream', K(t, t0, t0 + .4));
  X.headline(['14+13+12+ … +*1*'], W, 330, t, t0 + .1, 'cream', 104);
  if (t > 25.1 && t < 27.59) { const v = Math.round(14 + 91 * sm(K(t, 25.1, 27.4))); X.label(String(v), 540, 740, 'cream', { align: 'center', size: 300, color: PAL.blue, font: FONT.head, weight: 400, a: K(t, 25.1, 25.4) }); X.label('RUNNING TOTAL', 540, 930, 'cream', { align: 'center', size: 40, color: PAL.mute, a: K(t, 25.3, 25.7) }) }
  if (t > 27.59) { X.bigNumber(105, 540, 740, 'cream', { u: K(t, 27.59, 28.4), size: 320 }); X.label('MORE THAN 100 FLOORS', 540, 930, 'cream', { align: 'center', size: 44, color: PAL.ink, a: K(t, 28.2, 28.7) }) }
  if (t > 28.04) X.poster('14 DROPS', 540, 1120, { u: K(t, 28.04, 28.6), size: 180 });
  if (t > 29.05) X.label('WORST CASE. ALWAYS.', 540, 1260, 'cream', { align: 'center', size: 54, color: PAL.blue, a: K(t, 29.05, 29.5) });
  const b = Math.abs(Math.sin(t * 5)) * 10;
  egg(350, 1440 - (t > 29.9 ? b : 0), .8, t > 29.9 ? 'proud' : 'happy', t); egg(730, 1440 - (t > 29.9 ? b : 0), .8, t > 29.9 ? 'proud' : 'happy', t);
  if (t > 30.1) X.stamp('GENIUS!', 820, 560, { u: K(t, 30.1, 30.5), rot: 8, size: 76, color: 'mint', mode: 'cream' });
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], sGoal, 'cream'], [T[2], sFifty, 'dark'], [T[3], sTrick, 'cream'], [T[4], sSame, 'dark'], [T[5], sPay, 'cream']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
