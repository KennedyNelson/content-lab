// 2026-12-31 FunWithKen (YouTube Short), Type 1 funny knowledge, lane A wow fact (history), New Year's Eve: "The Longest Year in History Lasted 445 Days" (46 BC, the year of confusion).
// Family C hand-drawn: NEW look "Roman slate chalk" (charcoal-slate board, cream chalk + gold / terracotta / laurel-green / sky chalks, draw-on strokes with grain and 10 fps boil, hatching).
// Own chalk rigs: Marcus (fictional Roman baker), a pontifex (veiled priest), toga officials, Caesar in profile (silent, no quotes), two-faced Janus. NOT the stickman engine or looks.js.
// Fonts: Cabin Sketch + Patrick Hand (OFL, studio/fonts). Sources: episodes/2026-12-31-longestyear/script.json (Discover, National Geographic, Amusing Planet, IFLScience).
import * as X from './explain.js';
const f1 = new FontFace('Sketch', 'url(/fonts/CabinSketch-Bold.ttf)'), f2 = new FontFace('Hand', 'url(/fonts/PatrickHand-Regular.ttf)');
await f1.load(); await f2.load(); document.fonts.add(f1); document.fonts.add(f2);
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end), PH = L.map(l => l.ph);
const W = 1080, H = 1920;
const CH = '#f3eee2', YEL = '#f2c14e', PINK = '#e8866a', SKY = '#9ccbe8', GRN = '#a5d47f', DIMC = 'rgba(243,238,226,.55)';
let main, c, layer, lc, board, grain, WORDS = [], BOIL = 0;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const s = 1.7; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2) };
function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
export function init(cx, words) {
  main = cx; X.bindExplain(main); WORDS = words || [];
  layer = document.createElement('canvas'); layer.width = W; layer.height = H; lc = layer.getContext('2d');
  // board: charcoal slate with soft eraser smears and a faint warm cast
  board = document.createElement('canvas'); board.width = W; board.height = H; const b = board.getContext('2d');
  const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b2e31'); g.addColorStop(1, '#1c1e21'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  const R = rng(31); b.filter = 'blur(30px)';
  for (let i = 0; i < 28; i++) { b.globalAlpha = .03 + R() * .05; b.fillStyle = i % 4 ? '#e9e6df' : '#d8b48a'; b.beginPath(); b.ellipse(R() * W, R() * H, 120 + R() * 260, 30 + R() * 60, (R() - .5) * .8, 0, 7); b.fill() }
  b.filter = 'none'; b.globalAlpha = 1;
  for (let i = 0; i < 9000; i++) { b.fillStyle = `rgba(255,255,255,${R() * .03})`; b.fillRect(R() * W, R() * H, 2, 2) }
  const v = b.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); b.fillStyle = v; b.fillRect(0, 0, W, H);
  grain = document.createElement('canvas'); grain.width = W; grain.height = H; const gr = grain.getContext('2d'); const R2 = rng(9);
  for (let i = 0; i < 60000; i++) { gr.fillStyle = `rgba(0,0,0,${.25 + R2() * .55})`; const s = R2() < .8 ? 1.5 : 3; gr.fillRect(R2() * W, R2() * H, s, s) }
  buildCaptions();
}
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
function eraserSmudge(x, y, w, h, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.filter = 'blur(10px)'; c.fillStyle = 'rgba(220,230,220,.16)'; c.beginPath(); c.ellipse(x, y, w, h, -.08, 0, 7); c.fill(); c.restore() }// ---------- chalk Romans ----------
const ARMS = { down: [[-50, -224, -80, -130, -82, -70], [50, -224, 80, -130, 82, -70]], up: [[-50, -224, -112, -300, -128, -380], [50, -224, 112, -300, 128, -380]],
  head: [[-50, -224, -112, -262, -62, -330], [50, -224, 112, -262, 62, -330]], fold: [[-50, -224, -74, -150, 34, -150], [50, -224, 74, -142, -34, -160]],
  point: [[-50, -224, -80, -130, -82, -70], [50, -224, 120, -250, 175, -300]], slump: [[-50, -224, -66, -140, -40, -80], [50, -224, 66, -140, 40, -80]],
  shrug: [[-50, -224, -120, -190, -150, -250], [50, -224, 120, -190, 150, -250]], give: [[-50, -224, -80, -130, -82, -70], [50, -224, 130, -200, 200, -200]],
  wave: [[-50, -224, -80, -130, -82, -70], [50, -224, 110, -280, 150, -350]], cheer: [[-50, -224, -100, -310, -90, -400], [50, -224, 100, -310, 90, -400]] };
