// 2026-12-22 Professor Kaalu SPACE FACT (English voice + English captions): a shooting star is a grain of sand, and it glows because it squashes the air, not from friction.
// Character-free: personified sand grain (Chirag) + narrator (Aarav). Facts/sources: episodes/2026-12-22-ursid/script.json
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
// ---------- world: night sky ----------
function sky(t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.top || '#0B1030'); g.addColorStop(.6, o.mid || '#1B2250'); g.addColorStop(1, o.bot || '#3A2F63'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 70; i++) { const x = (i * 197 + t * 16) % 1080, y = (i * 311) % 1500 + 60, r = 2 + (i % 4), a = .35 + .5 * (.5 + .5 * Math.sin(t * .8 + i)); circ(x, y, r, `rgba(246,239,223,${a})`) }
}
function streak(x0, y0, x1, y1, u, len = .22, w = 14) { // calm single meteor streak, u 0..1 progress
  if (u <= 0 || u >= 1.25) return; const h = clamp(u), tl = clamp(u - len); const hx = lerp(x0, x1, h), hy = lerp(y0, y1, h), tx = lerp(x0, x1, tl), ty = lerp(y0, y1, tl);
  const g = c.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, 'rgba(255,200,120,0)'); g.addColorStop(1, 'rgba(255,244,214,.95)'); c.save(); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = g; c.beginPath(); c.moveTo(tx, ty); c.lineTo(hx, hy); c.stroke();
  const rg = c.createRadialGradient(hx, hy, 0, hx, hy, 70); rg.addColorStop(0, 'rgba(255,240,200,.9)'); rg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = rg; c.fillRect(hx - 70, hy - 70, 140, 140); c.restore();
}
// sand grain: irregular tan blob + speckles, face from the explainer kit
const GP = [[-120, -40], [-80, -105], [10, -125], [95, -90], [130, -10], [100, 80], [20, 120], [-70, 100], [-125, 40]];
function grain(x, y, s, mood, t, o = {}) {
  y += Math.sin(t * 3.2) * 9; c.save(); c.translate(x, y); c.rotate((o.rot || 0) + Math.sin(t * 2.1) * .05); c.scale(s, s);
  if (o.glow) { const r = 260 * o.glow, g = c.createRadialGradient(0, 0, 30, 0, 0, r); g.addColorStop(0, 'rgba(255,236,170,.95)'); g.addColorStop(.35, 'rgba(255,170,70,.55)'); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2) }
  c.beginPath(); GP.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fillStyle = o.fill || '#D9B77E'; c.fill(); c.lineWidth = 8; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
  [[-70, 60], [60, 55], [70, -60], [-50, -70], [0, 95]].forEach(([px, py]) => circ(px, py, 7, '#B8935A'));
  c.restore(); X.faceOn(x, y + 6 * s, 1.5 * s, mood, t, { ink: INK });
}
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  sky(t); c.save(); zoom(1 + t * .01, 540, 1000);
  const sand = t >= 3.84;
  if (!sand) { streak(120, 760, 960, 1380, pr(t, .55, 2.0)); streak(900, 700, 200, 1250, pr(t, 2.15, 3.45), .25, 12) }
  if (sand) { const u = pr(t, 3.84, 4.3); grain(540, 1050, 1.5 * outBack(u), t < 4.5 ? 'shock' : 'proud', t, { glow: .6 }) }
  c.restore(); hud(t, 'dark', '', '');
  if (!sand) head_(['SHOOTING STARS', 'AREN\'T *STARS*'], t, -.7, 'dark', 112, 380);
  else head_(['GRAINS OF', '*SAND!*'], t, 3.84, 'dark', 124, 380);
}
function sCeleb(t) {
  const t0 = T[1]; sky(t, { top: '#1A1040', mid: '#2C2166', bot: '#4B3A80' }); c.save(); zoom(1 + (t - t0) * .012, 540, 1050);
  const mood = t < 5.95 ? 'shock' : t < 8.55 ? 'angry' : 'sad';
  const wishes = pr(t, 6.9, 7.6); for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * .5, r = 330 + i * 12, x = 540 + Math.cos(a) * r, y = 1050 + Math.sin(a) * r * .75; c.globalAlpha = wishes; txt('✦', x, y, 64, '#F5B63A'); c.globalAlpha = 1 }
  grain(540, 1060, 1.5 + .05 * Math.sin(t * 5), mood, t, { glow: mood === 'angry' ? .3 : 0 });
  c.restore(); hud(t, 'dark', 'THE SPECK', '');
  head_(t < 6.9 ? ['A *SPECK?!*'] : ['MAKE A *WISH*', 'ON IT'], t, t < 6.9 ? t0 : 6.9, 'dark', 118, 380);
}
function sSize(t) {
  const t0 = T[2], p2 = t >= 11.98; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .16); c.save(); zoom(1 + (t - t0) * .01, 540, 1000);
  // ruler with a 1 mm grain
  const ux = 270, uy = 980, mm = 270, ru = pr(t, t0 + .1, t0 + .7); c.globalAlpha = ru;
  c.lineWidth = 8; c.strokeStyle = PAL.cream; c.lineCap = 'round'; c.beginPath(); c.moveTo(ux, uy + 120); c.lineTo(ux + mm * 2, uy + 120); c.stroke();
  for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(ux + i * mm, uy + 120); c.lineTo(ux + i * mm, uy + 70); c.stroke(); txt(i + ' MM', ux + i * mm, uy + 175, 40, PAL.cream) }
  c.globalAlpha = 1; grain(ux + mm * .5, uy + 20, .9 * outBack(pr(t, t0 + .3, t0 + .8)), 'happy', t);
  c.restore();
  if (!p2) { hud(t, 'dark', 'THE SPECK', 'SCIENTIFIC AMERICAN'); head_(['ABOUT *1 MM*', 'WIDE'], t, t0, 'dark', 118, 380); X.leader(540, 900, 800, 760, 'A CRUMB OF SPACE ROCK', 'dark', { u: pr(t, t0 + 1.4, t0 + 2.2), size: 30 }) }
  else { X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .14); hud(t, 'dark', 'THE SPEED', 'SCIENTIFIC AMERICAN');
    head_(['IT HITS THE AIR AT'], t, 11.98, 'dark', 92, 380); X.bigNumber(260000, 540, 900, 'dark', { u: pr(t, 13.0, 14.0), size: 250 }); txt('KM PER HOUR · TOP SPEED', 540, 1090, 52, PAL.cream, { a: pr(t, 13.7, 14.1), font: FONT.body, w: 800 });
    grain(540 + (t - 12) * 6, 1380 + Math.sin(t * 9) * 3, .62, 'shock', t) }
}
function sHot(t) {
  const t0 = T[3]; sky(t, { top: '#10173F', mid: '#40306F', bot: '#7A4A6E' }); c.save(); zoom(1 + (t - t0) * .015, 540, 1000);
  // air molecules (calm, slow drift)
  for (let i = 0; i < 40; i++) { const x = (i * 131 + t * 40) % 1200 - 60, y = 620 + (i * 97) % 700; circ(x, y, 8, 'rgba(160,200,255,.35)') }
  const f = sm(pr(t, t0, E[3])); for (let i = 0; i < 4; i++) { c.globalAlpha = f * (1 - i * .15); circ(540 + 200 + i * 38, 1020 + (i % 2 ? 30 : -30), 7, '#7EC8FF'); c.globalAlpha = 1 }
  grain(500, 1030, 1.2, 'shock', t, { glow: .25 + .5 * f, rot: .35 });
  c.restore(); hud(t, 'dark', 'ENTERING AIR', '');
  head_(['SO *WARM!*'], t, t0, 'dark', 112, 380);
  const th = 1 - f; c.save(); c.lineWidth = 8; c.strokeStyle = PAL.cream; c.beginPath(); c.roundRect(90, 960, 56, 380, 28); c.stroke(); c.fillStyle = PAL.coral; c.beginPath(); c.roundRect(98, 960 + 8 + 360 * (th * .8), 40, 360 * (1 - th * .8) , 20); c.fill(); circ(118, 1350, 46, PAL.coral, 8, PAL.cream); c.restore();
}
function sTwist(t) {
  const t0 = T[4], hot = t >= 19.9; X.board(W, H, 'cream', t); X.tint(W, H, hot ? 'rose' : 'warm', .26); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  // grain moving right with air squashed in front
  const gx = lerp(250, 470, sm(pr(t, 18.2, 19.4))), sq = sm(pr(t, 18.4, 19.5));
  for (let i = 0; i < 28; i++) { const row = i % 7, col = Math.floor(i / 7), bx = 700 + col * 90, by = 820 + row * 56; const x = lerp(bx, gx + 160 + col * 18, sq), y = by; circ(x, y, 12, hot ? '#E8553D' : PAL.blue) }
  grain(gx, 1000, .8, hot ? 'shock' : 'angry', t, {});
  txt('AIR GETS SQUASHED', 540, 1215, 60, PAL.ink, { a: pr(t, 18.9, 19.3) });
  c.restore(); hud(t, 'cream', 'THE TWIST', 'SPACE.COM');
  head_(['NOT *FRICTION*'], t, t0, 'cream', 124, 360);
  if (t < 19.1) X.stamp('NOPE!', 800, 620, { u: pr(t, 17.7, 18.1), color: 'coral', size: 84, rot: 8 });
  if (hot) { X.gauge(540, 1440, 210, .97, 'cream', { u: pr(t, 19.9, 20.8), value: '3,000°F+', left: 'COOL', right: 'HOT' }) }
}
function sGlow(t) {
  const t0 = T[5]; sky(t, { top: '#080B26', mid: '#1B2250', bot: '#26204D' }); c.save(); zoom(1 + (t - t0) * .012, 540, 1050);
  const g = pr(t, t0, t0 + .9); streak(120, 780, 540, 1040, 1.0 * pr(t, t0, t0 + .9), .6, 16);
  grain(540, 1040, 1.4, t < 22.1 ? 'shock' : 'happy', t, { glow: .9 + .1 * Math.sin(t * 6), fill: '#FFE9B0' });
  c.restore(); hud(t, 'dark', 'THE GLOW', 'SPACE.COM · SCI AM');
  head_(['I\'M *GLOWING!*'], t, t0, 'dark', 130, 380);
  X.leader(380, 1500, 540, 1600, 'GLOWS ABOUT 100 KM UP', 'dark', { u: pr(t, 22.6, 23.4), size: 32 });
}
function sTonight(t) {
  const t0 = T[6]; sky(t); c.save(); zoom(1 + (t - t0) * .005, 540, 1000);
  // bright Moon
  const mg = c.createRadialGradient(850, 800, 40, 850, 800, 330); mg.addColorStop(0, 'rgba(255,248,225,.55)'); mg.addColorStop(1, 'rgba(255,248,225,0)'); c.fillStyle = mg; c.fillRect(450, 400, 800, 800); circ(850, 800, 120, '#F6EFDF', 8, INK); circ(890, 770, 22, '#E2D8BC'); circ(810, 850, 28, '#E2D8BC'); circ(875, 860, 13, '#E2D8BC');
  streak(80, 560, 460, 760, pr(t, 27.0, 28.3), .3, 10); streak(700, 520, 260, 700, pr(t, 28.9, 30.1), .3, 10);
  const fin = t >= 30.5; if (fin) streak(60, 470, 800, 1010, pr(t, 30.5, 31.4), .3, 18);
  c.restore(); hud(t, 'dark', 'TONIGHT', 'EARTHSKY · STAR WALK');
  head_(['TONIGHT:', '*URSID* METEORS'], t, t0 - .1, 'dark', 108, 380);
  X.checkRows([{ text: 'Peak about 22:00 UTC', kind: 'info' }], 80, 1100, 920, t, t0 + .5, 'dark', { h: 120 });
  X.checkRows([{ text: '5 to 10 meteors an hour', kind: 'info' }], 80, 1240, 920, t, t0 + 1.4, 'dark', { h: 120 });
  X.checkRows([{ text: 'Bright Moon hides the faint ones', kind: 'warn' }], 80, 1380, 920, t, t0 + 2.4, 'dark', { h: 120 });
}
const SC = [sHook, sCeleb, sSize, sHot, sTwist, sGlow, sTonight];
const ST = [0, T[1] - .1, T[2] - .06, T[3] - .04, T[4] - .04, T[5] - .04, T[6] - .06];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  X.caption(CAPS, t, { test: (p) => /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,]*)[!?.,:…"']*$/.test(p) }, W, 1640);
  c.restore();
}
