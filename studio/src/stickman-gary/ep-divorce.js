// 2026-12-30 FunWithKen (YouTube, English): "Divorce Has a Season" (divorce filings spike in March and August, after the holidays).
// Kalu (rigged engine, NEW look KALU_LOOKS[28] buzz-tomato-reindeer-sweater) and his wife Priya (new rig on the engine: long black hair,
// purple dress, gold earrings) at a Christmas dinner in a NEW world: teal dining room with gold dots, snowy window, tree, candles,
// mother-in-law portrait whose eyes follow them. Facts: Brines & Serafini, University of Washington, ASA 2016 (WA filings 2001-2015
// peak in March and August; holidays sacred, filing taboo; hope then disillusionment; time to sort money, find a lawyer, courage).
import { KALU_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json(), ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start), EN = META.lines.map(l => l.end);
let c, WORDS = [];
const lerp = (a, b, u) => a + (b - a) * u, { pr, sm, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const norm = s => s.toLowerCase().replace(/[^a-z0-9%]/g, '');
const wt = (w, line, nth = 0) => { const k = WORDS.filter(x => x.line === line && norm(x.w) === norm(w))[nth]; if (!k) throw new Error('word ' + w + ' ' + line); return k.s };
{ const P = CanvasRenderingContext2D.prototype, e0 = P.ellipse, a0 = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e0.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r) }; P.arc = function (x, y, rr, ...r) { return a0.call(this, x, y, Math.max(0, rr), ...r) } }
export function init(cx, words) { c = cx; bind(c); X.bindExplain(c); WORDS = words || [] }
function cam(cx, cy, z, rot = 0) { c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 14; c.strokeStyle = o.stroke; c.strokeText(s, 0, 0) } c.fillStyle = col; c.fillText(s, 0, 0); c.restore() }
const R = (x, y, w, h, f, lw = 0, r = 0) => { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fillStyle = f; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke() } };
const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore() };
const bump = (t, t0, d = .3) => Math.sin(pr(t, t0, t0 + d) * Math.PI);
const glow = (x, y, r, col, a) => { c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore() };

// ---------- characters ----------
const KAL = { ...KALU_LOOKS[28], skin: '#6b3f22', neck: 60, stripes: '#F4EFE3' };
const PRI = { name: 'priya', hair: 'part', hairFill: '#120d0b', body: '#6D4AC8', tw: 60, torso: 220, legH: 280, r: 112, shoe: '#222', skin: '#9A6440', neck: 54 };
const SIT = { legH: 226, legs: [[-112, -205, -92, 0], [112, -205, 92, 0]] };
const A = { down: [[-60, 110, -80, 200], [60, 110, 80, 200]], table: [[-70, 120, -40, 200], [70, 120, 40, 200]], up: [[-120, -10, -175, -170], [120, -10, 175, -170]], head: [[-100, -20, -70, -190], [100, -20, 70, -190]], shrug: [[-110, 70, -180, 0], [110, 70, 180, 0]], gift: [[-80, 80, -40, 120], [80, 80, 40, 120]], point: [[-70, 120, -40, 200], [100, 30, 190, -40]], nudge: [[-70, 120, -40, 200], [110, 80, 200, 110]] };
const mouthOf = (sp, t, idle) => env(sp, t) > .12 ? { mouth: env(sp, t) > .62 ? 'scream' : 'open', open: .3 + .7 * env(sp, t) } : { mouth: idle };
function headAt(L, x, y, s, o = {}) { const legH = o.legH || L.legH, shY = -legH - L.torso + 18; return [x + (o.lean || 0) * L.torso * s * (o.flip ? -1 : 1), y - (o.hop || 0) + (shY - L.neck - L.r * .72) * s, shY] }
function crown(hx, hy, r, col = '#F5C542', tilt = 0) { c.save(); c.translate(hx, hy - r * .95); c.rotate(tilt); const w = r * 1.5, h = r * .5; shape([[-w / 2, 0], [-w / 2, -h], [-w / 4, -h * .45], [0, -h * 1.1], [w / 4, -h * .45], [w / 2, -h], [w / 2, 0]], col, 6, INK, .5); c.restore() }
function kalu(face, x, y, s, o = {}) {
  man({ ...KAL, ...o, x, y, s, face: { hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .1, ...face } });
  const [hx, hy] = headAt(KAL, x, y, s, o), r = KAL.r * s;
  if (o.crown !== false) crown(hx, hy, r, '#F5C542', -.08);
  if (o.sweat) for (let i = 0; i < 2; i++) { const u = (o.t * .9 + i * .5) % 1; c.save(); c.globalAlpha = 1 - u; shape([[hx + r * (.9 + i * .2), hy - r * .5 + u * 70], [hx + r * (.98 + i * .2), hy - r * .3 + u * 70], [hx + r * (.9 + i * .2), hy - r * .2 + u * 70], [hx + r * (.82 + i * .2), hy - r * .3 + u * 70]], '#8ED8F0', 4, INK, .3); c.restore() }
}
function priya(face, x, y, s, o = {}) {
  const [hx, hy] = headAt(PRI, x, y, s, o), r = PRI.r * s;
  // long hair behind the head and shoulders
  shape([[hx - r * .98, hy - r * .4], [hx - r * .9, hy - r * 1.1], [hx, hy - r * 1.32], [hx + r * .9, hy - r * 1.1], [hx + r * .98, hy - r * .4], [hx + r * 1.08, hy + r * .9], [hx + r * .8, hy + r * 1.45], [hx - r * .8, hy + r * 1.45], [hx - r * 1.08, hy + r * .9]], PRI.hairFill, 6, INK, .6);
  man({ ...PRI, ...o, x, y, s, face: { hair: PRI.hair, hairFill: PRI.hairFill, eye: 1.02, pupil: .34, brow: .1, ...face } });
  for (const q of [-1, 1]) { oval(hx + q * r * .78, hy + r * .42, r * .07, r * .07, '#F5C542', 3, INK, .2) }
  if (o.crown !== false) crown(hx, hy, r, '#F2A7B5', .1);
}

