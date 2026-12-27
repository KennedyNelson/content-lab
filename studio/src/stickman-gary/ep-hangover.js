// 2026-12-27 Professor Kaalu EVERYDAY MYSTERY (Hindi voice + English captions): why a hangover is not just dehydration.
// Character-free: personified Liver 'Jigar' (Yash) + narrator (Vikram). Facts/sources: episodes/2026-12-27-hangover/script.json
import { W, H, INK, bind, setBoil } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const T = META.lines.map(l => l.start), E = META.lines.map(l => l.end);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 10; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function zoom(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
// ---------- world pieces ----------
function nye(t) { c.save(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1230'); g.addColorStop(1, '#241A4A'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 12; i++) { const x = 60 + i * 86, y = 640 + Math.sin(i * 1.1) * 26, on = (Math.floor(t * 1.1 + i) % 3) !== 0; circ(x, y, 13, on ? ['#F5B63A', '#E8553D', '#2FA37A', '#8FA3F0'][i % 4] : 'rgba(246,239,223,.25)') }
  c.strokeStyle = 'rgba(246,239,223,.22)'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i < 12; i++) { const x = 60 + i * 86, y = 640 + Math.sin(i * 1.1) * 26; i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke();
  for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = ((t * (60 + (i % 5) * 18) + i * 173) % (H + 100)) - 50; c.save(); c.translate(x + Math.sin(t + i) * 14, y); c.rotate(t * .8 + i); c.fillStyle = ['#F5B63A', '#E8553D', '#8FA3F0', '#2FA37A', '#F2A7B5'][i % 5]; c.globalAlpha = .75; c.fillRect(-7, -4, 14, 8); c.restore() }
  c.restore() }
function glass(x, y, s = 1, col = '#F5B63A', lvl = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-72, -210); c.lineTo(72, -210); c.lineTo(56, 0); c.lineTo(-56, 0); c.closePath(); c.fillStyle = 'rgba(220,235,255,.22)'; c.fill();
  if (lvl > 0) { const h = 180 * lvl; c.beginPath(); c.moveTo(-72 + (210 - h) * .076, -h); c.lineTo(72 - (210 - h) * .076, -h); c.lineTo(56, -4); c.lineTo(-56, -4); c.closePath(); c.fillStyle = col; c.globalAlpha = .9; c.fill(); c.globalAlpha = 1 }
  c.beginPath(); c.moveTo(-72, -210); c.lineTo(72, -210); c.lineTo(56, 0); c.lineTo(-56, 0); c.closePath(); c.lineWidth = 8; c.strokeStyle = PAL.cream; c.stroke(); c.restore() }
function liver(x, y, s, mood, t, o = {}) { const tired = o.tired || 0; y += Math.sin(t * 2.2) * 7 * (1 - tired * .6); c.save(); c.translate(x, y); c.rotate(-.08 + tired * .1 * Math.sin(t * 1.5)); c.scale(s, s);
  c.beginPath(); c.moveTo(-190, 20); c.bezierCurveTo(-200, -120, -40, -150, 90, -110); c.bezierCurveTo(200, -80, 230, 40, 160, 100); c.bezierCurveTo(60, 170, -150, 170, -190, 20); c.closePath(); c.fillStyle = '#A8443A'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.ellipse(-70, -70, 70, 26, -.3, 0, 7); c.fillStyle = 'rgba(255,255,255,.22)'; c.fill();
  c.beginPath(); c.moveTo(-130, -112); c.bezierCurveTo(-110, -230, 60, -240, 90, -118); c.closePath(); c.fillStyle = '#F5B63A'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); rr(-150, -128, 270, 28, 12, '#C98A12', 8); // hard hat
  if (tired > 0) { c.globalAlpha = tired; circ(190, -30, 14, '#8FC8F5'); circ(210, 20, 10, '#8FC8F5'); c.globalAlpha = 1 }
  c.restore(); X.faceOn(x, y + 10 * s, 1.3 * s, mood, t, { ink: INK }) }
function bell(x, y, s, t, ring = 1) { c.save(); c.translate(x, y - 120 * s); c.rotate(Math.sin(t * 14) * .13 * ring); c.translate(0, 120 * s); c.scale(s, s);
  c.beginPath(); c.moveTo(-110, 60); c.bezierCurveTo(-110, -110, -60, -140, 0, -140); c.bezierCurveTo(60, -140, 110, -110, 110, 60); c.closePath(); c.fillStyle = PAL.amber; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); rr(-130, 52, 260, 30, 14, PAL.amber, 9); circ(0, 100, 24 + Math.sin(t * 14) * 4, PAL.amber, 8); circ(0, -150, 14, PAL.amber, 8); c.restore();
  for (let i = 0; i < 3; i++) { const u = ((t * 1.6 + i / 3) % 1); c.save(); c.globalAlpha = (1 - u) * .8 * ring; c.strokeStyle = PAL.coral; c.lineWidth = 8; c.beginPath(); c.arc(x, y - 20 * s, 150 * s + u * 90, -2.4, -.74); c.stroke(); c.beginPath(); c.arc(x, y - 20 * s, 150 * s + u * 90, Math.PI + .74 - 2 * Math.PI + Math.PI, Math.PI + 2.4 - 2 * Math.PI + Math.PI); c.stroke(); c.restore() } }
