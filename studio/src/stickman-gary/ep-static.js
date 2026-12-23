// 2026-12-23 Professor Kaalu EVERYDAY MYSTERY (Hindi voice + English captions): why winter makes everything shock you (static electricity).
// Character-free: personified Spark (Kunal) + narrator (Kabir). Facts/sources: episodes/2026-12-23-static/script.json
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
function winterRoom(t, oy = 0) { c.save(); c.translate(0, oy); // dark blue room, window with calm snow
  c.save(); c.translate(0, -oy); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#121A3C'); g.addColorStop(1, '#1F2552'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600); c.restore();
  rr(110, 420, 380, 470, 24, '#0B1230', 8, '#8FA3F0');
  c.save(); c.beginPath(); c.roundRect(110, 420, 380, 470, 24); c.clip();
  for (let i = 0; i < 26; i++) { const x = 110 + (i * 53) % 380, y = 420 + ((i * 97 + t * 40) % 470); circ(x, y, 3 + i % 3, 'rgba(246,239,223,.8)') } c.restore();
  c.strokeStyle = '#8FA3F0'; c.lineWidth = 6; c.beginPath(); c.moveTo(300, 420); c.lineTo(300, 890); c.moveTo(110, 655); c.lineTo(490, 655); c.stroke(); c.restore();
}
function door(x, y) { rr(x - 60, y - 520, 330, 1150, 18, '#4A3A66', 8, INK); }
function knob(x, y, s = 1) { circ(x, y, 74 * s, '#C9CED8', 8); circ(x - 18 * s, y - 20 * s, 18 * s, '#F4F6FA'); rr(x - 40 * s, y + 70 * s, 80 * s, 120 * s, 20 * s, '#9AA0AF', 6) }
function hand(x, y, rot = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round'; rr(-80, -60, 180, 120, 50, '#8B5A3C', 8); rr(80, -22, 210, 44, 22, '#8B5A3C', 8); c.restore() } // arm-less pointing hand, finger to the right
function bolt(x1, y1, x2, y2, u, w = 16, col = '#FFE27A') { if (u <= 0 || u >= 1) return; const n = 7, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; const seg = k => { const f = k / n, j = k === 0 || k === n ? 0 : ((k * 53) % 7 - 3) * 14; return [x1 + dx * f + nx * j, y1 + dy * f + ny * j] };
  c.strokeStyle = 'rgba(255,200,80,.5)'; c.lineWidth = w * 2.4; c.beginPath(); for (let k = 0; k <= n; k++) { const [px, py] = seg(k); k ? c.lineTo(px, py) : c.moveTo(px, py) } c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let k = 0; k <= n; k++) { const [px, py] = seg(k); k ? c.lineTo(px, py) : c.moveTo(px, py) } c.stroke(); c.restore() }
function ghost(x, y, s, t) { c.save(); c.translate(x, y + Math.sin(t * 2) * 12); c.scale(s, s); c.beginPath(); c.moveTo(-100, 120); c.lineTo(-100, -40); c.bezierCurveTo(-100, -170, 100, -170, 100, -40); c.lineTo(100, 120); for (let i = 0; i < 4; i++) c.quadraticCurveTo(100 - i * 50 - 25, 160, 100 - (i + 1) * 50, 120); c.closePath(); c.fillStyle = '#F6EFDF'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); circ(-35, -30, 12, INK); circ(35, -30, 12, INK); c.beginPath(); c.ellipse(0, 25, 16, 22, 0, 0, 7); c.fillStyle = INK; c.fill(); c.restore() }
function spark(x, y, s, mood, t, o = {}) { // personified static spark: yellow orb with a lightning crown
  y += Math.sin(t * 3.4) * 9; c.save(); c.translate(x, y); c.rotate((o.rot || 0) + Math.sin(t * 2.3) * .06); c.scale(s, s);
  const r = 250 * (o.glow || .5), g = c.createRadialGradient(0, 0, 30, 0, 0, r); g.addColorStop(0, 'rgba(255,236,120,.8)'); g.addColorStop(1, 'rgba(255,200,60,0)'); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, l = i % 2 ? 150 : 185; c.beginPath(); c.moveTo(Math.cos(a - .22) * 105, Math.sin(a - .22) * 105); c.lineTo(Math.cos(a) * l, Math.sin(a) * l); c.lineTo(Math.cos(a + .22) * 105, Math.sin(a + .22) * 105); c.closePath(); c.fillStyle = '#FFD23F'; c.fill(); c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke() }
  circ(0, 0, 110, o.fill || '#FFE27A', 8); c.restore(); X.faceOn(x, y + 6 * s, 1.5 * s, mood, t, { ink: INK }) }
