// 2026-12-16 Professor Kaalu, space lane, rage-bait banter (English): winter is not about distance from the Sun.
// Facts: perihelion 3 Jan 2027 ~147.1 million km, aphelion early July ~152.1 million km (about 5 million km difference); seasons come from the ~23 degree axial tilt; December = northern winter, southern summer.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
// scenes and captions are keyed to the first assembly's timeline; warp() maps final audio time onto it using matched spoken words [final, authored]
const T = [0.02, 4.147, 7.398, 11.516, 15.203, 18.492, 22.23, 25.962];
const AN = [[0, 0], [3.36, 3.40], [4.36, 4.48], [5.72, 5.92], [7.0, 7.16], [8.04, 8.24], [9.12, 9.28], [11.12, 11.36], [12.2, 12.48], [14.56, 14.88], [16.36, 16.72], [17.96, 18.40], [18.92, 19.32], [21.56, 22.04], [22.92, 23.12], [23.68, 23.68], [24.32, 24.2], [25.0, 24.76], [26.08, 25.76], [27.2, 26.8], [28.16, 27.8], [29.52, 29.16], [31, 30.6]];
const warp = (x) => { let i = 0; while (i < AN.length - 2 && x >= AN[i + 1][0]) i++; const [a, b] = AN[i], [d, e] = AN[i + 1]; return b + (x - a) / (d - a) * (e - b) };
let RT = 0;
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u;
const env = (sp) => (ENV[sp] && ENV[sp][Math.floor(RT * 30)]) || 0;
const mouth = (sp, t, idle = 'flat') => env(sp, t) > .12 ? { mouth: env(sp, t) > .75 ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[22], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[20], neck: 62 };
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-110, 30, -200, -60], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]],
  hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]], hug: [[-100, 90, 55, 70], [100, 90, -55, 80]] };
