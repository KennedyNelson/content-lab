// 2026-12-29 Professor Kaalu EVERYDAY MYSTERY (Hindi voice + English captions): why you wake up just before your alarm.
// Character-free: personified Alarm Clock (Naksh) + narrator (Aarav). Facts/sources: episodes/2026-12-29-alarm/script.json
import { W, H, INK, bind, setBoil } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 10; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function zoom(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const line = (x1, y1, x2, y2, w, col) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke() };
// ---------- world pieces ----------
function night(t, dawn = 0) { c.save(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, dawn > 0 ? '#2B2F63' : '#0C1030'); g.addColorStop(1, dawn > 0 ? '#E8A06B' : '#1E1B45'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 22; i++) { const x = (i * 163) % W, y = 80 + (i * 211) % 700; c.globalAlpha = (.25 + .45 * Math.abs(Math.sin(t * .8 + i))) * (1 - dawn * .8); circ(x, y, 3 + (i % 3), '#F6EFDF') } c.globalAlpha = 1;
  if (dawn < 1) { const my = lerp(640, 950, dawn); const mx = lerp(860, 600, dawn); circ(mx, my, 78, '#F6EFDF'); circ(mx + 30, my - 18, 70, (() => { const f = clamp(my / H), a = dawn > 0 ? [0x2B, 0x2F, 0x63] : [0x0C, 0x10, 0x30], b = dawn > 0 ? [0xE8, 0xA0, 0x6B] : [0x1E, 0x1B, 0x45]; return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',') + ')' })()) }
  if (dawn > 0) { const sy = lerp(950, 640, dawn); c.save(); c.globalAlpha = .9; circ(200, sy, 120, '#FFD27A'); c.restore() }
  c.restore() }
function bed(x, y, s, t, awake = false) { c.save(); c.translate(x, y); c.scale(s, s); rr(-420, 40, 840, 150, 24, '#5B3F8F', 8); rr(-420, 150, 840, 40, 12, '#3B2A63', 8); rr(-400, -30, 250, 90, 40, '#F6EFDF', 8); // pillow
  const bob = awake ? 0 : Math.sin(t * 1.6) * 5; circ(-280, -50 + bob, 74, '#C98D5E', 8); // head
  if (awake) { circ(-302, -62, 9, INK); circ(-258, -62, 9, INK); line(-300, -22, -262, -22, 7, INK) } else { line(-318, -58, -290, -58, 7, INK); line(-270, -58, -242, -58, 7, INK) }
  c.beginPath(); c.moveTo(-210, 40); c.bezierCurveTo(-200, -60 + bob, 200, -60 - bob, 400, 30); c.lineTo(400, 180); c.lineTo(-210, 180); c.closePath(); c.fillStyle = '#7C5BC2'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  if (!awake) { for (let i = 0; i < 3; i++) { const u = ((t * .5 + i / 3) % 1); txt('Z', -150 + i * 40 + u * 60, -170 - u * 140, 56 + i * 14, '#F6EFDF', { a: 1 - u }) } } c.restore() }
function clock(x, y, s, t, o = {}) { // personified alarm clock; o.min = minute-hand turns, o.mood, o.ring
  const ring = o.ring || 0; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 30) * .05 * ring); c.scale(s, s);
  line(-95, 130, -125, 190, 18, INK); line(95, 130, 125, 190, 18, INK);
  circ(-95, -135, 52, PAL.amber, 8); circ(95, -135, 52, PAL.amber, 8); line(0, -170, 0, -200, 12, INK);
  circ(0, 0, 160, '#F6EFDF', 10); circ(0, 0, 130, '#FFFBF1', 5);
  if (!o.noHands) { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(Math.sin(a) * 112, -Math.cos(a) * 112, Math.sin(a) * 124, -Math.cos(a) * 124, 5, INK) }
    const m = o.min == null ? 0 : o.min; const ma = m * Math.PI * 2, ha = (o.hour == null ? 6 : o.hour) / 12 * Math.PI * 2; line(0, 0, Math.sin(ha) * 62, -Math.cos(ha) * 62, 12, INK); line(0, 0, Math.sin(ma) * 100, -Math.cos(ma) * 100, 7, PAL.coral); circ(0, 0, 10, INK) }
  c.restore(); if (o.mood) X.faceOn(x, y + 20 * s, 1.5 * s, o.mood, t, { ink: INK }) }