function roman(x, y, s, o = {}) {
  const k = o.k == null ? 1 : o.k, toga = o.toga || CH, sash = o.sash || PINK; c.save(); c.translate(x, y + (o.hop || 0)); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.lean || 0);
  const sd = o.seed || 1, P = (pts, kk = k, col = CH, w = 7, sg = 0) => chalk(pts, kk, col, w / Math.abs(s) * .9, sd * 50 + sg);
  // legs + sandals
  P(seg(-26, -40, -30, 60), k, CH, 7, 1); P(seg(26, -40, 30, 60), k, CH, 7, 2); P(seg(-30, 60, -54, 62), k, YEL, 6, 3); P(seg(30, 60, 54, 62), k, YEL, 6, 4);
  P(seg(-36, 30, -24, 44), k, YEL, 4, 5); P(seg(24, 44, 36, 30), k, YEL, 4, 6);
  // toga (long tunic) + diagonal drape
  const body = [[-52, -236], [52, -236], [86, -20], [-86, -20]]; P([...body, body[0]], k, toga, 7, 7); hatch(body, k * .8, toga, 18, 2.5, sd * 50 + 8);
  P([[-52, -232], [10, -150], [78, -40]], k, sash, 9, 9); P([[-40, -236], [22, -156], [84, -60]], k, sash, 5, 10);
  if (o.apron) { const ap = [[-46, -150], [46, -150], [56, -40], [-56, -40]]; P([...ap, ap[0]], k, YEL, 6, 11); hatch(ap, k, YEL, 14, 3, sd * 50 + 12) }
  (ARMS[o.arms || 'down']).forEach(([a, b, cx, cy, d, e], i) => P([[a, b], [cx, cy], [d, e]], k, CH, 7, 13 + i));
  // head
  P(arc(0, -300, 56, -Math.PI / 2, Math.PI * 1.5, 60, 48, .02), k, CH, 7, 15);
  const hr = o.hair || 'curly';
  if (hr === 'curly') for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i * .14); P(arc(Math.cos(a) * 54, -300 + Math.sin(a) * 58, 15, 0, Math.PI * 2, 13, 12), k, o.hc || PINK, 5, 16 + i) }
  if (hr === 'hood') { const hp = [[-70, -250], ...arc(0, -300, 72, Math.PI * .95, Math.PI * 2.05, 78, 30), [70, -250]]; P(hp, k, o.hc || SKY, 7, 24); hatch([...hp, [70, -230], [-70, -230]], k * .7, o.hc || SKY, 14, 3, sd * 50 + 25) }
  if (hr === 'laurel' || o.laurel) { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.0 + i * .125), lx = Math.cos(a) * 62, ly = -304 + Math.sin(a) * 64; P(arc(lx, ly, 13, 0, Math.PI * 2, 7, 10), k, GRN, 5, 30 + i) } }
  const fa = clamp(k * 2 - 1), ey = o.eyes || 'normal';
  if (fa > 0) {
    if (ey === 'wide') { P(arc(-21, -304, 11, 0, 7, 13, 14), fa, CH, 4, 40); P(arc(21, -304, 11, 0, 7, 13, 14), fa, CH, 4, 41); dot(-21, -303, 3.5); dot(21, -303, 3.5) }
    else if (ey === 'squint') { P(seg(-32, -303, -12, -301), fa, CH, 5, 40); P(seg(12, -301, 32, -303), fa, CH, 5, 41) }
    else if (ey === 'closed') { P(arc(-21, -306, 10, .3, Math.PI - .3, 7, 8), fa, CH, 4, 40); P(arc(21, -306, 10, .3, Math.PI - .3, 7, 8), fa, CH, 4, 41) }
    else if (ey === 'wink') { P(seg(-32, -303, -12, -301), fa, CH, 5, 40); dot(21, -304, 5.5, CH, fa) }
    else { dot(-21, -304, 5.5, CH, fa); dot(21, -304, 5.5, CH, fa) }
    const br = o.brows || 0; P(seg(-32, -326 + br * 6, -12, -330 - br * 2), fa, CH, 4, 42); P(seg(12, -330 - br * 2, 32, -326 + br * 6), fa, CH, 4, 43);
    const m = o.mouth || 'smile', tk = o.talk || 0;
    if (m === 'smile') P(arc(0, -278, 18, .35, Math.PI - .35, 12, 10), fa, CH, 4.5, 44);
    else if (m === 'frown') P(arc(0, -258, 16, Math.PI + .5, Math.PI * 2 - .5, 10, 10), fa, CH, 4.5, 44);
    else if (m === 'flat') P(seg(-12, -270, 12, -270), fa, CH, 4.5, 44);
    else { const r = 6 + 10 * tk; P(arc(0, -268, m === 'o' ? 11 : 14, 0, Math.PI * 2, m === 'o' ? 13 + 3 * tk : r, 16), fa, CH, 4.5, 44) }
    if (o.beard) P(arc(0, -282, 44, .15, Math.PI - .15, 40, 20), fa, DIMC, 5, 45);
  }
  c.restore() }