const hopAt = (t, a, h = 40) => t > a && t < a + .35 ? Math.sin(pr(t, a, a + .35) * Math.PI) * h : 0;
const shiver = (t, a = 4) => Math.sin(t * 42) * a;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function circ(x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() }
// ---------- characters ----------
function P(who, t, x, y, s, o = {}) {
  const L = who === 'k' ? KAL : BAT;
  const face = { hair: L.hair, hairFill: L.hairFill, eye: 1, pupil: .34, brow: .2, ...(who === 'b' ? { specs: true } : {}), ...mouth(who, t, o.idle || 'smile'), ...(o.face || {}) };
  const xx = x + (o.cold ? shiver(t, 4) : 0), yy = y - (o.hop || 0);
  man({ ...L, x: xx, y, s, face, arms: o.arms || A.down, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 });
  const nx = xx + (o.lean || 0) * L.torso * s, ny = yy - s * (L.legH + L.torso - 18 + 14);
  const col = who === 'k' ? '#C9302C' : '#F2C230', col2 = who === 'k' ? '#9E201D' : '#2B6FD6';
  c.save(); c.translate(nx, ny); c.scale(s, s);
  shape([[-92, -20], [0, -2], [92, -20], [96, 26], [0, 52], [-96, 26]], col, 7, INK, 1.2);
  shape([[24, 34], [78, 26], [92 + Math.sin(t * 3) * 6, 170], [40 + Math.sin(t * 3) * 6, 176]], col, 7, INK, 1.2);
  if (who === 'b') { line([[-88, 4], [0, 24], [88, 4]], 8, col2, 1); line([[40, 100], [84, 96]], 8, col2, 1) }
  c.restore();
  if (who === 'b') { c.save(); c.translate(xx, yy - s * (L.legH + 40)); c.scale(s, s); line([[-92, 0], [92, 0]], 9, '#2B6FD6', 1.5); line([[-88, -48], [88, -48]], 9, '#2FA37A', 1.5); c.restore() } // the three layers
}
function spot(x, y, rx, ry) { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, 'rgba(246,239,223,.95)'); g.addColorStop(.65, 'rgba(246,239,223,.72)'); g.addColorStop(1, 'rgba(246,239,223,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore() }
// ---------- world: foggy winter rooftop, pale morning ----------
const FLOOR = 1560;
function roof(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#A9BDD6'); g.addColorStop(.6, '#E7DCD6'); g.addColorStop(1, '#F6D9B8'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  circ(880, 640, 150, 'rgba(255,224,160,.35)'); circ(880, 640, 82, '#FFE2A6');
  c.fillStyle = '#8C97AE'; for (const [bx, bw, bh] of [[-60, 220, 330], [180, 150, 230], [350, 240, 400], [610, 160, 270], [790, 200, 350], [1010, 180, 250]]) { c.fillRect(bx, FLOOR - 260 - bh, bw, bh + 40) }
  c.fillStyle = 'rgba(245,225,190,.6)'; for (let i = 0; i < 26; i++) c.fillRect(-20 + (i * 137) % 1100, FLOOR - 520 + (i * 61) % 230, 26, 34);
  for (let i = 0; i < 4; i++) { const fx = ((i * 380 + t * 34) % 1560) - 260; c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(fx, FLOOR - 300 + (i % 2) * 70, 330, 55, 0, 0, 7); c.fill() }
  rect(40, FLOOR - 640, 190, 190, '#3E4A66', 8, INK, 0); line([[65, FLOOR - 450], [65, FLOOR - 240]], 10, INK, 0); line([[205, FLOOR - 450], [205, FLOOR - 240]], 10, INK, 0);
  rect(-600, FLOOR - 250, 2300, 250, '#C98F6B', 8, INK, 0); line([[-600, FLOOR - 250], [1700, FLOOR - 250]], 18, '#A66A48', 0);
  for (let i = -4; i < 14; i++) line([[i * 150, FLOOR - 190], [i * 150, FLOOR - 70]], 5, 'rgba(0,0,0,.18)', 0);
  rect(-600, FLOOR, 2300, 900, '#B9A893', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -3; i < 9; i++) line([[i * 230, FLOOR], [i * 330 - 140, FLOOR + 600]], 4, 'rgba(0,0,0,.18)', 0);
}
function chai(x, y, t) { rect(x - 38, y - 90, 76, 90, '#F6EFDF', 7, INK, 0); rect(x - 38, y - 60, 76, 60, '#B5763E', 0, INK, 0); for (let i = 0; i < 3; i++) { const px = x - 22 + i * 22; line([[px, y - 100], [px + Math.sin(t * 3 + i) * 12, y - 135], [px - Math.sin(t * 3 + i) * 10, y - 170]], 6, 'rgba(255,255,255,.85)', 1) } }
// ---------- space pieces ----------
function sun(x, y, r, t) { const g = c.createRadialGradient(x, y, r * .5, x, y, r * 2.3); g.addColorStop(0, 'rgba(245,182,58,.55)'); g.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = g; c.fillRect(x - r * 2.3, y - r * 2.3, r * 4.6, r * 4.6);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * .15; line([[x + Math.cos(a) * r * 1.14, y + Math.sin(a) * r * 1.14], [x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4]], 9, PAL.amber, 1) } circ(x, y, r, PAL.amber); circ(x, y, r * .78, '#FFD77A') }
function earth(x, y, r, t, o = {}) {
  c.save(); c.translate(x, y); c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); circ(0, 0, r, '#3F7FD0');
  c.rotate(o.tilt || 0); c.fillStyle = '#4FAE6E'; for (const [dx, dy, rx, ry] of [[-.35, -.45, .42, .28], [.28, -.12, .28, .36], [-.2, .42, .26, .4], [.55, .45, .24, .17], [-.75, .05, .2, .25]]) { c.beginPath(); c.ellipse(dx * r, dy * r, rx * r, ry * r, .4, 0, 7); c.fill() }
  if (o.eq) { c.strokeStyle = 'rgba(246,239,223,.9)'; c.lineWidth = 6; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.stroke(); c.setLineDash([]) } c.restore();
  if (o.shade) { c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.fillStyle = 'rgba(5,8,26,.5)'; c.fillRect(0, -r, r, r * 2); c.restore() }
  c.lineWidth = 8; c.strokeStyle = INK; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore();
  if (o.face) X.faceOn(x, y - r * .08, r / 70, o.face, t);
  if (o.scarf) { c.save(); c.translate(x, y + r * .6); c.scale(r / 130, r / 130); shape([[-118, -14], [0, 10], [118, -14], [112, 30], [0, 58], [-112, 30]], '#C9302C', 7, INK, 1); shape([[40, 40], [86, 30], [100, 120], [56, 128]], '#C9302C', 7, INK, 1); c.restore() }
}
function header(t, mode, src) { X.progress(W, 150, t / DUR, mode); X.tag('SKY MYTH', 56, 186, mode); if (src) X.source(src, W, 270, mode) }
function path(cx, cy, rx, ry, a0, a1, col, w = 6) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.setLineDash([20, 18]); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, a0, a1); c.stroke(); c.restore() }
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', '');
  X.headline(['IT\'S WINTER...', 'AND WE\'RE *CLOSER*', 'TO THE *SUN?!*'], W, 390, t, -.7, 'dark', 108);
  sun(170, 950, 115, t);
  const u = pr(t, 0, 3.9), ex = lerp(880, 650, outCubic(u * .75) ), ey = 900 + Math.sin(u * 2.4) * 25;
  path(170, 950, 760, 250, -.9, .9, 'rgba(143,163,240,.6)');
  for (let i = 0; i < 3; i++) { const ax = ex - 170 - i * 58 - ((t * 60) % 58); const a = pr(t, .2, .5) * (1 - i * .25); c.globalAlpha = a; line([[ax + 30, ey - 34], [ax, ey], [ax + 30, ey + 34]], 14, '#8FA3F0', 0); c.globalAlpha = 1 }
  earth(ex, ey, 130, t, { face: t < 2.6 ? 'happy' : 'shock', scarf: true });
  spot(250, 1700, 340, 430); spot(850, 1700, 340, 430);
  P('k', t, 260, 1885, .9, { arms: t < 1.2 ? A.down : t < 2.6 ? A.think : A.point, face: { brow: t < 2.6 ? -.2 : .7, look: [.6, -.5] }, hop: hopAt(t, 2.68, 55) });
  P('b', t, 820, 1885, .9, { cold: true, arms: A.hug, idle: 'wobble', face: { brow: .7, look: [-.6, -.3], eye: t > 2.7 ? 1.25 : .9 }, hop: hopAt(t, 2.9, 35) });
}
function sFar(t) {
  const u = t - (T[1] - .45); c.save(); cam(540 + u * 8, 1140, 1.14 + u * .028); roof(t); chai(470, FLOOR, t);
  P('b', t, 700, FLOOR + 90, 1.06, { cold: true, arms: t < 4.85 ? A.head : t < 6.1 ? A.point : A.hug, face: { brow: .8, eye: 1.2, look: [-.8, 0] }, hop: hopAt(t, 4.15, 60) + hopAt(t, 6.15, 45), lean: t > 4.85 && t < 6.1 ? -.05 : 0 });
  P('k', t, 250, FLOOR + 90, .9, { arms: A.hips, idle: 'flat', face: { brow: -.4, eye: .75, look: [.9, 0] }, tilt: t > 6.1 ? -.08 : 0 });
  c.restore(); header(t, 'cream', '');
  const q = outBack(pr(t, 4.85, 5.25)); if (q > 0) { c.save(); c.translate(540, 470); c.scale(q, q); circ(-290, 0, 70, PAL.amber); c.save(); c.setLineDash([22, 20]); c.strokeStyle = PAL.ink; c.lineWidth = 8; c.beginPath(); c.moveTo(-190, 0); c.lineTo(230, 0); c.stroke(); c.restore(); earth(310, 0, 55, t, { face: 'sad' }); txt('FAR AWAY!', 10, -75, 100, PAL.ink, { stroke: PAL.cream, sw: 16 }); c.restore() }
  if (t >= 6.3) { const z = outBack(pr(t, 6.3, 6.65)); c.save(); c.translate(290, 640); c.scale(z, z); txt('SWEATERS: 3', 0, 0, 72, PAL.blue, { stroke: PAL.cream, sw: 16 }); c.restore() }
}
function sOrbit(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', 'EARTHSKY · 2027');
  X.headline(t < 9.4 ? ['*FAR?* THINK AGAIN'] : ['*CLOSEST* IN JANUARY'], W, 390, t, t < 9.4 ? T[2] : 9.4, 'dark', 108);
  const cx = 540, cy = 830, rx = 400, ry = 250, sx = cx - 90;
  path(cx, cy, rx, ry, 0, 6.283, 'rgba(143,163,240,.55)'); sun(sx, cy, 82, t);
  earth(cx - rx, cy, 62, t, { face: 'happy' });
  txt('JANUARY', 170, cy + 120, 62, PAL.cream, { a: pr(t, 8.6, 8.9) }); txt('147 million km', 195, cy + 180, 36, PAL.blueSoft, { w: 800, font: FONT.body, a: pr(t, 8.8, 9.1) });
  const ju = pr(t, 10.6, 11.0); if (ju > 0) { c.globalAlpha = ju; earth(cx + rx, cy, 62, t, {}); c.globalAlpha = 1; txt('JULY', 920, cy + 120, 62, PAL.cream, { a: ju }); txt('152 million km', 890, cy + 180, 36, PAL.blueSoft, { w: 800, font: FONT.body, a: ju }) }
  txt('not to scale', 540, 1130, 30, PAL.muteDark, { w: 800, font: FONT.body });
  if (t >= 9.45) { const u = pr(t, 9.45, 10.35); txt(`${Math.round(5 * outCubic(u))} MILLION KM`, 540, 540, 120, PAL.amber, { stroke: PAL.night, sw: 14, a: pr(t, 9.45, 9.6) }); txt('NEARER THAN IN JULY', 540, 640, 46, PAL.cream, { a: pr(t, 10.2, 10.5) }) }
  if (t >= 7.95 && t < 9.4) X.stamp('NOPE!', 760, 600, { u: pr(t, 7.95, 8.35), color: 'coral', size: 110, mode: 'dark' });
  spot(230, 1690, 320, 420);
  P('k', t, 240, 1890, .84, { arms: t < 8.55 ? A.shrug : t < 9.45 ? A.pointL : A.point, face: { brow: -.2, look: [.6, -.6], eye: t > 9.8 ? 1.2 : 1 }, hop: hopAt(t, 7.98, 45) + hopAt(t, 9.9, 55) });
  spot(850, 1690, 300, 400);
  P('b', t, 850, 1890, .8, { cold: true, arms: A.hug, idle: 'wobble', face: { brow: .5, look: [-.6, -.6], eye: t > 9.9 ? 1.25 : 1 } });
}
function sToes(t) {
  const u = t - (T[3] - .05); c.save(); cam(540, t < 13.3 ? 1100 : 1180, t < 13.3 ? 1.28 + u * .03 : 1.28 + (t - 13.3) * .03); roof(t);
  const fz = outCubic(pr(t, 14.45, 14.95));
  P('b', t, 560, FLOOR + 40, 1.0, { cold: true, arms: t < 12.2 ? A.think : t < 13.4 ? A.shrug : t < 14.5 ? A.pointL : A.head, face: { brow: .9, eye: 1.3, pupil: t < 13 ? .18 : .3, look: [t < 13.4 ? -.8 : 0, t > 13.4 && t < 14.5 ? .9 : 0] }, hop: hopAt(t, 11.6, 50) + hopAt(t, 14.55, 40) });
  if (fz > 0) { c.save(); c.globalAlpha = .82 * fz; c.fillStyle = '#BFE6FF'; c.beginPath(); c.roundRect(400, FLOOR + 40 - 120 * fz, 320, 130 * fz, 18); c.fill(); c.restore(); line([[400, FLOOR + 40 - 120 * fz], [720, FLOOR + 40 - 120 * fz]], 7, '#4C8FC0', 2); line([[440, FLOOR - 30], [500, FLOOR - 70]], 6, '#FFFFFF', 1); for (let i = 0; i < 6; i++) line([[420 + i * 55, FLOOR - 80 * fz + 40], [430 + i * 55, FLOOR - 110 * fz + 40]], 5, '#FFFFFF', 2) }
  c.restore(); header(t, 'cream', '');
  if (t < 13.3) txt('CLOSER?!', 540, 460, 150, PAL.blue, { stroke: PAL.cream, sw: 18, a: pr(t, 12.85, 13.0) });
  if (t >= 14.45) txt('FROZEN TOES', 540, 420, 130, PAL.blue, { stroke: PAL.cream, sw: 18, a: pr(t, 14.45, 14.65) });
}
function sTilt(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', 'SCI. AMERICAN');
  X.headline(['IT\'S THE *TILT*'], W, 400, t, T[4] - .3, 'dark', 130);
  const ex = 640, ey = 850, r = 230, tl = .41 * outCubic(pr(t, 16.1, 16.8)); // +23.5 degrees: north pole leans away from the Sun (Sun on the left)
  sun(70, ey, 110, t);
  for (let i = 0; i < 5; i++) { const y = ey - 180 + i * 90, x0 = 230, len = 150; const o = (t * 120 + i * 37) % 60; c.save(); c.setLineDash([34, 26]); c.lineDashOffset = -o; c.strokeStyle = 'rgba(245,182,58,.75)'; c.lineWidth = 9; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + len, y); c.stroke(); c.restore() }
  earth(ex, ey, r, t, { tilt: tl, eq: true, shade: true });
  c.save(); c.translate(ex, ey); c.rotate(tl); line([[0, -r - 90], [0, r + 90]], 10, PAL.cream, 0); c.restore();
  c.save(); c.setLineDash([14, 14]); c.strokeStyle = PAL.muteDark; c.lineWidth = 5; c.beginPath(); c.moveTo(ex, ey - r - 100); c.lineTo(ex, ey - r - 10); c.stroke(); c.restore();
  if (t >= 16.7) { txt('23°', ex + 190, ey - r - 60, 76, PAL.amber, { a: pr(t, 16.7, 16.9) }) }
  if (t >= 17.0) { X.leader(ex + 40, ey - 100, ex + 180, ey + 290, 'OUR HALF', 'dark', { u: pr(t, 17.0, 17.6), side: 'left' }) }
  spot(890, 1720, 300, 390);
  P('b', t, 890, 1895, .76, { cold: true, arms: A.hug, idle: 'wobble', face: { brow: .5, look: [-.6, -.7] } });
  spot(190, 1720, 300, 390);
  P('k', t, 190, 1895, .76, { arms: t < 16.1 ? A.think : A.point, lean: t > 17.4 ? -.09 : 0, face: { brow: -.2, look: [.7, -.7], eye: 1.15 }, hop: hopAt(t, 16.1, 45) });
}
function beamScene(x, label, month, slant, u, t) {
  // one patch of ground: same beam, steep (June) or slanted (December)
  const gy = 960; txt(month, x, 540, 88, PAL.ink);
  c.save(); c.globalAlpha = .85; c.fillStyle = slant ? '#F8DE9B' : '#F5B63A'; const w = 110, spread = slant ? 390 : 130; const tx = slant ? x - 170 : x, ty = 600; const gx = slant ? x + 30 : x;
  const bot = outCubic(u); c.beginPath(); c.moveTo(tx - w / 2, ty); c.lineTo(tx + w / 2, ty); c.lineTo(lerp(tx + w / 2, gx + spread / 2, bot), lerp(ty, gy, bot)); c.lineTo(lerp(tx - w / 2, gx - spread / 2, bot), lerp(ty, gy, bot)); c.closePath(); c.fill(); c.restore();
  circ(tx, ty, 48, PAL.amber); line([[x - 230, gy], [x + 230, gy]], 12, INK, 0);
  if (u >= 1) { c.fillStyle = slant ? '#F2D98F' : '#E8553D'; c.beginPath(); c.ellipse(gx, gy + 4, spread / 2, 22, 0, 0, 7); c.fill() }
  X.label(label, x, 1025, 'cream', { size: 40, align: 'center', a: pr(u, .8, 1) });
}
function sSlant(t) {
  X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); header(t, 'cream', '');
  X.headline(t < 21.25 ? ['SUNLIGHT COMES *SLANTED*'] : ['SPREAD *THIN*'], W, 390, t, t < 21.25 ? T[5] : 21.25, 'cream', t < 21.25 ? 98 : 140);
  beamScene(285, 'small spot, strong', 'JUNE', false, pr(t, 18.55, 19.2), t);
  beamScene(800, 'wide spot, weak', 'DEC', true, pr(t, 19.4, 20.5), t);
  X.label('northern India', 540, 1090, 'cream', { size: 34, align: 'center', color: PAL.mute });
  P('k', t, 200, 1895, .76, { arms: t < 20.4 ? A.point : t < 21.3 ? A.think : A.shrug, face: { brow: .1, look: [.7, -.7] }, hop: hopAt(t, 21.4, 50) });
  P('b', t, 860, 1895, .76, { cold: true, arms: A.hug, idle: 'wobble', face: { brow: .6, look: [-.2, -.8] } });
}
function sAus(t) {
  const sw = outCubic(pr(t, 24.35, 24.75));
  if (sw < 1) { const u = t - (T[6] - .05); c.save(); cam(540, 1180, 1.22 + u * .03); roof(t);
    P('k', t, 380, FLOOR + 60, 1.02, { arms: t < 23.3 ? A.shrug : t < 23.9 ? A.hips : A.point, face: { brow: -.6, eye: .9, look: [.8, 0] }, hop: hopAt(t, 22.75, 50) + hopAt(t, 23.9, 40), tilt: t > 23.3 && t < 23.9 ? -.1 : 0 });
    P('b', t, 800, FLOOR + 60, .9, { cold: true, arms: A.hug, idle: 'wobble', face: { brow: .5, look: [-.8, 0] } });
    c.restore(); header(t, 'cream', ''); txt('DISTANCE?', 540, 470, 140, PAL.blue, { stroke: PAL.cream, sw: 18, a: pr(t, 22.75, 22.95) }) }
  if (sw > 0) { c.save(); c.translate((1 - sw) * W, 0);
    const g = c.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#53B7EE'); g.addColorStop(1, '#CDEFFF'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    sun(870, 700, 90, t); c.fillStyle = '#2C8FC9'; c.fillRect(0, 1230, W, 260); for (let i = 0; i < 9; i++) line([[i * 150 - (t * 40) % 150, 1300], [i * 150 + 60 - (t * 40) % 150, 1285], [i * 150 + 120 - (t * 40) % 150, 1300]], 7, '#E8FAFF', 1); c.fillStyle = '#F4D58D'; c.fillRect(0, 1480, W, 440); line([[0, 1480], [W, 1480]], 9, INK, 1);
    line([[830, 1780], [830, 1180]], 16, INK, 0); shape([[640, 1210], [720, 1090], [830, 1050], [940, 1090], [1020, 1210]], '#E8553D', 8, INK, 1); line([[830, 1050], [760, 1205]], 6, '#F6EFDF', 0); line([[830, 1050], [900, 1205]], 6, '#F6EFDF', 0);
    oval(560, 1700, 70, 70, '#F6EFDF', 8); line([[492, 1700], [628, 1700]], 14, '#E8553D', 0); line([[560, 1632], [560, 1768]], 14, '#2B6FD6', 0);
    header(t, 'cream', ''); txt('AUSTRALIA', 540, 420, 150, PAL.ink, { stroke: PAL.cream, sw: 16 }); txt('DECEMBER = SUMMER', 540, 560, 92, PAL.blue, { stroke: PAL.cream, sw: 16, a: pr(t, 25.0, 25.25) });
    P('k', t, 290, 1885, .92, { arms: t < 25.1 ? A.point : A.up, idle: 'grin', face: { brow: -.3, eyes: t > 25.5 ? 'closed' : undefined }, hop: hopAt(t, 25.15, 60) });
    c.restore() }
}
function sLean(t) {
  X.board(W, H, 'dark', t); header(t, 'dark', 'EARTHSKY · SCI. AMERICAN');
  const lean = outCubic(pr(t, 28.8, 29.2)), ex = 700, ey = 820, r = 180;
  if (t < 28.8) X.headline(['NOT HOW *FAR*...'], W, 410, t, T[7] + .1, 'dark', 130);
  else X.poster('IT\'S THE LEAN', 540, 430, { u: pr(t, 28.8, 29.2), size: 170 });
  sun(130, ey, 100, t); path(130, ey, 570, 250, -.7, .7, 'rgba(143,163,240,.5)');
  earth(ex, ey, r, t, { tilt: .41, eq: true, shade: true }); c.save(); c.translate(ex, ey); c.rotate(.41); line([[0, -r - 80], [0, r + 80]], 10, PAL.cream, 0); c.restore();
  if (t < 28.8) { c.save(); c.globalAlpha = pr(t, 27.0, 27.3); line([[245, ey], [ex - r - 20, ey]], 9, PAL.coral, 0); line([[290, ey - 70], [440, ey + 70]], 16, PAL.coral, 1); line([[440, ey - 70], [290, ey + 70]], 16, PAL.coral, 1); c.restore() }
  spot(540, 1690, 520, 430);
  P('b', t, 420, 1890, .9, { lean: -.2 * lean, tilt: -.14 * lean, arms: t < 27.1 ? A.think : t < 28.8 ? A.shrug : A.up, idle: 'grin', face: { brow: t < 28.8 ? .7 : -.3, look: [.6, -.7], eye: 1.2 }, hop: hopAt(t, 28.9, 50) });
  P('k', t, 800, 1890, .86, { lean: -.2 * lean, tilt: -.1 * lean, arms: A.hips, face: { brow: -.3, look: [-.6, -.4] } });
}
// ---------- captions ----------
const CAP = [[0, .76, "You're not gonna", ''], [.78, 1.18, 'like this...', 'this...'], [1.2, 1.66, "It's winter,", 'winter,'], [1.68, 2.55, "and we're flying", ''], [2.58, 3.6, 'TOWARDS the Sun!', 'TOWARDS'],
  [4.14, 4.82, 'Towards it?!', ''], [4.85, 5.95, "Bro, we're obviously FAR!", 'FAR!'], [6.1, 7.36, "I'm wearing THREE sweaters!", 'THREE'],
  [7.9, 8.28, 'NOPE!', 'NOPE!'], [8.3, 9.42, "In January, we're CLOSEST!", 'CLOSEST!'], [9.45, 10.1, 'Five MILLION', 'MILLION'], [10.12, 11.45, 'kilometres closer than July!', 'July!'],
  [12.15, 12.85, 'Five MILLION?', 'MILLION?'], [12.87, 13.5, 'Closer?', ''], [13.55, 14.6, 'Then why are my toes', ''], [14.65, 15.25, 'FROZEN?!', 'FROZEN?!'],
  [15.22, 15.95, 'Psst...', ''], [16.03, 16.66, "it's the TILT!", 'TILT!'], [16.68, 17.4, 'Right now, our half', ''], [17.42, 18.45, 'is leaning AWAY!', 'AWAY!'],
  [18.5, 19.5, 'So the sunlight', ''], [19.52, 20.35, 'lands all slanted', 'slanted'], [20.45, 21.1, 'and spreads...', ''], [21.3, 22.16, 'super THIN!', 'THIN!'],
  [22.65, 23.25, 'Distance?!', 'Distance?!'], [23.28, 23.82, 'Oh really?', ''], [23.85, 24.38, 'Tell me, genius:', ''], [24.42, 25.08, 'why is Australia', 'Australia'], [25.1, 25.9, 'having SUMMER?!', 'SUMMER?!'],
  [26.5, 26.95, 'Wait...', ''], [26.97, 28.0, "so it's not how FAR we are?", 'FAR'], [28.02, 28.75, "It's how we", ''], [28.78, 30.6, 'LEAN!!', 'LEAN!!']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sFar, sOrbit, sToes, sTilt, sSlant, sAus, sLean];
const ST = [0, T[1] - .45, T[2] - .02, T[3] - .03, T[4] - .03, T[5] - .02, T[6] - .02, T[7] - .02, DUR + 1];
const CY = [1190, 1400, 1215, 1660, 1225, 1190, 1400, 1180];
export function draw(rt) {
  RT = rt; const t = warp(rt); setBoil(Math.floor(rt * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, i === 6 && t >= 24.45 ? 1080 : CY[i]);
  c.restore();
}
export const cues = [];
