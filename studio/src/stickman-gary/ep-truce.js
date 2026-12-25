// 2026-12-25 FunWithKen (YouTube Short), Type 4 emotional (real history, Christmas Day): "The Night Enemies Sang Together" (Christmas truce, 1914).
// Family C hand-drawn: CHARCOAL SKETCHBOOK look (aged paper, boiling charcoal lines at 6 fps, soft colour washes, night multiply wash, candle glows).
// Own sketch rigs: Tommy (British private, khaki soft trench cap, knitted scarf) and Fritz (German private, field-grey Feldmuetze with red band, moustache).
// NOT the stickman engine or looks.js. Fonts: Cabin Sketch + Patrick Hand (OFL, studio/fonts).
// Sources (episodes/2026-12-25-truce/script.json): IWM "The real story of the Christmas truce"; History.com soldier accounts; TIME 2014; NPR 2014 (Alan Wakefield, IWM).
import * as X from './explain.js';
const f1 = new FontFace('Sketch', 'url(/fonts/CabinSketch-Bold.ttf)'), f2 = new FontFace('Hand', 'url(/fonts/PatrickHand-Regular.ttf)');
await f1.load(); await f2.load(); document.fonts.add(f1); document.fonts.add(f2);
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920;
let c, WORDS = [], G = [], GRAIN = [], SET = [], PAPER;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const s = 1.6; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2) };
const hsh = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
const talk = (t, line) => { if (line == null) return 0; const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .3 + .7 * Math.abs(Math.sin((t - w.s) * 12 + .7)) : 0 };
const INK = '#2a241f', PAP = '#efe4cc', KH = '#ab9160', KHD = '#77653f', FG = '#8d9584', FGD = '#5f675a', SKIN = '#e9c39c', SKIN2 = '#e2b48e', AMB = '#F5B63A', RED = '#b0443a', SNOWC = '#f7f3ea';
const boil = (t) => Math.floor(t * 6);
let SEED = 0; const J = (i, a = 3) => (hsh(SEED * 13.7 + i * 7.3) - .5) * 2 * a;
// ---------- sketch primitives ----------
function sk(pts, w = 6, col = INK, o = {}) { // jittered charcoal polyline (double pass)
  c.save(); c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; const a = o.j == null ? 2.5 : o.j;
  for (let p = 0; p < (o.single ? 1 : 2); p++) { c.lineWidth = p ? w * .45 : w; c.globalAlpha = (o.a == null ? 1 : o.a) * (p ? .55 : .92); c.beginPath();
    pts.forEach((q, i) => { const x = q[0] + J(i * 2 + p * 50 + (o.k || 0), a), y = q[1] + J(i * 2 + 1 + p * 50 + (o.k || 0), a); i ? c.lineTo(x, y) : c.moveTo(x, y) }); if (o.close) c.closePath(); c.stroke() }
  c.restore() }
function poly(pts, fill, w = 5, o = {}) { c.save(); c.globalAlpha = o.fa == null ? 1 : o.fa; c.fillStyle = fill; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); c.restore(); if (w) sk(pts, w, o.col || INK, { close: 1, k: o.k, j: o.j }) }
function ell(x, y, rx, ry, fill, w = 5, o = {}) { const n = 18, pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + (o.rot || 0); pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]) } poly(pts, fill, w, o) }
const dot = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() };
function drawOn(pts, u, w, col = INK, o = {}) { if (u <= 0) return; let tot = 0; const d = [0]; for (let i = 1; i < pts.length; i++) { tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(tot) }
  const lim = tot * clamp(u), out = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (d[i] <= lim) out.push(pts[i]); else { const f = (lim - d[i - 1]) / (d[i] - d[i - 1]); out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break } } sk(out, w, col, o) }