const talking = (t, i) => (t >= T[i] && t <= E[i]) ? .4 + .6 * Math.abs(Math.sin(t * 17)) : 0;
// ---------- Roman props ----------
function column(x, yb, h, k, seed = 1, col = CH) { // fluted column, base at yb
  chalk(seg(x - 30, yb, x - 26, yb - h), k, col, 6, seed); chalk(seg(x + 30, yb, x + 26, yb - h), k, col, 6, seed + 1);
  chalk(rectP(x - 46, yb - h - 24, 92, 24), k, col, 6, seed + 2); chalk(rectP(x - 42, yb, 84, 18), k, col, 6, seed + 3);
  chalk(seg(x - 9, yb - 8, x - 8, yb - h + 8), k * .9, DIMC, 3, seed + 4); chalk(seg(x + 9, yb - 8, x + 8, yb - h + 8), k * .9, DIMC, 3, seed + 5) }
function temple(cx, yb, wid, h, k, seed = 200) { // 4 columns + pediment + steps
  const n = 4; for (let i = 0; i < n; i++) column(cx - wid / 2 + 50 + i * (wid - 100) / (n - 1), yb, h, pr(k, i * .1, .6 + i * .1), seed + i * 10);
  const top = yb - h - 24; chalk(rectP(cx - wid / 2, top - 30, wid, 30), pr(k, .4, .8), CH, 6, seed + 50);
  chalk([[cx - wid / 2 - 10, top - 30], [cx, top - 30 - wid * .22], [cx + wid / 2 + 10, top - 30], [cx - wid / 2 - 10, top - 30]], pr(k, .55, 1), YEL, 7, seed + 51);
  for (let i = 0; i < 3; i++) chalk(seg(cx - wid / 2 - 20 - i * 18, yb + 18 + i * 20, cx + wid / 2 + 20 + i * 18, yb + 18 + i * 20), pr(k, .6 + i * .1, .9 + i * .1), DIMC, 5, seed + 60 + i) }
function stall(x, y, k, seed = 300) { // baker's counter with loaves
  chalk(rectP(x - 180, y, 360, 120), k, YEL, 7, seed); hatch(rectP(x - 180, y, 360, 120), k * .5, YEL, 22, 2.5, seed + 1);
  for (let i = 0; i < 4; i++) { const lx = x - 120 + i * 80; chalk(arc(lx, y - 18, 34, Math.PI, Math.PI * 2, 26, 18), k, PINK, 6, seed + 3 + i); chalk(seg(lx - 18, y - 28, lx - 6, y - 36), k, DIMC, 3, seed + 10 + i); chalk(seg(lx + 6, y - 30, lx + 18, y - 38), k, DIMC, 3, seed + 20 + i) } }
function yearBar(x, y, len, k, col = CH, ticks = 30, seed = 400, fill = 0) { // a year as a long strip of day ticks
  chalk(rectP(x, y, len, 70), k, col, 6, seed); if (fill) hatch(rectP(x, y, len * clamp(fill), 70), 1, col, 16, 3, seed + 1);
  const n = Math.max(1, Math.floor(ticks * clamp(k))); for (let i = 1; i < n; i++) chalk(seg(x + i * len / ticks, y + 10, x + i * len / ticks, y + 60), 1, DIMC, 2.5, seed + 2 + i) }
