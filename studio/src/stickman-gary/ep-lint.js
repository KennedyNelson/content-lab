// 2026-12-19 Professor Kaalu EVERYDAY MYSTERY (belly-button lint; Hindi voice, English captions, character-free: personified belly + fibre buddies, cartoon only).
// Facts and sources: episodes/2026-12-19-lint/script.json. Hair counts, bars and the fibre paths are illustrations.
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
const KEYS = /FLUFF|WHERE|dirt|CLEANING|CLEVER|FIBRES|DUST|SLIDE|HELP|HAIRS|PUSH|FUNNEL|2009|MORE|JOBLESS|JEANS|TRAP|DON'T|Blue/;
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
// ---------- cast (cartoon only) ----------
const SKIN = '#F2C9A0', HAIR = '#5A3A26', FIB = '#6C8CF0';
// navel position helper
const NAV = (cx, cy, r) => [cx, cy + r * .2];
function hairs(cx, cy, r, amount, t, o = {}) {
  const [nx, ny] = NAV(cx, cy, r); const n = Math.floor(120 * amount); c.save(); c.lineCap = 'round'; c.strokeStyle = HAIR; c.lineWidth = o.lw || 6;
  for (let i = 0; i < n; i++) {
    const k = i * 2.399963, rad = r * (.34 + .56 * Math.sqrt((i % 60) / 60 + .02)), ang = k, x = nx + Math.cos(ang) * rad * 1.0, y = ny + Math.sin(ang) * rad * .92;
    if ((x - cx) ** 2 + (y - cy) ** 2 > (r * .93) ** 2 || y < cy - r * .02) continue;
    const dx = nx - x, dy = ny - y, d = Math.hypot(dx, dy) || 1, len = o.len || 30, sw = Math.sin(t * 3 + i) * 3;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx / d * len + sw, y + dy / d * len); c.stroke();
  }
  c.restore();
}
function belly(cx, cy, r, mood, t, o = {}) {
  c.save(); c.translate(cx, cy + Math.sin(t * 2 + (o.i || 0)) * 4); c.translate(-cx, -cy);
  circ(cx, cy, r, SKIN, Math.max(6, r * .03)); const [nx, ny] = NAV(cx, cy, r);
  c.beginPath(); c.ellipse(nx, ny, r * .15, r * .11, 0, 0, 7); c.fillStyle = '#C48A62'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.ellipse(nx, ny + 2, r * .07, r * .05, 0, 0, 7); c.fillStyle = '#8F5A3A'; c.fill();
  if (o.hair) hairs(cx, cy, r, o.hair, t, { lw: Math.max(4, r * .018), len: r * .09 });
  X.faceOn(cx, cy - r * .42, r / 150, mood, t);
  c.restore();
}
function lint(x, y, r, col, t, o = {}) {
  c.save(); c.translate(x, y + Math.sin(t * 2.4 + (o.i || 0)) * 3); const base = col || '#B9BCC8';
  for (const [px, py, k] of [[0, 0, 1], [.62, -.25, .62], [-.6, .12, .66], [.2, .62, .55], [-.2, -.6, .5], [.7, .4, .45]]) circ(px * r, py * r, r * k, base, Math.max(3, r * .07), 'rgba(27,30,46,.75)');
  circ(-r * .2, -r * .25, r * .22, 'rgba(255,255,255,.6)'); c.restore();
}
// fibre buddy: a little wavy thread-ball with a face
function fibre(x, y, s, mood, t, rot = 0, col = FIB) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rr(-70, -28, 140, 56, 28, col, 7); stroke([[-48, -10], [-24, 6], [0, -10], [24, 6], [48, -10]], 4, 'rgba(255,255,255,.55)');
  X.faceOn(0, -2, .42, mood, t); c.restore();
}
function shirt(x, y, w, h, t, o = {}) { c.save(); rr(x, y, w, h, 34, '#4F6BE0', 8); for (let i = 0; i < 9; i++) stroke([[x + 40 + i * (w - 80) / 8, y + 22], [x + 40 + i * (w - 80) / 8, y + h - 22]], 4, 'rgba(255,255,255,.25)'); c.restore() }
const P = (i, k) => L[i].ph[k][0], E = (i, k) => L[i].ph[k][1];
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .008, 540, 1000);
  X.headline(['Navel fluff:', '*where from?*'], W, 290, t, -.4, 'dark', 108);
  belly(540, 1050, 340, t < 3.2 ? 'curious' : 'shock', t, { hair: pr(t, 2.7, 3.5) * .0 });
  const [nx, ny] = NAV(540, 1050, 340);
  for (let i = 0; i < 4; i++) { const u = clamp((t - (.5 + i * 1.0)) / 1.6); if (u > 0 && u < 1) lint(nx + (i - 1.5) * 90 * u, ny - 60 - u * 520, 40 + 26 * Math.sin(u * 3), '#B9BCC8', t, { i }) }
  if (t > 2.7) for (let i = 0; i < 3; i++) X.label('?', 200 + i * 340, 760 + (i % 2) * 120, 'dark', { align: 'center', size: 120, color: PAL.amber, a: pr(t, 2.7 + i * .2, 3.1 + i * .2) });
  c.restore();
}
function sNot(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['It is not *dirt*'], W, 300, t, t0, 'cream', 112);
  const sw = pr(t, P(1, 2), P(1, 2) + .8);
  belly(540, 1070, 330, t < P(1, 2) ? 'flat' : 'happy', t, { hair: 1 });
  X.label('DIRT?', 540, 590, 'cream', { align: 'center', size: 80, color: PAL.coral, a: pr(t, t0, t0 + .3) }); if (t > t0 + .35) stroke([[380, 590], [700, 590]], 14, PAL.coral);
  X.stamp('NOPE!', 840, 700, { u: pr(t, P(1, 0) + .1, P(1, 0) + .5), rot: 8, size: 76, color: 'coral', mode: 'cream' });
  if (sw > 0) X.leader(700, 960, 860, 1440, 'ONE SCIENTIST\'S IDEA: SELF-CLEANING', 'cream', { u: sw, size: 28, side: 'left' });
  c.restore();
}
function sMade(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tag('PART #1 · WHAT IS IT?', 70, 190, 'dark', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['What is *fluff?*'], W, 340, t, t0 + .1, 'dark', 112);
  lint(540, 1010, 190 + 12 * Math.sin(t * 3), '#B9BCC8', t);
  X.leader(420, 920, 130, 760, 'CLOTHING FIBRES', 'dark', { u: pr(t, P(2, 3), P(2, 3) + .6), size: 32, fill: '#4F6BE0' });
  X.leader(620, 1000, 880, 1250, 'OLD SKIN', 'dark', { u: pr(t, P(2, 4) - .1, P(2, 4) + .5), size: 32 });
  X.leader(500, 1150, 200, 1340, 'DUST', 'dark', { u: pr(t, P(2, 5) - .1, P(2, 5) + .5), size: 32, fill: '#6B7399' });
  c.restore();
}
function sSlide(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .26); c.save(); cam(1 + (t - t0) * .01, 540, 1000);
  X.headline(['*Whee!*'], W, 300, t, t0, 'cream', 150);
  shirt(60, 560, 960, 120, t); X.label('SHIRT', 120, 620, 'dark', { size: 44, color: '#F6EFDF' });
  belly(540, 1230, 330, t < P(3, 2) ? 'shock' : 'laugh' === 'x' ? 'happy' : 'happy', t, { hair: 1 });
  const [nx, ny] = NAV(540, 1230, 330);
  for (let i = 0; i < 5; i++) { const u = clamp((t - (t0 + .15 + i * .75)) / 1.1); if (u > 0 && u < 1) { const x = lerp(160 + i * 170, nx, sm(u)), y = lerp(690, ny - 10, u * u) - Math.sin(u * Math.PI) * 40; fibre(x, y, .9, u < .6 ? 'shock' : 'happy', t, lerp(-.5, 1.2, u), i % 2 ? '#8CA3F5' : FIB) } }
  c.restore();
}
function sRub(t) {
  const t0 = T[4]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); X.tag('PART #2 · THE HAIRS', 70, 190, 'cream', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['Hairs *push*'], W, 340, t, t0 + .05, 'cream', 130);
  belly(540, 1180, 330, 'happy', t, { hair: pr(t, t0 + .1, t0 + .7) });
  const rub = Math.sin((t - t0) * 6) * 26 * pr(t, P(4, 2), P(4, 2) + .4);
  shirt(60 + rub, 560, 960, 110, t);
  const [nx, ny] = NAV(540, 1180, 330);
  if (t > P(4, 2)) for (let i = 0; i < 6; i++) { const u = (((t - P(4, 2)) * .55) + i / 6) % 1; fibre(lerp(140 + i * 160, nx, sm(u)), lerp(700, ny - 10, u), .8, 'happy', t, lerp(0, 1.1, u)) }
  if (t > P(4, 1)) X.leader(300, 1000, 120, 800, 'TINY BELLY HAIRS', 'cream', { u: pr(t, P(4, 1), P(4, 1) + .6), size: 30 });
  c.restore();
}
function sFunnel(t) {
  const t0 = T[5]; X.board(W, H, 'dark', t); X.tint(W, H, '#3A2A6A', .18); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['A *funnel!*'], W, 290, t, t0 + .1, 'dark', 130);
  X.bubble('2009', 900, 560, { u: pr(t, t0, t0 + .4), color: 'amber', r: 96 });
  const cx = 540, cy = 1060; circ(cx, cy, 380, SKIN, 10);
  c.save(); c.lineCap = 'round'; c.strokeStyle = HAIR; c.lineWidth = 8;
  for (let rI = 0; rI < 5; rI++) { const rad = 330 - rI * 62, n = 22 - rI * 3; for (let k = 0; k < n; k++) { const a = k / n * 6.2832 + rI * .4, x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a) * 34, y - Math.sin(a) * 34); c.stroke() } }
  c.restore(); c.beginPath(); c.ellipse(cx, cy, 52, 38, 0, 0, 7); c.fillStyle = '#8F5A3A'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  if (t > P(5, 2) - .3) for (let i = 0; i < 6; i++) { const u = (((t - P(5, 2) + .3) * .5) + i / 6) % 1; const a = i * 1.05 + u * 3.2, rad = lerp(340, 20, u * u); fibre(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, .6, 'happy', t, a + 1.6) }
  c.restore();
}
function sMore(t) {
  const t0 = T[6]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); X.tag('PART #3 · WHO GETS MORE?', 70, 190, 'cream', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['More hair', '*= more fluff*'], W, 330, t, t0 + .1, 'cream', 104);
  const g = sm(pr(t, P(6, 1), P(6, 3)));
  belly(290, 1060, 215, 'happy', t, { hair: 1, i: 1 }); belly(790, 1060, 215, 'flat', t, { hair: 0, i: 2 });
  lint(290 + 5, NAV(290, 1060, 215)[1] - 8, lerp(10, 62, g), '#B9BCC8', t); lint(790, NAV(790, 1060, 215)[1] - 8, lerp(6, 16, g), '#B9BCC8', t, { i: 3 });
  X.label('HAIRY', 290, 1340, 'cream', { align: 'center', size: 44 }); X.label('SMOOTH', 790, 1340, 'cream', { align: 'center', size: 44 });
  X.bar(120, 1390, 340, 40, lerp(0, .9, g), 'cream', { color: PAL.amber }); X.bar(620, 1390, 340, 40, lerp(0, .22, g), 'cream', { color: PAL.amber });
  c.restore();
}
function sJob(t) {
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .26); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['Hair *gone?*'], W, 300, t, t0, 'cream', 130);
  belly(540, 930, 270, t < P(7, 4) ? 'flat' : 'shock', t, { hair: 1 - sm(pr(t, t0 + .2, P(7, 2))) });
  const sad = t > P(7, 4) ? 'sad' : 'shock';
  fibre(540, 1340, 3.4, t < P(7, 4) ? 'shock' : 'sad', t, Math.sin(t * 2) * .06);
  if (t > P(7, 5)) { rr(320, 1150, 440, 80, 14, '#FFFBF1', 6); X.label('NEED A JOB!', 540, 1192, 'cream', { align: 'center', size: 44, color: PAL.coral, a: pr(t, P(7, 5), P(7, 5) + .3) }) }
  c.restore();
}
function sColour(t) {
  const t0 = T[8]; X.board(W, H, 'dark', t); X.tint(W, H, 'sky', .1); c.save(); cam(1 + (t - t0) * .008, 540, 1000);
  X.headline(['The *colour?*'], W, 300, t, t0, 'dark', 120);
  const b = sm(pr(t, P(8, 3), P(8, 3) + .5)); const col = b > 0 ? `rgb(${Math.round(lerp(185, 80, b))},${Math.round(lerp(188, 120, b))},${Math.round(lerp(200, 230, b))})` : '#B9BCC8';
  lint(470, 1050, 200, col, t);
  if (t > P(8, 4) - .3) { const u = pr(t, P(8, 4) - .3, P(8, 4) + .3); c.save(); c.globalAlpha = u; c.translate(860, 1250); c.rotate(.12); rr(-110, -150, 220, 300, 24, '#3A5BB5', 8, INK); for (let k = 0; k < 8; k++) { stroke([[-90, -120 + k * 6 * 0 + 0], [-90, -120]], 1, 'rgba(0,0,0,0)') } stroke([[-110, -90], [110, -90]], 5, '#F5B63A'); rr(-70, -70, 140, 110, 12, null, 4, '#F5B63A'); c.restore() }
  X.leader(860, 1130, 520, 1360, 'JEANS DYE? LEADING THEORY', 'dark', { u: pr(t, P(8, 4), P(8, 4) + .7), size: 28, side: 'left' });
  c.restore();
}
function sPay(t) {
  const t0 = T[9]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .28); c.save(); cam(1 + (t - t0) * .006, 540, 1000);
  X.headline(['Not dirt.', '*A trap!*'], W, 290, t, t0, 'cream', 124);
  belly(540, 930, 270, t < P(9, 3) ? 'proud' : 'happy', t, { hair: 1 }); lint(540, NAV(540, 930, 270)[1] - 6, 46, '#B9BCC8', t);
  X.stamp('GENIUS!', 860, 640, { u: pr(t, P(9, 3), P(9, 3) + .4), rot: 8, size: 72, color: 'mint', mode: 'cream' });
  X.checkRows([{ kind: 'ok', text: 'Harmless' }, { kind: 'bad', text: "Don't dig with a nail" }], 100, 1230, 880, t, P(9, 4) - .1, 'cream', { h: 104 });
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], sNot, 'cream'], [T[2], sMade, 'dark'], [T[3], sSlide, 'cream'], [T[4], sRub, 'cream'], [T[5], sFunnel, 'dark'], [T[6], sMore, 'cream'], [T[7], sJob, 'cream'], [T[8], sColour, 'dark'], [T[9], sPay, 'cream']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