function electron(x, y, a = 1, r = 16) { c.save(); c.globalAlpha = a; circ(x, y, r, PAL.blue); txt('−', x, y + 1, r * 1.5, PAL.cream, { font: FONT.body, w: 900 }); c.restore() }
function person(x, y, s, charged) { c.save(); c.translate(x, y); c.scale(s, s); circ(0, -150, 60, '#8B5A3C', 7); rr(-70, -80, 140, 230, 50, '#5A6FD0', 7); rr(-62, 150, 50, 150, 22, '#2E3556', 7); rr(12, 150, 50, 150, 22, '#2E3556', 7); c.restore() }
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  winterRoom(t, 260); c.save(); zoom(1 + t * .008, 540, 1050); door(780, 1180); knob(860, 1140);
  const hx = lerp(80, 700, sm(pr(t, 0.4, 3.3))); hand(hx, 1140, 0, 1);
  const z = pr(t, 4.2, 4.55); if (z > 0 && z < 1) bolt(hx + 290, 1140, 800, 1140, z, 16);
  if (t > 4.2) { c.globalAlpha = clamp(1 - (t - 4.2) * 2.2) * .35; c.fillStyle = '#FFF4C8'; c.fillRect(0, 0, W, H); c.globalAlpha = 1 }
  c.restore(); hud(t, 'dark', '', ''); head_(t < 3.6 ? ['IN *WINTER* ONLY...'] : ['EVERYTHING *SHOCKS*', 'YOU?!'], t, t < 3.6 ? -.7 : 3.6, 'dark', 112, 390);
}
function sGhost(t) {
  const t0 = T[1], sp = t >= 8.1; winterRoom(t * .5, 90); X.tint(W, H, 'lavender', .12); c.save(); zoom(1 + (t - t0) * .01, 540, 1000);
  if (!sp) { ghost(540, 1050, 1.7, t); if (t > 6.3) X.stamp('NOPE!', 790, 800, { u: pr(t, 6.3, 6.7), color: 'coral', size: 96, rot: 9, mode: 'dark' }) }
  else { bolt(250, 1180, 830, 1060, ((t * 3) % 1) * .9 + .05, 18); spark(540, 1160, 1.15 * outBack(pr(t, 8.1, 8.55)), 'happy', t, { glow: .9 }) }
  c.restore(); hud(t, 'dark', 'NOT A GHOST', ''); head_(sp ? ['A TINY *SPARK*'] : ['NOT A *GHOST*'], t, sp ? 8.1 : t0, 'dark', 124, 390);
}
function sMeet(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .012, 540, 1000);
  const mood = t < 11.4 ? 'shock' : t < 13.0 ? 'proud' : 'sad'; spark(540, 1060, 1.5 + .04 * Math.sin(t * 5), mood, t, { glow: .8 });
  c.restore(); hud(t, 'dark', 'MEET', ''); head_(['STATIC', '*ELECTRICITY*'], t, t0, 'dark', 120, 380);
  X.leader(300, 1500, 180, 1600, 'ME. NOT A GHOST.', 'dark', { u: pr(t, 12.3, 13.1), size: 30 });
}
function sRub(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  // carpet strip + shoe + person collecting minus charges
  rr(120, 1350, 840, 70, 20, '#C97A5A', 6); for (let i = 0; i < 14; i++) circ(150 + i * 58, 1345, 6, '#E8A58A');
  const wx = lerp(260, 520, (Math.sin((t - t0) * 1.4) * .5 + .5)); person(wx, 1000, 1.05, true);
  const n = Math.floor(clamp((t - t0 - 1.0) / 4.2) * 14); for (let i = 0; i < n; i++) { const u = clamp((t - t0 - 1.0 - i * .3) / .9); const sx = wx - 30 + (i % 4) * 30, sy = 1340; electron(lerp(sx, wx + (i % 5 - 2) * 55, outCubic(u)), lerp(sy, 900 + (i % 6) * 55, outCubic(u)), clamp(u * 3)) }
  c.restore(); hud(t, 'cream', 'PART #1 · RUBBING', 'SCIENCE SOURCES'); head_(['*RUBBING* MOVES', 'CHARGE ONTO YOU'], t, t0, 'cream', 100, 370);
  X.bubble('−', 940, 900, { u: pr(t, t0 + 1.0, t0 + 1.5), r: 64 });
}
function sDry(t) {
  const t0 = T[4], dry = t >= 23.9; X.board(W, H, 'cream', t); X.tint(W, H, dry ? 'sky' : 'mint', .22); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  const bx = 540, by = 1060; person(bx, by - 40, .95);
  if (!dry) { for (let i = 0; i < 12; i++) { const u = clamp((t - t0 - .9 - i * .35) / 1.6); electron(lerp(bx + (i % 3 - 1) * 40, i % 2 ? 140 : 940, outCubic(u)), lerp(900 + (i % 4) * 50, 700 - (i % 5) * 60, outCubic(u)), clamp(u * 3) * (1 - u * .6)) } for (let i = 0; i < 7; i++) circ((i * 170 + 70 + t * 20) % 1000 + 40, 640 + (i * 83) % 260, 20, 'rgba(51,79,180,.35)') }
  else { const k = pr(t, t0 + 4.4, t0 + 5.0); c.strokeStyle = PAL.coral; c.lineWidth = 12; c.setLineDash([26, 18]); c.globalAlpha = k; c.beginPath(); c.ellipse(bx, by - 20, 280, 420, 0, 0, 7); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; for (let i = 0; i < 12; i++) electron(bx + Math.cos(i * 1.9 + t * 1.2) * 120, by - 70 + Math.sin(i * 2.7 + t * .9) * 230, 1) }
  c.restore(); hud(t, 'cream', 'PART #2 · DRY AIR', 'MCGILL OSS · UMBC'); head_(dry ? ['WINTER AIR', '*TRAPS* IT'] : ['HUMID AIR', 'LETS IT *LEAK*'], t, dry ? 23.9 : t0, 'cream', 110, 370);
  if (!dry) X.leader(200, 760, 130, 640, 'CHARGE ESCAPES', 'cream', { u: pr(t, t0 + 1.8, t0 + 2.6), size: 30 }); else X.leader(540, 1440, 540, 1530, 'NO WAY OUT', 'cream', { u: pr(t, t0 + 5.0, t0 + 5.7), size: 30 });
}
function sZap(t) {
  const t0 = T[5]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .12); c.save(); zoom(1 + (t - t0) * .012, 540, 1000);
  const shake = t > 28.85 && t < 29.0 ? Math.sin(t * 90) * 3 : 0; c.translate(shake, 0);
  spark(380, 1050, 1.15, t < 27.9 ? 'shock' : 'sad', t, { glow: .6 }); knob(870, 1010, 1.1); hand(560, 1030, 0, .8);
  bolt(800, 1030, 900, 1010, pr(t, 28.85, 29.15), 18);
  c.restore(); hud(t, 'dark', 'STUCK ON YOU', ''); head_(['TRAPPED... *ZAP!*'], t, t0, 'dark', 118, 380);
}
function sVolts(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000); c.restore();
  hud(t, 'dark', 'THE NUMBER', 'APPROX · SEVERAL SOURCES'); head_(['YOU FEEL IT AT'], t, t0, 'dark', 90, 380);
  X.bigNumber(3000, 540, 880, 'dark', { u: pr(t, t0 + 1.8, t0 + 2.9), size: 250 }); txt('VOLTS (ABOUT)', 540, 1075, 54, PAL.cream, { a: pr(t, t0 + 2.8, t0 + 3.3), font: FONT.body, w: 800 });
  X.checkRows([{ text: 'Felt from ~2,000 to 3,000 V', kind: 'info' }], 80, 1240, 920, t, t0 + 3.3, 'dark', { h: 120 });
  spark(880, 1510, .5, 'shock', t, { glow: .5 });
}
function sSafe(t) {
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .2); c.save(); zoom(1 + (t - t0) * .01, 540, 1000);
  const f = pr(t, t0 + .2, t0 + 1.4); txt('VOLTS', 300, 880, 100, PAL.ink, { a: f }); txt('= PUSH', 300, 990, 62, PAL.mute, { a: f, font: FONT.body, w: 800 });
  const g = pr(t, t0 + 3.0, t0 + 3.8); txt('CURRENT', 780, 880, 100, PAL.coral, { a: g }); txt('= THE HURT', 780, 990, 62, PAL.mute, { a: g, font: FONT.body, w: 800 });
  c.restore(); hud(t, 'cream', 'THE TWIST', 'BIOLOGYINSIGHTS · QDT'); head_(['*THOUSANDS* OF VOLTS...', 'AND SAFE?!'], t, t0, 'cream', 92, 370);
  X.leader(780, 930, 880, 1120, 'SUSTAINED CURRENT HURTS', 'cream', { u: pr(t, t0 + 3.8, t0 + 4.6), size: 26, side: 'left' });
}
function sDrop(t) {
  const t0 = T[8]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  rr(300, 640, 480, 520, 40, '#BFD4F4', 8); rr(300, 640, 480, 520 * .92, 40, '#7FA8EE'); txt('HIGH PRESSURE', 540, 740, 56, PAL.cream, { font: FONT.body, w: 900 });
  const d = clamp((t - t0 - 1.2) / 1.0); c.fillStyle = PAL.blue; c.beginPath(); c.ellipse(540, 1250 + sm(d) * 120, 30, 42, 0, 0, 7); c.fill(); rr(520, 1160, 40, 40 + sm(d) * 80, 14, PAL.blue);
  c.restore(); hud(t, 'cream', 'PART #3 · ONE DROP', 'BIOLOGYINSIGHTS'); head_(['A SINGLE *DROP*'], t, t0, 'cream', 118, 370);
  X.bubble('≈ 1 µs', 880, 1260, { u: pr(t, t0 + 4.0, t0 + 4.5), r: 100, color: 'amber' });
  txt('ABOUT A MILLIONTH OF A SECOND', 540, 1500, 44, PAL.ink, { a: pr(t, t0 + 4.3, t0 + 4.8), font: FONT.body, w: 800 });
}
function sTip(t) {
  const t0 = T[9]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22);
  hud(t, 'cream', 'THE FIX', 'MCGILL OSS · MENTAL FLOSS'); head_(['TOUCH A *KEY* FIRST'], t, t0, 'cream', 112, 370);
  X.checkRows([{ text: 'Key or coin touches metal', kind: 'ok' }], 80, 760, 920, t, 45.7, 'cream', { h: 130 }); X.checkRows([{ text: 'Keep the air a bit humid', kind: 'ok' }], 80, 914, 920, t, 46.6, 'cream', { h: 130 }); X.checkRows([{ text: 'Cotton over wool and nylon', kind: 'ok' }], 80, 1068, 920, t, 47.5, 'cream', { h: 130 });
  c.save(); c.translate(540, 1480); c.scale(1.2, 1.2); circ(-80, 0, 52, '#C9A227', 8); circ(-80, 0, 20, '#F6EFDF'); rr(-30, -14, 160, 28, 12, '#C9A227', 8); rr(80, 14, 22, 42, 6, '#C9A227', 6); rr(116, 14, 22, 32, 6, '#C9A227', 6); c.restore();
}
function sEnd(t) {
  const t0 = T[10]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  const mood = t < 51.2 ? 'sad' : t < 52.75 ? 'happy' : 'angry'; spark(540, 1050, 1.5, mood, t, { glow: .9 });
  c.restore(); hud(t, 'dark', 'THE VERDICT', ''); head_(['DRY AIR', '*CAUGHT* ME'], t, t0, 'dark', 124, 380);
  X.stamp('NOT MY FAULT!', 560, 1450, { u: pr(t, 52.75, 53.15), color: 'coral', size: 80, rot: -6, mode: 'dark' });
}
const SC = [sHook, sGhost, sMeet, sRub, sDry, sZap, sVolts, sSafe, sDrop, sTip, sEnd];
const ST = [0, ...T.slice(1).map(v => v - .06)];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  c.save(); c.translate(Math.sin(t * 1.3) * 5, Math.sin(t * 1.9) * 4); zoom(1 + .012 * Math.sin(t * 1.7), 540, 1000); SC[i](t); c.restore();
  X.caption(CAPS, t, { test: (p) => /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,~]*)[!?.,:…"']*$/.test(p) }, W, 1700);
  c.restore();
}
