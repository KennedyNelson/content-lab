// 2026-12-25 Professor Kaalu EVERYDAY MYSTERY (Hindi voice + English captions): why a big meal makes you sleepy (food coma).
// Character-free: personified brain Guard (Nikhil) + narrator (Aditya). Facts/sources: episodes/2026-12-25-foodcoma/script.json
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
function xmasRoom(t, oy = 0) { c.save(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A1030'); g.addColorStop(1, '#2B1A3C'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 14; i++) { const x = 40 + i * 78, y = 680 + Math.sin(i * 1.3) * 24 + oy * .2, on = (Math.floor(t * 1.2 + i) % 3) !== 0; circ(x, y, 13, on ? ['#F5B63A', '#E8553D', '#2FA37A', '#8FA3F0'][i % 4] : 'rgba(246,239,223,.25)') }
  c.strokeStyle = 'rgba(246,239,223,.25)'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i < 14; i++) { const x = 40 + i * 78, y = 680 + Math.sin(i * 1.3) * 24 + oy * .2; i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke(); c.restore() }
function table(y) { rr(-40, y, W + 80, 420, 30, '#7A3B2E', 8, INK); rr(-40, y, W + 80, 60, 20, '#9B4A3A', 6, INK) }
function plate(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 330, 90, 0, 0, 7); c.fillStyle = '#F6EFDF'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(0, -6, 250, 56, 0, 0, 7); c.strokeStyle = 'rgba(27,30,46,.25)'; c.lineWidth = 5; c.stroke(); c.restore() }
function drum(x, y, s = 1, rot = -.3) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(80, -22, 160, 44, 18, '#F6EFDF', 7); circ(250, -26, 20, '#F6EFDF', 7); circ(250, 26, 20, '#F6EFDF', 7); c.beginPath(); c.ellipse(0, 0, 130, 100, 0, 0, 7); c.fillStyle = '#C97A3C'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.ellipse(-30, -30, 60, 36, -.4, 0, 7); c.fillStyle = 'rgba(255,230,170,.55)'; c.fill(); c.restore() }
function riceBowl(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.arc(0, -20, 130, Math.PI, 0); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(-170, -10); c.quadraticCurveTo(0, 190, 170, -10); c.closePath(); c.fillStyle = '#E8553D'; c.fill(); c.stroke(); c.restore() }
function cake(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(-110, -70, 220, 120, 20, '#8B4A2B', 7); rr(-110, -70, 220, 36, 18, '#F6EFDF', 7); circ(0, -92, 20, '#E8553D', 6); c.restore() }
function brain(x, y, s, col = '#F2A7B5', a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-230, 20); c.bezierCurveTo(-300, -110, -150, -230, -40, -170); c.bezierCurveTo(40, -250, 220, -200, 230, -60); c.bezierCurveTo(300, 20, 240, 150, 120, 150); c.bezierCurveTo(60, 230, -120, 220, -150, 130); c.bezierCurveTo(-230, 150, -290, 90, -230, 20); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(-120, -90); c.quadraticCurveTo(-60, -30, -130, 30); c.moveTo(10, -170); c.quadraticCurveTo(50, -60, 0, 20); c.moveTo(130, -120); c.quadraticCurveTo(90, -40, 150, 40); c.stroke(); c.restore() }
function guard(x, y, s, mood, t, o = {}) { // personified brain guard: round face, blue cap, lantern
  const sl = o.sleepy || 0; y += Math.sin(t * 2.4) * 8 * (1 - sl * .6); c.save(); c.translate(x, y); c.rotate((o.rot || 0) + sl * .12 * Math.sin(t * 1.6)); c.scale(s, s);
  circ(150, 70, 36, '#FFE27A', 7); rr(135, 20, 30, 30, 6, '#C9A227', 6); c.save(); c.globalAlpha = .35 * (1 - sl); const g = c.createRadialGradient(150, 70, 10, 150, 70, 160); g.addColorStop(0, 'rgba(255,226,122,.9)'); g.addColorStop(1, 'rgba(255,226,122,0)'); c.fillStyle = g; c.fillRect(-20, -90, 340, 320); c.restore();
  circ(0, 0, 112, '#F2C79A', 8); c.beginPath(); c.moveTo(-122, -34); c.bezierCurveTo(-110, -150, 110, -150, 122, -34); c.closePath(); c.fillStyle = PAL.blue; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); rr(-140, -50, 280, 30, 14, '#1B2A70', 8); circ(0, -92, 18, PAL.amber, 5); c.restore();
  X.faceOn(x, y + 14 * s, 1.5 * s, mood, t, { ink: INK }) }