function halo(x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(.4, col + '55'); q.addColorStop(1, col + '00'); c.globalAlpha = clamp(a); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function hand(text, x, y, o = {}) { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.size || 64}px ${o.f || 'Sketch'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.rot) { c.translate(x, y); c.rotate(o.rot); x = 0; y = 0 }
  const w = c.measureText(text).width, mx = o.max || 960; if (w > mx) { c.translate(x, y); c.scale(mx / w, mx / w); x = 0; y = 0 } if (o.st) { c.lineJoin = 'round'; c.lineWidth = o.st; c.strokeStyle = o.stc || 'rgba(20,16,14,.85)'; c.strokeText(text, x, y) } c.fillStyle = o.col || INK; c.fillText(text, x, y); c.restore() }
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
function layer(w, h, fn) { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); const old = c; c = g; fn(w, h); c = old; return k }
// ---------- characters ----------
// soldier(x, y = feet, s, o): o.de German, o.flip faces left, o.mouth 0..1, o.brow 'up'|'sad'|'sus'|'calm', o.arms [left,right] pose names, o.walk phase, o.sit, o.cap 'uk'|'de'|'none'|'chest', o.eyes 'wide'|'shut', o.look -1..1
function limb(x0, y0, a1, l1, a2, l2, col, w) { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1, x2 = x1 + Math.sin(a2) * l2, y2 = y1 + Math.cos(a2) * l2; sk([[x0, y0], [x1, y1], [x2, y2]], w + 9, INK, { single: 1, j: 1.5 }); sk([[x0, y0], [x1, y1], [x2, y2]], w, col, { single: 1, j: 1 }); return [x2, y2] }
const POSE = { down: [.14, .06], wave: [2.45, 2.95], out: [1.25, 1.45], hold: [2.55, 3.0], hip: [.6, -.6], chest: [.5, 2.4], give: [1.0, 1.6], knee: [.9, .3], sing: [.35, 1.2] };
function soldier(x, y, s, o, t) {
  const de = !!o.de, coat = de ? FG : KH, cd = de ? FGD : KHD, skin = de ? SKIN2 : SKIN; c.save(); c.translate(x, y + (o.bob || 0)); c.scale(s * (o.flip ? -1 : 1), s);
  const old = SEED; SEED = boil(t) + (de ? 500 : 900); const sw = o.walk == null ? 0 : Math.sin(o.walk) * 38, lift = o.walk == null ? 0 : Math.abs(Math.cos(o.walk)) * 10;
  c.translate(0, -lift); const sitY = o.sit ? 130 : 0; c.translate(0, sitY);
  // legs
  if (o.sit) { [[-26, 1], [26, -1]].forEach(([hx], i) => { sk([[hx, -230], [hx + 95, -235], [hx + 100, -100]], 42, INK, { single: 1, j: 1 }); sk([[hx, -230], [hx + 95, -235], [hx + 100, -100]], 33, cd, { single: 1, j: 1 }); ell(hx + 118, -96, 34, 16, INK, 0) }) }
  else [[-24, sw], [24, -sw]].forEach(([hx, d]) => { sk([[hx, -230], [hx + d * .5, -115], [hx + d, -12]], 42, INK, { single: 1, j: 1 }); sk([[hx, -230], [hx + d * .5, -115], [hx + d, -12]], 33, cd, { single: 1, j: 1 }); sk([[hx + d * .5 - 15, -95], [hx + d * .9 + 15, -35]], 4, 'rgba(42,36,31,.5)', { single: 1 }); ell(hx + d + 14, -8, 34, 16, INK, 0) });
  // coat
  poly([[-60, -415], [60, -415], [80, -205], [8, -196], [-80, -205]], coat, 6, { k: 1 }); sk([[0, -410], [3, -200]], 3, 'rgba(42,36,31,.55)', { single: 1 });
  sk([[-76, -286], [76, -286]], 9, de ? '#4a4237' : '#5a4530', { single: 1, j: 1 }); [-360, -322, -250].forEach(by => dot(12, by, 5, de ? '#c9c09a' : '#c7a85a'));
  sk([[-40, -380], [-14, -360]], 3, 'rgba(42,36,31,.45)', { single: 1 }); sk([[44, -372], [22, -350]], 3, 'rgba(42,36,31,.45)', { single: 1 });
  // arms
  const ar = o.arms || ['down', 'down'];
  [[-1, ar[0]], [1, ar[1]]].forEach(([sd, p]) => { let [a1, a2] = POSE[p] || POSE.down; if (p === 'wave') a2 += Math.sin(t * 9) * .4; if (o.walk != null && p === 'down') { a1 += Math.sin(o.walk) * .35 * sd; a2 = a1 - .1 } const [hx, hy] = limb(sd * 56, -398, a1 * sd, 112, a2 * sd, 100, coat, 30); ell(hx, hy, 19, 19, skin, 4, { k: 7 + sd }) });
  // scarf / collar
  if (de) poly([[-46, -425], [46, -425], [36, -398], [-36, -398]], FGD, 4, { k: 3 }); else { ell(0, -420, 52, 18, '#8a3c32', 4, { k: 3 }); poly([[18, -414], [36, -414], [42, -350], [24, -352]], '#8a3c32', 4, { k: 4 }) }
  // head
  ell(0, -486, 66, 70, skin, 6, { k: 9 }); const fx = (o.look || 0) * 12; ell(-63, -480, 10, 16, skin, 4, { k: 11 }); ell(63, -480, 10, 16, skin, 4, { k: 12 });
  const ew = o.eyes === 'wide' ? 1.35 : 1;
  if (o.eyes === 'shut') { [-23, 23].forEach(ex => sk([[fx + ex - 12, -494], [fx + ex, -500], [fx + ex + 12, -494]], 4, INK, { single: 1 })) }
  else [-23, 23].forEach(ex => { ell(fx + ex, -496, 10 * ew, 12 * ew, '#fbf6ea', 3, { k: 20 + ex }); dot(fx + ex + (o.look || 0) * 4, -495, 5.5, INK) });
  const br = { up: [-14, -14, 0], sad: [-4, -14, 1], sus: [-16, -4, 0], calm: [-8, -8, 0], happy: [-12, -12, 0] }[o.brow || 'calm'];
  sk([[fx - 36, -520 + br[0] * .2 + (br[2] ? 6 : 0) + br[0] * .5], [fx - 12, -522 + br[0] * .5 - (br[2] ? 6 : 0)]], 5, INK, { single: 1 }); sk([[fx + 12, -522 + br[1] * .5 - (br[2] ? 6 : 0)], [fx + 36, -520 + br[1] * .5 + (br[2] ? 6 : 0)]], 5, INK, { single: 1 });
  sk([[fx + 2, -486], [fx + 8, -468], [fx, -464]], 3.5, 'rgba(42,36,31,.7)', { single: 1 });
  if (de) sk([[fx - 22, -452], [fx - 6, -458], [fx + 6, -458], [fx + 22, -452]], 7, '#7a5b37', { single: 1 }); else { [[-34, -470], [-28, -462], [30, -466], [36, -472]].forEach(([a, b]) => dot(fx + a, b, 2.4, '#b6764e')); ell(fx - 38, -462, 11, 6, 'rgba(214,120,100,.35)', 0); ell(fx + 38, -462, 11, 6, 'rgba(214,120,100,.35)', 0) }
  const m = o.mouth || 0; if (m > .06) ell(fx, -440, 15, 4 + 15 * m, '#6b2b25', 3.5, { k: 30 }); else if (o.smile === false) sk([[fx - 14, -440], [fx + 14, -440]], 4, INK, { single: 1 }); else sk([[fx - 18, -444], [fx, -434], [fx + 18, -444]], 4, INK, { single: 1 });
  // cap
  const cap = o.cap || (de ? 'de' : 'uk');
  if (cap === 'uk') { ell(4, -540, 74, 36, KH, 5, { k: 40 }); poly([[-60, -530], [64, -530], [60, -514], [-58, -514]], KHD, 4, { k: 41 }); ell(fx * 1.5 + 12, -510, 54, 12, '#4c4029', 4, { k: 42 }); dot(fx + 6, -536, 6, '#c7a85a') }
  else if (cap === 'de') { poly([[-64, -552], [64, -552], [66, -512], [-66, -512]], FG, 5, { k: 43 }); poly([[-66, -530], [66, -530], [66, -514], [-66, -514]], RED, 3, { k: 44 }); dot(fx, -522, 6, '#e9e2cf'); dot(fx, -522, 3, RED) }
  else { [[-50, -540], [-20, -556], [14, -558], [46, -540]].forEach(([a, b], i) => ell(a, b, 26, 18, de ? '#c9a55a' : '#5a3a24', 3, { k: 50 + i })) }
  if (o.capInHand) { const [a1, a2] = POSE.chest; }
  c.restore(); SEED = old }