// ---------- world: Christmas dining room ----------
const FL = 1500, TOP = 1250;
function room(t, o = {}) {
  const g = c.createLinearGradient(0, -300, 0, FL); g.addColorStop(0, '#163E48'); g.addColorStop(1, '#22606B'); c.fillStyle = g; c.fillRect(-900, -900, 3000, FL + 900);
  c.save(); c.globalAlpha = .18; for (let y = -300; y < FL; y += 110) for (let x = -400 + ((y / 110) % 2) * 55; x < 1600; x += 110) oval(x, y, 7, 7, '#E8C46A', 0); c.restore();
  R(-900, 1120, 3000, 18, '#E8C46A');
  // window with snow (left)
  R(40, 300, 300, 520, '#F6EFDF', 10, 8); c.save(); c.beginPath(); c.rect(56, 316, 268, 488); c.clip(); const sk = c.createLinearGradient(0, 316, 0, 804); sk.addColorStop(0, '#0E1A33'); sk.addColorStop(1, '#2E3E6E'); c.fillStyle = sk; c.fillRect(56, 316, 268, 488);
  for (let i = 0; i < 26; i++) { const sx = 60 + ((i * 97) % 260) + Math.sin(t * .8 + i) * 8, sy = 316 + ((i * 53 + t * 40) % 490); oval(sx, sy, 4, 4, '#FFFFFF', 0) } R(56, 760, 268, 44, '#E9EEF6'); c.restore();
  line([[190, 316], [190, 804]], 8, '#F6EFDF', 0); line([[56, 560], [324, 560]], 8, '#F6EFDF', 0);
  // tree (right)
  const tx = 960; R(tx - 22, 1060, 44, 80, '#6B4423', 6); for (let k = 0; k < 4; k++) { const yy = 520 + k * 140, w = 90 + k * 55; shape([[tx, yy - 150], [tx + w, yy + 30], [tx - w, yy + 30]], k % 2 ? '#1F7A4D' : '#26875A', 7, INK, .6) }
  for (let i = 0; i < 14; i++) { const bx = tx + Math.sin(i * 2.3) * (40 + (i % 4) * 30), by = 450 + i * 40, on = .5 + .5 * Math.sin(t * 2.2 + i * 1.7); glow(bx, by, 34, ['rgba(255,214,120,A)', 'rgba(232,85,61,A)', 'rgba(143,163,240,A)'][i % 3], .5 * on); oval(bx, by, 9, 9, ['#FFD678', '#E8553D', '#8FA3F0'][i % 3], 3, INK, .2) }
  star9(tx, 360, 38);
  // mother-in-law portrait
  portrait(540, 640, t, o.eyes || 0, o.mom || 0);
  R(-900, FL, 3000, 900, '#3B2A2A'); line([[-900, FL], [2100, FL]], 8, INK, 0);
}
function star9(x, y, r) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * 6.283, q = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]) } shape(p, '#F5C542', 6, INK, .3) }
function portrait(x, y, t, look, mom) { // gold frame, aunty with grey bun and specs; eyes slide by `look` (-1..1), brows lower with `mom`
  R(x - 120, y - 150, 240, 300, '#C9952C', 8, 10); R(x - 98, y - 128, 196, 256, '#E9DCC0', 5, 4);
  oval(x, y + 120, 90, 60, '#7A2F4E', 5, INK, .3); oval(x, y - 70, 34, 30, '#9AA0A8', 5, INK, .3); oval(x, y - 10, 56, 66, '#B07A52', 5, INK, .4); shape([[x - 58, y - 30], [x - 50, y - 70], [x, y - 84], [x + 50, y - 70], [x + 58, y - 30], [x + 30, y - 56], [x - 30, y - 56]], '#9AA0A8', 5, INK, .3);
  for (const q of [-1, 1]) { oval(x + q * 22, y - 14, 14, 12, '#FFFFFF', 3, INK, .2); oval(x + q * 22 + look * 7, y - 13, 5, 5, INK, 0); c.save(); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.arc(x + q * 22, y - 14, 18, 0, 7); c.stroke(); c.restore(); line([[x + q * 22 - 14, y - 40 + q * mom * 6], [x + q * 22 + 14, y - 40 - q * mom * 6]], 5, INK, 0) }
  line([[x - 16, y + 26], [x + 16, y + 26 + mom * 3]], 5, INK, 0);
}
function table(t, o = {}) {
  R(60, TOP, 960, 30, '#F6EFDF', 7, 6); R(80, TOP + 28, 920, FL - TOP - 20, '#EDE3CC', 7, 0); for (let k = 0; k < 7; k++) line([[120 + k * 140, TOP + 40], [130 + k * 140, FL - 4]], 3, 'rgba(0,0,0,.08)', 0);
  // roast + plates + candles
  if (!o.noRoast) { oval(540, TOP - 6, 150, 26, '#FFFFFF', 6, INK, .3); shape([[430, TOP - 14], [460, TOP - 80], [540, TOP - 104], [620, TOP - 80], [650, TOP - 14]], '#C9772E', 7, INK, .5); oval(500, TOP - 70, 20, 12, 'rgba(255,240,200,.6)', 0) }
  for (const px of [300, 780]) { oval(px, TOP - 4, 90, 16, '#FFFFFF', 5, INK, .3) }
  for (const cx of [190, 890]) { const h = o.candle == null ? 110 : 110 * o.candle; R(cx - 14, TOP - h, 28, h, '#F6EFDF', 5, 4); const fl = Math.sin(t * 11 + cx) * 3; shape([[cx, TOP - h - 46 + fl], [cx + 12, TOP - h - 14], [cx, TOP - h - 4], [cx - 12, TOP - h - 14]], '#FFB03A', 4, INK, .3); glow(cx, TOP - h - 24, 110, 'rgba(255,190,90,A)', .35) }
}
function scrim(a, y = 700) { const g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, `rgba(8,12,24,${a})`); g.addColorStop(.65, `rgba(8,12,24,${a * .7})`); g.addColorStop(1, 'rgba(8,12,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y) }
function head(lines, t, t0, mode, size = 116, y = 380) { X.headline(lines, W, y, t, t0, mode, size) }
function hdr(t, mode, tagT, src) { X.progress(W, 150, t / DUR, mode); X.tag(tagT, 56, 186, mode); if (src) X.source(src, W, 280, mode) }
function gift(x, y, s, t, o = {}) { // glowing gift box with FIX US tag; o.open 0..1 pops the lid, empty inside
  at(x, y, s, () => {
    if (!o.open) glow(0, -60, 260, 'rgba(255,214,120,A)', .45 + .15 * Math.sin(t * 3));
    R(-110, -120, 220, 150, '#E8553D', 7, 8); R(-18, -120, 36, 150, '#F5C542', 0); line([[-110, -120], [110, -120]], 5, INK, 0);
    if (o.open) { c.save(); R(-96, -112, 192, 20, '#2A1015'); c.restore(); for (let i = 0; i < 6; i++) { const u = o.open, a = -2.6 + i * .45; c.save(); c.globalAlpha = (1 - u) * .8; oval(Math.cos(a) * 80 * u, -130 + Math.sin(a) * 90 * u, 18 + 10 * u, 16 + 8 * u, '#CFC6B8', 0); c.restore() } }
    const ly = o.open ? -260 - o.open * 120 : -128, lr = o.open ? -.5 * o.open : 0; c.save(); c.translate(o.open ? -60 * o.open : 0, ly); c.rotate(lr); R(-124, -34, 248, 40, '#C93A3A', 7, 8); R(-18, -34, 36, 40, '#F5C542', 0); shape([[0, -34], [-50, -80], [-60, -40]], '#F5C542', 5, INK, .3); shape([[0, -34], [50, -80], [60, -40]], '#F5C542', 5, INK, .3); c.restore();
    c.save(); c.translate(130, -70); c.rotate(.18); R(-56, -26, 112, 52, '#FFFBF1', 5, 8); txt('FIX US', 0, 2, 34, PAL.coral); c.restore();
  });
}

// ---------- scenes ----------
function couple(t, o = {}) { // Kalu left, Priya right, seated behind the table
  const k = o.k || {}, p = o.p || {};
  kalu({ ...mouthOf('k', t, k.idle || 'smile'), ...k.face }, 330 + (k.dx || 0), FL, .82, { ...SIT, arms: k.arms || A.table, hop: k.hop || 0, tilt: k.tilt || 0, sweat: k.sweat, t });
  priya({ ...mouthOf('p', t, p.idle || 'smile'), ...p.face }, 760 + (p.dx || 0), FL, .82, { ...SIT, arms: p.arms || A.table, hop: p.hop || 0, tilt: p.tilt || 0 });
}
function s1(t) { // hook
  const se = wt('SEASON.', 0), dv = wt('divorce...', 0), z = 1.02 + t * .03 + outCubic(pr(t, se, se + .25)) * .08;
  c.save(); cam(540, lerp(1060, 1010, pr(t, 0, 4)), z + .12); room(t, { eyes: Math.sin(t * .8) * .6 });
  couple(t, { k: { idle: 'grin', face: { eye: .95, brow: .3, look: [.6, 0] } }, p: { idle: 'grin', face: { eye: .95, brow: .3, look: [-.6, 0] } } });
  table(t); c.restore();
  scrim(.85, 720);
  if (t < dv - .1) { at(540, 300, 1, () => { txt("YOU'RE NOT GONNA", 0, -40, 104, PAL.cream, { stroke: '#0B1020', sw: 18 }); txt('LIKE THIS...', 0, 70, 104, PAL.cream, { stroke: '#0B1020', sw: 18 }) }) }
  if (t > dv - .1) { const u = outBack(pr(t, dv - .1, dv + .25)); at(540, 300, u, () => txt('DIVORCE...', 0, 0, 150, PAL.cream, { stroke: '#0B1020', sw: 22 })) }
  if (t > se - .05) X.poster('HAS A SEASON', 540, 470, { u: pr(t, se - .05, se + .35), size: 150 });
}
function chart(t, p, hiM, hiA, x0 = 110, x1 = 970, yb = 1330, hh = 520) { // schematic monthly filings curve, draws on with p
  const v = [.42, .46, .95, .6, .52, .58, .63, .98, .6, .52, .47, .38], M = 'JFMAMJJASOND';
  line([[x0, yb], [x1, yb]], 5, 'rgba(246,239,223,.5)', 0);
  const pts = []; for (let i = 0; i < 12; i++) pts.push([lerp(x0 + 30, x1 - 30, i / 11), yb - v[i] * hh]);
  for (let i = 0; i < 12; i++) { X.label(M[i], pts[i][0], yb + 50, 'dark', { size: 40, align: 'center', weight: 800, color: (i === 2 && hiM) || (i === 7 && hiA) ? PAL.amber : PAL.muteDark }) }
  const n = p * 11, dp = []; for (let i = 0; i <= Math.floor(n); i++) dp.push(pts[i]); if (n < 11) { const i = Math.floor(n), u = n - i; dp.push([lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]) }
  if (dp.length > 1) { c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 12; c.strokeStyle = PAL.blueSoft || '#8FA3F0'; c.beginPath(); dp.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.restore() }
  for (const [i, h] of [[2, hiM], [7, hiA]]) if (h > 0) { const [x, y] = pts[i]; glow(x, y, 120, 'rgba(245,182,58,A)', .6 * h); oval(x, y, 24 * outBack(h), 24 * outBack(h), PAL.amber, 5, INK, .2); X.label(i === 2 ? 'MARCH' : 'AUGUST', x, y - 70, 'dark', { size: 52, align: 'center', font: FONT.head, weight: 400, color: PAL.amber, a: h }) }
}
function s2(t) { // 15 years, two spikes
  const a = T[1], an = wt('and', 1), tw = wt('TWO', 1), mr = wt('March...', 1), au = wt('AUGUST!', 1);
  X.board(W, H, 'dark', t); hdr(t, 'dark', 'DIVORCE FILINGS', 'BRINES & SERAFINI · UNIV. OF WASHINGTON · 2016');
  if (t < an - .05) { head(['*15* YEARS OF', 'DIVORCE FILINGS'], t, a + .2, 'dark', 104, 400); X.bigNumber(15, 540, 960, 'dark', { u: pr(t, a + .6, a + 1.6), size: 300 }); X.label('WASHINGTON STATE · 2001–2015', 540, 1170, 'dark', { size: 44, align: 'center', weight: 800, a: pr(t, a + 1, a + 1.4), color: PAL.blueSoft }); return }
  head(t < tw ? ['WHAT THEY FOUND...'] : ['*TWO* SPIKES. EVERY YEAR.'], t, t < tw ? an : tw, 'dark', 100, 400);
  chart(t, sm(pr(t, an, au + .1)), pr(t, mr, mr + .3), pr(t, au, au + .3));
  X.label('SHAPE ONLY · NOT TO SCALE', 540, 1470, 'dark', { size: 30, align: 'center', weight: 800, color: PAL.muteDark, a: pr(t, an, an + .4) });
}
function s3(t) { // Kalu: wait... after the holidays?!
  const w2 = wt('WAIT!', 2), oh = wt('Oh', 2), z = 1.35 + (t - T[2]) * .03 + outCubic(pr(t, w2, w2 + .25)) * .2;
  c.save(); cam(lerp(420, 380, pr(t, w2, w2 + .3)), 1030, z); room(t, { eyes: t > oh ? -1 : -.3 });
  couple(t, { k: { idle: 'wobble', face: { eye: t > w2 ? 1.3 : 1.05, pupil: t > w2 ? .2 : .3, brow: t > w2 ? .7 : -.3, look: t > oh ? [1, .1] : [0, 0] }, arms: t > w2 && t < oh ? A.up : A.table, hop: bump(t, w2, .3) * 26, sweat: t > w2 }, p: { idle: 'grin', face: { look: [-.6, 0] } } });
  table(t); c.restore();
}
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function months(t, hl, cream = true) { // 3x4 grid of month tiles
  for (let i = 0; i < 12; i++) { const r = Math.floor(i / 4), q = i % 4, x = 150 + q * 260, y = 720 + r * 250, h = hl[i] || 0; c.save(); c.globalAlpha = .9; R(x - 105, y - 95, 210, 190, h > 0 ? `rgba(245,182,58,${.2 + .5 * h})` : 'rgba(27,30,46,.06)', 0, 20); c.restore(); txt(MON[i], x, y, 64, h > 0 ? PAL.ink || INK : '#7D7A72') }
}
function snow(x, y, s, a) { c.save(); c.globalAlpha = a; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; line([[x - Math.cos(an) * 40 * s, y - Math.sin(an) * 40 * s], [x + Math.cos(an) * 40 * s, y + Math.sin(an) * 40 * s]], 8, '#3E7CC4', 0) } c.restore() }
function sun(x, y, s, a, t) { c.save(); c.globalAlpha = a; for (let k = 0; k < 8; k++) { const an = k * .785 + t * .5; line([[x + Math.cos(an) * 46 * s, y + Math.sin(an) * 46 * s], [x + Math.cos(an) * 66 * s, y + Math.sin(an) * 66 * s]], 8, '#E8901C', 0) } oval(x, y, 36 * s, 36 * s, '#F5B63A', 6, INK, .3); c.restore() }
function s4(t) { // bingo: winter, summer, boom paperwork
  const wi = wt('Winter', 3), su = wt('summer', 3), bo = wt('BOOM!', 3), pa = wt('Paperwork.', 3);
  X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); hdr(t, 'cream', 'RIGHT AFTER THE HOLIDAYS');
  head(t < bo ? ['HOLIDAYS...'] : ['THEN *BOOM*'], t, t < bo ? T[3] + .1 : bo, 'cream', 116, 400);
  const hl = {}; if (t > wi) { hl[11] = hl[0] = pr(t, wi, wi + .3) * .6 } if (t > su) { hl[5] = hl[6] = pr(t, su, su + .3) * .6 } if (t > bo) { hl[2] = hl[7] = pr(t, bo, bo + .2) }
  months(t, hl);
  if (t > wi) { snow(150 + 3 * 260 + 70, 720 + 2 * 250 - 60, .7, pr(t, wi, wi + .3)); snow(150 + 70, 720 - 60, .7, pr(t, wi, wi + .3)) }
  if (t > su) { sun(150 + 1 * 260 + 70, 720 + 250 - 60, .6, pr(t, su, su + .3), t); sun(150 + 2 * 260 + 70, 720 + 250 - 60, .6, pr(t, su, su + .3), t) }
  if (t > bo - .3) for (const i of [2, 7]) { const r = Math.floor(i / 4), q = i % 4, x = 150 + q * 260, y = 720 + r * 250; for (let k = 0; k < 4; k++) { const u = outCubic(pr(t, bo - .3 + k * .07, bo - .05 + k * .07)); if (u <= 0) continue; c.save(); c.translate(x + (k % 2 ? 8 : -6), lerp(-300, y + 78 - k * 12, u)); c.rotate((k % 2 ? .06 : -.05)); R(-80, -10, 160, 22, '#FFFFFF', 4, 3); c.restore() } }
  if (t > pa - .05) X.stamp('PAPERWORK!', 540, 1520, { u: pr(t, pa - .05, pa + .45), color: 'coral', rot: -6, size: 80, mode: 'cream' });
}
function s5(t) { // smile... my mother is watching
  const wa = wt('WATCHING.', 4), mo = wt('mother...', 4), pin = sm(pr(t, mo - .3, wa + .3));
  c.save(); cam(lerp(560, 540, pin), lerp(1030, 760, pin), lerp(1.25, 1.75, pin) + (t - T[4]) * .015); room(t, { eyes: lerp(-1, 0, pr(t, mo, mo + .4)) + Math.sin(t * 6) * .05, mom: pr(t, wa, wa + .3) });
  couple(t, { k: { idle: 'grin', face: { eye: 1.1, brow: .5, look: [.7, 0] }, tilt: -.04 }, p: { idle: 'grin', face: { eye: .95, brow: -.5, look: [-.8, .1] }, tilt: .06, arms: A.nudge } });
  table(t); c.restore();
}
function hourglass(x, y, s, t, a) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 1.5) * .04); R(-80, -130, 160, 18, '#C9952C', 5, 6); R(-80, 112, 160, 18, '#C9952C', 5, 6); shape([[-64, -112], [64, -112], [8, 0], [64, 112], [-64, 112], [-8, 0]], 'rgba(220,235,255,.35)', 6, PAL.cream, .3); const f = (t * .3) % 1; shape([[-50 * (1 - f), -100 + f * 90], [50 * (1 - f), -100 + f * 90], [4, -4], [-4, -4]], '#F5B63A', 0, INK, 0); shape([[-60, 108], [60, 108], [30 * (1 - f) + 6, 108 - 50 * f - 10], [-30 * (1 - f) - 6, 108 - 50 * f - 10]], '#F5B63A', 0, INK, 0); line([[0, -6], [0, 100]], 3, '#F5B63A', 0); c.restore() }
function s6(t) { // why then: sacred, taboo, wait, hope
  const be = wt('Because', 5), dv = wt('Divorce', 5), tb = wt('taboo!', 5), so = wt('So', 5), ho = wt('HOPE!', 5);
  X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .2); hdr(t, 'dark', 'WHY THEN?', 'UW NEWS, AUG 2016');
  if (t < dv - .05) { head(t < be ? ['WHY *THEN*?'] : ['HOLIDAYS ARE', '*SACRED*'], t, t < be ? T[5] : be, 'dark', 130, 520); if (t > be) { star9(540, 1060, 90 * outBack(pr(t, be + .2, be + .5))); glow(540, 1060, 300, 'rgba(255,214,120,A)', .35 * pr(t, be + .2, be + .6)) } return }
  if (t < so - .05) { head(['DIVORCE AT', '*CHRISTMAS*?'], t, dv, 'dark', 120, 460); const ba = wt('Basically...', 5); if (t > ba - .1) X.banner('BASICALLY TABOO', 540, 1040, { u: pr(t, ba - .1, ba + .3), kind: 'red', size: 96 }); return }
  head(t < ho - .05 ? ['SO THEY *WAIT*...'] : ['...AND *HOPE*'], t, t < ho - .05 ? so : ho - .05, 'dark', 120, 440);
  hourglass(540, 1010, 1.4, t, pr(t, so, so + .3) * (1 - pr(t, ho - .1, ho + .2)));
  if (t > ho - .1) { const u = outBack(pr(t, ho - .1, ho + .3)); glow(540, 1000, 420, 'rgba(255,200,100,A)', .5 * pr(t, ho - .1, ho + .4)); at(540, 1000, u, () => txt('HOPE', 0, 0, 260, PAL.amber, { stroke: '#0B1020', sw: 24 })) }
}
function s78(t) { // Priya's hope gift, then it opens empty
  const dn = wt('DOESNT?!', 7), lift = outCubic(pr(t, T[6] - .1, T[6] + .6)), op = pr(t, dn - .05, dn + .5), z = 1.25 + (t - T[6]) * .02 + outCubic(pr(t, dn, dn + .2)) * .25;
  c.save(); cam(lerp(600, 560, op), lerp(1010, 1040, op), z, t > dn ? Math.sin((t - dn) * 20) * .005 * (1 - pr(t, dn, dn + .6)) : 0); room(t, { eyes: .6 });
  couple(t, { k: { idle: t > dn ? 'scream' : 'smile', face: { eye: t > dn ? 1.35 : 1, pupil: t > dn ? .18 : .34, brow: t > T[7] ? .8 : -.2, look: [1, .3] }, arms: t > dn ? A.head : A.table, hop: bump(t, dn, .3) * 30 }, p: { idle: t > dn ? 'open' : 'smile', face: { eye: 1.05, eyes: t > wt('will', 6) - .2 && t < T[7] ? 'closed' : undefined, brow: t > dn ? .8 : -.4, look: [-.5, .4] }, arms: A.gift } });
  table(t, { noRoast: true });
  gift(545, TOP - 6 - lift * 30, .78, t, { open: op > 0 ? op : 0 });
  c.restore();
  if (t > dn) { c.save(); c.globalAlpha = (1 - pr(t, dn, dn + .25)) * .5; c.fillStyle = '#FFFBF1'; c.fillRect(0, 0, W, H); c.restore() }
}
function s9(t) { // time: money, lawyer, courage... March
  const ti = wt('TIME!', 8), mo = wt('money...', 8), la = wt('lawyer...', 8), co = wt('COURAGE!', 8), so = wt('So...', 8), mr = wt('MARCH!', 8);
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .28); hdr(t, 'cream', 'WHY MARCH?', 'UW NEWS, AUG 2016');
  if (t < so - .1) { head(t < ti - .1 ? ['THEN?'] : ['THEY NEED *TIME*'], t, t < ti - .1 ? T[8] : ti - .1, 'cream', 120, 420);
    X.checkRows([{ text: 'Sort the money', kind: 'info' }], 90, 640, 900, t, mo - .1, 'cream');
    X.checkRows([{ text: 'Find a lawyer', kind: 'info' }], 90, 790, 900, t, la - .1, 'cream');
    X.checkRows([{ text: 'Find the courage', kind: 'warn' }], 90, 940, 900, t, co - .1, 'cream'); return }
  // calendar page flip JAN -> FEB -> MAR
  const f = pr(t, so - .1, mr), idx = Math.min(2, Math.floor(f * 3)), u = (f * 3) % 1;
  for (let k = idx; k >= 0 && k >= idx - 0; k--) { }
  at(540, 1000, 1, () => { R(-260, -300, 520, 600, '#FFFBF1', 8, 18); R(-260, -300, 520, 120, PAL.coral, 8, 18); for (const q of [-1, 1]) oval(q * 140, -300, 18, 30, '#9AA0A8', 5, INK, .2);
    txt(['JAN', 'FEB', 'MAR'][idx], 0, -240, 80, PAL.cream); txt(['1', '1', '1'][idx], 0, 40, 260, INK);
    if (idx < 2 && t < mr) { c.save(); c.translate(0, -180); c.scale(1, 1 - outCubic(u)); R(-260, -120, 520, 600, '#FFFBF1', 8, 18); c.restore() } });
  if (t > mr - .05) X.poster('MARCH', 540, 500, { u: pr(t, mr - .05, mr + .35), size: 200 });
}
function s10(t) { // payoff
  const tw = wt('twist.', 9), nt = wt('NOT', 9), hp = wt('hope...', 9), fx = wt('FIX', 9), pull = sm(pr(t, T[9], DUR));
  c.save(); cam(540, lerp(1060, 1010, pull), lerp(1.4, 1.17, pull)); room(t, { eyes: 0 });
  const soft = pr(t, fx, fx + .8);
  couple(t, { k: { idle: soft > 0 ? 'smile' : 'flat', face: { eye: 1, brow: lerp(-.4, .1, soft), look: [lerp(0, 1, soft), 0] } }, p: { idle: soft > 0 ? 'smile' : 'flat', face: { eye: 1, brow: lerp(-.4, .1, soft), look: [lerp(0, -1, soft), 0] } } });
  table(t, { noRoast: true, candle: lerp(1, .55, pull) }); gift(545, TOP - 6, .7, t, { open: 1 });
  c.restore();
  c.save(); c.globalAlpha = .25 * pull; c.fillStyle = '#0B1020'; c.fillRect(0, 0, W, H); c.restore();
  scrim(.8, 720);
  if (t > nt - .05 && t < hp - .1) X.poster("NOT THE HOLIDAYS", 540, 380, { u: pr(t, nt - .05, nt + .3), size: 130 });
  if (t > hp - .1) { X.poster('THE HOPE', 540, 340, { u: pr(t, hp - .1, hp + .3), size: 170 }); if (t > fx - .1) { const u = outBack(pr(t, fx - .1, fx + .3)); at(540, 520, u, () => txt("THEY'D FIX THEM", 0, 0, 96, PAL.cream, { stroke: '#0B1020', sw: 16 })) } }
  if (t < nt - .05 && t > tw - .3) { const u = outBack(pr(t, tw - .3, tw)); at(540, 380, u, () => txt('THE TWIST', 0, 0, 130, PAL.cream, { stroke: '#0B1020', sw: 20 })) }
}
// ---------- captions ----------
const KEYS = /^(SEASON|TWO|March|AUGUST|RIGHT|holidays\?!|BOOM|Paperwork|WATCHING|SACRED|taboo|HOPE|fix|DOESN'T|TIME|COURAGE|MARCH|NOT|hope|FIX)[.,!?…]*$/;
let G = null;
function groups() { if (G) return G; G = []; let cur = []; const fl = () => { if (cur.length) { G.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, line: cur[0].line }); cur = [] } };
  WORDS.forEach(w => { if (cur.length && cur[0].line !== w.line) fl(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 16) fl() }); fl();
  for (let i = 0; i < G.length; i++) { const n = G[i + 1]; G[i].e = n && n.line === G[i].line ? Math.min(n.s, G[i].e + .6) : Math.min(G[i].e + .4, n ? ST[n.line] : 99) } return G }
const SC = [s1, s2, s3, s4, s5, s6, s78, s78, s9, s10], ST = T.map((x, i) => i ? x - (i === 1 ? .3 : .08) : 0), SLIDE = new Set([1, 3, 5, 8]);
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const tr = pr(t, ST[i], ST[i] + .26);
  const BZ = new Set([1, 3, 5, 8]); if (BZ.has(i)) { const z = 1 + .014 * Math.max(0, t - ST[i]) + .005 * Math.sin(t * 1.3); c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45) }
  if ((SLIDE.has(i) || SLIDE.has(i - 1)) && tr < 1 && i > 0 && SC[i] !== SC[i - 1]) { c.save(); c.translate(-W * outCubic(tr), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i - 1](t); c.restore(); c.save(); c.translate(W * (1 - outCubic(tr)), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i](t); c.restore() } else SC[i](t);
  X.caption(groups(), t, KEYS, W, 1640); c.restore();
}
export const cues = [];
