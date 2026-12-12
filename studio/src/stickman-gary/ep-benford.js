// 2026-12-12 Professor Kaalu (CRAZY FACT / maths detective, English, character-free): Benford's law, "this digit can expose fake numbers".
// Facts: leading digit 1 about 30.1%, 9 about 4.6% in many naturally spread data sets (Benford 1938, 20,229 observations); people who make figures up
// tend to spread digits too evenly (Varian 1972); used by forensic accountants as a screening tool, a deviation is not proof (Wikipedia "Benford's law").
// Personified digit "1" (detective informant) and digit "9"; evidence-board / case-file look on the signature explainer palette.
import { W, H, INK, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
export const cues = [];
const L = META.lines;
const T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const BEN = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
const PH = (l, p) => L[l - 1].ph[Math.min(p, L[l - 1].ph.length - 1)];
// ---------- captions (timed from the measured phrase times of each line) ----------
const CAPS = [
  [1, 0, 0, .42, 'Nobody talks about this...'], [1, 0, .42, .76, 'the number ONE'], [1, 0, .76, 1, 'can expose'], [1, 1, 0, 1, 'FAKE numbers!'],
  [2, 0, 0, .26, 'Quick, guess!'], [2, 0, .26, .8, 'Rivers, cities, prices...'], [2, 0, .8, 1, "what's the"], [2, 1, 0, 1, 'FIRST digit?'],
  [3, 0, 0, .3, 'ME!'], [3, 0, .3, 1, 'About THIRTY percent!'],
  [4, 0, 0, 1, 'And me? NINE?!'], [4, 1, 0, 1, 'Not even FIVE...'],
  [5, 0, 0, .34, 'WHY though?!'], [5, 0, .34, 1, 'Watch money grow...'], [5, 1, 0, .6, 'To stop starting with one?'], [5, 1, .6, 1, 'it must DOUBLE!'],
  [6, 1, 0, .36, 'And NINE?'], [6, 1, .36, 1, 'Just ELEVEN percent!'],
  [7, 1, 0, .38, "But fakers don't know this."], [7, 1, .38, .66, 'They spread digits'], [7, 1, .66, 1, 'way too EVENLY!'],
  [8, 1, 0, .34, 'Not proof, no...'], [8, 1, .34, .68, 'but guess who comes'], [8, 1, .68, 1, 'KNOCKING?'], [8, 2, 0, 1, 'The AUDITOR...'],
  [9, 1, 0, 1, 'Fake numbers?!'], [9, 2, 0, 1, 'Sweetie...'], [9, 4, 0, 1, 'I will'], [9, 5, 0, 1, 'SNITCH!'],
].map(([l, p, a, b, txt]) => { const [s, e] = PH(l, p); return { s: lerp(s, e, a), e: lerp(s, e, b), txt } });
// hold each caption to the next one (short gaps only)
CAPS.forEach((g, i) => { const n = CAPS[i + 1]; if (n && n.s - g.e < .45) g.e = n.s; else g.e += .25 });
const KEYS = /\bONE\b|FAKE|Fake|FIRST|THIRTY|FIVE|DOUBLE|ELEVEN|EVENLY|AUDITOR|SNITCH/;
// ---------- drawing helpers ----------
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.fillStyle = col; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.a != null) c.globalAlpha = o.a; c.fillText(s, x, y); c.restore() };
const stroke = (pts, lw, col = INK) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() };
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
function face(x, y, s, mood, t, a) {
  c.save(); c.translate(x, y); c.scale(s, s); const blink = (t % 2.7) > 2.6 ? .12 : 1; c.fillStyle = INK; c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 8;
  if (mood === 'wink') { c.beginPath(); c.ellipse(-28, 0, 11, 14 * blink, 0, 0, 7); c.fill(); c.beginPath(); c.arc(28, 4, 15, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() }
  else [-28, 28].forEach(ex => { c.beginPath(); c.ellipse(ex, 0, mood === 'shock' ? 13 : 11, (mood === 'shock' ? 18 : 14) * blink, 0, 0, 7); c.fill() });
  const brow = (a1, b1, a2, b2) => { c.beginPath(); c.moveTo(a1, b1); c.lineTo(a2, b2); c.stroke(); c.beginPath(); c.moveTo(-a1, b1); c.lineTo(-a2, b2); c.stroke() };
  if (mood === 'smug' || mood === 'wink') brow(-44, -30, -14, -24); else if (mood === 'sad') brow(-44, -20, -14, -34); else if (mood === 'shock') brow(-44, -38, -14, -40); else if (mood === 'angry') brow(-44, -32, -14, -18); else brow(-42, -28, -16, -30);
  c.beginPath();
  if (a > .12) { c.ellipse(0, 46, 12 + 18 * a, 6 + 24 * a, 0, 0, 7); c.fill() }
  else if (mood === 'sad') { c.arc(0, 62, 24, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() }
  else if (mood === 'shock') { c.ellipse(0, 48, 13, 18, 0, 0, 7); c.fill() }
  else if (mood === 'smug' || mood === 'wink') { c.moveTo(-22, 44); c.quadraticCurveTo(6, 66, 32, 34); c.stroke() }
  else { c.arc(0, 30, 28, .15 * Math.PI, .85 * Math.PI); c.stroke() }
  c.restore();
}
function hand(x, y) { c.beginPath(); c.arc(x, y, 27, 0, 7); c.fillStyle = '#F6EFDF'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke() }
function limbs(armL, armR, legs, col) { // arms [shoulder, elbow, hand]
  for (const a of [armL, armR]) { stroke(a, 30, INK); stroke(a, 15, col); hand(...a[2]) }
  for (const l of legs) { stroke(l, 34, INK); stroke(l, 18, col); const [fx, fy] = l[l.length - 1]; rr(fx - 46, fy - 8, 92, 40, 20, INK) }
}
// the "1": informant digit. pose: idle | proud | point | whisper | hips | shout
function one(x, y, s, o, t) {
  const a = env('o', t), mood = o.mood || 'happy', bob = Math.sin(t * 2.6) * 6 + a * -14;
  c.save(); c.translate(x, y + bob * s); c.scale(s, s); c.rotate((o.lean || 0) + Math.sin(t * 1.7) * .012);
  const P = { idle: [[[-70, 30], [-150, 110], [-160, 190]], [[90, 30], [170, 110], [180, 190]]], proud: [[[-70, 20], [-200, -30], [-230, -150]], [[90, 20], [220, -30], [250, -150]]], point: [[[-70, 30], [-160, 100], [-110, 170]], [[90, 30], [200, 0], [300, -70]]], whisper: [[[-70, 30], [-150, 110], [-160, 190]], [[90, 40], [210, 40], [160, -55]]], hips: [[[-70, 20], [-190, 80], [-80, 150]], [[90, 20], [210, 80], [100, 150]]] }[o.pose || 'idle'];
  const sw = Math.sin(t * 4) * 8 * (o.pose === 'proud' ? 1 : .3); const R = P[1].map((p, i) => i === 2 ? [p[0], p[1] + sw] : p);
  limbs(P[0], R, [[[-30, 280], [-55, 410]], [[50, 280], [75, 410]]], '#8FA3F0');
  c.beginPath(); [[-175, -165], [-35, -305], [110, -305], [110, 205], [185, 205], [185, 300], [-165, 300], [-165, 205], [-90, 205], [-90, -135], [-125, -100]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath();
  c.fillStyle = '#8FA3F0'; c.fill(); c.lineWidth = 13; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  rr(78, -280, 14, 460, 7, 'rgba(255,255,255,.35)');
  face(10, -120, 1.45, mood, t, a);
  if (o.hat) { c.save(); c.translate(10, -310); c.rotate(-.06); rr(-165, -14, 330, 38, 19, '#2B2F45', 10); c.beginPath(); c.moveTo(-105, -12); c.bezierCurveTo(-95, -130, -40, -122, 0, -98); c.bezierCurveTo(40, -122, 95, -130, 105, -12); c.closePath(); c.fillStyle = '#2B2F45'; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); rr(-103, -44, 206, 30, 6, '#334FB4', 6); c.restore() }
  if (o.crown) { c.save(); c.translate(10, -322); c.beginPath(); [[-95, 0], [-105, -100], [-45, -50], [0, -125], [45, -50], [105, -100], [95, 0]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = PAL.amber; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); c.restore() }
  c.restore();
}
// the "9": the ignored digit
function nine(x, y, s, o, t) {
  const a = env('z', t), mood = o.mood || 'sad', bob = Math.sin(t * 2.2 + 1) * 5 + a * -12;
  c.save(); c.translate(x, y + bob * s); c.scale(s, s); c.rotate(Math.sin(t * 1.4) * .02);
  const col = '#C9CCD8';
  const P = o.pose === 'up' ? [[[-160, -60], [-250, -120], [-270, -240]], [[160, -40], [260, -110], [285, -230]]] : [[[-160, -60], [-230, 40], [-215, 130]], [[150, 40], [225, 100], [215, 180]]];
  limbs(P[0], P[1], [[[40, 290], [20, 410]], [[100, 290], [130, 410]]], col);
  const tail = () => { c.beginPath(); c.moveTo(128, -120); c.bezierCurveTo(175, 80, 160, 230, 30, 285) };
  c.lineCap = 'round'; tail(); c.lineWidth = 112; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.arc(0, -130, 185, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = 13; c.strokeStyle = INK; c.stroke();
  tail(); c.lineWidth = 86; c.strokeStyle = col; c.stroke();
  c.beginPath(); c.arc(-4, -132, 112, 0, 7); c.fillStyle = PAL.cream; c.fill(); c.lineWidth = 11; c.stroke(); c.strokeStyle = INK; c.stroke();
  face(-4, -145, 1.18, mood, t, a);
  c.restore();
}
function desk(t, lamp = 1) { // evidence desk under a lamp
  X.board(W, H, 'dark', t);
  c.save(); const g = c.createRadialGradient(540, 760, 60, 540, 760, 900); g.addColorStop(0, `rgba(255,226,160,${.2 * lamp})`); g.addColorStop(1, 'rgba(255,226,160,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
function paper(x, y, w, h, rot = 0, fill = '#FFFBF1') { c.save(); c.translate(x, y); c.rotate(rot); rr(-w / 2 + 14, -h / 2 + 18, w, h, 18, 'rgba(0,0,0,.3)'); rr(-w / 2, -h / 2, w, h, 18, fill, 6); c.restore() }
function magnifier(x, y, r) { c.save(); stroke([[x + r * .7, y + r * .7], [x + r * 1.65, y + r * 1.65]], 62, INK); stroke([[x + r * .7, y + r * .7], [x + r * 1.65, y + r * 1.65]], 38, '#B5753A'); c.beginPath(); c.arc(x, y, r, 0, 7); c.lineWidth = 36; c.strokeStyle = INK; c.stroke(); c.lineWidth = 20; c.strokeStyle = '#D9DCE8'; c.stroke(); c.restore() }
const LEDGER = ['1,284', '1,906', '3,470', '1,052', '2,215', '1,733', '6,118', '1,447', '2,890', '1,365', '4,021', '1,599', '8,307', '1,120', '2,064', '5,512'];
function ledger(cx, cy, rot, hi) { paper(cx, cy, 780, 800, rot); c.save(); c.translate(cx, cy); c.rotate(rot);
  for (let i = 0; i < 7; i++) stroke([[-350, -300 + i * 100], [350, -300 + i * 100]], 3, 'rgba(51,79,180,.25)');
  LEDGER.forEach((v, i) => { const x = i % 2 ? 180 : -180, y = -340 + Math.floor(i / 2) * 96 + 0; c.font = `700 62px ${FONT.mono}`; c.textAlign = 'left'; c.textBaseline = 'middle'; const w = c.measureText(v).width;
    const isOne = v[0] === '1'; if (hi && isOne) rr(x - w / 2 - 8, y - 40, c.measureText('1').width + 16, 80, 12, 'rgba(245,182,58,.85)'); c.fillStyle = INK; c.fillText(v, x - w / 2, y) });
  c.restore() }
// ---------- scenes ----------
function sHook(t) {
  desk(t); c.save(); cam(1 + t * .012, 540, 900);
  const u = sm(pr(t, 0, 3.2)); ledger(540, 930 + (1 - outCubic(pr(t, 0, .5))) * 30, -.04, t > 1.5);
  const mx = lerp(250, 760, u), my = lerp(760, 1000, Math.sin(u * Math.PI) * .6 + u * .4);
  const rise = outCubic(pr(t, 1.35, 1.95));
  if (rise > 0) one(lerp(1330, 855, rise), 1045, .66, { hat: true, mood: t > 2.9 ? 'angry' : 'smug', pose: t > 2.9 ? 'point' : 'whisper', lean: -.05 }, t); else magnifier(mx, my, 150);
  c.restore();
  X.headline(['This digit can', 'expose *fakes*'], W, 250, t, -.4, 'dark', 122);
  if (t > 2.93) X.stamp('FAKE?', 270, 1280, { u: pr(t, 2.93, 3.4), rot: -10, size: 92 });
}
function exRow(y, name, num, u, t, icon) {
  if (u <= 0) return; const x = 90 + (1 - outCubic(u)) * 900; paper(x + 450, y, 900, 190, 0);
  c.save(); c.translate(x + 110, y); icon(t); c.restore();
  txt(name, x + 220, y, 62, INK, { align: 'left' });
  c.save(); c.font = `700 76px ${FONT.mono}`; c.textBaseline = 'middle'; c.textAlign = 'left'; const nx = x + 530, fw = c.measureText(num[0]).width; rr(nx - 10, y - 52, fw + 20, 104, 14, 'rgba(245,182,58,.9)'); c.fillStyle = INK; c.fillText(num, nx, y + 4); c.restore();
}
function sGuess(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .14); c.save(); cam(1 + (t - t0) * .008);
  X.headline(['Guess the', '*first* digit'], W, 260, t, t0, 'cream', 130);
  const ph = PH(2, 0), at = f => lerp(ph[0], ph[1], f);
  exRow(660, 'RIVERS', '1,??? km', pr(t, at(.26) - .1, at(.26) + .25), t, () => { c.beginPath(); c.moveTo(-70, -30); for (let i = 0; i <= 20; i++) c.lineTo(-70 + i * 7, -30 + Math.sin(i * .6 + t * 3) * 22 + i * 3); c.lineWidth = 22; c.strokeStyle = PAL.blue; c.lineCap = 'round'; c.stroke() });
  exRow(880, 'CITIES', '1,??,???', pr(t, at(.46) - .1, at(.46) + .25), t, () => { [[-70, 80], [-22, 120], [30, 60]].forEach(([bx, bh]) => { rr(bx, 62 - bh, 44, bh, 4, '#334FB4', 6); for (let k = 0; k < bh / 30 - 1; k++) rr(bx + 14, 62 - bh + 14 + k * 28, 16, 12, 2, PAL.cream) }) });
  exRow(1100, 'PRICES', '1??.50', pr(t, at(.66) - .1, at(.66) + .25), t, () => { const g = [[-70, 40], [-35, 5], [-5, 22], [28, -30], [70, -55]]; stroke(g, 16, PAL.mint); stroke([[40, -58], [72, -56], [66, -24]], 12, PAL.mint) });
  const q = pr(t, PH(2, 1)[0] - .25, PH(2, 1)[0] + .15);
  for (let i = 0; i < 9; i++) { const u = pr(t, at(.8) + i * .05, at(.8) + i * .05 + .25); if (u <= 0) continue; const x = 108 + i * 108, y = 1300 - Math.sin(Math.PI * pr(t, PH(2, 1)[0] + i * .03, PH(2, 1)[0] + .4 + i * .03)) * 30; c.save(); c.translate(x, y); c.scale(outBack(u), outBack(u)); rr(-46, -62, 92, 124, 16, q > 0 && i === 0 ? PAL.amber : '#FFFBF1', 6); txt(String(i + 1), 0, 4, 86, INK); c.restore() }
  c.restore(); X.source('BENFORD 1938', W, 110, 'cream');
}
function chart(t, grow, base = 1290, scale = 17.5, hiNine = false, hiOne = true) {
  for (let i = 0; i < 9; i++) { const u = outCubic(clamp(grow * 1.6 - i * .07)); const h = BEN[i] * scale * u, x = 96 + i * 101; const hi = (hiOne && i === 0) ? PAL.blueSoft : (hiNine && i === 8) ? PAL.coral : 'rgba(246,239,223,.28)';
    rr(x, base - h, 82, Math.max(6, h), 12, hi, 0); txt(String(i + 1), x + 41, base + 52, 58, PAL.cream) }
  stroke([[76, base], [1010, base]], 6, PAL.cream);
}
function sOne(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .02);
  chart(t, pr(t, t0, t0 + .7), 1360, 16);
  one(250, 1360 - 30.1 * 16 - 228, .52, { crown: true, mood: 'smug', pose: 'proud' }, t);
  const u = pr(t, t0 + .35, t0 + 1.05);
  X.bigNumber(30, 720, 560, 'dark', { u, size: 300, suffix: '%' });
  txt('START WITH 1', 720, 760, 74, PAL.cream, { a: clamp(u * 2) });
  txt('(in many real data sets)', 720, 845, 36, PAL.muteDark, { font: FONT.body, w: 800, a: clamp(u * 2) });
  c.restore(); X.source('BENFORD 1938 · 20,229 NUMBERS', W, 110, 'dark');
}
function sNine(t) {
  const t0 = T[3]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .016);
  chart(t, 1, 1380, 9, true, false);
  nine(400, 760 - (1 - outCubic(pr(t, t0, t0 + .4))) * -40, .9, { mood: t < PH(4, 1)[0] ? 'shock' : 'sad', pose: t < PH(4, 1)[0] ? 'up' : 'down' }, t);
  const u = pr(t, PH(4, 1)[0] - .1, PH(4, 1)[0] + .5);
  if (u > 0) { X.bigNumber(4.6, 760, 560, 'dark', { u, size: 210, decimals: 1, suffix: '%' }); txt('START WITH 9', 760, 720, 60, PAL.cream, { a: clamp(u * 2) });
    const k = sm(pr(u, .2, .8)); if (k > 0) stroke([[820, 790], [lerp(820, 945, k), lerp(790, 1380 - 4.6 * 9 - 18, k)]], 6, PAL.cream) }
  c.restore(); X.source('BENFORD 1938 · 20,229 NUMBERS', W, 110, 'dark');
}
function coins(x, base, n) { for (let i = 0; i < n; i++) { const y = base - i * 30; c.beginPath(); c.ellipse(x, y, 100, 28, 0, 0, 7); c.fillStyle = '#E8A92C'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(x, y - 10, 100, 28, 0, 0, 7); c.fillStyle = PAL.amber; c.fill(); c.stroke() } }
function counter(v, x, y, size) { const s = Math.round(v).toLocaleString('en-US'); c.save(); c.font = `${size}px ${FONT.head}`; c.textBaseline = 'middle'; c.textAlign = 'left'; const w = c.measureText(s).width, fw = c.measureText(s[0]).width; rr(x - w / 2 - 14, y - size * .62, fw + 24, size * 1.2, 24, PAL.blue); c.fillStyle = PAL.cream; c.fillText(s[0], x - w / 2 - 2, y + 6); c.fillStyle = INK; c.fillText(s.slice(1), x - w / 2 - 2 + fw + 14, y + 6); c.restore() }
function sGrow(t) {
  const t0 = T[4]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .2); c.save(); cam(1 + (t - t0) * .009);
  X.headline(['Watch money', '*grow*'], W, 250, t, t0, 'cream', 128);
  const u = sm(pr(t, t0 + .5, PH(5, 1)[0] + .95)), v = lerp(100, 200, u);
  counter(v, 470, 620, 280);
  coins(330, 1290, Math.round(v / 20));
  // first-digit meter
  const done = u > .999; txt('STARTS WITH', 790, 870, 54, INK); rr(690, 910, 200, 240, 30, done ? PAL.amber : PAL.blue, 8); txt(String(Math.round(v))[0], 790, 1040, 210, done ? INK : PAL.cream);
  if (t > PH(5, 1)[0] + .9) X.banner('+100% TO LEAVE 1', 540, 1385, { u: pr(t, PH(5, 1)[0] + .9, PH(5, 1)[0] + 1.3), kind: 'blue', size: 78 });
  c.restore();
}
function sElev(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .24); c.save(); cam(1 + (t - t0) * .012);
  X.headline(['Now leave', '*nine*'], W, 250, t, t0, 'cream', 128);
  const u = sm(pr(t, PH(6, 1)[0], PH(6, 1)[0] + .8)), v = lerp(900, 1000, u);
  counter(v, 540, 620, 250);
  const run = sm(pr(t, PH(6, 1)[0] + .8, PH(6, 1)[1] + .2));
  nine(lerp(330, 1000, run), 1020, .62, { mood: u < 1 ? 'sad' : 'shock', pose: u >= 1 ? 'up' : 'down' }, t);
  if (u >= 1) X.banner('ONLY +11%', 410, 1370, { u: pr(t, PH(6, 1)[0] + .8, PH(6, 1)[0] + 1.2), kind: 'red', size: 100 });
  c.restore(); X.source('FOR THINGS THAT GROW BY %', W, 110, 'cream');
}
function sFake(t) {
  const t0 = T[6], ph = PH(7, 1), at = f => lerp(ph[0], ph[1], f); desk(t, .7); c.save(); cam(1 + (t - t0) * .008);
  if (t < at(.38)) { // a faker writing numbers by hand
    paper(540, 920, 800, 760, .03);
    const vals = ['4,820', '7,310', '2,950', '9,140', '5,630', '8,270'], n = (t - t0) * 4.4;
    vals.forEach((v, i) => { const s = v.slice(0, Math.max(0, Math.floor((n - i) * 5))); txt(s, 340 + (i % 2) * 390, 700 + Math.floor(i / 2) * 190, 88, INK, { font: FONT.mono, w: 700 }) });
    const i = Math.min(5, Math.floor(n)), px = 340 + (i % 2) * 390 + Math.sin(t * 16) * 26 + 70, py = 700 + Math.floor(i / 2) * 190 + 30;
    stroke([[px, py], [px + 180, py - 230]], 58, INK); stroke([[px, py], [px + 180, py - 230]], 40, PAL.coral); stroke([[px - 8, py + 10], [px + 10, py - 14]], 14, INK);
    X.headline(['Made-up', '*numbers*'], W, 270, t, t0, 'dark', 128);
  } else { // flat fake distribution against the real curve
    X.headline(['Too *even*'], W, 270, t, at(.38), 'dark', 150);
    const g = outCubic(pr(t, at(.38), at(.38) + .6)), base = 1300, sc = 24;
    const FAKE = [11, 11.4, 10.8, 11.3, 11, 11.2, 10.9, 11.4, 11];
    for (let i = 0; i < 9; i++) { const x = 96 + i * 101, h = FAKE[i] * sc * g; rr(x, base - h, 82, h, 12, PAL.coral); txt(String(i + 1), x + 41, base + 52, 58, PAL.cream) }
    stroke([[76, base], [1010, base]], 6, PAL.cream);
    const d = pr(t, at(.55), at(.9)); if (d > 0) { const pts = BEN.map((b, i) => [137 + i * 101, base - b * sc]); const n = d * 8; const k = Math.floor(n); const part = pts.slice(0, k + 1); if (k < 8) part.push([lerp(pts[k][0], pts[k + 1][0], n - k), lerp(pts[k][1], pts[k + 1][1], n - k)]); stroke(part, 20, INK); stroke(part, 12, PAL.blueSoft); part.slice(0, k + 1).forEach(p => { c.beginPath(); c.arc(p[0], p[1], 16, 0, 7); c.fillStyle = PAL.cream; c.fill() }) }
    txt('FAKE', 700, base - 11 * sc - 46, 52, PAL.coral); if (d > .4) txt('REAL PATTERN', 440, base - 30.1 * sc + 40, 52, PAL.blueSoft);
    txt('illustration', 930, base + 118, 32, PAL.muteDark, { font: FONT.body, w: 800 });
    if (t > at(.82)) X.stamp('SUSPICIOUS', 700, 680, { u: pr(t, at(.82), at(.82) + .45), rot: -9, size: 90, mode: 'dark' });
  }
  c.restore(); X.source('VARIAN 1972', W, 110, 'dark');
}
function door(x, y, knock) { rr(x - 250, y - 430, 500, 860, 16, '#7A4A2B', 12); rr(x - 190, y - 360, 380, 290, 12, '#8A5631', 8); rr(x - 190, y - 10, 380, 370, 12, '#8A5631', 8); c.beginPath(); c.arc(x + 185, y + 10, 30, 0, 7); c.fillStyle = PAL.amber; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  if (knock > 0) { c.save(); c.globalAlpha = clamp(knock); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x + d * 250, y - 120, 60 + i * 45, d < 0 ? Math.PI - .6 : -.6, d < 0 ? Math.PI + .6 : .6); c.lineWidth = 12; c.strokeStyle = PAL.cream; c.stroke() } c.restore() } }
function sAudit(t) {
  const t0 = T[7], ph = PH(8, 1), at = f => lerp(ph[0], ph[1], f), who = PH(8, 2)[0]; desk(t, .6); c.save(); cam(1 + (t - t0) * .012);
  if (t < at(.34)) {
    paper(540, 900, 760, 620, -.05); txt('RED FLAG', 540, 790, 170, PAL.coral); txt('not proof', 540, 1010, 100, INK);
    stroke([[350, 1100], [lerp(350, 730, pr(t, t0 + .5, t0 + 1.2)), 1100]], 14, PAL.blue);
  } else {
    const k = Math.abs(Math.sin((t - at(.34)) * 9)) * (t < who ? 1 : .2), shake = t < who ? Math.sin(t * 40) * 3 * k : 0;
    door(540 + shake, 910, k);
    if (t > who - .35) { const r = outBack(pr(t, who - .35, who + .15)); c.save(); c.translate(lerp(1250, 700, r), 830); c.rotate(Math.sin(t * 5) * .03); magnifier(0, 0, 190); c.beginPath(); c.arc(0, 0, 175, 0, 7); c.fillStyle = 'rgba(215,230,255,.92)'; c.fill(); face(0, -20, 2.1, 'smug', t, env('n', t) * .4);
      c.lineWidth = 9; c.strokeStyle = INK; for (const ex of [-60, 60]) { c.beginPath(); c.arc(ex, -20, 44, 0, 7); c.stroke() } stroke([[-16, -28], [16, -28]], 9); c.restore() }
    if (t < who - .35) txt('KNOCK KNOCK', 540, 330, 130, PAL.cream, { a: clamp(pr(t, at(.6), at(.72))) });
    else X.headline(['The *auditor*'], W, 300, t, who - .35, 'dark', 130);
  }
  c.restore(); X.source('USED AS A SCREENING TEST', W, 110, 'dark');
}
function sSnitch(t) {
  const t0 = T[8], will = PH(9, 4)[0], snitch = PH(9, 5)[0]; desk(t); c.save(); cam(1 + (t - t0) * .02 + .05 * sm(pr(t, snitch - .05, snitch + .2)), 540, 850);
  paper(250, 790, 330, 420, -.14); txt('9,900', 250, 730, 66, INK, { font: FONT.mono, w: 700 }); txt('9,800', 250, 830, 66, INK, { font: FONT.mono, w: 700 });
  one(600, 1060, .98, { hat: true, mood: t < PH(9, 2)[0] ? 'shock' : t >= snitch ? 'wink' : 'smug', pose: t < PH(9, 2)[0] ? 'hips' : t < will ? 'whisper' : 'point', lean: t < will ? -.04 : .03 }, t);
  c.restore();
  if (t >= will - .05) { X.poster('I WILL', 540, 300, { u: pr(t, will - .05, will + .35), size: 140 }) }
  if (t >= snitch - .03) { X.poster('SNITCH!', 540, 480, { u: pr(t, snitch - .03, snitch + .35), size: 210 }); X.stamp('FLAGGED!', 250, 960, { u: pr(t, snitch + .2, snitch + .65), rot: -12, size: 76, mode: 'dark' }) }
}
const SC = [[0, sHook], [T[1], sGuess], [T[2], sOne], [T[3], sNine], [T[4], sGrow], [T[5], sElev], [T[6], sFake], [T[7], sAudit], [T[8], sSnitch]];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn] = SC[i]; const u = i ? pr(t, s - .06, s + .16) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 160, t / DUR, [1, 4, 5].includes(i) ? 'cream' : 'dark');
  X.caption(CAPS, t, KEYS, W, 1520, 'n');
  c.restore();
}