function card(x, y, w, h, txt, k, col = YEL, seed = 500, size = 50, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); chalk(rectP(-w / 2, -h / 2, w, h), k, col, 6, seed); write(txt, 0, 0, size, pr(k, .4, 1), col); c.restore() }
function profile(x, y, s, k, o = {}) { // side head facing right (Caesar / Janus face)
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); const sd = o.seed || 600, P = (pts, kk, col = CH, w = 7, sg = 0) => chalk(pts, kk, col, w / s * .9, sd + sg);
  P([[-40, 150], [-86, 40], [-84, -50], [-50, -112], [10, -128], [58, -96], [76, -52], [80, -30], [76, -20], [108, 14], [82, 22], [88, 40], [78, 50], [86, 60], [76, 84], [44, 100], [38, 150]], k, CH, 8, 1);
  dot(46, -34, 6, CH, clamp(k * 2 - 1)); P(seg(30, -52, 62, -56), clamp(k * 2 - 1), CH, 5, 2); P(arc(-18, -6, 20, -1.2, 1.6, 26, 12), k, CH, 5, 3);
  if (o.beard) P([[44, 100], [20, 120], [-20, 112], [-50, 80]], k, DIMC, 6, 4);
  if (o.laurel !== false) for (let i = 0; i < 10; i++) { const a = Math.PI * (.92 + i * .1), lx = Math.cos(a) * 92, ly = -40 + Math.sin(a) * 86; P(arc(lx, ly, 18, 0, Math.PI * 2, 9, 12), pr(k, .3 + i * .05, .6 + i * .05), GRN, 5, 10 + i) }
  if (o.smile) P(arc(70, 44, 10, -.4, 1.2, 8, 8), clamp(k * 2 - 1), CH, 4, 30);
  c.restore() }
function firework(x, y, u, col, seed = 700, r = 220) { if (u <= 0 || u >= 1) return; const n = 14, rr = r * oc(u), a = u < .7 ? 1 : 1 - pr(u, .7, 1);
  c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x, y, 0, x, y, rr * 1.2); g.addColorStop(0, col + '55'); g.addColorStop(1, col + '00'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr * 1.2, 0, 7); c.fill();
  for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2 + hash(seed) * 3; chalk(seg(x + Math.cos(an) * rr * .45, y + Math.sin(an) * rr * .45, x + Math.cos(an) * rr, y + Math.sin(an) * rr + u * 30), 1, col, 5, seed + i); dot(x + Math.cos(an) * rr * 1.08, y + Math.sin(an) * rr * 1.08 + u * 40, 6, col, a) } c.restore() }
function src(txt, a) { write(txt, 540, 150, 36, a, DIMC, { font: 'hand' }) }
// ---------- scenes ----------
const camz = (lt, rate = .012, cx = 540, cy = 900) => { const z = 1 + rate * lt; c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) };
function s1(t) { // hook: THE LONGEST YEAR IN HISTORY... an endless scroll of days, 445 count-up
  camz(t, .01, 540, 800);
  write('THE LONGEST YEAR', 540, 300, 104, 1, CH); write('IN HISTORY...', 540, 420, 86, 1, YEL);
  // a year strip that keeps growing off to the right in rows (zig-zag), days ticking in
  const grow = sm(pr(t, .2, 5.6)), rows = 5;
  for (let r = 0; r < rows; r++) { const u = clamp(grow * rows - r); if (u <= 0) continue; const y = 620 + r * 110; yearBar(140, y, 800, u, r < 3 ? CH : PINK, 20, 800 + r * 30) }
  const tn = wt('four', 0), cu = pr(t, tn - .05, tn + 1.3); if (cu > 0) { const n = Math.round(445 * oc(cu)); c.save(); write(String(n), 540, 1330, 250, 1, YEL, { z: lerp(1.25, 1, oc(pr(t, tn - .05, tn + .3))) }); c.restore(); write('DAYS', 540, 1500, 96, pr(t, wt('days', 0) - .1, wt('days', 0) + .25), CH) }
}
function s2(t0, t) { // Marcus the baker panics in the forum
  const lt = t - t0; camz(lt, .02, 540, 1000);
  temple(540, 940, 820, 300, pr(lt, 0, .8), 210); stall(300, 1180, pr(lt, .1, .6));
  const end = wt('end', 1), hop = -Math.sin(pr(t, T[1], T[1] + .4) * Math.PI) * 70;
  roman(650, 1300, 1.25, { apron: 1, hair: 'curly', hc: PINK, toga: CH, sash: SKY, arms: t > end - .25 ? 'head' : 'up', eyes: 'wide', mouth: 'talk', talk: talking(t, 1), brows: 1.2, hop, seed: 1 });
  const q = pr(t, T[1], T[1] + .3); write('445?!', 540, 260 + (1 - oc(q)) * 40, 140, q, YEL, { rot: -.05 });
  const wq = pr(t, wt('wait', 1) - .1, wt('wait', 1) + .3); [[300, 640, 90, -.15], [880, 600, 110, .2], [920, 860, 80, .1]].forEach(([x, y, s, r], i) => { const u = pr(t, wt('wait', 1) + i * .2, wt('wait', 1) + i * .2 + .3); if (u > 0) write('?', x, y + Math.sin(lt * 3 + i) * 5, s, 1, i % 2 ? PINK : CH, { z: lerp(1.6, 1, ob(u)), a: u, rot: r }) });
  void wq }
