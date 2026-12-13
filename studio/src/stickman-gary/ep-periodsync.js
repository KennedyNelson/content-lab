// 2026-12-13 FunWithKen (YouTube Short), Type 1 funny knowledge, lane B taboo-but-normal (mild, periods education): "period syncing" is a myth.
// Family C hand-drawn: styles-pack CHALKBOARD (green board, chalk strokes drawn on with grain + boil, hatching, yellow/pink/sky accent chalks).
// Chalk-drawn friends (not the stickman engine, not looks.js). Fonts: Cabin Sketch + Patrick Hand (OFL, studio/fonts).
// Sources (episodes/2026-12-13-periodsync/script.json): McClintock, Nature 1971 (135 college women in dorms); Wilson 1992 re-analysis (errors removed significance);
// Clue + University of Oxford 2016 (360 pairs: 273 diverged, 79 converged); Yang & Schank 2006 Human Nature (186 women, a year, no synchrony);
// Strassmann 1999 Human Reproduction (28-day cycles: max 14 days apart, average ~7, half the time closer; periods >= 5 days so overlap is expected by chance).
import * as X from './explain.js';
const f1 = new FontFace('Sketch', 'url(/fonts/CabinSketch-Bold.ttf)'), f2 = new FontFace('Hand', 'url(/fonts/PatrickHand-Regular.ttf)');
await f1.load(); await f2.load(); document.fonts.add(f1); document.fonts.add(f2);
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end), PH = L.map(l => l.ph);
const W = 1080, H = 1920;
const CH = '#f1efe6', YEL = '#f6d55c', PINK = '#f49ac1', SKY = '#8fd3f4', DIMC = 'rgba(241,239,230,.55)';
let main, c, layer, lc, board, grain, WORDS = [], BOIL = 0;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const s = 1.7; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2) };
function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
export function init(cx, words) {
  main = cx; X.bindExplain(main); WORDS = words || [];
  layer = document.createElement('canvas'); layer.width = W; layer.height = H; lc = layer.getContext('2d');
  // board: green slate with soft eraser smears
  board = document.createElement('canvas'); board.width = W; board.height = H; const b = board.getContext('2d');
  const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f4a3a'); g.addColorStop(1, '#203328'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  const R = rng(13); b.filter = 'blur(28px)';
  for (let i = 0; i < 26; i++) { b.globalAlpha = .035 + R() * .05; b.fillStyle = '#e8efe6'; b.beginPath(); b.ellipse(R() * W, R() * H, 120 + R() * 260, 30 + R() * 60, (R() - .5) * .8, 0, 7); b.fill() }
  b.filter = 'none'; b.globalAlpha = 1;
  for (let i = 0; i < 9000; i++) { b.fillStyle = `rgba(255,255,255,${R() * .035})`; b.fillRect(R() * W, R() * H, 2, 2) }
  const v = b.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); b.fillStyle = v; b.fillRect(0, 0, W, H);
  // grain: specks removed from the chalk layer so strokes read as chalk
  grain = document.createElement('canvas'); grain.width = W; grain.height = H; const gr = grain.getContext('2d'); const R2 = rng(7);
  for (let i = 0; i < 60000; i++) { gr.fillStyle = `rgba(0,0,0,${.25 + R2() * .55})`; const s = R2() < .8 ? 1.5 : 3; gr.fillRect(R2() * W, R2() * H, s, s) }
  buildCaptions();
}
// ---------- chalk primitives (draw into c = layer ctx) ----------
function chalk(pts, k = 1, col = CH, w = 7, seed = 1) {
  if (k <= 0 || pts.length < 2) return;
  // resample so the reveal is even along the length
  let tot = 0; const Ls = [0]; for (let i = 1; i < pts.length; i++) { tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); Ls.push(tot) }
  const upto = tot * clamp(k), step = 9, P = []; let j = 0;
  for (let s = 0; s <= upto; s += step) { while (j < Ls.length - 2 && Ls[j + 1] < s) j++; const f = (s - Ls[j]) / ((Ls[j + 1] - Ls[j]) || 1); P.push([lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)]) }
  if (k >= 1) P.push(pts[pts.length - 1]); if (P.length < 2) return;
  const bs = seed * 31 + BOIL * 7;
  for (let pass = 0; pass < 3; pass++) {
    c.beginPath(); c.strokeStyle = col; c.globalAlpha = pass ? .42 : .9; c.lineWidth = w * (pass ? .55 : 1); c.lineCap = 'round'; c.lineJoin = 'round';
    P.forEach(([x, y], i) => { const jx = (hash(bs + i * 7 + pass * 101) - .5) * 3.2, jy = (hash(bs + i * 13 + pass * 57) - .5) * 3.2; i ? c.lineTo(x + jx, y + jy) : c.moveTo(x + jx, y + jy) }); c.stroke();
  }
  c.globalAlpha = 1;
}
const seg = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]];
const arc = (cx, cy, r, a0 = 0, a1 = Math.PI * 2, ry = r, n = 48, wob = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n, rr = 1 + wob * Math.sin(a * 3 + 1); return [cx + Math.cos(a) * r * rr, cy + Math.sin(a) * ry * rr] });
const rectP = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y + 2]];
function loop(cx, cy, rx, ry, k, col = YEL, w = 6, seed = 3) { chalk(arc(cx, cy, rx, -2.2, -2.2 + Math.PI * 2.15, ry, 60, .04), k, col, w, seed) }  // hand-drawn circling
function dot(x, y, r, col = CH, a = 1) { if (a <= 0) return; c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x + (hash(BOIL + x) - .5) * 1.5, y, r, 0, 7); c.fill(); c.globalAlpha = 1 }
function hatch(poly, k = 1, col = CH, gap = 14, w = 3.5, seed = 5, ang = 1) {
  if (k <= 0) return; c.save(); c.beginPath(); poly.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
  const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), x0 = Math.min(...xs) - 200, x1 = Math.max(...xs) + 200, y0 = Math.min(...ys), y1 = Math.max(...ys);
  const n = Math.ceil((x1 - x0) / gap), m = Math.floor(n * clamp(k));
  for (let i = 0; i < m; i++) { const x = x0 + i * gap; chalk([[x, y1 + 10], [x + (y1 - y0 + 20) * .6 * ang, y0 - 10]], 1, col, w, seed + i) }
  c.restore() }