// ---------- props ----------
function bags(x0, y0, n, rows, s = 1, k = 0) { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const x = x0 + i * 120 * s + (r % 2 ? 60 * s : 0), y = y0 - r * 52 * s; ell(x, y, 64 * s, 30 * s, r % 2 ? '#bca67d' : '#b29b70', 4, { k: k + r * 40 + i }); sk([[x - 40 * s, y - 6 * s], [x + 36 * s, y - 10 * s]], 2.5, 'rgba(42,36,31,.4)', { single: 1 }) } }
function fir(x, y, s, lit, t, k = 0) { [[0, 1], [-30, .78], [-60, .56]].forEach(([dy, w], i) => poly([[x, y - (120 + i * 46) * s], [x + 70 * w * s, y + (dy * .4 - 20 - i * 40 + 40) * s], [x - 70 * w * s, y + (dy * .4 - 20 - i * 40 + 40) * s]], i % 2 ? '#3f5e45' : '#4b6b4d', 4, { k: k + i * 9 }));
  poly([[x - 8 * s, y + 20 * s], [x + 8 * s, y + 20 * s], [x + 8 * s, y + 46 * s], [x - 8 * s, y + 46 * s]], '#6b4a2e', 3, { k: k + 30 });
  const C = [[-34, 2], [30, -4], [-16, -44], [20, -48], [0, -92], [-40, -6]]; C.forEach(([cx, cy], i) => { const on = clamp(lit * C.length - i), px = x + cx * s, py = y + cy * s; sk([[px, py], [px, py - 18 * s]], 6 * s, '#f1ead6', { single: 1, j: .5 }); if (on > 0) { const fl = 1 + Math.sin(t * 13 + i * 2) * .12; c.save(); c.globalAlpha = on; c.fillStyle = '#ffd77a'; c.beginPath(); c.ellipse(px, py - 26 * s, 5 * s, 10 * s * fl, 0, 0, 7); c.fill(); c.restore() } }) }
function firGlow(x, y, s, lit, t) { const C = [[-34, 2], [30, -4], [-16, -44], [20, -48], [0, -92], [-40, -6]]; C.forEach(([cx, cy], i) => { const on = clamp(lit * C.length - i); halo(x + cx * s, y + (cy - 26) * s, 90 * s * (1 + .08 * Math.sin(t * 11 + i)), '#ffb347', on * .85) }) }
function snow(t, n, a = .85, sp = 55) { for (let i = 0; i < n; i++) { const s = .5 + hsh(i) * .9, x = ((hsh(i * 3) * W + Math.sin(t * .7 + i) * 24) % W + W) % W, y = (hsh(i * 7) * H + t * sp * s) % H; c.globalAlpha = a * (.45 + .55 * hsh(i * 5)); dot(x, y, 4.5 * s, SNOWC) } c.globalAlpha = 1 }
function notes(t, x, y, t0, dir = -1, n = 6, col = INK) { for (let i = 0; i < n; i++) { const st = t0 + i * .35, u = (t - st) / 2.4; if (u < 0 || u > 1) continue; const px = x + dir * u * 330 + Math.sin(u * 7 + i) * 26, py = y - u * 240 - i * 4; c.save(); c.globalAlpha = Math.sin(u * Math.PI) * .95; c.translate(px, py); c.rotate(Math.sin(u * 5 + i) * .25);
  ell(0, 0, 16, 12, col, 0, { rot: -.4 }); sk([[13, -4], [13, -58]], 5, col, { single: 1, j: .6 }); if (i % 2) sk([[13, -58], [36, -44]], 5, col, { single: 1, j: .6 }); c.restore() } }
// ---------- sets (3 boil variants each) ----------
function paper(w, h, seed) { c.fillStyle = PAP; c.fillRect(0, 0, w, h); let r = seed * 99; const R = () => hsh(r++); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(110,85,50,${R() * .07})`; c.fillRect(R() * w, R() * h, 2 + R() * 3, 1 + R() * 2) }
  for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(120,95,60,${.05 + R() * .05})`; c.lineWidth = 1.5; c.beginPath(); const x = R() * w, y = R() * h; c.moveTo(x, y); c.quadraticCurveTo(x + 20, y + 10, x + 30 + R() * 30, y + R() * 20); c.stroke() } }