function headBrain(x, y, s, t, glow = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-120, 200); c.bezierCurveTo(-190, 100, -190, -120, -40, -190); c.bezierCurveTo(100, -230, 210, -120, 190, 0); c.lineTo(250, 40); c.lineTo(190, 70); c.bezierCurveTo(190, 150, 120, 160, 100, 200); c.closePath(); c.fillStyle = '#C98D5E'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
  if (glow > 0) { c.save(); c.globalAlpha = .35 * glow * (.6 + .4 * Math.sin(t * 5)); circ(20, -50, 140, '#FFD27A'); c.restore() }
  c.beginPath(); c.moveTo(-60, -40); c.bezierCurveTo(-90, -120, 20, -150, 70, -110); c.bezierCurveTo(130, -80, 110, 0, 40, 10); c.bezierCurveTo(0, 40, -60, 30, -60, -40); c.fillStyle = '#F2A7B5'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.moveTo(-10, -100); c.bezierCurveTo(10, -60, -20, -40, 20, -10); c.moveTo(50, -100); c.bezierCurveTo(30, -60, 60, -40, 40, -10); c.lineWidth = 5; c.stroke(); c.restore() }
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
function dots(x0, y0, n, cols, gap, u, col, r = 18) { for (let i = 0; i < n; i++) { const a = clamp(u * n - i); if (a <= 0) continue; const x = x0 + (i % cols) * gap, y = y0 + Math.floor(i / cols) * gap; circ(x, y, r * outBack(a), col, 5, INK) } }
// curve chart: f(u) -> 0..1; axes x0..x1, base yb, top yt
function chart(x0, x1, yb, yt, fn, u, col, mode = 'dark') { c.save(); c.strokeStyle = mode === 'dark' ? 'rgba(246,239,223,.5)' : 'rgba(27,30,46,.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, yt - 10); c.lineTo(x0, yb); c.lineTo(x1 + 10, yb); c.stroke();
  c.strokeStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 80 * u; i++) { const f = i / 80, x = x0 + f * (x1 - x0), y = yb - fn(f) * (yb - yt); i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke(); c.restore() }