function write(s, x, y, size, k = 1, col = CH, o = {}) {
  if (k <= 0) return; c.save(); c.font = `${o.font === 'hand' ? '' : 'bold '}${size}px ${o.font === 'hand' ? 'Hand' : 'Sketch'}`; c.textAlign = 'left'; c.textBaseline = 'middle';
  const w = c.measureText(s).width, al = o.align || 'center', x0 = al === 'center' ? -w / 2 : al === 'right' ? -w : 0;
  c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.z) c.scale(o.z, o.z);
  c.beginPath(); c.rect(x0 - 10, -size, (w + 20) * clamp(k), size * 2); c.clip();
  c.globalAlpha = o.a == null ? 1 : o.a; c.fillStyle = col; c.fillText(s, x0 + (hash(BOIL) - .5) * 1.4, 0); c.globalAlpha *= .35; c.fillText(s, x0 + 1.5, 1.2); c.restore(); return w }
function arrow(x1, y1, x2, y2, k, col = CH, w = 6) { chalk(seg(x1, y1, x2, y2), k, col, w, 9); if (k >= 1) { const a = Math.atan2(y2 - y1, x2 - x1); chalk([[x2 - Math.cos(a - .5) * 30, y2 - Math.sin(a - .5) * 30], [x2, y2], [x2 - Math.cos(a + .5) * 30, y2 - Math.sin(a + .5) * 30]], 1, col, w, 10) } }
function eraserSmudge(x, y, w, h, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.filter = 'blur(10px)'; c.fillStyle = 'rgba(220,230,220,.16)'; c.beginPath(); c.ellipse(x, y, w, h, -.08, 0, 7); c.fill(); c.restore() }
// ---------- chalk friend ----------
function girl(x, y, s, o = {}) {
  const k = o.k == null ? 1 : o.k, hc = o.hc || PINK, top = o.top || SKY; c.save(); c.translate(x, y + (o.hop || 0)); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.lean || 0);
  const sd = o.seed || 1, P = (pts, kk = k, col = CH, w = 7, sg = 0) => chalk(pts, kk, col, w / Math.abs(s) * .9, sd * 50 + sg);
  // legs + shoes
  P(seg(-28, -40, -34, 62), k, CH, 7, 1); P(seg(28, -40, 34, 62), k, CH, 7, 2); P(seg(-34, 62, -58, 64), k, CH, 7, 3); P(seg(34, 62, 58, 64), k, CH, 7, 4);
  // dress / top (hatched)
  const body = [[-50, -236], [50, -236], [82, -36], [-82, -36]]; P([...body, body[0]], k, top, 7, 5); hatch(body, k, top, 16, 3, sd * 50 + 6);
  // arms
  const A = { down: [[-50, -224, -80, -130, -82, -70], [50, -224, 80, -130, 82, -70]], up: [[-50, -224, -112, -300, -128, -380], [50, -224, 112, -300, 128, -380]],
    head: [[-50, -224, -112, -262, -62, -330], [50, -224, 112, -262, 62, -330]], fold: [[-50, -224, -74, -150, 34, -150], [50, -224, 74, -142, -34, -160]],
    hug: [[-50, -224, -80, -130, -82, -70], [50, -224, 120, -205, 190, -215]], mug: [[-50, -224, -80, -130, -82, -70], [50, -224, 74, -140, 40, -176]],
    point: [[-50, -224, -80, -130, -82, -70], [50, -224, 120, -250, 175, -300]], slump: [[-50, -224, -66, -140, -40, -80], [50, -224, 66, -140, 40, -80]] }[o.arms || 'down'];
  A.forEach(([a, b, cx, cy, d, e], i) => P([[a, b], [cx, cy], [d, e]], k, CH, 7, 7 + i));
  if (o.arms === 'mug') { P(rectP(22, -206, 44, 52), k, YEL, 6, 9); P(arc(70, -180, 14, -1.5, 1.5, 16, 12), k, YEL, 5, 10) }
  // head
  P(arc(0, -300, 56, -Math.PI / 2, Math.PI * 1.5, 60, 48, .02), k, CH, 7, 11);
  // hair
  if (o.hair === 'long') { const hp = [[-60, -300], ...arc(0, -300, 62, Math.PI, Math.PI * 2, 66, 30), [60, -300], [66, -214], [42, -214], [44, -300], ...arc(0, -300, 44, 0, -Math.PI, 40, 20).slice(1), [-44, -300], [-42, -214], [-66, -214], [-60, -300]];
    P(hp, k, hc, 6, 12); hatch(hp, k, hc, 13, 3, sd * 50 + 13, -1) }
  else { const hp = [...arc(0, -300, 60, Math.PI * 1.02, Math.PI * 1.98, 64, 24)]; hp.push([46, -318], [0, -342], [-46, -318], hp[0]); P(hp, k, hc, 6, 14); hatch(hp, k, hc, 12, 3, sd * 50 + 15, -1);
    P(arc(0, -372, 26, 0, Math.PI * 2, 26, 20), k, hc, 6, 16); hatch(arc(0, -372, 26, 0, Math.PI * 2, 26, 20), k, hc, 10, 3, sd * 50 + 17) }
  // face
  const fa = clamp(k * 2 - 1), ey = o.eyes || 'normal';
  if (fa > 0) {
    if (ey === 'wide') { P(arc(-21, -304, 10, 0, 7, 12, 14), fa, CH, 4, 18); P(arc(21, -304, 10, 0, 7, 12, 14), fa, CH, 4, 19); dot(-21, -303, 3.5); dot(21, -303, 3.5) }
    else if (ey === 'squint') { P(seg(-32, -303, -12, -301), fa, CH, 5, 18); P(seg(12, -301, 32, -303), fa, CH, 5, 19) }
    else if (ey === 'closed') { P(arc(-21, -306, 10, .3, Math.PI - .3, 7, 8), fa, CH, 4, 18); P(arc(21, -306, 10, .3, Math.PI - .3, 7, 8), fa, CH, 4, 19) }
    else { dot(-21, -304, 5.5, CH, fa); dot(21, -304, 5.5, CH, fa) }
    const br = o.brows || 0; P(seg(-32, -326 + br * 6, -12, -330 - br * 2), fa, CH, 4, 20); P(seg(12, -330 - br * 2, 32, -326 + br * 6), fa, CH, 4, 21);
    const m = o.mouth || 'smile', tk = o.talk || 0;
    if (m === 'smile') P(arc(0, -278, 18, .35, Math.PI - .35, 12, 10), fa, CH, 4.5, 22);
    else if (m === 'frown') P(arc(0, -260, 16, Math.PI + .5, Math.PI * 2 - .5, 10, 10), fa, CH, 4.5, 22);
    else if (m === 'flat') P(seg(-12, -270, 12, -270), fa, CH, 4.5, 22);
    else { const r = 8 + 9 * tk; P(arc(0, -270, m === 'o' ? 11 : 14, 0, Math.PI * 2, m === 'o' ? 13 + 3 * tk : r, 16), fa, CH, 4.5, 22) }
    if (o.blush) { dot(-36, -282, 8, PINK, .45 * fa); dot(36, -282, 8, PINK, .45 * fa) }
  }
  c.restore();
}
const talking = (t, i) => (t >= T[i] && t <= E[i]) ? .5 + .5 * Math.abs(Math.sin(t * 17)) : 0;
// ---------- small props ----------
function calendar(x, y, s, k, hiRow, col = PINK, seed = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); const w = 300, h = 270;
  chalk(rectP(-w / 2, -h / 2, w, h), k, CH, 6, seed); chalk(seg(-w / 2, -h / 2 + 50, w / 2, -h / 2 + 50), k, CH, 5, seed + 1);
  [-90, 90].forEach((dx, i) => chalk(seg(dx, -h / 2 - 22, dx, -h / 2 + 14), k, CH, 6, seed + 2 + i));
  const gk = pr(k, .4, 1); for (let r = 0; r < 5; r++) for (let q = 0; q < 7; q++) dot(-w / 2 + 28 + q * 41, -h / 2 + 78 + r * 40, 4, DIMC, gk);
  if (hiRow != null) { const hk = pr(k, .7, 1); loop(0, -h / 2 + 78 + hiRow * 40, 150, 22, hk * 1.02, col, 5, seed + 9) }
  c.restore() }