function s3(t0, t) { // Rome, 46 BC: a 355-day year vs the real ~365 day sun year
  const lt = t - t0, ts = wt('just', 2), tt = wt('ten', 2), te = wt('every', 2); camz(lt, .012);
  write('ROME', 540, 300, 140, pr(lt, 0, .35), CH); write('46 BC', 540, 440, 100, pr(t, wt('fortysix', 2) - .1, wt('fortysix', 2) + .3), YEL);
  src('Discover · National Geographic', pr(lt, .4, .9));
  // sun year bar (365) and Roman year bar (355), 10 days short
  const k1 = pr(t, ts - .3, ts + .7); write('sun year', 140, 640, 52, k1, SKY, { font: 'hand', align: 'left' }); yearBar(140, 680, 800, k1, SKY, 36, 900);
  write('~365 days', 940, 640, 52, k1, SKY, { font: 'hand', align: 'right' });
  const k2 = pr(t, wt('fiftyfive', 2) - .3, wt('fiftyfive', 2) + .5); write('Roman year', 140, 860, 52, k2, CH, { font: 'hand', align: 'left' }); yearBar(140, 900, 778, k2, CH, 35, 940);
  write('355', 940, 860, 60, k2, CH, { align: 'right' });
  const kt = pr(t, tt - .15, tt + .3); if (kt > 0) { chalk(rectP(918, 890, 22, 90), kt, PINK, 6, 980); write('−10 DAYS', 800, 1060, 96, kt, PINK, { z: lerp(1.4, 1, ob(kt)) }); arrow(860, 1010, 920, 975, kt, PINK, 6) }
  ['EVERY.', 'SINGLE.', 'YEAR.'].forEach((w, i) => { const tw_ = wt(nz(w), 2, w === 'YEAR.' ? 1 : 0), a = pr(t, tw_ - .08, tw_ + .25); write(w, 540, 1220 + i * 110, 92, a, i === 2 ? YEL : CH) });
  void te }