// ---------- scenes ----------
function sHook(t) { // 0..5.5
  night(t); c.save(); zoom(1 + t * .006, 540, 1100); bed(470, 1330, 1.15, t); rr(770, 1230, 300, 240, 18, '#3B2A63', 8);
  const pushY = 1020; clock(920, pushY, .8, t, { min: (t * .02) % 1 + .96, hour: 6, mood: null, noHands: false });
  c.restore(); X.tint(W, H, 'lavender', .05); hud(t, 'dark', '', '');
  head_(t < 3.45 ? ['WAKE UP', '*BEFORE* THE ALARM?!'] : ['IT HAPPENS', 'TO *EVERYONE*'], t, t < 3.45 ? -.7 : 3.45, 'dark', 108, 390);
  txt('5:59', 920, 760, 72, PAL.amber, { stroke: '#0F1322', sw: 12, a: pr(t, .6, 1.2) });
}
function sAlarm(t) { // l2 5.58
  const t0 = T[1]; night(t); c.save(); zoom(1 + (t - t0) * .01, 540, 1000); const ring = pr(t, t0 + 1.0, t0 + 1.4) * (1 - pr(t, t0 + 2.6, t0 + 3.0));
  clock(540, 1050, 1.7, t, { min: .99, hour: 6, mood: t < t0 + 2.4 ? 'shock' : 'sad', ring }); const k = outBack(pr(t, t0 + .5, t0 + 1.1)); c.save(); c.translate(540, 560); c.scale(k, k); rr(-330, -80, 660, 150, 40, '#F6EFDF', 8); c.beginPath(); c.moveTo(-40, 70); c.lineTo(0, 120); c.lineTo(30, 70); c.fillStyle = '#F6EFDF'; c.fill(); txt('I WAS ABOUT TO RING!', 0, -4, 54, INK, { font: FONT.body, w: 900 }); c.restore();
  c.restore(); hud(t, 'dark', 'MEET THE ALARM', ''); head_(['*MY* JOB!'], t, t0, 'dark', 104, 400);
}
function sReframe(t) { // l3 9.52
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .14); c.save(); zoom(1 + (t - t0) * .01, 540, 1060);
  headBrain(520, 1060, 1.5, t, pr(t, t0 + 1.6, t0 + 2.4)); const u = pr(t, t0 + 2.0, t0 + 3.0); clock(850, 760, .5 * outBack(u), t, { min: .99, hour: 6 });
  c.restore(); hud(t, 'dark', 'THE TRUTH', ''); head_(t < t0 + 2.0 ? ['NOT *LUCK*'] : ['IT IS *SCIENCE*'], t, t < t0 + 2.0 ? t0 : t0 + 2.0, 'dark', 124, 390);
}
function sClue1(t) { // l4 13.84
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); c.save(); zoom(1 + (t - t0) * .008, 540, 1050);
  dots(210, 900, 15, 5, 155, pr(t, t0 + 1.4, t0 + 3.4), '#9CC4F5', 40); X.bubble('15', 880, 870, { u: pr(t, t0 + 3.2, t0 + 3.7), color: 'amber', size: 96 });
  const u = pr(t, t0 + 3.6, t0 + 4.4); c.save(); c.translate(540, 1420); c.scale(outBack(u), outBack(u)); c.beginPath(); c.moveTo(0, -80); c.bezierCurveTo(70, 0, 70, 70, 0, 80); c.bezierCurveTo(-70, 70, -70, 0, 0, -80); c.fillStyle = PAL.coral; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore();
  txt('BLOOD TESTED ALL NIGHT', 540, 1545, 36, PAL.ink, { font: FONT.body, w: 900, a: u });
  c.restore(); hud(t, 'cream', 'CLUE #1', 'BORN ET AL. · NATURE 1999'); head_(['*15* SLEEPERS', 'ONE SCIENCE LAB'], t, t0, 'cream', 100, 400);
}
function sHormone(t) { // l5 19.58
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .008, 540, 1050);
  const x0 = 150, x1 = 930, yb = 1480, yt = 920; const fn = f => f < .5 ? .08 * f : sm((f - .5) / .38) * .92 + .04; chart(x0, x1, yb, yt, fn, pr(t, t0 + .8, t0 + 4.2), PAL.coral);
  const wx = x0 + .88 * (x1 - x0); c.save(); c.setLineDash([14, 12]); c.strokeStyle = PAL.amber; c.lineWidth = 6; c.globalAlpha = pr(t, t0 + .5, t0 + 1); c.beginPath(); c.moveTo(wx, yt - 40); c.lineTo(wx, yb); c.stroke(); c.restore(); txt('6 AM', wx, yt - 80, 50, PAL.amber, { stroke: '#0F1322', sw: 12, a: pr(t, t0 + .5, t0 + 1) });
  txt('ACTH (STRESS-AXIS HORMONE)', 150, 880, 34, PAL.coral, { align: 'left', font: FONT.body, w: 900, a: pr(t, t0 + 2.2, t0 + 2.8) });
  const lb = pr(t, t0 + 3.6, t0 + 4.4); if (lb > 0) { c.save(); c.globalAlpha = lb; line(x0 + .5 * (x1 - x0), 1560, wx, 1560, 8, PAL.amber); txt('≈ 1 HOUR BEFORE', (x0 + .5 * (x1 - x0) + wx) / 2, 1620, 44, PAL.amber, { stroke: '#0F1322', sw: 12 }); c.restore() }
  c.restore(); hud(t, 'dark', 'THE SIGNAL', 'BORN ET AL. 1999'); head_(['A *HORMONE*', 'CLIMBS EARLY'], t, t0, 'dark', 104, 390);
}
function sClue2(t) { // l6 25.46
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .2); c.save(); zoom(1 + (t - t0) * .008, 540, 1050);
  txt('TOLD: WAKE AT 6', 150, 850, 38, PAL.ink, { align: 'left', font: FONT.body, w: 900 }); chart(150, 930, 1130, 900, f => f < .5 ? .08 * f : sm((f - .5) / .4) * .9 + .04, pr(t, t0 + .6, t0 + 2.4), PAL.coral, 'cream');
  const a2 = pr(t, t0 + 3.2, t0 + 3.8); txt('TOLD: 9 AM, WOKEN AT 6', 150, 1260, 38, PAL.ink, { align: 'left', font: FONT.body, w: 900, a: a2 }); chart(150, 930, 1540, 1310, f => .06 + .02 * Math.sin(f * 9), pr(t, t0 + 3.6, t0 + 5.2), PAL.blue, 'cream');
  c.restore(); hud(t, 'cream', 'CLUE #2', 'NPR 2022 · BORN 1999'); head_(['SURPRISED?', '*NO* RISE'], t, t0, 'cream', 108, 380);
  X.stamp('NOPE!', 800, 1360, { u: pr(t, t0 + 4.9, t0 + 5.3), color: 'coral', size: 84, rot: 9, mode: 'cream' });
}
function sWow(t) { // l7 31.48
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .14); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  headBrain(300, 1000, 1.0, t, pr(t, t0 + .6, t0 + 1.4)); const st = ['EXPECT 6 AM', 'ACTH RISES', 'CORTISOL', 'YOU WAKE'];
  st.forEach((s, i) => { const u = pr(t, t0 + 1.4 + i * .8, t0 + 1.9 + i * .8), y = 880 + i * 150; if (u <= 0) return; c.save(); c.globalAlpha = u; c.translate(lerp(60, 0, outCubic(u)), 0); rr(560, y - 55, 440, 100, 22, i === 3 ? PAL.amber : PAL.nightCard || '#1B2040', 7, INK); txt(s, 780, y - 2, 40, i === 3 ? INK : PAL.cream, { font: FONT.body, w: 900 }); c.restore(); if (i < 3 && u > .5) { c.save(); c.globalAlpha = u; txt('▼', 780, y + 70, 30, PAL.amber); c.restore() } });
  c.restore(); hud(t, 'dark', 'THE TRICK', ''); head_(['EXPECTATION =', '*REAL ALARM*'], t, t0, 'dark', 104, 380);
  X.stamp('GENIUS!', 760, 700, { u: pr(t, t0 + 4.0, t0 + 4.4), color: 'mint', size: 88, rot: -8, mode: 'dark' });
}
function sJob(t) { // l8 36.67
  const t0 = T[7]; night(t, .1); c.save(); zoom(1 + (t - t0) * .01, 540, 1050); clock(540, 1100, 1.6, t, { min: .99, hour: 6, mood: t < t0 + 1.6 ? 'shock' : 'sad' });
  const u = outBack(pr(t, t0 + .5, t0 + 1.1)); c.save(); c.translate(540, 560); c.scale(u, u); rr(-300, -70, 600, 130, 36, '#F6EFDF', 8); txt('MY JOB?!', 0, -4, 64, INK, { font: FONT.body, w: 900 }); c.restore();
  const dr = pr(t, t0 + 1.8, t0 + 3.2); circ(760, lerp(860, 960, dr), 18, '#8FC8F5', 6); c.restore(); hud(t, 'dark', 'ALARM\'S CRISIS', ''); head_(['AM I *FIRED*?'], t, t0, 'dark', 104, 400);
}
function sHonest(t) { // l9 40.0
  const t0 = T[8]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .18); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  txt('A CROWD OF PEOPLE', 150, 760, 34, PAL.ink, { align: 'left', font: FONT.body, w: 900, a: pr(t, t0 + .3, t0 + .8) }); for (let i = 0; i < 60; i++) { const a = pr(t, t0 + .3 + i * .01, t0 + .6 + i * .01); if (a > 0) circ(160 + (i % 15) * 58, 830 + Math.floor(i / 15) * 58, 20, 'rgba(27,30,46,.18)') }
  const u = pr(t, t0 + 1.4, t0 + 2.2); txt('THIS STUDY', 150, 1130, 34, PAL.ink, { align: 'left', font: FONT.body, w: 900, a: u }); dots(165, 1200, 15, 15, 58, u, PAL.blue, 20);
  X.checkRows([{ text: 'Only 15 people', kind: 'warn' }], 80, 1340, 920, t, t0 + 2.4, 'cream', { h: 120 }); X.checkRows([{ text: 'Still a science mystery', kind: 'warn' }], 80, 1480, 920, t, t0 + 3.9, 'cream', { h: 120 });
  c.restore(); hud(t, 'cream', 'HONEST NOTE', 'NPR 2022'); head_(['*SMALL* STUDY'], t, t0, 'cream', 118, 400);
}
function sEnd(t) { // l10 45.83
  const t0 = T[9], d = sm(pr(t, t0, t0 + 5)); night(t, d); c.save(); zoom(1 + (t - t0) * .008, 540, 1100); bed(470, 1330, 1.15, t, t > t0 + 1.2); rr(770, 1230, 300, 240, 18, '#3B2A63', 8); clock(920, 1020, .8, t, { min: .99, hour: 6 });
  const sp = pr(t, t0 + 3.2, t0 + 4.2); if (sp > 0) { c.save(); c.globalAlpha = sp; txt('5:59 ✔', 920, 760, 66, PAL.amber, { stroke: '#0F1322', sw: 12 }); c.restore() }
  c.restore(); hud(t, 'dark', '', ''); head_(t < t0 + 3.0 ? ['YOUR BODY', '*HEARD* YOU'] : ['IT BEAT', 'THE *ALARM*'], t, t < t0 + 3.0 ? t0 : t0 + 3.0, 'dark', 112, 400);
}
const SC = [sHook, sAlarm, sReframe, sClue1, sHormone, sClue2, sWow, sJob, sHonest, sEnd];
const ST = [0, ...T.slice(1).map(v => v - .06)];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  c.save(); c.translate(Math.sin(t * 1.3) * 3, Math.sin(t * 1.9) * 3); zoom(1 + .01 * Math.sin(t * 1.7), 540, 1000); SC[i](t); c.restore();
  X.caption(CAPS, t, /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,~]*)[!?.,:…"']*$/, W, 1700);
  c.restore();
}