function headIcon(x, y, s, t, pain = 1) { c.save(); c.translate(x, y); c.scale(s, s); circ(0, 0, 110, '#F2C79A', 9); circ(-38, -10, 9, INK); circ(38, -10, 9, INK); c.lineWidth = 9; c.strokeStyle = INK; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 50); c.quadraticCurveTo(0, 20, 40, 50); c.stroke(); c.beginPath(); c.moveTo(-70, -50); c.lineTo(-20, -38); c.moveTo(70, -50); c.lineTo(20, -38); c.stroke();
  for (let i = 0; i < 4; i++) { const a = -2.6 + i * .5, p = (Math.sin(t * 12 + i) + 1) * 8 * pain; c.strokeStyle = PAL.coral; c.lineWidth = 9; c.beginPath(); c.moveTo(Math.cos(a) * (130 + p), Math.sin(a) * (130 + p)); c.lineTo(Math.cos(a) * (175 + p), Math.sin(a) * (175 + p)); c.stroke() } c.restore() }
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  nye(t); c.save(); zoom(1 + t * .007, 540, 1100); rr(-40, 1300, W + 80, 700, 30, '#2A1F4E', 8, INK);
  const k = pr(t, .3, 1.6), cl = outCubic(k); glass(lerp(220, 440, cl), 1290 - 40 * Math.sin(cl * Math.PI), 1.7); glass(lerp(860, 640, cl), 1290 - 40 * Math.sin(cl * Math.PI), 1.7, '#E8553D');
  c.restore(); X.tint(W, H, 'warm', .06); hud(t, 'dark', '', ''); head_(t < 3.45 ? ['NEW YEAR', '*HANGOVER*?!'] : ['IT\'S *NOT*', 'JUST THIRST'], t, t < 3.45 ? -.7 : 3.45, 'dark', 124, 390);
}
function sReframe(t) {
  const t0 = T[1]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .12); c.save(); zoom(1 + (t - t0) * .01, 540, 1050);
  circ(540, 820, 100, 'rgba(246,239,223,.06)', 9, PAL.cream); rr(390, 930, 300, 440, 80, 'rgba(246,239,223,.06)', 9, PAL.cream);
  const k = pr(t, t0 + .5, t0 + 1.5); for (let i = 0; i < 14; i++) { const a = t * (.9 + i * .05) + i * 1.7, x = 540 + Math.sin(a * 1.3 + i) * 105 * k, y = 1150 + Math.cos(a) * 170 * k; circ(x, y, 15, i % 2 ? PAL.blue : PAL.coral) }
  txt('ONE NIGHT OF DRINKING', 540, 1470, 40, PAL.cream, { a: pr(t, t0 + 1.2, t0 + 1.8), font: FONT.body, w: 800 });
  c.restore(); hud(t, 'dark', 'INSIDE YOU', ''); head_(t < t0 + 2.5 ? ['THE REAL ACTION', 'IS *INSIDE*'] : ['A WHOLE NIGHT\'S', '*WAR*'], t, t < t0 + 2.5 ? t0 : t0 + 2.5, 'dark', 104, 370);
}
function sLiver(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .012, 540, 1050);
  const tired = pr(t, t0 + 3.6, t0 + 4.8); liver(620, 1060, 1.5, t < t0 + 3.6 ? 'proud' : 'sad', t, { tired });
  for (let i = 0; i < 4; i++) { const u = ((t - t0) * .3 + i * .25) % 1; if (u < .75) { c.save(); c.globalAlpha = Math.min(1, (.75 - u) * 4); glass(lerp(-40, 330, u / .75), 1330, .55); c.restore() } }
  c.restore(); hud(t, 'dark', 'THE WORKER', ''); head_(['MEET *JIGAR*,', 'YOUR LIVER'], t, t0, 'dark', 108, 380);
}
function sWater(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  glass(300, 1120, 1.5, '#5AA9F0'); txt('WATER', 300, 1210, 46, PAL.ink, { font: FONT.body, w: 900 }); headIcon(780, 960, 1.15, t); txt('HANGOVER', 780, 1210, 46, PAL.ink, { font: FONT.body, w: 900 });
  c.restore(); hud(t, 'cream', 'MYTH #1', 'NIAAA · SCIENCE FOCUS'); head_(['*WATER* CURES', 'IT?'], t, t0, 'cream', 108, 370);
  X.checkRows([{ text: 'Thirst: fixed', kind: 'ok' }], 80, 1330, 920, t, t0 + 2.4, 'cream', { h: 110 }); X.checkRows([{ text: 'Hangover: still there', kind: 'bad' }], 80, 1460, 920, t, t0 + 3.6, 'cream', { h: 110 });
  X.stamp('NOPE!', 800, 740, { u: pr(t, t0 + 3.5, t0 + 3.9), color: 'coral', size: 96, rot: 9, mode: 'cream' });
}
function sInflam(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .14); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  bell(540, 900, 1.5, t, pr(t, t0 + 2.3, t0 + 3.0)); const rows = [['IL-6', .86], ['TNF-α', .72], ['CRP', .92]];
  rows.forEach(([n, f], i) => { const y = 1190 + i * 92, u = pr(t, t0 + 3.4 + i * .5, t0 + 4.4 + i * .5); txt(n, 150, y, 40, PAL.cream, { align: 'left', font: FONT.body, w: 900, a: Math.min(1, u * 3) }); X.bar(310, y - 26, 640, 52, f * outCubic(u), 'dark', { color: PAL.coral }) });
  txt('SEVERITY TRACKS THESE MARKERS', 540, 1500, 38, PAL.cream, { a: pr(t, t0 + 5.2, t0 + 5.8), font: FONT.body, w: 800 });
  c.restore(); hud(t, 'dark', 'CAUSE #1', 'VAN DE LOO ET AL. 2020 · NIAAA'); head_(['*INFLAMMATION*', 'ON ALERT'], t, t0, 'dark', 108, 370);
}
function sAlarm(t) {
  const t0 = T[5]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .16); c.save(); zoom(1 + (t - t0) * .012, 540, 1050);
  liver(420, 1100, 1.4, 'shock', t, { tired: .2 }); bell(800, 920, 1.0, t, 1);
  const q = ['HEAD', 'GUT', 'ALL'], at = [t0 + 1.2, t0 + 2.0, t0 + 2.7]; q.forEach((s, i) => { const u = pr(t, at[i], at[i] + .3); if (u > 0) { c.save(); c.globalAlpha = u; txt(s, 220 + i * 300, 1440, 54, PAL.coral, { stroke: '#0F1322', sw: 12 }); c.restore() } });
  c.restore(); hud(t, 'dark', 'ALL SYSTEMS', ''); head_(['EVERYTHING', '*ACHES*'], t, t0, 'dark', 112, 380);
}
function sSleep(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .16); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  c.save(); c.translate(850, 800); circ(0, 0, 70, '#F6EFDF'); circ(26, -16, 62, '#171C3A'); c.restore();
  const u1 = pr(t, t0 + .6, t0 + 2.2), u2 = pr(t, t0 + 2.2, t0 + 4.4); txt('NORMAL SLEEP', 150, 1010, 38, PAL.cream, { align: 'left', font: FONT.body, w: 900 }); txt('AFTER ALCOHOL', 150, 1290, 38, PAL.cream, { align: 'left', font: FONT.body, w: 900, a: Math.min(1, u2 * 4) });
  c.strokeStyle = PAL.mint; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60 * u1; i++) { const f = i / 60, x = 150 + f * 780, y = 1100 + Math.sin(f * 7) * 38; i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke();
  c.strokeStyle = PAL.coral; for (let s = 0; s < 6; s++) { const a = s / 6, b = a + .1; if (u2 * 1 < a) continue; c.beginPath(); for (let i = 0; i <= 12; i++) { const f = a + (Math.min(b, u2) - a) * i / 12, x = 150 + f * 780, y = 1380 + Math.sin(f * 22) * (28 + (s % 3) * 12); i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke() }
  c.restore(); hud(t, 'dark', 'CAUSE #2', 'NIAAA'); head_(['*BROKEN*', 'SLEEP'], t, t0, 'dark', 118, 380);
}
function sPeak(t) {
  const t0 = T[7]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .008, 540, 1050);
  const x0 = 140, x1 = 940, yb = 1500, yt = 960; c.strokeStyle = 'rgba(246,239,223,.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, yt - 20); c.lineTo(x0, yb); c.lineTo(x1 + 20, yb); c.stroke();
  const u = pr(t, t0 + 1.0, t0 + 5.2), A = f => f < .25 ? sm(f / .25) : Math.max(0, 1 - (f - .25) / .37), B = f => Math.exp(-(((f - .62) / .2) ** 2));
  const curve = (fn, col) => { c.strokeStyle = col; c.lineWidth = 14; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 80 * u; i++) { const f = i / 80, x = x0 + f * (x1 - x0), y = yb - fn(f) * (yb - yt - 40); i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke() }; curve(A, PAL.coral); curve(B, PAL.blue);
  txt('ALCOHOL IN BLOOD', 160, 905, 36, PAL.coral, { align: 'left', font: FONT.body, w: 900 }); txt('HANGOVER', 650, 905, 36, '#8FA3F0', { align: 'left', font: FONT.body, w: 900 });
  const m = pr(t, t0 + 4.4, t0 + 5.2); if (m > 0) { c.save(); c.globalAlpha = m; c.setLineDash([14, 12]); c.strokeStyle = PAL.amber; c.lineWidth = 6; const mx = x0 + .62 * (x1 - x0); c.beginPath(); c.moveTo(mx, yt); c.lineTo(mx, yb); c.stroke(); c.setLineDash([]); c.restore(); txt('≈ 0', mx, 1550, 80, PAL.amber, { stroke: '#0F1322', sw: 12, a: m }) }
  txt('ILLUSTRATION, NOT MEASURED DATA', 540, 1615, 28, PAL.cream, { a: .55, font: FONT.mono || FONT.body, w: 700 });
  c.restore(); hud(t, 'dark', 'THE TWIST', 'NIAAA 2021'); head_(['HANGOVER PEAKS', 'AT *ZERO*'], t, t0, 'dark', 100, 370);
}
function sFix(t) {
  const t0 = T[8]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22);
  hud(t, 'cream', 'THE FIX', 'NIAAA · SCIENCE FOCUS'); head_(['NO *MAGIC*', 'CURE'], t, t0, 'cream', 118, 370);
  X.checkRows([{ text: 'No proven cure: time', kind: 'warn' }], 80, 700, 920, t, t0 + .5, 'cream', { h: 130 }); X.checkRows([{ text: 'Water, sleep, light food', kind: 'ok' }], 80, 860, 920, t, t0 + 1.9, 'cream', { h: 130 }); X.checkRows([{ text: 'Best defence: drink less', kind: 'ok' }], 80, 1020, 920, t, t0 + 3.3, 'cream', { h: 130 });
  glass(540, 1560, 1.1, '#5AA9F0');
}
function sEnd(t) {
  const t0 = T[9]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  hud(t, 'dark', 'THE VERDICT', ''); head_(['LAST NIGHT\'S', '*BILL*'], t, t0, 'dark', 112, 380);
  const k = outBack(pr(t, t0 + .4, t0 + 1.0)); c.save(); c.translate(540, 1080); c.scale(k, k); c.rotate(-.03); rr(-330, -300, 660, 640, 26, '#F6EFDF', 8); c.beginPath(); for (let i = 0; i <= 11; i++) { c.lineTo(-330 + i * 60, 340 + (i % 2 ? 30 : 0)) } c.lineTo(330, 340); c.lineTo(-330, 340); c.fillStyle = '#F6EFDF'; c.fill();
  txt('THE MORNING AFTER', 0, -240, 44, PAL.ink, { font: FONT.body, w: 900 }); const it = [['HEADACHE', 'x1', 1.2], ['FIRE ALARM', 'x1', 2.4], ['BROKEN SLEEP', 'x1', 3.2]]; it.forEach(([a, b, at], i) => { const u = pr(t, t0 + at, t0 + at + .3); c.save(); c.globalAlpha = u; txt(a, -280, -120 + i * 100, 44, PAL.ink, { align: 'left', font: FONT.body, w: 800 }); txt(b, 280, -120 + i * 100, 44, PAL.ink, { align: 'right', font: FONT.body, w: 800 }); c.restore() });
  c.lineWidth = 6; c.strokeStyle = PAL.ink; c.beginPath(); c.moveTo(-290, 170); c.lineTo(290, 170); c.stroke(); txt('TOTAL', -280, 240, 46, PAL.ink, { align: 'left', font: FONT.body, w: 900, a: pr(t, t0 + 3.6, t0 + 4) }); txt('1 HANGOVER', 280, 240, 46, PAL.ink, { align: 'right', font: FONT.body, w: 900, a: pr(t, t0 + 3.6, t0 + 4) }); c.restore();
  c.restore(); X.stamp('PAID', 740, 1215, { u: pr(t, t0 + 4.1, t0 + 4.5), color: 'coral', size: 84, rot: -10, mode: 'dark' });
}
const SC = [sHook, sReframe, sLiver, sWater, sInflam, sAlarm, sSleep, sPeak, sFix, sEnd];
const ST = [0, ...T.slice(1).map(v => v - .06)];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  c.save(); c.translate(Math.sin(t * 1.3) * 3, Math.sin(t * 1.9) * 3); zoom(1 + .01 * Math.sin(t * 1.7), 540, 1000); SC[i](t); c.restore();
  X.caption(CAPS, t, /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,~]*)[!?.,:…"']*$/, W, 1700);
  c.restore();
}