function zzz(x, y, t, a = 1) { for (let i = 0; i < 3; i++) { const u = ((t * .5 + i / 3) % 1); txt('Z', x + i * 46 + u * 30, y - u * 160 - i * 20, 70 + i * 22, PAL.cream, { a: a * Math.sin(u * Math.PI), stroke: INK, sw: 8 }) } }
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  xmasRoom(t); c.save(); zoom(1 + t * .008, 540, 1100); table(1280); c.save(); c.translate(540, 1240); c.scale(1.45, 1.45); c.translate(-540, -1240); plate(540, 1230); cake(540, 1128, .9); drum(400, 1165, .85); riceBowl(690, 1185, .85); c.restore();
  const yaw = pr(t, 3.4, 4.2); c.restore(); X.tint(W, H, 'warm', .08);
  hud(t, 'dark', '', ''); head_(t < 3.4 ? ['*TURKEY* MAKES', 'YOU SLEEPY?!'] : ['IT\'S *NOT*', 'THE TURKEY'], t, t < 3.4 ? -.7 : 3.4, 'dark', 118, 390);
}
function sReframe(t) {
  const t0 = T[1]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .12); c.save(); zoom(1 + (t - t0) * .01, 540, 1000);
  const u = outBack(pr(t, t0, t0 + .7)); brain(540, 1050, 1.6 * u); const k = pr(t, t0 + 2.4, t0 + 3.4); if (k > 0) { guard(560, 1060, .65 * outBack(k), 'happy', t, {}) }
  c.restore(); hud(t, 'dark', 'THE CULPRIT', ''); head_(t < t0 + 2.4 ? ['THE REAL *CULPRIT*', 'IS IN YOUR HEAD'] : ['A TINY *GUARD*'], t, t < t0 + 2.4 ? t0 : t0 + 2.4, 'dark', 100, 370);
}
function sGuard(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .012, 540, 1000);
  const slp = pr(t, 14.0, 15.2); const mood = t < 11.8 ? 'proud' : t < 14.0 ? 'angry' : 'sad'; guard(480, 1060, 1.6 + .03 * Math.sin(t * 5), mood, t, { sleepy: slp }); if (slp > 0) zzz(780, 880, t, slp);
  c.restore(); hud(t, 'dark', 'MEET', ''); head_(['YOUR BRAIN\'S', '*NIGHT GUARD*'], t, t0, 'dark', 112, 380);
}
function sMyth1(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .2); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  drum(330, 1000, .75); txt('TURKEY', 330, 1180, 60, PAL.ink, { font: FONT.body, w: 900 }); txt('OTHER MEAT', 760, 1180, 60, PAL.ink, { font: FONT.body, w: 900 });
  c.save(); c.translate(760, 1000); circ(0, 0, 90, '#E8B07A', 8); circ(-30, -20, 18, '#B5651D'); circ(26, 18, 22, '#B5651D'); c.restore();
  X.bar(130, 1260, 400, 54, pr(t, t0 + 1.4, t0 + 2.6) * .8, 'cream'); X.bar(570, 1260, 400, 54, pr(t, t0 + 1.8, t0 + 3.0) * .8, 'cream');
  txt('TRYPTOPHAN: ABOUT THE SAME', 540, 1400, 44, PAL.ink, { a: pr(t, t0 + 2.8, t0 + 3.4), font: FONT.body, w: 800 });
  c.restore(); hud(t, 'cream', 'MYTH #1', 'SCI AMERICAN · PBS'); head_(['IT\'S NOT THE *TURKEY*'], t, t0, 'cream', 104, 370);
  X.stamp('NOPE!', 800, 800, { u: pr(t, t0 + 2.6, t0 + 3.0), color: 'coral', size: 96, rot: 9, mode: 'cream' });
}
function sMyth2(t) {
  const t0 = T[4]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  brain(300, 1000, .9); c.save(); c.translate(790, 1030); c.beginPath(); c.ellipse(0, 0, 130, 170, .5, 0, 7); c.fillStyle = '#E8A58A'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore(); txt('GUT', 790, 1240, 50, PAL.ink, { font: FONT.body, w: 900 }); txt('BRAIN', 300, 1240, 50, PAL.ink, { font: FONT.body, w: 900 });
  const k = pr(t, t0 + 1.2, t0 + 3.4); for (let i = 0; i < 4; i++) { const u = clamp(k * 1.4 - i * .18); const x = lerp(400, 690, u), y = 960 - Math.sin(u * Math.PI) * 60; if (u > 0 && u < 1) { c.beginPath(); c.arc(x, y, 18, 0, 7); c.fillStyle = PAL.coral; c.fill() } }
  const f = pr(t, t0 + 3.2, t0 + 4.2); X.bar(130, 1380, 820, 54, 1, 'cream'); txt('BLOOD FLOW TO BRAIN: NO DROP', 540, 1470, 40, PAL.ink, { a: f, font: FONT.body, w: 800 });
  c.restore(); hud(t, 'cream', 'MYTH #2', 'CLEVELAND CLINIC · SLEEP FDN'); head_(['BLOOD LEAVES', 'THE *BRAIN*?'], t, t0, 'cream', 104, 370);
  X.stamp('NOPE!', 800, 760, { u: pr(t, t0 + 3.4, t0 + 3.8), color: 'coral', size: 96, rot: -8, mode: 'cream' });
}
function sReal(t) {
  const t0 = T[5]; X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .14); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  riceBowl(240, 880, .7); cake(840, 860, .7); // sugar curve
  const u = pr(t, t0 + 1.2, t0 + 5.0); c.strokeStyle = PAL.amber; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60 * u; i++) { const f = i / 60, x = 140 + f * 800, y = 1500 - sm(f) * 480 - Math.sin(f * 9) * 14; i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke();
  txt('BLOOD SUGAR', 340, 1560, 40, PAL.cream, { a: pr(t, t0 + 1.2, t0 + 1.8), font: FONT.body, w: 800 });
  const f2 = pr(t, t0 + 3.8, t0 + 4.6); for (let i = 0; i < 6; i++) { const y = 1010 + ((t * 120 + i * 90) % 480) * f2; c.globalAlpha = f2 * .9; c.fillStyle = PAL.blue; c.beginPath(); c.ellipse(820 + (i % 3) * 50, y, 16, 24, 0, 0, 7); c.fill(); c.globalAlpha = 1 }
  c.restore(); hud(t, 'dark', 'THE REAL CAUSE', 'SCI AMERICAN · JSTOR'); head_(['HEAVY MEAL...', '*INSULIN* FLOOD'], t, t0, 'dark', 108, 370);
  X.leader(840, 1130, 760, 1010, 'INSULIN', 'dark', { u: pr(t, t0 + 4.2, t0 + 4.9), size: 32 });
}
function sSleep(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .12); c.save(); zoom(1 + (t - t0) * .012, 540, 1000);
  const sl = pr(t, t0 + .6, t0 + 3.0); guard(500, 1060, 1.55, t < t0 + 1.0 ? 'shock' : 'sad', t, { sleepy: sl }); zzz(800, 900, t, sl);
  c.restore(); hud(t, 'dark', 'GUARD DOWN', ''); head_(['SUGAR PUTS', 'HIM TO *SLEEP*'], t, t0, 'dark', 110, 380);
}
function sLab(t) {
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .2); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  c.save(); c.translate(540, 940); c.beginPath(); c.ellipse(0, 0, 330, 120, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore();
  const dim = pr(t, t0 + 1.2, t0 + 2.6); for (let i = 0; i < 9; i++) { const x = 330 + (i % 5) * 105, y = 920 + (i % 2) * 36; circ(x, y, 34, `rgba(${255 - 120 * dim},${210 - 90 * dim},${90},${1})`, 6) }
  const s = pr(t, t0 + .3, t0 + 1.3); rr(520, 700 + 120 * outCubic(s), 70, 70, 10, '#FFFFFF', 7); txt('SUGAR', 555, 650 + 120 * outCubic(s), 40, PAL.ink, { font: FONT.body, w: 900 });
  X.checkRows([{ text: 'Lab cells and mice: yes', kind: 'ok' }], 80, 1180, 920, t, t0 + 3.0, 'cream', { h: 120 }); X.checkRows([{ text: 'Humans: still being studied', kind: 'warn' }], 80, 1320, 920, t, t0 + 6.2, 'cream', { h: 120 });
  c.restore(); hud(t, 'cream', 'THE WOW', 'THE SCIENTIST · LIVE SCIENCE'); head_(['SUGAR *SILENCES*', 'THE GUARD CELLS'], t, t0, 'cream', 100, 370);
}
function sClock(t) {
  const t0 = T[8]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  c.save(); c.translate(540, 980); circ(0, 0, 230, '#F6EFDF', 10); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(Math.sin(a) * 195, -Math.cos(a) * 195); c.lineTo(Math.sin(a) * 215, -Math.cos(a) * 215); c.lineWidth = 8; c.strokeStyle = INK; c.stroke() }
  const a1 = (t - t0) * .5; c.lineCap = 'round'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a1) * 150, -Math.cos(a1) * 150); c.stroke(); c.lineWidth = 16; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a1 / 12 + 1) * 100, -Math.cos(a1 / 12 + 1) * 100); c.stroke(); c.restore();
  const k = pr(t, t0 + 3.0, t0 + 3.8); if (k > 0) { c.save(); c.globalAlpha = k; txt('1–2', 540, 1380, 190, PAL.amber, { stroke: '#0F1322', sw: 14 }); txt('HOURS AFTER EATING', 540, 1500, 50, PAL.cream, { font: FONT.body, w: 800 }); c.restore() }
  c.restore(); hud(t, 'dark', 'BONUS', 'CLEVELAND CLINIC'); head_(['PLUS A BODY-CLOCK *DIP*'], t, t0, 'dark', 92, 370);
}
function sFix(t) {
  const t0 = T[9]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22);
  hud(t, 'cream', 'THE FIX', 'CLEVELAND CLINIC · SLEEP FDN'); head_(['SMALL *PLATE*...', 'THEN WALK'], t, t0, 'cream', 108, 370);
  X.checkRows([{ text: 'Smaller, balanced plate', kind: 'ok' }], 80, 760, 920, t, t0 + .6, 'cream', { h: 130 }); X.checkRows([{ text: 'Do not flop on the sofa', kind: 'bad' }], 80, 914, 920, t, t0 + 1.6, 'cream', { h: 130 }); X.checkRows([{ text: 'Walk 10 to 30 minutes', kind: 'ok' }], 80, 1068, 920, t, t0 + 2.8, 'cream', { h: 130 });
  c.save(); c.translate(540, 1470); const w = Math.sin((t - t0) * 5) * 22; circ(0, -110, 40, '#8B5A3C', 7); rr(-34, -66, 68, 110, 26, '#5A6FD0', 7); c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = '#2E3556'; c.beginPath(); c.moveTo(-14, 40); c.lineTo(-14 + w, 120); c.moveTo(14, 40); c.lineTo(14 - w, 120); c.stroke(); c.restore();
}
function sEnd(t) {
  const t0 = T[10]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  guard(500, 1060, 1.55, t < 51.4 ? 'sad' : 'happy', t, { sleepy: 1 }); zzz(800, 900, t, 1);
  c.restore(); hud(t, 'dark', 'THE VERDICT', ''); head_(['YOU\'RE NOT *LAZY*'], t, t0, 'dark', 124, 380);
}
const SC = [sHook, sReframe, sGuard, sMyth1, sMyth2, sReal, sSleep, sLab, sClock, sFix, sEnd];
const ST = [0, ...T.slice(1).map(v => v - .06)];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  c.save(); c.translate(Math.sin(t * 1.3) * 5, Math.sin(t * 1.9) * 4); zoom(1 + .012 * Math.sin(t * 1.7), 540, 1000); SC[i](t); c.restore();
  X.caption(CAPS, t, /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,~]*)[!?.,:…"']*$/, W, 1700);
  c.restore();
}