function trenchSet(v) { const w = 1700; paper(w, H, v + 3); SEED = v * 17;
  // sky hatching + moon + stars
  for (let i = 0; i < 46; i++) { const y = 120 + i * 19; sk([[40 + J(i, 30), y], [w - 40 + J(i + 1, 30), y + J(i + 2, 8)]], 2, 'rgba(60,70,95,.16)', { single: 1, k: i }) }
  ell(1270, 360, 64, 64, '#f4ecd2', 4, { k: 700 }); [[200, 300], [430, 210], [700, 420], [940, 250], [1500, 520], [1110, 600], [330, 640]].forEach(([x, y], i) => { sk([[x - 10, y], [x + 10, y]], 3, INK, { single: 1, k: i }); sk([[x, y - 10], [x, y + 10]], 3, INK, { single: 1, k: i + 9 }) });
  // ground: snow-dusted mud
  poly([[0, 1040], [300, 1030], [700, 1050], [1100, 1036], [1700, 1046], [1700, H], [0, H]], '#d9d2c1', 5, { k: 300 });
  for (let i = 0; i < 60; i++) { const x = (i * 97) % w, y = 1110 + (i * 53) % 700; sk([[x, y], [x + 40, y + 6]], 3, 'rgba(70,58,44,.35)', { single: 1, k: i }) }
  // shell holes + wire posts in no man's land
  [[760, 1230, 90], [1010, 1330, 70], [860, 1440, 60]].forEach(([x, y, r], i) => { ell(x, y, r, r * .28, '#b7ae9b', 4, { k: 320 + i }) });
  [[640, 1150], [760, 1140], [900, 1155], [1040, 1142], [1160, 1150]].forEach(([x, y], i) => { sk([[x - 20, y - 70], [x + 20, y]], 5, INK, { single: 1, k: 340 + i }); sk([[x + 20, y - 70], [x - 20, y]], 5, INK, { single: 1, k: 360 + i }) });
  sk([[620, 1110], [700, 1100], [760, 1112], [830, 1098], [900, 1114], [970, 1100], [1040, 1110], [1110, 1100], [1180, 1112]], 2.5, INK, { k: 380 });
  // broken tree
  sk([[1340, 1030], [1350, 760], [1310, 640]], 14, INK, { k: 390 }); sk([[1348, 820], [1410, 760]], 8, INK, { k: 395 });
  // British parapet (left) and German parapet (right)
  bags(30, 1150, 5, 3, 1, 400); bags(1110, 1150, 5, 3, 1, 600); }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  for (let v = 0; v < 3; v++) { SET.push(layer(1700, H, () => trenchSet(v))); GRAIN.push(layer(W, H, (w, h) => { let r = v * 777; const R = () => hsh(r++); for (let i = 0; i < 2400; i++) { c.fillStyle = `rgba(60,45,30,${R() * .12})`; c.fillRect(R() * w, R() * h, 2, 2) } })) }
  PAPER = [0, 1, 2].map(v => layer(W, H, (w, h) => paper(w, h, v + 11)));
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
// ---------- frame helpers ----------
const night = (a = .5) => { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = Math.min(1, a * 1.35); c.fillStyle = '#56628a'; c.fillRect(0, 0, W, H); c.restore() };
const grey = (a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = a; c.fillStyle = '#888'; c.fillRect(0, 0, W, H); c.restore() };
const vig = (a = .45) => { const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(40,28,18,0)'); v.addColorStop(1, `rgba(40,28,18,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const leak = (t, a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const x = W * (.2 + .15 * Math.sin(t * .4)), q = c.createRadialGradient(x, 300, 0, x, 300, 900); q.addColorStop(0, `rgba(255,170,80,${.38 * a})`); q.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore() };
const set = (t) => { c.fillStyle = '#e6dcc6'; c.fillRect(-3000, -3000, 8000, 3000); c.fillStyle = '#d9d2c1'; c.fillRect(-3000, H - 2, 8000, 3000); c.fillRect(-3000, 1040, 3000, 2000); c.fillRect(1700, 1040, 3000, 2000); c.fillStyle = '#e6dcc6'; c.fillRect(-3000, 0, 3000, 1040); c.fillRect(1700, 0, 3000, 1040); return SET[boil(t) % 3] };
const pap = (t) => c.drawImage(PAPER[boil(t) % 3], 0, 0);
const src = (a = 1) => X.source('IWM · TIME · NPR', W, 92, 'cream', a);
// ---------- scenes ----------
function sHook(t) { // 0 .. T1: trench night, title, both rise, hands shake
  const z = lerp(.7, .95, sm(t / 7.2)), cx = lerp(850, 850, 0); const tA = wt('and', 0), tS = wt('shake', 0) - .3;
  if (t < tS) { cam(cx, 1080, z, () => { c.drawImage(set(t), 0, 0); const up = sm(pr(t, tA + .2, tA + 1.4)), wk = pr(t, tA + 1.2, tS);
      const tx = lerp(300, 620, sm(wk)), fx = lerp(1400, 1080, sm(wk)); soldier(tx, lerp(1230, 1150, up), .5, { arms: ['down', wk > .6 ? 'out' : 'down'], walk: wk > 0 && wk < 1 ? t * 7 : null, mouth: 0, brow: 'up' }, t); soldier(fx, lerp(1230, 1150, up), .5, { de: 1, flip: 1, arms: ['down', wk > .6 ? 'out' : 'down'], walk: wk > 0 && wk < 1 ? t * 7 + 1 : null, brow: 'up' }, t);
      bags(30, 1240, 5, 1, 1, 420); bags(1110, 1240, 5, 1, 1, 620); fir(1230, 1040, .55, 1, t, 800); fir(1450, 1050, .45, 1, t, 820) }); night(.5);
    cam(cx, 1080, z, () => { firGlow(1230, 1040, .55, 1, t); firGlow(1450, 1050, .45, 1, t) }); snow(t, 50, .7);
    const a = 1 - pr(t, tA - .3, tA);
    if (a > 0) { hand('CHRISTMAS EVE · 1914', W / 2, 300, { size: 60, col: '#f4ecd8', a: a, st: 10, f: 'Hand' }); const u = pr(t, -.25, .25); c.save(); c.translate(W / 2, 520); const zz = lerp(1.15, 1, oc(u)); c.scale(zz, zz); hand('ENEMIES', 0, 0, { size: 190, col: '#f4ecd8', a: a * clamp(u * 3), st: 18 }); hand('SHOOK HANDS?!', 0, 190, { size: 130, col: AMB, a: a * clamp(u * 3), st: 16 }); c.restore() } }
  else { pap(t); const u = pr(t, tS, tS + .4); SEED = boil(t); halo(540, 900, 520, '#ffb347', .55 * u); c.save(); c.translate(540, 920); c.scale(lerp(1.1, 1, sm(pr(t, tS, E[0]))), lerp(1.1, 1, sm(pr(t, tS, E[0]))));
    const ls = lerp(-700, 0, oc(u)), rs = lerp(700, 0, oc(u));
    poly([[-640 + ls, -40], [-90 + ls, -90], [-70 + ls, 70], [-640 + ls, 150]], KH, 7, { k: 1 }); sk([[-160 + ls, -80], [-150 + ls, 64]], 6, KHD, { single: 1 }); poly([[640 + rs, -40], [90 + rs, -90], [70 + rs, 70], [640 + rs, 150]], FG, 7, { k: 2 }); sk([[160 + rs, -80], [150 + rs, 64]], 6, RED, { single: 1 });
    ell(-40 + ls * .2, -6, 100, 66, SKIN, 6, { k: 5 }); ell(40 + rs * .2, 6, 100, 66, SKIN2, 6, { k: 6 }); [-50, -16, 18].forEach((d, i) => sk([[d + rs * .2, -40], [d + 40 + rs * .2, 46]], 4, 'rgba(42,36,31,.6)', { single: 1, k: i }));
    c.restore(); hand('CHRISTMAS EVE · 1914', W / 2, 300, { size: 60, col: INK, f: 'Hand', a: u }) } }
function sSing(t) { const i = 1, z = lerp(1.0, 1.08, pr(t, T[i], E[i])); pap(t); cam(540, 960, z, () => { c.save(); c.globalAlpha = .9; c.drawImage(set(t), -880, -300, 1700 * 1.5, H * 1.5); c.restore();
    const sing = wt('singing', 1), ger = wt('german', 1); soldier(560, 1520 + lerp(80, 0, oc(pr(t, T[i] - .1, T[i] + .4))), 1.5, { mouth: talk(t, 1), brow: t > sing - .1 ? 'up' : 'sus', eyes: t > sing - .1 ? 'wide' : null, look: t > ger - .2 ? 1 : .3, arms: ['down', 'down'] }, t); bags(-60, 1480, 6, 4, 1.6, 900) }); night(.42);
  notes(t, 1100, 900, T[i] + .1, -1, 7, '#f4ecd8'); halo(1080, 900, 420, '#ffb347', .35); snow(t, 40, .6) }
function sCandles(t) { const i = 2, tl = wt('along', 2), tc = wt('candles', 2);
  if (t < tl - .05) { pap(t); src(pr(t, T[i], T[i] + .3)); const u = pr(t, T[i] + .1, T[i] + 1.1); // war timeline Aug -> Dec 1914
    const M = ['AUG', 'SEP', 'OCT', 'NOV', 'DEC']; SEED = boil(t); drawOn([[140, 960], [940, 960]], u, 8);
    M.forEach((m, k) => { const x = 140 + k * 200, a = clamp(u * 5 - k); sk([[x, 935], [x, 985]], 6, INK, { single: 1, a }); hand(m, x, 1040, { size: 52, a, f: 'Hand' }) }); hand('1914', 140, 880, { size: 54, f: 'Hand', a: u, align: 'left' });
    const n = Math.min(5, Math.floor(1 + 4 * sm(pr(t, T[i] + .2, T[i] + 1.2)))); hand(n + (n > 1 ? ' MONTHS' : ' MONTH'), 540, 640, { size: 150, col: AMB, st: 12, stc: INK, a: pr(t, T[i] + .1, T[i] + .3) }); hand('of war', 540, 760, { size: 60, f: 'Hand', a: pr(t, T[i] + .3, T[i] + .6) });
    const mud = pr(t, wt('freezing', 2) - .1, wt('freezing', 2) + .4); for (let k = 0; k < 9; k++) sk([[140 + k * 95, 1180 + (k % 2) * 30], [190 + k * 95, 1190 + (k % 3) * 20]], 7, '#6b5638', { single: 1, a: clamp(mud * 9 - k) }); hand('freezing mud', 540, 1290, { size: 64, f: 'Hand', a: mud, col: '#6b5638' }); return }
  const z = lerp(1.25, 1.38, pr(t, tl, E[i])), lit = pr(t, tc - .15, tc + 1.4); cam(1300, 1000, z, () => { c.drawImage(set(t), 0, 0); fir(1180, 1030, .7, lit, t, 800); fir(1350, 1040, .55, lit * 1.2 - .1, t, 820); fir(1520, 1030, .65, lit * 1.4 - .2, t, 840) }); night(.58);
  cam(1300, 1000, z, () => { firGlow(1180, 1030, .7, lit, t); firGlow(1350, 1040, .55, lit * 1.2 - .1, t); firGlow(1520, 1030, .65, lit * 1.4 - .2, t) }); leak(t, lit * .8); snow(t, 46, .7) }
function sFritz(t) { const i = 3, ty = wt('you', 3), z = lerp(1.0, 1.06, pr(t, T[i], E[i])); pap(t); cam(540, 960, z, () => { c.save(); c.drawImage(set(t), -1150, -260, 1700 * 1.45, H * 1.45); c.restore(); fir(170, 1090, .9, 1, t, 860); fir(940, 1110, .8, 1, t, 880);
    soldier(560, 1600, 1.25, { de: 1, flip: 1, mouth: talk(t, 3), brow: 'happy', arms: t < ty ? ['down', 'wave'] : ['hold', 'hold'], look: -.2 }, t);
    const su = oc(pr(t, ty - .2, ty + .2)); if (su > 0) { c.save(); c.translate(560, lerp(900, 600, su)); c.rotate(-.04); poly([[-330, -90], [330, -100], [336, 90], [-326, 96]], '#c8ad7e', 7, { k: 900 }); sk([[-300, -40], [300, -46]], 3, 'rgba(42,36,31,.3)', { single: 1 }); hand('YOU NO SHOOT', 0, -26, { size: 70, f: 'Hand' }); hand('WE NO SHOOT', 0, 50, { size: 70, f: 'Hand', col: RED }); c.restore() }
    bags(-40, 1560, 6, 3, 1.5, 920) }); night(.45); cam(540, 960, z, () => { firGlow(170, 1090, .9, 1, t); firGlow(940, 1110, .8, 1, t) }); snow(t, 40, .6) }
function sHalf(t) { const i = 4, tk = wt('okay', 4); if (t < tk - .05) { pap(t); cam(540, 960, lerp(1.05, 1.12, pr(t, T[i], tk)), () => { c.save(); c.globalAlpha = .9; c.drawImage(set(t), -880, -300, 1700 * 1.5, H * 1.5); c.restore();
      soldier(540, 1580, 1.45, { mouth: talk(t, 4), brow: 'sus', look: t > wt('right', 4) - .2 ? .8 : -.3, eyes: t < wt('its', 4) ? 'wide' : null }, t); bags(-60, 1500, 6, 4, 1.6, 900) }); night(.42); snow(t, 40, .6); return }
  const wk = sm(pr(t, tk + .2, E[i] + .1)), up = sm(pr(t, tk - .05, tk + .5)); cam(850, 1080, .74, () => { c.drawImage(set(t), 0, 0); fir(1260, 1040, .5, 1, t, 800); fir(1460, 1050, .42, 1, t, 820);
      const tx = lerp(330, 760, wk), fx = lerp(1380, 950, wk), mv = wk > .01 && wk < .99; soldier(tx, lerp(1240, 1150, up), .55, { arms: ['down', 'down'], walk: mv ? t * 7 : null, mouth: talk(t, 4), brow: 'up' }, t); soldier(fx, lerp(1240, 1150, up), .55, { de: 1, flip: 1, walk: mv ? t * 7 + 1 : null, brow: 'happy' }, t);
      bags(30, 1240, 5, 1, 1, 420); bags(1110, 1240, 5, 1, 1, 620); SEED = boil(t); const d = pr(t, wt('halfway', 4) - .2, wt('halfway', 4) + .4); for (let k = 0; k < 8; k++) if (d * 8 > k) sk([[855, 1020 + k * 34], [855, 1040 + k * 34]], 6, '#f4ecd8', { single: 1 }); hand('HALFWAY', 855, 980, { size: 60, f: 'Hand', col: '#f4ecd8', a: d, st: 8 }) });
  night(.5); cam(850, 1080, .74, () => { firGlow(1260, 1040, .5, 1, t); firGlow(1460, 1050, .42, 1, t) }); snow(t, 46, .7) }
function sSwap(t) { const i = 5, z = lerp(1.0, 1.08, pr(t, T[i], E[i])); const th = wt('hats', 5), tc = wt('haircut', 5); pap(t);
  cam(540, 1000, z, () => { c.save(); c.globalAlpha = .9; c.drawImage(set(t), -600, -500, 1700 * 1.3, H * 1.3); c.restore(); const sw = t > th; soldier(250, 1560, 1.0, { arms: ['down', t < tc ? 'give' : 'down'], mouth: 0, brow: 'happy', cap: sw ? 'de' : 'uk', look: .5 }, t); soldier(830, 1560, 1.0, { de: 1, flip: 1, arms: ['down', 'give'], brow: 'happy', cap: sw ? 'uk' : 'de', look: .5 }, t);
    // traded items pop on an arc between them
    SEED = boil(t); const items = [['cigarettes', 0, 0], ['buttons', 0, 1], ['food', 0, 2], ['hats', 0, 3], ['haircut', 0, 4]]; items.forEach(([w, ln, k]) => { const t0 = wt(w, 5) - .05, u = pr(t, t0, t0 + .28); if (u <= 0) return; const x = 200 + k * 170, y = 680 + Math.abs(k - 2) * 50, zz = 1.9 * ob(u) * (1 + .03 * Math.sin(t * 3 + k)); c.save(); c.translate(x, y); c.scale(zz, zz);
      if (k === 0) { poly([[-34, -22], [34, -22], [34, 22], [-34, 22]], '#d9c9a0', 4, { k: 70 }); [-18, 0, 18].forEach(d => { sk([[d, -22], [d, -44]], 9, '#f4ecd8', { single: 1 }); dot(d, -46, 4, '#e8823a') }) }
      if (k === 1) [[-16, 0], [18, 8], [2, -20]].forEach(([a, b], q) => { ell(a, b, 16, 16, '#c7a85a', 4, { k: 72 + q }); dot(a - 4, b - 3, 2.5, INK); dot(a + 4, b + 3, 2.5, INK) });
      if (k === 2) { ell(0, 6, 38, 30, '#6b3a2a', 4, { k: 76 }); ell(0, -16, 30, 12, '#f4ecd8', 3, { k: 77 }); dot(-6, -26, 5, '#b0443a'); dot(6, -26, 5, '#b0443a') }
      if (k === 3) { ell(-22, 0, 34, 18, KH, 4, { k: 78 }); poly([[10, -14], [60, -14], [62, 12], [8, 12]], FG, 4, { k: 79 }); poly([[8, 2], [62, 2], [62, 10], [8, 10]], RED, 0) }
      if (k === 4) { ell(-14, 16, 12, 12, 'rgba(0,0,0,0)', 4, { k: 80 }); ell(14, 16, 12, 12, 'rgba(0,0,0,0)', 4, { k: 81 }); sk([[-8, 6], [20, -40]], 6, INK, { single: 1 }); sk([[8, 6], [-20, -40]], 6, INK, { single: 1 }) }
      c.restore() }) });
  night(.38); leak(t, .5); snow(t, 30, .5) }
function sBall(t) { const i = 6, z = lerp(1.0, 1.1, pr(t, T[i], E[i])); cam(860, 1180, z, () => { c.drawImage(set(t), 0, 0); const k = (t - T[i]) * 1.4, bx = 860 + Math.sin(k * 1.3) * 230, by = 1270 - Math.abs(Math.sin(k * 2.6)) * 90;
    [[620, 0, 0], [1100, 1, 1], [760, 1, 2], [980, 0, 3]].forEach(([x, de, q]) => soldier(x + Math.sin(t * .9 + q) * 30, 1300 + (q > 1 ? -60 : 0), q > 1 ? .4 : .5, { de, flip: x > 860, walk: t * 6 + q, arms: ['down', 'down'], brow: 'happy', mouth: 0 }, t));
    SEED = boil(t); ell(bx, by, 22, 22, '#8a5a32', 4, { k: 1 }); sk([[bx - 18, by], [bx + 18, by]], 3, INK, { single: 1 }); sk([[bx, by - 18], [bx, by + 18]], 3, INK, { single: 1 }); ell(bx, 1296, 24, 6, 'rgba(42,36,31,.25)', 0);
    bags(30, 1240, 5, 1, 1, 420); bags(1110, 1240, 5, 1, 1, 620) }); night(.36); snow(t, 30, .5);
  const nm = pr(t, wt('not', 6) - .05, wt('not', 6) + .25); if (nm > 0) hand('NO REAL MATCH · JUST A KICK-ABOUT', W / 2, 360, { size: 52, f: 'Hand', col: '#f4ecd8', st: 8, a: nm, max: 980 }) }
function sBury(t) { const i = 7, z = lerp(1.0, 1.07, pr(t, T[i], E[i])), tg = wt('together', 7); cam(540, 1000, z, () => { pap(t); SEED = boil(t); poly([[0, 1180], [1080, 1170], [1080, 1920], [0, 1920]], '#d9d2c1', 4, { k: 2 });
    [[420, 1180], [660, 1190]].forEach(([x, y], k) => { const u = pr(t, tg + k * .3, tg + k * .3 + .8); drawOn([[x, y], [x, y - 230]], u, 12); drawOn([[x - 70, y - 160], [x + 70, y - 160]], pr(t, tg + k * .3 + .5, tg + k * .3 + 1), 12); ell(x, y + 6, 120, 18, 'rgba(70,58,44,.35)', 0) });
    soldier(210, 1420, .85, { arms: ['down', 'down'], cap: 'none', eyes: 'shut', brow: 'sad', smile: false, mouth: 0 }, t); soldier(880, 1420, .85, { de: 1, flip: 1, arms: ['down', 'down'], cap: 'none', eyes: 'shut', brow: 'sad', smile: false }, t) });
  night(.4); grey(.85); snow(t, 60, .6, 35); vig(.55) }
function sCount(t) { const i = 8, tg = wt('generals', 8), tn = wt('never', 8); pap(t); src(1); SEED = boil(t);
  const u = sm(pr(t, T[i] + .1, wt('in', 8))); const n = Math.max(1000, Math.round(100000 * u / 1000) * 1000); hand('~' + n.toLocaleString('en-US'), 540, 470, { size: 170, col: AMB, st: 14, stc: INK, a: pr(t, T[i], T[i] + .2) }); hand('men took part (estimate)', 540, 600, { size: 56, f: 'Hand', a: pr(t, T[i] + .2, T[i] + .5) });
  for (let k = 0; k < 400; k++) { const on = u * 400 > k; if (!on) continue; const x = 140 + (k % 20) * 42, y = 700 + Math.floor(k / 20) * 42; dot(x + J(k, 1.2), y + J(k + 3, 1.2), 9, k % 2 ? KHD : FGD) }
  hand('each dot = 250 men', 540, 1570, { size: 44, f: 'Hand', a: pr(t, T[i] + .6, T[i] + 1), col: 'rgba(42,36,31,.7)' });
  const pu = oc(pr(t, tg - .15, tg + .3)); if (pu > 0) { c.save(); c.translate(540, lerp(2200, 1060, pu)); c.rotate(.03); poly([[-380, -330], [380, -340], [390, 330], [-370, 340]], '#f7f0de', 6, { k: 50 }); hand('ORDERS · HIGH COMMAND', 0, -250, { size: 50, f: 'Hand' }); for (let k = 0; k < 6; k++) sk([[-300, -150 + k * 60], [300 - (k % 3) * 60, -150 + k * 60]], 4, 'rgba(42,36,31,.45)', { single: 1, k: k }); c.restore();
    X.stamp('NEVER AGAIN', 560, 1150, { u: pr(t, tn - .05, tn + .6), color: 'coral', size: 84, rot: -9 }) } }
function sYears(t) { const i = 9, tf = wt('four', 9); pap(t); SEED = boil(t); const u = pr(t, T[i] + .1, tf + .4); const Y = ['1914', '1915', '1916', '1917', '1918'];
  drawOn([[140, 900], [940, 900]], u, 9); Y.forEach((y, k) => { const x = 140 + k * 200, a = clamp(u * 5 - k); sk([[x, 875], [x, 925]], 6, INK, { single: 1, a }); hand(y, x, 980, { size: 50, f: 'Hand', a }) }); hand('NOV 1918', 940, 820, { size: 44, f: 'Hand', a: pr(t, tf + .2, tf + .5), col: RED });
  hand('4 MORE YEARS', 540, 620, { size: 140, col: AMB, st: 12, stc: INK, a: pr(t, tf - .1, tf + .15) });
  const out = pr(t, T[i] + .4, E[i]); fir(540, 1300, 1.3, 1 - out, t, 860); firGlow(540, 1300, 1.3, 1 - out, t); for (let k = 0; k < 6; k++) { const o = clamp((out * 6 - (5 - k)) * 1.2), su = pr(o, .05, 1); if (su > 0 && su < 1) { c.save(); c.globalAlpha = (1 - su) * .6; sk([[540 + [-34, 30, -16, 20, 0, -40][k] * 1.3, 1300 + [2, -4, -44, -48, -92, -6][k] * 1.3 - 30 - su * 80], [540 + [-34, 30, -16, 20, 0, -40][k] * 1.3 + Math.sin(su * 6) * 14, 1300 + [2, -4, -44, -48, -92, -6][k] * 1.3 - 60 - su * 140]], 4, '#8c8579', { single: 1 }); c.restore() } }
  grey(.4) }
function sEnd(t) { const i = 10, z = lerp(1.0, 1.16, sm(pr(t, T[i], DUR))), te = wt('enemies', 10), ts = wt('singing', 10); pap(t);
  cam(540, 1080, z, () => { c.save(); c.globalAlpha = .9; c.drawImage(set(t), -560, -420, 1700 * 1.25, H * 1.25); c.restore(); fir(540, 1180, .9, 1, t, 860); bags(330, 1500, 4, 1, 1, 950);
    soldier(380, 1600, .95, { sit: 1, arms: ['down', t > te ? 'hip' : 'down'], mouth: t > ts - .2 ? .25 + .25 * Math.abs(Math.sin(t * 3)) : talk(t, 10), brow: t < te ? 'sad' : 'happy', eyes: t > ts ? 'shut' : null, look: .5 }, t);
    soldier(700, 1600, .95, { de: 1, flip: 1, sit: 1, arms: ['down', 'down'], mouth: t > ts - .2 ? .25 + .25 * Math.abs(Math.sin(t * 3 + 1)) : 0, brow: 'happy', eyes: t > ts ? 'shut' : null, look: .5 }, t) });
  night(.5); cam(540, 1080, z, () => firGlow(540, 1180, .9, 1, t)); leak(t, .9);
  notes(t, 400, 1020, ts - .3, 1, 6, '#f4ecd8'); notes(t, 690, 1020, ts - .1, -1, 6, '#f4ecd8'); snow(t, 46, .65, 40);
  const tw = pr(t, E[i] - .1, E[i] + .5); if (tw > 0) hand('Christmas, 1914', W / 2, 360, { size: 84, col: '#f4ecd8', st: 10, a: tw }) }
const SC = [];
const KEY = /^(hands!|SINGING\?|candles\.|CHRISTMAS!|HALFWAY!|haircut\.\.\.|football\?|dead\.|thousand|FURIOUS!|FOUR|ENEMIES!)$/;
export const cues = [];
export function draw(t) { if (!SC.length) [[0, sHook], [T[1] - .1, sSing], [T[2] - .06, sCandles], [T[3] - .06, sFritz], [T[4] - .06, sHalf], [T[5] - .06, sSwap], [T[6] - .1, sBall], [T[7] - .1, sBury], [T[8] - .1, sCount], [T[9] - .1, sYears], [T[10] - .15, sEnd]].forEach(x => SC.push(x));
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  const u = i ? pr(t, SC[i][0], SC[i][0] + .3) : 1; // torn-paper wipe transition (left to right)
  if (u < 1) { SC[i - 1][1](Math.min(t, SC[i][0] - .01)); c.save(); c.beginPath(); const ex = oc(u) * (W + 160) - 80; c.moveTo(-10, -10); for (let y = 0; y <= H + 40; y += 40) c.lineTo(ex + Math.sin(y * .05) * 18 + hsh(y) * 22, y); c.lineTo(-10, H + 10); c.closePath(); c.clip(); SC[i][1](t); c.restore();
    c.save(); c.strokeStyle = '#f7efdc'; c.lineWidth = 10; c.beginPath(); for (let y = 0; y <= H + 40; y += 40) { const x = ex + Math.sin(y * .05) * 18 + hsh(y) * 22; y ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke(); c.restore() } else SC[i][1](t);
  c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .5; c.drawImage(GRAIN[boil(t) % 3], 0, 0); c.restore(); vig(.35);
  X.caption(G, t, KEY, W, 1680, 'n') }
