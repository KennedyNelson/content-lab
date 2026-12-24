// 2026-12-24 Professor Kaalu HISTORY / SPACE (English voice + English captions): the Apollo 8 Earthrise photo was not on the schedule (Christmas Eve 1968, 58 years ago today).
// Character-free (kit v1+v2): night-space boards, Earth + Moon drawn in code, terminal mission plan, schedule rows, 2 stamps. Narrator Ishaan, Borman = Veer. Facts/sources: episodes/2026-12-24-earthrise/script.json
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
function stars(t, top = '#04060F', bot = '#0C1230') {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 90; i++) { const x = (i * 197 + t * 9) % 1160 - 40, y = (i * 311) % 1700 + 20, r = 1.5 + (i % 3), a = .3 + .55 * (.5 + .5 * Math.sin(t * .7 + i)); circ(x, y, r, `rgba(246,239,223,${a})`) }
}
const LAND = [[-.35, -.25, .34, .2, .5, '#3F8F5B'], [.25, -.05, .3, .22, -.4, '#3F8F5B'], [-.1, .35, .26, .14, .2, '#C9A66B'], [.35, .4, .16, .1, 0, '#E9EEF2'], [-.05, -.62, .3, .09, 0, '#E9EEF2']];
function earth(x, y, r, t, o = {}) {
  const gl = c.createRadialGradient(x, y, r * .9, x, y, r * 1.55); gl.addColorStop(0, `rgba(120,180,255,${o.glow == null ? .45 : o.glow})`); gl.addColorStop(1, 'rgba(120,180,255,0)'); c.fillStyle = gl; c.fillRect(x - r * 1.6, y - r * 1.6, r * 3.2, r * 3.2);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
  const g = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r * 1.05); g.addColorStop(0, '#5FA0F0'); g.addColorStop(.55, '#2A63CE'); g.addColorStop(1, '#10307E'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  const sh = t * .012; LAND.forEach(([lx, ly, lw, lh, rot, col]) => { c.save(); c.translate(x + (((lx + sh + 1.2) % 2.4) - 1.2) * r, y + ly * r); c.rotate(rot); c.fillStyle = col; c.globalAlpha = .92; c.beginPath(); c.ellipse(0, 0, lw * r, lh * r, 0, 0, 7); c.fill(); c.restore() });
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = r * .07; c.lineCap = 'round'; [[-.5, .1, .55, .2], [.1, -.4, .45, .5], [-.2, .62, .5, .3]].forEach(([a, b, d, e]) => { c.beginPath(); c.arc(x + a * r, y + b * r, d * r, e * 3, e * 3 + 1.5); c.stroke() });
  const sg = c.createLinearGradient(x - r, y, x + r, y + r * .6); sg.addColorStop(0, 'rgba(0,0,10,0)'); sg.addColorStop(.55, 'rgba(0,0,10,0)'); sg.addColorStop(1, 'rgba(0,0,10,.62)'); c.fillStyle = sg; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
  c.lineWidth = 5; c.strokeStyle = 'rgba(190,220,255,.6)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
}
const CR = [[-420, 40, 90, 22], [-120, 70, 140, 30], [260, 30, 80, 20], [420, 90, 110, 26], [-300, 150, 70, 18], [80, 170, 100, 24], [330, 190, 60, 15]];
function moonGround() { // big lunar horizon, top edge about y=1450
  const cx = 540, cy = 2750, r = 1300; c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip();
  const g = c.createLinearGradient(0, 1440, 0, 1920); g.addColorStop(0, '#CFCABF'); g.addColorStop(.35, '#8F8A80'); g.addColorStop(1, '#4A4742'); c.fillStyle = g; c.fillRect(0, 1400, W, 600);
  CR.forEach(([dx, dy, rw, rh]) => { c.fillStyle = 'rgba(40,38,34,.35)'; c.beginPath(); c.ellipse(540 + dx, 1500 + dy, rw, rh, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(235,230,215,.5)'; c.lineWidth = 5; c.beginPath(); c.ellipse(540 + dx, 1498 + dy, rw, rh, 0, Math.PI, 2 * Math.PI); c.stroke() });
  c.restore(); c.save(); c.lineWidth = 6; c.strokeStyle = 'rgba(246,239,223,.55)'; c.beginPath(); c.arc(cx, cy, r, Math.PI * 1.36, Math.PI * 1.64); c.stroke(); c.restore();
}
function earthrise(t, u, o = {}) { // u 0..1: how far Earth has risen
  stars(t); const ey = lerp(1620, 1190, outCubic(u)) + Math.sin(t * 1.4) * 7; earth(o.ex || 690, ey, o.r || 200, t); moonGround();
}
const SRC1 = 'WEATHER.COM · HISTORY.COM';
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// ---------- scenes ----------
function sHook(t) {
  const u = pr(t, 0, 7.4); c.save(); zoom(1 + t * .009, 540, 1200); earthrise(t, u * .75); c.restore();
  hud(t, 'dark', '', '');
  if (t < 2.78) head_(['*NOBODY* TALKS', 'ABOUT THIS'], t, -.7, 'dark', 118, 400);
  else if (t < 5.45) head_(['ONE OF THE MOST', 'FAMOUS PHOTOS *EVER*'], t, 2.78, 'dark', 100, 400);
  else head_(['*NOT* ON THE', '*SCHEDULE*'], t, 5.45, 'dark', 128, 400);
}
function sJob(t) {
  const t0 = T[1]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .12); c.save(); zoom(1 + (t - t0) * .008, 540, 1000);
  if (t < 9.25) {
    hud(t, 'dark', '24 DEC 1968', SRC1); head_(['*58* YEARS AGO', 'TODAY'], t, t0, 'dark', 118, 380);
    X.bigNumber(58, 540, 1000, 'dark', { u: pr(t, 7.8, 8.9), size: 330 }); txt('YEARS · CHRISTMAS EVE', 540, 1230, 50, PAL.cream, { a: pr(t, 8.6, 9.0), font: FONT.body, w: 800 });
  } else {
    hud(t, 'dark', 'APOLLO 8', SRC1); const m = pr(t, 9.25, 9.85);
    c.globalAlpha = m; circ(540, 1000, 230 * outBack(m), '#CFCABF', 8, INK); [[-70, -50, 46], [80, 30, 62], [-20, 110, 34], [110, -90, 26]].forEach(([dx, dy, r]) => circ(540 + dx, 1000 + dy, r, '#A29C90')); c.globalAlpha = 1;
    const a = (t - 9.25) * .8 - 1, cx = 540 + Math.cos(a) * 400, cy = 1000 + Math.sin(a) * 120 * 1.0; c.save(); c.translate(cx, cy); c.rotate(Math.cos(a) * -.15); c.scale(1.8, 1.8); c.globalAlpha = m;
    c.fillStyle = '#EDEBE4'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-34, -22); c.lineTo(34, -22); c.lineTo(22, 30); c.lineTo(-22, 30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = PAL.blue; c.beginPath(); c.arc(0, -4, 10, 0, 7); c.fill(); c.restore();
    if (t < 10.88) head_(['APOLLO *8*', 'CIRCLES THE MOON'], t, 9.25, 'dark', 100, 380); else head_(['BILL ANDERS:', 'ONE *JOB*'], t, 10.88, 'dark', 108, 380);
    X.checkRows([{ text: 'Photograph the Moon', kind: 'ok' }], 80, 1330, 920, t, 11.1, 'dark', { h: 120 });
    if (t > 12.8) X.bubble('1', 940, 1330, { u: pr(t, 12.8, 13.2), color: 'amber', r: 64 });
  }
  c.restore();
}
function sGasp(t) {
  const t0 = T[2]; c.save(); zoom(1 + (t - t0) * .02, 640, 1250); earthrise(t, pr(t, t0 + .1, E[2] + .1)); c.restore();
  hud(t, 'dark', 'ORBIT', 'WEATHER.COM');
  if (t < 15.66) head_(['OH MY *GOD!*'], t, 14.0, 'dark', 140, 400); else head_(['THE *EARTH*', 'COMING UP'], t, 15.66, 'dark', 120, 400);
}
function sBorman(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .22); c.save(); const shk = t < 18.0 ? Math.sin(t * 38) * 3 : 0; c.translate(shk, 0); zoom(1 + (t - t0) * .008, 540, 1000);
  hud(t, 'cream', 'COMMANDER BORMAN', SRC1);
  if (t < 19.35) head_(['*HEY!* DON\'T', 'TAKE THAT!'], t, t0 + .2, 'cream', 124, 400); else head_(['IT\'S NOT', '*SCHEDULED*'], t, 19.35, 'cream', 124, 400);
  X.checkRows([{ text: 'Photograph the Moon', kind: 'ok' }, { text: 'Look for landing sites', kind: 'ok' }], 80, 760, 920, t, t0 + .55, 'cream', { h: 120 });
  if (t > 19.35) X.checkRows([{ text: 'Photograph the Earth', kind: 'bad' }], 80, 1040, 920, t, 19.4, 'cream', { h: 120 });
  if (t > 19.55) X.stamp('NOPE!', 790, 1290, { u: pr(t, 19.55, 19.95), color: 'coral', size: 96, rot: 7 });
  c.restore();
}
function sPlan(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'sky', .1);
  if (t < 23.35) {
    c.save(); zoom(1 + (t - t0) * .01, 540, 1000); hud(t, 'dark', 'MISSION PLAN', 'WEATHER.COM'); head_(['NOT IN THE *PLAN*'], t, 21.0, 'dark', 112, 380);
    X.terminal(80, 640, 920, 520, ['MISSION PLAN', '> MOON: OK', '> SITES: OK', '> EARTH: NONE'], t, t0 - .15, { ok: false });
    X.leader(540, 1180, 540, 1300, 'NOTHING ABOUT EARTH', 'dark', { u: pr(t, 22.3, 23.1), size: 34 }); c.restore();
  } else {
    stars(t); c.save(); zoom(1 + (t - 23.35) * .03, 540, 1000); earth(540, 1000, 250, t);
    const f = outCubic(pr(t, 23.4, 23.9)), L = 330, k = 80; c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = PAL.cream; c.globalAlpha = f;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const x = 540 + sx * L * (1.25 - .25 * f), y = 1000 + sy * L * (1.25 - .25 * f); c.beginPath(); c.moveTo(x, y - sy * k); c.lineTo(x, y); c.lineTo(x - sx * k, y); c.stroke() }); c.globalAlpha = 1; c.restore();
    hud(t, 'dark', 'CLICK', 'WEATHER.COM'); head_(['SHOT IT *ANYWAY*'], t, 23.45, 'dark', 120, 380);
    if (t > 24.0) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .55 * Math.max(0, 1 - (t - 24.0) / .35); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); X.stamp('GENIUS!', 800, 1500, { u: pr(t, 24.1, 24.5), color: 'mint', size: 92, rot: -7, mode: 'dark' }) }
  }
}
function sHome(t) {
  const t0 = T[5]; c.save(); zoom(1 + (t - t0) * .03, 640 - (t - t0) * 6, 1250); earthrise(t, 1); c.restore();
  hud(t, 'dark', 'HOME', SRC1);
  if (t < 28.5) head_(['THEY CAME FOR', 'THE *MOON*'], t, 25.7, 'dark', 112, 380); else head_(['A PICTURE OF', '*HOME*'], t, 28.5, 'dark', 140, 380);
}
const SC = [sHook, sJob, sGasp, sBorman, sPlan, sHome];
const ST = [0, T[1] - .1, T[2] - .06, T[3] - .04, T[4] - .04, T[5] - .04];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  X.caption(CAPS, t, /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,]*)[!?.,:…"']*$/, W, 1640);
  c.restore();
}