function car(x, y, s, k, lamp, label, labCol = CH, seed = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const body = [[-150, 0], [-140, -90], [-100, -100], [-75, -180], [75, -180], [100, -100], [140, -90], [150, 0], [-150, 0]];
  chalk(body, k, CH, 7, seed); chalk(rectP(-62, -168, 124, 62), k, SKY, 5, seed + 1); hatch(rectP(-62, -168, 124, 62), k * .6, SKY, 18, 2.5, seed + 2);
  chalk(rectP(-40, -60, 80, 30), k, CH, 4, seed + 3);  // plate
  [-100, 100].forEach((dx, i) => { chalk(arc(dx, 8, 28, Math.PI, Math.PI * 2, 22, 16), k, CH, 7, seed + 4 + i); hatch([[dx - 30, 0], [dx + 30, 0], [dx + 30, 30], [dx - 30, 30]], k, CH, 9, 3, seed + 6 + i) });
  // the blinker lamp (left rear)
  chalk(arc(-112, -62, 20, 0, Math.PI * 2, 20, 20), k, YEL, 5, seed + 8);
  if (lamp > 0) { c.save(); c.globalAlpha = lamp; const g = c.createRadialGradient(-112, -62, 0, -112, -62, 90); g.addColorStop(0, 'rgba(255,200,70,.95)'); g.addColorStop(.3, 'rgba(255,190,60,.45)'); g.addColorStop(1, 'rgba(255,190,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(-112, -62, 90, 0, 7); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(-112, -62, 17, 0, 7); c.fill(); c.restore() }
  if (label) write(label, 0, 92, 54, pr(k, .5, 1), labCol, { font: 'hand' });
  c.restore() }
function heart(x, y, s, k, crack = 0, fill = 1, col = PINK, seed = 1) {
  const P = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; P.push([x + s * 16 * Math.pow(Math.sin(a), 3), y - s * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]) }
  chalk(P, k, col, 7, seed); hatch(P, k * fill, col, 12, 3, seed + 1);
  if (crack > 0) chalk([[x, y - s * 5], [x - s * 3, y + s * 1], [x + s * 3, y + s * 5], [x - s * 2, y + s * 9], [x + s * 1, y + s * 14]], crack, '#203328', 8, seed + 3) }
// ---------- scenes ----------
const camz = (lt, rate = .012, cx = 540, cy = 900) => { const z = 1 + rate * lt; c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) };
function s1(t) { // hook: PERIOD SYNC? two calendars, same week circled... MYTH
  const p = PH[0]; camz(t, .01);
  write('PERIOD', 540, 330, 150, 1, CH); write('SYNC?', 540, 480, 150, 1, YEL);
  calendar(300, 860, 1, .82 + .18 * pr(t, .05, .6), 2, PINK, 1); calendar(780, 860, 1, .82 + .18 * pr(t, .1, .7), 2, PINK, 20);
  write('you', 300, 1050, 56, pr(t, .9, 1.4), CH, { font: 'hand' }); write('your bestie', 780, 1050, 56, pr(t, 1.1, 1.6), CH, { font: 'hand' });
  const eq = pr(t, 2.0, 2.5); chalk(seg(505, 845, 575, 845), eq, YEL, 8, 30); chalk(seg(505, 880, 575, 880), eq, YEL, 8, 31);
  write('same week?', 540, 1160, 64, pr(t, 2.4, 3.2), PINK, { font: 'hand' });
  const xk = pr(t, p[3] - .1, p[3] + .35), xk2 = pr(t, p[3] + .2, p[3] + .55); chalk(seg(420, 740, 660, 990), xk, CH, 12, 40); chalk(seg(660, 740, 420, 990), xk2, CH, 12, 41);
  const mk = pr(t, p[3] + .5, p[3] + .9); if (mk > 0) { write('MYTH', 540, 1330, 170, 1, PINK, { rot: -.07, z: lerp(1.5, 1, oc(mk)), a: mk }); loop(540, 1325, 260, 110, pr(t, p[3] + .9, p[3] + 1.4), YEL, 7, 42) }
}
function dorm(k, seed = 60) { // window, poster, couch
  chalk(rectP(640, 330, 280, 300), k, CH, 6, seed); chalk(seg(780, 330, 780, 630), k, CH, 4, seed + 1); chalk(seg(640, 480, 920, 480), k, CH, 4, seed + 2);
  chalk([[620, 320], [660, 470], [630, 640]], k, PINK, 5, seed + 3); chalk([[940, 320], [900, 470], [930, 640]], k, PINK, 5, seed + 4);
  dot(720, 390, 22, YEL, .8 * k);   // moon/sun
  chalk(rectP(150, 380, 200, 250), k, SKY, 5, seed + 5); write('BFFs', 250, 500, 60, k, SKY, { font: 'hand' });
  const couch = [[110, 1260], [110, 1120], [190, 1120], [190, 1190], [890, 1190], [890, 1120], [970, 1120], [970, 1260], [110, 1260]]; chalk(couch, k, YEL, 7, seed + 6);
  chalk(seg(150, 1260, 150, 1310), k, YEL, 6, seed + 7); chalk(seg(930, 1260, 930, 1310), k, YEL, 6, seed + 8); chalk(seg(60, 1312, 1020, 1312), k, DIMC, 5, seed + 9);
}
function s2(t0, t) { // bestie outrage, they live together
  const lt = t - t0, p = PH[1]; camz(lt, .015, 540, 1000); dorm(pr(lt, 0, .6));
  const hop = -Math.sin(pr(t, T[1], T[1] + .45) * Math.PI) * 60;
  girl(360, 1150, 1.15, { hair: 'bun', hc: PINK, top: SKY, arms: 'up', eyes: 'wide', mouth: 'talk', talk: talking(t, 1), brows: 1, hop, seed: 1 });
  girl(730, 1190, 1.1, { hair: 'long', hc: YEL, top: PINK, arms: 'mug', eyes: 'normal', mouth: 'smile', seed: 2 });
  write('WE LIVE TOGETHER!', 540, 230, 84, pr(t, p[1] - .1, p[1] + .5), YEL);
  const mk = pr(t, p[2] - .1, p[2] + .5); write('same week, every month', 540, 1430, 58, mk, PINK, { font: 'hand' });
  for (let i = 0; i < 6; i++) { const u = pr(t, p[3] + i * .1, p[3] + i * .1 + .3); chalk(rectP(200 + i * 116, 1490, 90, 60), u, CH, 4, 70 + i); dot(245 + i * 116, 1520, 10, PINK, u) }
}
function s3(t0, t) { // 1971: one study, 135 college women in dorms
  const lt = t - t0, p = PH[2]; camz(lt, .014);
  write('1971', 540, 360, 210, pr(lt, .05, .6), YEL);
  write('one study', 540, 530, 70, pr(t, p[2] - .1, p[2] + .5), CH, { font: 'hand' }); loop(540, 528, 190, 55, pr(t, p[2] + .3, p[2] + .9), PINK, 5, 80);
  const bk = pr(lt, .2, 1.4); chalk([[230, 1330], [230, 830], [540, 680], [850, 830], [850, 1330], [230, 1330]], bk, CH, 7, 81);
  for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const u = pr(lt, .8 + (r * 5 + q) * .04, 1.1 + (r * 5 + q) * .04); chalk(rectP(270 + q * 116, 880 + r * 108, 66, 70), u, SKY, 4, 90 + r * 5 + q);
    if (t > p[3]) dot(303 + q * 116, 920 + r * 108, 13, PINK, pr(t, p[3] + (r * 5 + q) * .03, p[3] + .3 + (r * 5 + q) * .03)) }
  chalk(rectP(500, 1240, 80, 90), bk, CH, 5, 120);
  const n = Math.round(135 * oc(pr(t, p[3], p[3] + 1.0))); write(String(n), 540, 1440, 120, pr(t, p[3] - .1, p[3] + .2), YEL);
  write('college women, in dorms', 540, 1530, 52, pr(t, p[4] || p[3] + .8, (p[4] || p[3] + .8) + .5), CH, { font: 'hand' });
  write('McClintock, Nature, 1971', 540, 180, 36, pr(lt, .4, .9), DIMC, { font: 'hand' });
}
function s4(t0, t) { // re-checked: effect vanished
  const lt = t - t0, p = PH[3], er = p[2] || T[3] + 3; camz(lt, .012);
  write('THE RESULT:', 540, 380, 70, pr(lt, 0, .5), CH);
  // SYNC! with a tick, erased progressively at "vanished"
  const ek = sm(pr(t, er - .2, er + 1.3)); const ex = lerp(170, 940, ek);
  c.save(); if (ek > 0) { c.beginPath(); c.rect(ex, 0, W, H); c.clip() }
  write('SYNC!', 500, 700, 220, pr(lt, .1, .7), YEL); chalk([[790, 690], [830, 740], [920, 610]], pr(lt, .6, 1.0), PINK, 12, 130); c.restore();
  if (ek > 0 && ek < 1) { eraserSmudge(lerp(170, ex, .5), 700, (ex - 170) / 2 + 40, 110, .9); c.save(); c.translate(ex, 700); c.rotate(-.1); chalk(rectP(-50, -130, 100, 260), 1, CH, 6, 131); hatch(rectP(-50, -130, 100, 80), 1, '#c69a63', 10, 4, 132); c.restore() }
  if (ek >= 1) eraserSmudge(555, 700, 420, 110, .9);
  // magnifier sweeping the numbers
  const mk = pr(t, p[0] + .2, p[0] + 1.2), mx = lerp(260, 700, sm(pr(t, p[0] + .6, er))); if (er > t - 1) { chalk(arc(mx, 1060, 85, 0, Math.PI * 2, 85, 40), mk, CH, 7, 133); chalk(seg(mx + 60, 1120, mx + 150, 1210), mk, CH, 12, 134) }
  write('re-checked the math', 540, 1340, 64, pr(lt, .6, 1.3), CH, { font: 'hand' });
  write('→ not significant', 540, 1430, 64, pr(t, er + .3, er + 1.0), PINK, { font: 'hand' });
  write('re-analysis: Wilson, 1992', 540, 180, 36, pr(lt, .4, .9), DIMC, { font: 'hand' });
}
function s5(t0, t) { // bestie panic: then why?!
  const lt = t - t0; camz(lt, .02, 540, 1000);
  girl(540, 1380, 1.9, { hair: 'bun', hc: PINK, top: SKY, arms: 'head', eyes: 'wide', mouth: 'talk', talk: talking(t, 4), brows: 1.4, seed: 3, lean: Math.sin(lt * 5) * .015 });
  [[200, 520, 150, YEL, 0], [860, 470, 170, PINK, .25], [170, 900, 110, SKY, .5], [900, 860, 120, YEL, .7], [540, 330, 100, CH, .9]].forEach(([x, y, s, col, d], i) => { const u = pr(lt, d, d + .3); if (u > 0) write('?', x, y + Math.sin(lt * 3 + i) * 6, s, 1, col, { z: lerp(1.6, 1, ob(u)), a: u, rot: (i % 2 ? .2 : -.15) }) });
  write('THEN WHY?!', 540, 1530, 96, pr(t, PH[4][1] || T[4] + .8, (PH[4][1] || T[4] + .8) + .4), YEL);
}
// blinker phase: matches asm.py clicks (car A every .84 s, car B every .70 s, B offset .6: in step around the 4th flash, then apart)
const lampOn = (t, t0, r, off) => { const lt = t - t0 - off; if (lt < 0) return 0; const ph = (lt % r) / r; return ph < .42 ? 1 - pr(ph, .3, .42) : 0 };
function s6(t0, t) { // two blinkers at different speeds
  const lt = t - t0, b0 = T[5] + .6, p = PH[5]; camz(lt, .01);
  write('BECAUSE...', 540, 260, 84, pr(lt, .1, .5), CH); write('MATH!', 540, 380, 130, pr(t, p[1] - .1, p[1] + .3), YEL);
  const k = pr(t, p[2] - .3, p[2] + .6);
  const la = t < E[5] + .3 ? lampOn(t, b0, .84, 0) : 0, lb = t < E[5] + .3 ? lampOn(t, b0, .70, .6) : 0;
  car(290, 960, 1.25, k, la * k, 'cycle A', PINK, 140); car(790, 960, 1.25, k, lb * k, 'cycle B', SKY, 160);
  write('tick... tick...', 290, 1150, 46, pr(t, p[2] + .3, p[2] + .8), DIMC, { font: 'hand' }); write('tick.... tick....', 790, 1150, 46, pr(t, p[2] + .5, p[2] + 1), DIMC, { font: 'hand' });
  const both = la > .5 && lb > .5; if (both && t > p[4] - .6) write('TOGETHER!', 540, 1330, 90, 1, YEL, { rot: -.04 });
  else if (t > p[4] - .6) write('together...', 540, 1330, 66, pr(t, p[4] - .6, p[4]), DIMC, { font: 'hand' });
  write('...then apart', 540, 1440, 66, pr(t, p[5] || p[4] + 1.4, (p[5] || p[4] + 1.4) + .5), PINK, { font: 'hand' });
}
function s7(t0, t) { // the cycle wheel: max 14 days apart, half the time < 7, 5-day periods overlap
  const lt = t - t0, p = PH[6], cx = 540, cy = 860, R = 300; camz(lt, .012, cx, cy);
  write('one cycle ≈ a month', 540, 300, 72, pr(lt, 0, .6), CH, { font: 'hand' });
  chalk(arc(cx, cy, R, -Math.PI / 2, Math.PI * 1.5, R, 90, .01), pr(lt, 0, .9), CH, 7, 170);
  for (let d = 0; d < 28; d++) { const a = -Math.PI / 2 + d / 28 * Math.PI * 2; chalk(seg(cx + Math.cos(a) * (R - 18), cy + Math.sin(a) * (R - 18), cx + Math.cos(a) * (R + 4), cy + Math.sin(a) * (R + 4)), pr(lt, .3 + d * .02, .5 + d * .02), DIMC, 4, 180 + d) }
  const per = 5 / 28 * Math.PI * 2, a0 = -Math.PI / 2;
  const bandArc = (aS, col, rr, k, sd) => { for (let j = 0; j < 3; j++) chalk(arc(cx, cy, rr + j * 9, aS, aS + per * k, rr + j * 9, 20), 1, col, 8, sd + j) };
  const kA = pr(lt, .5, 1.1); if (kA > 0) bandArc(a0, PINK, R + 22, kA, 210);
  // friend B's period moves: 14 days apart -> under 7 days -> 3 days (overlap)
  const s1t = p[1] || T[6] + 1.1, s2t = p[4] || T[6] + 3.2, s3t = p[6] || T[6] + 4.7;
  let dB = 14; dB = lerp(14, 6, sm(pr(t, s2t - .2, s2t + .6))); dB = lerp(dB, 3, sm(pr(t, s3t - .2, s3t + .6)));
  const kB = pr(t, s1t - .3, s1t + .3); if (kB > 0) bandArc(a0 + dB / 28 * Math.PI * 2, SKY, R + 22, kB, 220);
  write('you', cx + Math.cos(a0 + per / 2) * (R + 110), cy + Math.sin(a0 + per / 2) * (R + 90) - 10, 46, kA, PINK, { font: 'hand' });
  const bm = a0 + dB / 28 * Math.PI * 2 + per / 2; write('bestie', cx + Math.cos(bm) * (R + 120), cy + Math.sin(bm) * (R + 100), 46, kB, SKY, { font: 'hand' });
  // centre label
  const lab = t < s2t ? 'max 14 days apart' : t < s3t ? 'half the time: < 7 days' : '5-day periods';
  write(lab, cx, cy - 10, 56, pr(t, t < s2t ? s1t : t < s3t ? s2t : s3t, (t < s2t ? s1t : t < s3t ? s2t : s3t) + .5), t < s3t ? CH : YEL, { font: 'hand' });
  const ov = pr(t, p[7] - .3 || T[6] + 5.6, (p[7] || T[6] + 5.9) + .2); if (ov > 0) { write('OVERLAP!', 540, 1330, 130, 1, YEL, { z: lerp(1.5, 1, ob(ov)), a: ov, rot: -.05 }); hatch(arc(cx, cy, R + 50, a0 + 3 / 28 * Math.PI * 2, a0 + per, R + 50, 10).concat(arc(cx, cy, R + 8, a0 + per, a0 + 3 / 28 * Math.PI * 2, R + 8, 10)), ov, CH, 8, 3, 230) }
  write('Strassmann, Human Reproduction, 1999', 540, 1450, 34, pr(lt, .6, 1), DIMC, { font: 'hand' });
}
function s8(t0, t) { // bestie suspicious
  const lt = t - t0; camz(lt, .02, 540, 1100);
  girl(420, 1360, 1.6, { hair: 'bun', hc: PINK, top: SKY, arms: 'fold', eyes: 'squint', mouth: 'talk', talk: talking(t, 7) * .6, brows: -1, seed: 4 });
  const mk = pr(lt, .3, 1.0); c.save(); c.translate(810, 640); c.rotate(-.2); chalk(arc(0, 0, 110, 0, Math.PI * 2, 110, 40), mk, YEL, 8, 240); chalk(seg(80, 80, 190, 190), mk, YEL, 14, 241); c.restore();
  write('TESTED?', 790, 860, 80, pr(t, PH[7][2] || T[7] + 1.8, (PH[7][2] || T[7] + 1.8) + .4), CH);
}
function s9(t0, t) { // 360 pairs, 273 drifted apart
  const lt = t - t0, p = PH[8], ap = p[4] || T[8] + 3.6; camz(lt, .008);
  write('Oxford + a period app', 540, 260, 66, pr(lt, .2, .8), CH, { font: 'hand' });
  const nk = pr(t, p[2] - .2, p[2] + .8), shown = Math.round(360 * nk); write(String(shown), 540, 380, 110, pr(t, p[2] - .2, p[2] + .1), CH); write('pairs', 540, 470, 52, pr(t, p[2], p[2] + .4), DIMC, { font: 'hand' });
  const sep = sm(pr(t, ap - .1, ap + 1.0)), R = rng(273); const IDX = Array.from({ length: 360 }, (_, i) => i).sort(() => R() - .5); const apart = new Set(IDX.slice(0, 273));
  for (let i = 0; i < 360; i++) { if (i >= shown) break; const r = Math.floor(i / 18), q = i % 18, x = 140 + q * 47, y = 590 + r * 40, isA = apart.has(i);
    const d = isA ? 7 + 9 * sep : 7 - 2 * sep * 0; dot(x - d, y, 6, isA && sep > 0 ? PINK : CH, .95); dot(x + d, y, 6, isA && sep > 0 ? PINK : (sep > 0 ? YEL : CH), .95) }
  const big = pr(t, ap - .1, ap + .3); if (big > 0) { write(String(Math.round(273 * oc(pr(t, ap, ap + .9)))), 540, 1470, 170, 1, YEL, { z: lerp(1.3, 1, ob(big)), a: big }) }
  write('drifted APART', 540, 1580, 60, pr(t, ap + .5, ap + 1.0), PINK, { font: 'hand' });
  write('Clue + University of Oxford, 2016', 540, 180, 34, pr(lt, .4, .9), DIMC, { font: 'hand' });
}
function s10(t0, t) { // sad: our bond is a coincidence
  const lt = t - t0, p = PH[9], ck = p[3] || T[9] + 2.4; camz(lt, .012, 540, 1000); dorm(1, 300);
  girl(360, 1150, 1.15, { hair: 'bun', hc: PINK, top: SKY, arms: 'slump', eyes: 'normal', mouth: 'frown', talk: 0, brows: -1.2, seed: 5, lean: .06 * pr(lt, 0, .6) });
  girl(730, 1190, 1.1, { hair: 'long', hc: YEL, top: PINK, arms: 'mug', eyes: 'normal', mouth: 'flat', seed: 6 });
  heart(540, 690, 5, pr(lt, .1, .7), pr(t, ck, ck + .6), 1, PINK, 310);
  write('coincidence?', 540, 1450, 80, pr(t, ck, ck + .6), CH, { font: 'hand' });
}
function s11(t0, t) { // payoff: friendship real; the sync? two blinkers that happened to match
  const lt = t - t0, p = PH[10], m = p[p.length - 1], b0 = m + .2; camz(lt, .012, 540, 1000);
  girl(420, 1240, 1.1, { hair: 'bun', hc: PINK, top: SKY, arms: 'hug', eyes: t > p[1] ? 'closed' : 'normal', mouth: 'smile', blush: 1, seed: 7, lean: .05 });
  girl(660, 1250, 1.08, { hair: 'long', hc: YEL, top: PINK, arms: 'hug', eyes: 'closed', mouth: 'smile', blush: 1, seed: 8, flip: 1, lean: -.05 });
  heart(540, 760, 6, 1, 1 - pr(lt, .2, .9), 1, PINK, 320);
  write('FRIENDSHIP: REAL', 520, 330, 78, pr(t, p[2] - .2, p[2] + .5), CH); chalk([[880, 320], [910, 355], [970, 280]], pr(t, p[2] + .4, p[2] + .8), YEL, 10, 330);
  const sy = pr(t, p[4] - .2, p[4] + .4); const mt = pr(t, m - .1, m + .3); if (mt <= 0) write('the sync?', 540, 1420, 64, sy, CH, { font: 'hand' });
  // two little blinkers flashing together at "MATCH" (matches asm.py clicks)
  const lamp = t > b0 ? lampOn(t, b0, .6, 0) : 0; const ck = pr(t, p[5] - .2, p[5] + .5);
  car(330, 1570, .5, ck, lamp * ck, null, CH, 340); car(750, 1570, .5, ck, lamp * ck, null, CH, 360);
  if (mt > 0) { write('JUST MATH', 540, 1410, 96, 1, YEL, { z: lerp(1.4, 1, ob(mt)), a: mt, rot: -.04 }) }
}
const SC = [null, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11];
function scene(i, t) { c.save(); if (i === 0) s1(t); else SC[i](T[i] - .2, t); c.restore() }
// ---------- captions (box-free explain.js caption, 1-2 amber key words) ----------
let G = [];
const KEYS = [/^(NOT|NEVER)/i, /^(LIVE|MONTH)/i, /^(1971|135)/, /^vanished/i, /^(WHY|happening)/i, /^(math|blinkers)/i, /^(two|LOT)/i, /^TESTED/i, /^(360|273|APART)/i, /^coincidence/i, /^(real|MATCH)/i];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 4 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((E[G[i].line] || G[i].e) + .25, nx ? nx.s : DUR) }
}
export function draw(t) {
  BOIL = Math.floor(t * 10) % 3;
  let i = 0; for (let k = 1; k < L.length; k++) if (t >= T[k] - .2) i = k;
  c = lc; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const ws = i ? T[i] - .2 : 0, wu = i ? pr(t, ws, ws + .32) : 1;
  if (wu < 1) { const wx = sm(wu) * (W + 200) - 100; c.save(); c.beginPath(); c.rect(wx, 0, W, H); c.clip(); scene(i - 1, t); c.restore(); c.save(); c.beginPath(); c.rect(0, 0, wx, H); c.clip(); scene(i, t); c.restore() }
  else scene(i, t);
  c.globalCompositeOperation = 'destination-out'; c.drawImage(grain, (BOIL * 37) % 60 - 30, (BOIL * 53) % 60 - 30); c.globalCompositeOperation = 'source-over';
  main.setTransform(1, 0, 0, 1, 0, 0); main.drawImage(board, 0, 0); main.drawImage(layer, 0, 0);
  if (wu < 1) { const wx = sm(wu) * (W + 200) - 100; main.save(); main.filter = 'blur(18px)'; main.fillStyle = 'rgba(225,235,225,.22)'; main.fillRect(wx - 70, 0, 110, H); main.restore() }  // eraser wipe band
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1720, 'n');
  main.fillStyle = 'rgba(241,239,230,.22)'; main.fillRect(0, 0, W * t / DUR, 5);
}
export const cues = [];