function s4(t0, t) { // the fix: priests slip in an extra month
  const lt = t - t0, tx = wt('extra', 3), tw = wt('whenever', 3); camz(lt, .015, 540, 1000);
  write('THE FIX?', 540, 300, 110, pr(lt, 0, .35), YEL);
  // month grid (12 small cards); a gap opens and +1 MONTH slides in
  const gap = sm(pr(t, tx - .4, tx + .2)) * 150;
  for (let i = 0; i < 12; i++) { const col = i % 4, row = Math.floor(i / 4), x = 210 + col * 220 + (row === 1 && col >= 2 ? gap : 0) - (row === 1 && col < 2 ? gap * .35 : 0), y = 520 + row * 150; chalk(rectP(x - 80, y - 50, 160, 100), pr(lt, i * .04, .3 + i * .04), CH, 5, 1000 + i * 3); write(['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][i], x, y, 46, pr(lt, .2 + i * .04, .5 + i * .04), DIMC, { font: 'hand' }) }
  const ins = oc(pr(t, tx - .1, tx + .45)); if (ins > 0) card(lerp(200, 600, ins), lerp(1250, 670, ins), 170, 100, '+1', 1, YEL, 1100, 60, lerp(-.3, .05, ins));
  roman(250, 1400, .95, { hair: 'hood', hc: SKY, toga: CH, sash: YEL, arms: t < tx + .2 ? 'give' : 'shrug', eyes: t > tw - .1 ? 'wink' : 'normal', mouth: t > tw - .1 ? 'smile' : 'flat', brows: t > tw ? -.5 : 0, seed: 3 });
  write('priest', 250, 1520, 50, pr(t, wt('priests', 3) - .1, wt('priests', 3) + .3), DIMC, { font: 'hand' });
  write('...whenever they felt like it', 640, 1120, 56, pr(t, tw - .1, tw + .6), PINK, { font: 'hand' }) }
function s5(t0, t) { // friends in power: longer year, longer job
  const lt = t - t0, tf = wt('friends', 4), tl = wt('longer', 4), tj = wt('job', 4); camz(lt, .016, 540, 950);
  roman(270, 1050, .9, { hair: 'hood', hc: SKY, sash: YEL, arms: 'point', eyes: 'wink', mouth: 'smile', seed: 4 });
  const fk = pr(t, tf - .2, tf + .4); if (fk > 0) { roman(640, 1050, .9, { k: fk, hair: 'laurel', hc: GRN, sash: PINK, arms: 'cheer', mouth: 'smile', eyes: 'closed', hop: -Math.abs(Math.sin(lt * 6)) * 20 * fk, seed: 5 }); roman(860, 1050, .85, { k: fk, hair: 'curly', hc: YEL, laurel: 1, sash: PINK, arms: 'wave', mouth: 'smile', seed: 6 }); write('FRIENDS', 750, 560, 80, fk, YEL) }
  write('IN POWER', 750, 650, 56, pr(t, wt('power', 4) - .1, wt('power', 4) + .3), CH, { font: 'hand' });
  // the year bar stretching longer and longer
  const st = sm(pr(t, tl - .2, tj + .5)); yearBar(110, 1180, lerp(560, 860, st), pr(lt, .2, .8), CH, Math.round(lerp(28, 44, st)), 1200);
  if (st > 0) arrow(lerp(680, 980, st) - 10, 1300, lerp(690, 990, st) + 10, 1300, 1, YEL, 6);
  write('LONGER YEAR', 380, 1360, 74, pr(t, tl - .1, tl + .3), YEL); write('= LONGER JOB!', 600, 1460, 74, pr(t, tj - .3, tj + .2), PINK) }
function s6(t0, t) { // Marcus outraged: and their ENEMIES?!
  const lt = t - t0, tw = wt('way', 5, 1), te = wt('enemies', 5); camz(lt, .03, 540, 1000);
  roman(540, 1480, 1.8, { apron: 1, hair: 'curly', hc: PINK, sash: SKY, arms: t > tw - .1 ? 'shrug' : 'fold', eyes: t > tw - .1 ? 'wide' : 'squint', mouth: 'talk', talk: talking(t, 5), brows: t > tw ? 1.5 : -.8, seed: 7, lean: Math.sin(lt * 4) * .012 });
  write('NO WAY!', 540, 330, 130, pr(t, tw - .15, tw + .15), CH, { rot: -.04 });
  const ek = pr(t, te - .1, te + .3); if (ek > 0) write('ENEMIES?!', 540, 480, 110, ek, PINK, { z: lerp(1.5, 1, ob(ek)) }) }
function s7(t0, t) { // shorter year, bye-bye job: the eraser rubs the enemy official out
  const lt = t - t0, tb = wt('byebye', 6), tj = wt('job', 6); camz(lt, .012, 540, 950);
  const sh = sm(pr(lt, .1, .9)); yearBar(110, 560, lerp(860, 520, sh), 1, CH, Math.round(lerp(40, 24, sh)), 1300); write('SHORTER YEAR!', 540, 420, 100, pr(lt, 0, .3), YEL);
  if (sh > .2) arrow(lerp(980, 640, sh) + 10, 700, lerp(980, 640, sh) - 30, 700, 1, PINK, 6);
  roman(300, 1400, 1.0, { hair: 'hood', hc: SKY, sash: YEL, arms: t > tb - .2 ? 'wave' : 'fold', eyes: 'closed', mouth: 'smile', seed: 8 });
  // the enemy official, erased from the top down at "job"
  const er = sm(pr(t, tj - .25, tj + .55)), ey = lerp(800, 1520, er); c.save(); if (er > 0) { c.beginPath(); c.rect(0, ey, W, H); c.clip() }
  roman(760, 1400, 1.0, { hair: 'laurel', hc: GRN, sash: PINK, arms: 'down', eyes: 'wide', mouth: 'frown', brows: 1, seed: 9 }); c.restore();
  if (er > 0 && er < 1) { eraserSmudge(760, ey - 30, 160, 50, .9); c.save(); c.translate(760, ey - 20); chalk(rectP(-130, -40, 260, 70), 1, CH, 6, 1350); hatch(rectP(-130, -40, 260, 30), 1, '#b38a5e', 10, 4, 1351); c.restore() }
  write('BYE-BYE...', 760, 1560, 80, pr(t, tb - .1, tb + .3), PINK, { font: 'hand' }) }
function s8(t0, t) { // Caesar fixes it the hard way: +67 days in one year
  const lt = t - t0, th = wt('hard', 7), ts = wt('sixtyseven', 7), to = wt('one', 7); camz(lt, .012, 540, 900);
  profile(540, 620, 1.7, pr(lt, .05, 1.1), { seed: 1400 }); write('JULIUS CAESAR', 540, 940, 64, pr(t, wt('caesar', 7) - .2, wt('caesar', 7) + .3), CH);
  write('the HARD way', 540, 1040, 60, pr(t, th - .15, th + .3), PINK, { font: 'hand' });
  const cu = pr(t, ts - .1, ts + .9); if (cu > 0) write('+' + Math.round(67 * oc(cu)) + ' DAYS', 540, 1230, 150, 1, YEL, { z: lerp(1.3, 1, oc(pr(t, ts - .1, ts + .3))) });
  const ok = pr(t, to - .3, to + .4); if (ok > 0) { yearBar(120, 1370, 560, 1, CH, 28, 1450); yearBar(680, 1370, 280 * ok, 1, YEL, 12, 1480, 1); write('= 445 days in 46 BC', 540, 1510, 56, pr(t, to, to + .5), CH, { font: 'hand' }) } }
function s9(t0, t) { // Marcus exhausted: of the SAME year?!
  const lt = t - t0, tm = wt('more', 8), tsa = wt('same', 8); camz(lt, .022, 540, 1050);
  stall(540, 1240, 1, 1500);
  roman(540, 1180, 1.25, { apron: 1, hair: 'curly', hc: PINK, sash: SKY, arms: t > tsa - .2 ? 'up' : 'slump', eyes: t > tsa - .2 ? 'wide' : 'squint', mouth: 'talk', talk: talking(t, 8), brows: t > tsa - .2 ? 1.4 : -1, seed: 10, hop: t > tsa - .2 ? -Math.sin(pr(t, tsa - .2, tsa + .2) * Math.PI) * 50 : 0 });
  // calendar pages piling up
  for (let i = 0; i < 9; i++) { const u = pr(t, T[8] + i * .3, T[8] + i * .3 + .4); if (u <= 0) continue; const x = 150 + (i % 3) * 30 + (i > 4 ? 760 : 0), y = 1100 - (i % 5) * 70; card(x, lerp(y - 200, y, oc(u)), 140, 60, 'DAY', 1, i % 2 ? CH : YEL, 1550 + i * 7, 34, (hash(i) - .5) * .5) }
  write('67 MORE?!', 540, 330, 120, pr(t, tm - .15, tm + .2), YEL); write('SAME YEAR?!', 540, 460, 100, pr(t, tsa - .15, tsa + .2), PINK) }
function s10(t0, t) { // the new calendar: 365 + leap day every 4 years, from 1 January
  const lt = t - t0, tl = wt('leap', 9), tj = wt('january', 9); camz(lt, .012);
  write('NEW CALENDAR', 540, 300, 96, pr(lt, 0, .35), CH); src('Julian calendar · from 1 Jan 45 BC', pr(lt, .4, .9));
  const n = Math.round(365 * oc(pr(t, wt('three', 9) - .1, wt('sixtyfive', 9) + .4))); write(String(n), 540, 520, 200, pr(t, wt('three', 9) - .1, wt('three', 9) + .1), YEL); write('days', 540, 650, 64, pr(t, wt('days', 9) - .1, wt('days', 9) + .3), CH, { font: 'hand' });
  for (let i = 0; i < 4; i++) { const u = pr(t, tl - .4 + i * .18, tl - .1 + i * .18), x = 210 + i * 220; chalk(rectP(x - 85, 780, 170, 120), u, i === 3 ? YEL : CH, 6, 1600 + i * 3); write(i === 3 ? '+1 day' : 'year ' + (i + 1), x, 840, 44, u, i === 3 ? YEL : DIMC, { font: 'hand' }) }
  write('a leap day every 4 years', 540, 970, 56, pr(t, tl, tl + .5), CH, { font: 'hand' });
  const jk = pr(t, tj - .2, tj + .4); if (jk > 0) { chalk(rectP(340, 1100, 400, 320), jk, CH, 7, 1650); chalk(seg(340, 1180, 740, 1180), jk, CH, 5, 1651); write('JANUARY', 540, 1140, 56, jk, PINK); write('1', 540, 1310, 190, pr(t, tj + .1, tj + .4), YEL); loop(540, 1300, 130, 110, pr(t, wt('first', 9) - .1, wt('first', 9) + .5), YEL, 7, 1652) } }
function s11(t0, t) { // Janus: two faces, one looks back, one forward
  const lt = t - t0, tb = wt('back', 10), tf = wt('forward', 10); camz(lt, .014, 540, 900);
  const tjn = wt('janus', 10); if (t < tjn - .1) write('JANUARY...', 540, 300, 110, pr(lt, 0, .4), CH); else write('JANUS', 540, 300, 120, pr(t, tjn - .1, tjn + .2), YEL);
  const k = pr(lt, .1, 1.3); profile(660, 760, 1.5, k, { seed: 1700, beard: 1, laurel: false }); profile(420, 760, 1.5, k, { seed: 1800, flip: 1, beard: 1, laurel: false });
  for (let i = 0; i < 10; i++) { const a = Math.PI * (1.1 + i * .089), lx = 540 + Math.cos(a) * 150, ly = 680 + Math.sin(a) * 140; chalk(arc(lx, ly, 22, 0, Math.PI * 2, 11, 12), pr(lt, 1 + i * .05, 1.3 + i * .05), GRN, 5, 1900 + i) }
  write('two faces', 540, 1060, 60, pr(t, wt('faces', 10) - .3, wt('faces', 10) + .2), CH, { font: 'hand' });
  const bk = pr(t, tb - .4, tb); if (bk > 0) { arrow(330, 1250, 130, 1250, bk, SKY, 8); write('BACK', 250, 1340, 72, bk, SKY) }
  const fk = pr(t, tf - .4, tf); if (fk > 0) { arrow(750, 1250, 950, 1250, fk, YEL, 8); write('FORWARD', 830, 1340, 72, fk, YEL) } }
function s12(t0, t) { // payoff: tonight at midnight, Janus between 2026 and 2027, fireworks, Happy New Year
  const lt = t - t0, tx = wt('exactly', 11), tb = wt('back', 11), tf = wt('forward', 11), th = wt('happy', 11); camz(lt, .014, 540, 900);
  write('TONIGHT', 540, 280, 100, pr(lt, 0, .35), CH); write('11:59 PM', 540, 390, 70, pr(t, wt('midnight', 11) - .2, wt('midnight', 11) + .2), DIMC, { font: 'hand' });
  profile(640, 760, 1.15, 1, { seed: 1700, beard: 1, laurel: false, smile: t > th - .2 }); profile(440, 760, 1.15, 1, { seed: 1800, flip: 1, beard: 1, laurel: false, smile: t > th - .2 });
  const xk = pr(t, tx - .15, tx + .2); if (xk > 0) write('= YOU', 540, 1010, 80, xk, PINK);
  const bk = pr(t, tb - .2, tb + .2); if (bk > 0) { arrow(330, 1150, 150, 1150, bk, SKY, 8); write('2026', 220, 1240, 90, bk, SKY) }
  const fk = pr(t, tf - .2, tf + .2); if (fk > 0) { arrow(750, 1150, 930, 1150, fk, YEL, 8); write('2027', 860, 1240, 90, fk, YEL) }
  const hk = pr(t, th - .15, th + .35); if (hk > 0) write('HAPPY NEW YEAR!', 540, 1420, 100, hk, YEL, { z: lerp(1.3, 1, ob(hk)) });
  [[220, 560, YEL], [870, 520, PINK], [180, 1000, GRN], [900, 960, YEL]].forEach(([x, y, col], i) => { const st = tf - .1 + i * .3; firework(x, y, pr(t, st, st + 1.6), col, 2000 + i * 40, 150 + (i % 2) * 50); firework(x + 40, y - 30, pr(t, st + 1.3, st + 2.9), col, 2100 + i * 40, 120) }) }
const SC = [null, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12];
function scene(i, t) { c.save(); if (i === 0) s1(t); else SC[i](T[i] - .2, t); c.restore() }
// ---------- captions (box-free explain.js caption, 1-2 amber key words) ----------
let G = [];
const KEYS = [/^(longest|forty-five)/i, /^(forty-five\?!|END\?!)/i, /^(fifty-five|ten)/i, /^(extra|whenever)/i, /^(friends|job!)/i, /^ENEMIES/i, /^Shorter/i, /^(sixty-seven|hard)/i, /^(MORE|SAME)/i, /^(leap|January)/i, /^(Janus\.|two)/i, /^(EXACTLY|Happy)/i];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…:]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 4 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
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
  if (wu < 1) { const wx = sm(wu) * (W + 200) - 100; main.save(); main.filter = 'blur(18px)'; main.fillStyle = 'rgba(235,230,220,.22)'; main.fillRect(wx - 70, 0, 110, H); main.restore() }  // eraser wipe band
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1720, 'n');
  main.fillStyle = 'rgba(243,238,226,.22)'; main.fillRect(0, 0, W * t / DUR, 5);
}
export const cues = [];
