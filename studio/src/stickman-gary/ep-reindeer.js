// 2026-12-18 FunWithKen (YouTube Short), Type 1 funny knowledge: "Reindeer Eyes Turn Blue Every Winter"
// Family C hand-drawn: styles-pack GLOW SKETCH (dotted light contours on near-black). Accents: gold (summer eye) and ice blue (winter eye) because the story IS that colour change; amber only for the 1,000x number.
// Own dotted-light reindeer rig (front face `face`, side body `deerSide`), NOT the stickman engine or looks.js. World: Arctic tundra in polar night with a slow aurora.
// Sources (episodes/2026-12-18-reindeer/script.json): Stokkan et al. 2013 Proc R Soc B via National Geographic (gold summer / deep blue winter tapetum, pupils dilated for months,
// pressure squeezes collagen fibres, ~1000x more sensitive in tests); UCL (fuzzier image, lichen and wolf fur dark on snow); AMNH (UV vision, snow reflects up to 80% UV, lichen absorbs it).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920, BG = '#05070d', PALE = 'rgba(220,232,255,.92)', DIM = 'rgba(220,232,255,.38)', GOLD = '#ffc85a', ICE = '#5fb8ff', AUR = '#5dffb4', AMB = '#F5B63A';
let c, WORDS = [], G = [];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = (u) => { u = clamp(u); return 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) };
const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join('') };
const rgba = (h, a) => { const [r, g, b] = hex(h); return `rgba(${r},${g},${b},${a})` };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const R = rng(1218), STARS = Array.from({ length: 240 }, () => [R() * 1500 - 210, R() * 1500 - 200, R() * 1.8 + .5, R()]);
const LICHEN = Array.from({ length: 16 }, (_, i) => [80 + R() * 920, 1180 + R() * 480, 40 + R() * 50, R()]);
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const m = WORDS.filter(x => x.line === line && nrm(x.w) === nrm(word)); return m.length ? m[Math.min(k, m.length - 1)].s : T[line] };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .25 + .75 * Math.abs(Math.sin((t - w.s) * 13 + .5)) : 0 };
// ---------- glow-sketch primitives ----------
function dotted(pts, k = 1, col = PALE, gap = 12, r = 2.6, guide = true) {
  if (k <= 0 || pts.length < 2) return; let total = 0; const Ls = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); Ls.push(d); total += d }
  const upto = total * clamp(k);
  if (guide) { c.save(); c.globalAlpha *= .28; c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); let acc = 0; c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { if (acc + Ls[i - 1] <= upto) { c.lineTo(pts[i][0], pts[i][1]); acc += Ls[i - 1] } else { const f = (upto - acc) / Ls[i - 1]; c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break } } c.stroke(); c.restore() }
  c.save(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 12; c.beginPath();
  let i = 0, a0 = 0; for (let s = 0; s <= upto; s += gap) { while (i < Ls.length && s > a0 + Ls[i]) { a0 += Ls[i]; i++ } if (i >= Ls.length) break; const f = (s - a0) / Ls[i];
    const x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f); c.moveTo(x + r, y); c.arc(x, y, r, 0, 7) }
  c.fill(); c.restore() }
const circ = (cx, cy, r, a0 = 0, a1 = Math.PI * 2, n = 90, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * ry] });
const smooth = (P, n = 8) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))) } } o.push(P[P.length - 1]); return o };
function glowDot(x, y, r, col = GOLD, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; const g = c.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, col); g.addColorStop(.25, rgba(col, .35)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 5, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.globalAlpha *= .85; c.beginPath(); c.arc(x, y, r * .45, 0, 7); c.fill(); c.restore() }
function ring(x, y, u, rmax = 160, col = GOLD) { if (u <= 0 || u >= 1) return; c.save(); c.globalAlpha *= (1 - u) * .8; c.strokeStyle = col; c.lineWidth = 3; c.shadowColor = col; c.shadowBlur = 14; c.beginPath(); c.arc(x, y, rmax * oc(u), 0, 7); c.stroke(); c.restore() }
function txt(s, x, y, size, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.font = `${o.w || 300} ${size}px ${o.font || 'DejaVu Sans, Liberation Sans, sans-serif'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.spacing) c.letterSpacing = o.spacing + 'px'; c.fillStyle = o.col || PALE; c.shadowColor = o.col || PALE; c.shadowBlur = o.glow == null ? 10 : o.glow; c.translate(x, y + (1 - oc(clamp(a * 1.2))) * 18); const w = c.measureText(s).width; if (w > 980) c.scale(980 / w, 980 / w); c.fillText(s, 0, 0); c.restore() }
// headline in condensed caps with glow (Anton), slams in
function head(s, x, y, size, t, t0, col = '#f4f7ff', o = {}) { const u = pr(t, t0, t0 + .28); if (u <= 0) return; c.save(); c.translate(x, y); const z = lerp(1.25, 1, oc(u)); c.scale(z, z); c.globalAlpha *= clamp(u * 3) * (o.a == null ? 1 : o.a); c.font = `${size}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(s).width; if (w > 960) c.scale(960 / w, 960 / w); c.shadowColor = col; c.shadowBlur = 22; c.fillStyle = col; c.fillText(s, 0, 0); c.shadowBlur = 0; c.fillText(s, 0, 0); c.restore() }
function kinetic(words, x, y, size, t, t0, gap = .16, cols = {}) { c.save(); c.font = `${size}px Anton`; const ws = words.map(w => c.measureText(w).width), sp = size * .28, tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); c.restore();
  let xx = x - tw / 2; words.forEach((w, i) => { head(w, xx + ws[i] / 2, y, size, Array.isArray(t0) ? t : t, Array.isArray(t0) ? t0[i] : t0 + i * gap, cols[i] || '#f4f7ff'); xx += ws[i] + sp }) }
// ---------- world ----------
function sky(t, px = 0, py = 0, aur = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060a1a'); g.addColorStop(.6, '#05070d'); g.addColorStop(1, '#04050a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); for (const [x, y, r, p] of STARS) { const xx = x + px * (.3 + p * .7), yy = y + py * (.3 + p * .7); if (xx < -10 || xx > W + 10 || yy < -10 || yy > H + 10) continue;
    c.globalAlpha = (.25 + .55 * p) * (.75 + .25 * Math.sin(t * (1 + p * 2) + x)); c.fillStyle = '#dfe8ff'; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill() } c.restore();
  if (aur > 0) aurora(t, px, py, aur) }
function aurora(t, px, py, a) { // slow dotted curtains, drift <= 20 px/s
  [[0, 420, 120, AUR, .7], [1, 560, 90, '#7ad6ff', .45], [2, 330, 70, '#b48cff', .3]].forEach(([k, y0, amp, col, al]) => {
    const pts = []; for (let x = -100; x <= W + 100; x += 24) pts.push([x + px * .2, y0 + py * .2 + Math.sin(x / 210 + t * .35 + k * 2) * amp * .5 + Math.sin(x / 90 - t * .5 + k) * 18]);
    c.save(); c.globalAlpha = a * al; dotted(pts, 1, col, 16, 2.4, false);
    c.globalAlpha = a * al * .16; c.strokeStyle = col; c.lineWidth = 3; for (let j = 1; j < 9; j++) { c.globalAlpha = a * al * .09 * (1 - j / 9); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y + j * 22) : c.moveTo(x, y + j * 22)); c.stroke() } c.restore() }) }
function hills(t, px = 0, base = 1500, a = 1) { c.save(); c.globalAlpha *= a; [[base - 160, .5, 140, 1], [base, .8, 90, 0]].forEach(([y0, al, amp, k]) => { const pts = []; for (let x = -60; x <= W + 60; x += 20) pts.push([x + px * (k ? .4 : 1), y0 + Math.sin(x / 260 + k * 3) * amp * .4 + Math.sin(x / 120 + k) * 16]);
  c.fillStyle = k ? '#070b16' : '#080d1a'; c.beginPath(); c.moveTo(-100, H); pts.forEach(p => c.lineTo(...p)); c.lineTo(W + 100, H); c.fill(); c.globalAlpha = a * al; dotted(pts, 1, PALE, 13, 2.3, false); c.globalAlpha = a }); c.restore() }
function pine(x, y, s, a = 1) { c.save(); c.globalAlpha *= a; const P = [[0, -200], [-40, -130], [-20, -130], [-70, -50], [-35, -50], [-95, 30], [95, 30], [35, -50], [70, -50], [20, -130], [40, -130], [0, -200]].map(([u, v]) => [x + u * s, y + v * s]); dotted(P, 1, PALE, 11, 2.2); dotted([[x, y + 30 * s], [x, y + 70 * s]], 1, PALE, 10, 2.2); c.restore() }
// ---------- reindeer face (front) ----------
// o: eye 0 gold .. 1 blue, pupil 0..1, mood 'calm'|'shock'|'offended'|'tired'|'happy'|'smug'|'squint'|'panic', mouth 0..1, k draw-on 0..1, glint antler sparkle, look [dx,dy]
const HR = [[0, -170], [88, -162], [138, -112], [150, -40], [134, 40], [104, 120], [86, 190], [70, 238], [40, 266], [0, 274]];
const HEAD = smooth([...HR, ...HR.slice(0, -1).reverse().map(([x, y]) => [-x, y])], 6);
const ANT = [[[70, -165], [110, -250], [150, -330], [205, -385], [235, -430]], [[105, -240], [60, -300], [52, -345]], [[150, -330], [128, -400], [138, -450]], [[200, -382], [265, -405], [298, -445]], [[84, -195], [30, -222], [12, -252]]].map(p => smooth(p, 6));
function face(x, y, s, t, o = {}) {
  const k = o.k == null ? 1 : o.k, eye = o.eye || 0, ecol = mix(GOLD, ICE, eye), mood = o.mood || 'calm', p = o.pupil == null ? .35 : o.pupil, lk = o.look || [0, 0], m = o.mouth || 0;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.tilt) c.rotate(o.tilt);
  const breathe = 1 + .012 * Math.sin(t * 2.2); c.scale(1, breathe);
  // neck + chest fur
  c.fillStyle = '#070a14'; c.beginPath(); c.moveTo(-100, 150); c.lineTo(-200, 620); c.lineTo(200, 620); c.lineTo(100, 150); c.fill();
  dotted([[-96, 170], [-150, 420], [-190, 620]], k, DIM, 13, 2.3); dotted([[96, 170], [150, 420], [190, 620]], k, DIM, 13, 2.3);
  dotted(smooth([[-120, 330], [-70, 365], [-30, 340], [0, 380], [30, 340], [70, 365], [120, 330]], 6), k, DIM, 12, 2.2);
  // antlers
  ANT.forEach(a => { dotted(a, pr(k, .2, 1), PALE, 12, 2.6); dotted(a.map(([u, v]) => [-u, v]), pr(k, .2, 1), PALE, 12, 2.6) });
  if (o.glint > 0) { [[235, -430], [-298, -445], [138, -450]].forEach(([u, v], i) => glowDot(u, v, 7, '#ffffff', o.glint * (.6 + .4 * Math.sin(t * 9 + i)))) }
  // ears
  const droop = mood === 'tired' || mood === 'offended' ? 30 : mood === 'shock' || mood === 'panic' ? -25 : 0;
  [1, -1].forEach(d => dotted(smooth([[135 * d, -122], [205 * d, -170 - droop], [262 * d, -160 - droop * 1.4], [228 * d, -116 - droop * .5], [150 * d, -78]], 6), k, PALE, 11, 2.4));
  // head fill + outline
  c.fillStyle = '#080c18'; c.beginPath(); HEAD.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); dotted(HEAD, k, PALE, 11, 2.7);
  // eyes
  const eu = pr(k, .35, .8); if (eu > 0) [-1, 1].forEach(d => {
    const ex = 74 * d, ey = -40; let ry = mood === 'shock' || mood === 'panic' ? 40 : mood === 'squint' ? 14 : mood === 'happy' ? 24 : 31; const rx = 47;
    c.save(); c.globalAlpha *= eu; c.save(); c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 7); c.clip();
    const g = c.createRadialGradient(ex + lk[0] * 10, ey + lk[1] * 8, 2, ex, ey, rx * 1.1); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, ecol); g.addColorStop(1, rgba(ecol, .55)); c.fillStyle = g; c.fillRect(ex - rx, ey - 50, rx * 2, 100);
    c.fillStyle = '#03040a'; c.beginPath(); c.ellipse(ex + lk[0] * 12, ey + lk[1] * 8, lerp(9, 30, p), lerp(14, 30, p), 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(ex + lk[0] * 12 - 9, ey + lk[1] * 8 - 10, 6, 0, 7); c.fill();
    if (mood === 'tired' || mood === 'smug') { c.fillStyle = '#080c18'; c.fillRect(ex - rx - 2, ey - 50, rx * 2 + 4, mood === 'tired' ? 46 : 38) }
    c.restore(); c.shadowColor = ecol; c.shadowBlur = 30; c.strokeStyle = ecol; c.lineWidth = 3; c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 7); c.stroke(); c.restore();
    if (mood === 'tired' || mood === 'smug') dotted([[ex - rx, ey - (mood === 'tired' ? 4 : 12)], [ex + rx, ey - (mood === 'tired' ? 4 : 12)]], eu, PALE, 9, 2.4, false);
    // brow
    const br = { calm: [0, 0], shock: [-22, 0], panic: [-24, 6], offended: [-6, 16], tired: [8, -8], happy: [-10, 0], smug: [6, -10], squint: [6, 10] }[mood] || [0, 0];
    const ix = ex - 38 * d, ox = ex + 38 * d, by = ey - 52 + br[0]; dotted([[ix, by + br[1]], [ox, by - br[1]]], eu, PALE, 9, 2.6, false) });
  // nose + mouth
  if (k > .6) { c.fillStyle = '#1a1f33'; c.beginPath(); c.ellipse(0, 236, 44, 24, 0, 0, 7); c.fill(); dotted(circ(0, 236, 44, 0, Math.PI * 2, 50, 24), 1, PALE, 9, 2.3, false); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-14, 228, 10, 5, 0, 0, 7); c.fill();
    if (m > .05) { c.fillStyle = '#02030a'; c.beginPath(); c.ellipse(0, 286, 26, 6 + 16 * m, 0, 0, 7); c.fill(); dotted(circ(0, 286, 26, 0, Math.PI * 2, 40, 6 + 16 * m), 1, PALE, 8, 2, false) }
    else { const cv = mood === 'happy' || mood === 'smug' ? 1 : mood === 'offended' || mood === 'tired' ? -1 : .2; dotted(smooth([[-30, 282 - cv * 6], [0, 282 + cv * 8], [30, 282 - cv * 6 - (mood === 'smug' ? 8 : 0)]], 8), 1, PALE, 8, 2.3, false) } }
  c.restore() }
// ---------- reindeer side view (wide shots) ----------
function deerSide(x, y, s, t, o = {}) { // y = ground. o.dir 1 faces right. o.graze 0..1 head down, o.run 0..1, o.eye colour
  const d = o.dir || 1, gz = o.graze || 0, run = o.run || 0, ecol = mix(GOLD, ICE, o.eye == null ? 1 : o.eye);
  c.save(); c.translate(x, y); c.scale(s * d, s); const bob = run ? Math.abs(Math.sin(t * 14)) * -14 : 0; c.translate(0, bob);
  const body = smooth([[-150, -250], [-60, -275], [60, -272], [150, -258], [175, -205], [150, -160], [40, -150], [-80, -150], [-160, -170], [-180, -215], [-150, -250]], 6);
  c.fillStyle = '#080c18'; c.beginPath(); body.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); dotted(body, 1, PALE, 11, 2.5);
  const ph = run ? t * 14 : (o.walk ? t * 5 : 0); [[-130, 0], [-100, Math.PI], [110, Math.PI * .5], [140, Math.PI * 1.5]].forEach(([lx, o2]) => { const sw = Math.sin(ph + o2) * (run ? 38 : o.walk ? 14 : 0); dotted([[lx, -160], [lx + sw * .5, -80], [lx + sw, 0]], 1, PALE, 10, 2.4, false) });
  // neck + head
  const hx = lerp(205, 250, gz), hy = lerp(-370, -40, gz) + (o.chew ? Math.sin(t * 9) * 6 : 0);
  dotted(smooth([[130, -250], [lerp(185, 220, gz), lerp(-320, -150, gz)], [hx - 10, hy + 10]], 6), 1, PALE, 11, 2.5); dotted(smooth([[160, -190], [lerp(215, 240, gz), lerp(-300, -110, gz)], [hx + 18, hy + 40]], 6), 1, PALE, 11, 2.5);
  c.save(); c.translate(hx, hy); c.rotate(lerp(0, 1.15, gz)); const hd = smooth([[-30, -30], [30, -34], [90, -10], [110, 20], [80, 34], [10, 34], [-35, 20], [-30, -30]], 5); c.fillStyle = '#080c18'; c.beginPath(); hd.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); dotted(hd, 1, PALE, 10, 2.4);
  [[[-10, -30], [-30, -110], [-70, -160]], [[-25, -80], [20, -125]], [[-45, -125], [-30, -180]]].forEach(a => dotted(smooth(a, 5), 1, PALE, 10, 2.3)); dotted(smooth([[-20, -20], [-70, -40], [-50, -6]], 5), 1, PALE, 9, 2.2);
  glowDot(28, -6, 7, ecol, 1); c.restore();
  dotted(smooth([[-175, -230], [-205, -240], [-195, -205]], 5), 1, PALE, 9, 2.2); c.restore() }
function wolf(x, y, s, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(-s, s); const P = [[-170, -40], [-150, -120], [-60, -150], [60, -150], [120, -170], [150, -230], [165, -200], [190, -235], [200, -190], [250, -165], [240, -140], [190, -135], [160, -100], [150, -40], [140, 0], [120, 0], [110, -60], [-90, -60], [-110, 0], [-130, 0], [-140, -70], [-200, -110], [-260, -90], [-220, -60], [-170, -40]];
  c.fillStyle = '#020204'; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); c.restore() }
// ---------- eye cross-section ----------
// u squeeze 0..1 (fibres pack tighter, gold->blue), pupil 0..1, rays 0..1 bounce reveal, press arrows alpha
function eyeX(cx, cy, r, t, o = {}) {
  const sq = o.squeeze || 0, col = mix(GOLD, ICE, sq), k = o.k == null ? 1 : o.k;
  c.save(); c.fillStyle = '#080c18'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.restore();
  dotted(circ(cx, cy, r, -Math.PI * .82, Math.PI * .82, 120), k, PALE, 12, 2.6);
  dotted(smooth([[cx - r * .82, cy - r * .57], [cx - r * 1.08, cy - r * .3], [cx - r * 1.14, cy], [cx - r * 1.08, cy + r * .3], [cx - r * .82, cy + r * .57]], 8), k, PALE, 11, 2.4); // cornea
  const op = lerp(.12, .42, o.pupil == null ? .3 : o.pupil); dotted([[cx - r * .8, cy - r * .58], [cx - r * .78, cy - r * op]], k, PALE, 9, 3, false); dotted([[cx - r * .8, cy + r * .58], [cx - r * .78, cy + r * op]], k, PALE, 9, 3, false); // iris leaves the pupil gap
  dotted(circ(cx - r * .62, cy, r * .16, 0, Math.PI * 2, 60, r * .3), k, PALE, 9, 2.3); // lens
  // retina + tapetum band (back of eye, right side)
  const a0 = -Math.PI * .42, a1 = Math.PI * .42; dotted(circ(cx, cy, r * .9, a0, a1, 80), k, 'rgba(255,170,190,.8)', 10, 2.2);
  const n = Math.round(lerp(16, 30, sq)); c.save(); c.shadowColor = col; c.shadowBlur = 16 + 14 * sq; c.strokeStyle = col; c.lineWidth = lerp(3, 4, sq); c.globalAlpha = k;
  for (let i = 0; i < n; i++) { const a = lerp(a0, a1, i / (n - 1)); c.beginPath(); c.moveTo(cx + Math.cos(a) * r * .93, cy + Math.sin(a) * r * .93); c.lineTo(cx + Math.cos(a) * r * .99, cy + Math.sin(a) * r * .99); c.stroke() } c.restore();
  c.save(); c.globalAlpha = .2 * k; c.strokeStyle = col; c.lineWidth = r * .07; c.beginPath(); c.arc(cx, cy, r * .96, a0, a1); c.stroke(); c.restore();
  if (o.press > 0) for (let i = 0; i < 6; i++) { const a = -Math.PI * .7 + i * Math.PI * 1.4 / 5 + Math.PI * .0, pulse = (t * 1.6 + i * .2) % 1, d0 = r * (1.42 - .14 * pulse), d1 = r * (1.18 - .14 * pulse); c.save(); c.globalAlpha = o.press * (.5 + .5 * Math.sin(pulse * Math.PI)); const ax = Math.cos(a + Math.PI * .5 * 0) , ay = Math.sin(a); const A = [cx + Math.cos(a) * d0, cy + Math.sin(a) * d0], B = [cx + Math.cos(a) * d1, cy + Math.sin(a) * d1];
    dotted([A, B], 1, '#ff8a7a', 9, 3, false); const nx = Math.cos(a), ny = Math.sin(a); dotted([B, [B[0] + nx * 22 - ny * 16, B[1] + ny * 22 + nx * 16]], 1, '#ff8a7a', 8, 3, false); dotted([B, [B[0] + nx * 22 + ny * 16, B[1] + ny * 22 - nx * 16]], 1, '#ff8a7a', 8, 3, false); c.restore() }
  if (o.rays > 0) { // light enters, hits the mirror, bounces around (more bounces when blue)
    const P = [[cx - r * 1.9, cy - 20], [cx - r * .8, cy - 8], [cx + r * .9, cy + r * .08], [cx + r * .2, cy - r * .55], [cx + r * .84, cy - r * .32], [cx + r * .3, cy + r * .5], [cx + r * .82, cy + r * .36], [cx + r * .25, cy - r * .2], [cx + r * .88, cy - r * .1]];
    const nb = o.bounce == null ? 3 : o.bounce; const path = P.slice(0, 3 + nb); dotted(path, o.rays, '#fff3c4', 14, 3.2, true);
    if (o.rays >= 1) path.slice(2).forEach((p, i) => glowDot(p[0], p[1], 7, col, .5 + .5 * Math.sin(t * 6 + i))) } }
// ---------- small icons ----------
function sunArc(cx, hy, t, f) { // sun peeking over the horizon then sinking; f 0..1 progress
  const y = hy + 40 - Math.sin(Math.PI * clamp(f)) * 70; c.save(); c.beginPath(); c.rect(0, 0, W, hy); c.clip(); glowDot(cx, y, 34, '#ffb35a', .9); c.restore(); dotted([[60, hy], [W - 60, hy]], 1, PALE, 12, 2.4, false) }
function phone(x, y, s, t, on, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#080c18'; c.beginPath(); c.roundRect(-150, -270, 300, 540, 44); c.fill(); dotted([[-106, -270], [106, -270], [150, -226], [150, 226], [106, 270], [-106, 270], [-150, 226], [-150, -226], [-106, -270]], 1, PALE, 11, 2.5);
  txt('NIGHT MODE', 0, -150, 36, { w: 700, col: PALE }); const tx = lerp(-36, 36, sm(on)); c.save(); c.strokeStyle = mix('#5a6480', ICE, on); c.lineWidth = 4; c.shadowColor = ICE; c.shadowBlur = 20 * on; c.beginPath(); c.roundRect(-80, -40, 160, 80, 40); c.stroke(); c.restore(); glowDot(tx, 0, 26, mix('#9aa3bd', ICE, on), 1);
  txt(on > .5 ? 'ON' : 'OFF', 0, 110, 44, { w: 700, col: on > .5 ? ICE : DIM }); c.restore() }
const vig = (a = .5) => { const v = c.createRadialGradient(W / 2, H / 2, H * .32, W / 2, H / 2, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const src = (s, a = 1) => txt(s, W - 50, 96, 26, { align: 'right', col: 'rgba(220,232,255,.55)', w: 400, glow: 0, a, font: 'DejaVu Sans Mono, monospace' });
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
// ================= SCENES =================
function sHook(t) { // frame 1: two glowing eyes in the dark + headline; face draws on at "reindeer's"
  const rv = wt("reindeer's", 0) - .15, bl = wt('BLUE!', 0), gd = wt('gold...', 0), ch = wt('CHANGE', 0);
  const z = lerp(1.12, 1, sm(pr(t, 0, rv + .6))); sky(t, 0, -40 * pr(t, 0, 6), .9);
  const eye = t < bl - .1 ? (t > ch && t < gd ? .12 + .12 * Math.sin((t - ch) * 6) : 0) : sm(pr(t, bl - .1, bl + .45));
  cam(540, 1000, z, () => { hills(t, 0, 1640, .9); face(540, 1060, 1.35, t, { k: sm(pr(t, rv, rv + 1.1)), eye, pupil: .55, mood: t > bl ? 'shock' : 'calm', look: [0, -.2] }) });
  if (t < rv + .4) { const a = 1 - pr(t, rv, rv + .4); [-1, 1].forEach(d => glowDot(540 + d * 100, 1006, 22, mix(GOLD, ICE, eye), a * (.85 + .15 * Math.sin(t * 3)))) }
  ring(440, 1006, pr(t, bl, bl + .9), 230, ICE); ring(640, 1006, pr(t, bl + .08, bl + .98), 230, ICE);
  head('REINDEER EYES', 540, 250, 140, t, -1); head('CHANGE COLOUR?!', 540, 400, 140, t, -1, t > bl ? ICE : GOLD);
  if (t > gd) { txt('SUMMER: GOLD', 300, 1480, 40, { a: pr(t, gd, gd + .3), col: GOLD, w: 700 }); } if (t > bl) txt('WINTER: BLUE', 780, 1480, 40, { a: pr(t, bl, bl + .3), col: ICE, w: 700 }); vig(.45) }
function sRude(t) { const an = wt('antlers?', 1), ru = wt('Rude.', 1), ey = wt('EYES...', 1); const z = lerp(1.0, 1.08, sm(pr(t, T[1], E[1])));
  sky(t, 0, 0, .7); cam(540, 900, z, () => { hills(t, 0, 1700, .8); face(540, 980, 1.45, t, { eye: 1, pupil: .5, mood: t > ru - .1 ? 'offended' : t > an ? 'offended' : 'shock', mouth: talk(t, 1), tilt: t > ru - .1 ? -.06 : .03 * Math.sin(t * 3), glint: pr(t, an - .2, an + .2) * (1 - pr(t, ru, ru + .4)), look: t > ey && t < an ? [0, -.6] : [.3, 0] }) });
  if (t > an - .2 && t < ru) txt('...ANTLERS?', 540, 300, 60, { a: pr(t, an - .2, an + .1), col: PALE, w: 700 }); vig(.45) }
function sDark(t) { const mo = wt('MONTHS', 2), sn = wt('sun?', 2), up = wt('up.', 2); const px = -60 * pr(t, T[2], E[2]);
  sky(t, px, 0, 1); const sf = pr(t, sn - .2, up + .4); sunArc(540, 1250, t, sf); hills(t, px, 1560, 1); deerSide(380, 1580, .62, t, { dir: 1, eye: .3 + .7 * pr(t, mo, mo + 1.5), walk: 1 });
  kinetic(['MONTHS', 'OF', 'DARKNESS'], 540, 330, 104, t, [mo - .05, mo + .2, mo + .35], 0, { 0: ICE });
  const mm = ['NOV', 'DEC', 'JAN']; mm.forEach((s, i) => { const u = pr(t, mo + .5 + i * .18, mo + .8 + i * .18); txt(s, 300 + i * 240, 500, 46, { a: u, w: 700, col: PALE }); c.save(); c.globalAlpha = u; c.fillStyle = '#02030a'; c.beginPath(); c.arc(300 + i * 240, 580, 34, 0, 7); c.fill(); c.restore(); dotted(circ(300 + i * 240, 580, 34, 0, 7, 40), u, DIM, 9, 2.2, false) });
  if (t > sn) txt('THE SUN BARELY SHOWS UP', 540, 1150, 40, { a: pr(t, sn, sn + .3), col: '#ffcf8a', w: 700 }); src('ARCTIC NORWAY · POLAR NIGHT') }
function sTired(t) { const al = wt('ALL.', 3), wi = wt('WINTER.', 3), lo = wt('LONG!', 3), ex = wt('Exhausting.', 3); const p = lerp(.4, 1, sm(pr(t, T[3] + .5, al))); const z = lerp(1.05, 1.35, sm(pr(t, T[3], al))) - .2 * sm(pr(t, ex - .3, ex + .4));
  sky(t, 0, 0, .55); cam(540, 940, z, () => face(540, 1000, 1.45, t, { eye: lerp(0, 1, pr(t, T[3], E[3])) * .6, pupil: p, mood: t > ex - .2 ? 'tired' : t > al ? 'shock' : 'tired', mouth: talk(t, 3), look: [0, 0] }));
  kinetic(['ALL.', 'WINTER.', 'LONG!'], 540, 330, 128, t, [al, wi, lo], 0, { 2: ICE }); if (t < al) txt('PUPILS: WIDE OPEN', 540, 330, 56, { a: pr(t, T[3] + .6, T[3] + 1), w: 700, col: PALE }); vig(.5) }
function sSqueeze(t) { const pr0 = wt('Pressure', 4), sq = wt('squeezes', 4), mi = wt('mirror', 4, 1), bl = wt('BLUE!', 4);
  const z = lerp(.96, 1.04, sm(pr(t, T[4], E[4]))); sky(t, 0, 0, 0); X.tag('INSIDE THE EYE', 56, 70, 'dark', pr(t, T[4], T[4] + .3));
  cam(540, 900, z, () => eyeX(560, 900, 330, t, { k: sm(pr(t, T[4] - .1, T[4] + .9)), squeeze: sm(pr(t, sq, bl + .2)), press: pr(t, pr0, pr0 + .3), pupil: .95 }));
  if (t > pr0) txt('PRESSURE', 540, 420, 60, { a: pr(t, pr0, pr0 + .3), col: '#ff8a7a', w: 700 });
  if (t > sq - .3) { const u = pr(t, sq - .3, sq + .3); dotted([[900, 1000], [860, 1180]], u, PALE, 9, 2.4, false); txt('THE MIRROR', 820, 1225, 46, { a: u, w: 700 }); txt('(tapetum)', 820, 1280, 34, { a: u, col: DIM }) }
  if (t > bl - .05) head('GOLD → BLUE', 540, 1390, 110, t, bl - .05, ICE); ring(860, 900, pr(t, bl, bl + .8), 260, ICE); src('STOKKAN ET AL. 2013 · PROC R SOC B') }
function sBounce(t) { const mo = wt('MORE', 5); sky(t, 0, 0, 0); X.tag('INSIDE THE EYE', 56, 70, 'dark');
  cam(540, 900, 1.04, () => eyeX(560, 900, 330, t, { squeeze: 1, pupil: .95, rays: sm(pr(t, T[5] + .4, mo + .2)), bounce: t > mo - .3 ? 6 : 2 }));
  if (t > mo - .1) head('MORE LIGHT CAUGHT', 540, 1390, 110, t, mo - .1, '#fff3c4'); face(900, 360, .36, t, { eye: 1, pupil: .9, mood: 'happy', mouth: talk(t, 5) }) }
function sThousand(t) { const th = wt('THOUSAND', 6), lt = wt('light!', 6); sky(t, 0, 0, 0); src('NATGEO · STOKKAN ET AL. 2013');
  const sh = sm(pr(t, T[6] + .2, T[6] + 1)); [[300, GOLD, 'SUMMER EYE', 0], [780, ICE, 'WINTER EYE', 1]].forEach(([x, col, lab, w]) => { const u = pr(t, T[6] - .1 + w * .15, T[6] + .3 + w * .15); c.save(); c.globalAlpha = u; face(x, 640, .55, t, { eye: w, pupil: w ? .9 : .3, mood: w ? 'happy' : 'calm', k: u }); c.restore(); txt(lab, x, 980, 44, { a: u, col, w: 700 }) });
  [[300, 4, 0], [780, 12, 1]].forEach(([x, n, w]) => { const u = pr(t, T[6] + .5 + w * .3, T[6] + 1 + w * .3); for (let j = 0; j < n; j++) { const ph = (t * .55 + j / n + w * .13) % 1, xx = x + (((j * 37) % 11) - 5) * 9 * (1 - ph), yy = lerp(180, 600, ph); glowDot(xx, yy, 5, w ? ICE : GOLD, u * Math.sin(Math.PI * ph) * .9) } });
  X.bigNumber(1000, 540, 1230, 'dark', { u: pr(t, th - .15, th + .9), size: 260, suffix: '×' });
  txt('MORE SENSITIVE TO LIGHT', 540, 1420, 50, { a: pr(t, lt - .4, lt), w: 700 }); txt('(in lab tests)', 540, 1480, 36, { a: pr(t, lt - .2, lt + .2), col: DIM }) }
function sFuzzy(t) { const fz = wt('fuzzy...', 7), sp = wt('SMALL', 7); const bl = sm(pr(t, fz - .3, fz + .2)) * (1 - .6 * sm(pr(t, sp, sp + .4)));
  sky(t, 0, 0, .8); c.save(); c.filter = `blur(${(bl * 9).toFixed(1)}px)`; hills(t, 0, 1450); pine(220, 1320, 1.2); pine(860, 1360, .9); pine(700, 1290, .7); c.restore();
  face(540, 900, 1.2, t, { eye: 1, pupil: .9, mood: t > sp - .1 ? 'smug' : t > fz - .3 ? 'squint' : 'calm', mouth: talk(t, 7), tilt: t > sp ? -.05 : 0 });
  if (t > fz - .2 && t < sp) txt('a bit FUZZY', 540, 300, 70, { a: pr(t, fz - .2, fz + .1), w: 700, col: PALE }); if (t > sp - .05) X.poster('SMALL PRICE', 540, 300, { u: pr(t, sp - .05, sp + .5), size: 150 }); src('UCL 2022') }
function sUV(t) { const uv = wt('ULTRAVIOLET!', 8), sn = wt('Snow', 8), li = wt('lichen,', 8), sw = wt('swallows', 8), dk = wt('DARK', 8);
  const wipe = sm(pr(t, uv - .1, uv + .7)), glow = pr(t, sn, sn + .6), dark = sm(pr(t, sw, dk + .2)); sky(t, 0, 0, .4);
  c.save(); const g = c.createLinearGradient(0, 1050, 0, H); g.addColorStop(0, '#0b1124'); g.addColorStop(1, '#101830'); c.fillStyle = g; c.fillRect(0, 1050, W, H); c.restore();
  // UV world revealed left -> right
  c.save(); c.beginPath(); c.rect(0, 0, W * wipe, H); c.clip(); c.fillStyle = 'rgba(120,80,255,.12)'; c.fillRect(0, 0, W, H); const g2 = c.createLinearGradient(0, 1050, 0, H); g2.addColorStop(0, `rgba(235,240,255,${.35 + .5 * glow})`); g2.addColorStop(1, `rgba(200,215,255,${.25 + .45 * glow})`); c.fillStyle = g2; c.fillRect(0, 1050, W, H); c.restore();
  dotted(smooth([[-40, 1060], [300, 1030], [700, 1070], [1120, 1040]], 8), 1, PALE, 12, 2.4, false);
  LICHEN.forEach(([x, y, r, p], i) => { const inUV = x < W * wipe; const u = pr(t, li - .3 + p * .4, li + p * .4); if (u <= 0 && !inUV) return; const d = inUV ? dark : 0; c.save(); c.globalAlpha = Math.max(u, inUV ? 1 : 0); c.fillStyle = d > 0 ? `rgba(4,4,10,${.35 + .65 * d})` : 'rgba(150,190,150,.10)'; c.beginPath(); c.ellipse(x, y, r, r * .55, 0, 0, 7); c.fill(); if (d < .8) dotted(circ(x, y, r, 0, 7, 30, r * .55), 1, d > 0 ? 'rgba(60,60,70,.8)' : 'rgba(170,210,170,.55)', 9, 2, false); c.restore() });
  const lab = wipe > .5 ? 'REINDEER VIEW (UV)' : 'HUMAN VIEW'; txt(lab, 540, 330, 54, { w: 700, col: wipe > .5 ? '#c7a9ff' : PALE }); if (t > uv - .1 && t < dk - .1) head('ULTRAVIOLET', 540, 470, 120, t, uv - .1, '#c7a9ff');
  if (t > sn) txt('snow reflects up to 80% of UV', 540, 780, 40, { a: pr(t, sn, sn + .3), col: PALE, w: 400 }); if (t > li - .2) txt('LICHEN (their dinner) absorbs UV', 540, 880, 42, { a: pr(t, li - .2, li + .2), w: 700, col: '#a9e7a9' })
  if (t > dk - .1) head('DARK ON WHITE', 540, 470, 120, t, dk - .1, '#ffffff'); src('AMNH · REINDEER UV STUDY') }
function sWolf(t) { const wa = wt('WAIT.', 9), wf = wt('WOLF?!', 9), no = wt('Nope,', 9), by = wt('BYE!', 9);
  sky(t, 0, 0, .3); c.save(); c.fillStyle = '#7d87ab'; c.fillRect(0, 1250, W, H); dotted(smooth([[-40, 1252], [400, 1240], [800, 1262], [1120, 1248]], 6), 1, PALE, 12, 2.4, false); c.restore(); c.fillStyle = 'rgba(120,80,255,.08)'; c.fillRect(0, 0, W, H);
  LICHEN.slice(0, 7).forEach(([x, y, r], i) => { c.fillStyle = 'rgba(4,4,10,.9)'; c.beginPath(); c.ellipse(140 + i * 120, 1500 + (i % 3) * 60, r * .8, r * .42, 0, 0, 7); c.fill() });
  const runU = sm(pr(t, no - .1, by + .3)); const x = lerp(420, -400, runU * runU);
  deerSide(x, 1600, 1.0, t, { dir: t > no - .1 ? -1 : 1, graze: t < wa - .1 ? .85 + .1 * Math.sin(t * 5) : lerp(.85, 0, pr(t, wa - .1, wa + .15)), chew: t < wa, run: t > no - .1 ? 1 : 0, eye: 1 });
  const wu = pr(t, wa, wf); wolf(lerp(1350, 1010, sm(wu)), 1450, .75, wu > 0 ? 1 : 0);
  if (t > wf - .05 && t < no + .2) X.stamp('WOLF!', 820, 1150, { u: pr(t, wf - .05, wf + .4), color: 'coral', mode: 'dark', size: 70 }); if (t < wa) txt('snack... snack...', 540, 420, 56, { a: pr(t, T[9], T[9] + .3), w: 400, col: PALE });
  if (t > wf) txt('wolf fur looks DARK on snow too', 540, 420, 44, { a: pr(t, wf, wf + .3), w: 700, col: PALE }); }
function sSplit(t) { const bl = wt('blue', 10); const sp = sm(pr(t, T[10] - .1, T[10] + .5)), rt = sm(pr(t, bl - .2, bl + .3));
  c.save(); c.beginPath(); c.rect(0, 0, W, H / 2); c.clip(); const g = c.createLinearGradient(0, 0, 0, H / 2); g.addColorStop(0, '#2a1a08'); g.addColorStop(1, '#4a3010'); c.fillStyle = g; c.fillRect(0, 0, W, H / 2); glowDot(860, 180, 40, '#ffd27a', .9); dotted(smooth([[-20, 800], [300, 760], [700, 790], [1100, 750]], 6), 1, 'rgba(255,220,150,.7)', 12, 2.4, false); face(420, 520, .78, t, { eye: 0, pupil: .25, mood: 'happy', k: sp }); txt('SUMMER', 830, 520, 64, { w: 700, col: GOLD, a: sp }); txt('24h sun', 830, 590, 36, { col: 'rgba(255,220,150,.8)', a: sp }); c.restore();
  c.save(); c.beginPath(); c.rect(0, H / 2, W, H / 2); c.clip(); c.translate(0, H / 2); sky(t, 0, 0, 1); c.restore();
  c.save(); c.beginPath(); c.rect(0, H / 2, W, H / 2); c.clip(); face(660, H / 2 + 520, .78, t, { eye: 1, pupil: .9, mood: 'calm', k: rt }); txt('WINTER', 250, H / 2 + 520, 64, { w: 700, col: ICE, a: rt }); txt('polar night', 250, H / 2 + 590, 36, { col: 'rgba(160,210,255,.8)', a: rt }); c.restore();
  dotted([[0, H / 2], [W * sp, H / 2]], 1, PALE, 12, 2.4, false) }
function sPay(t) { const pl = wt('PLEASE!', 11), fi = wt('FIRST!', 11); const on = sm(pr(t, T[11] + .1, T[11] + .5)); const z = lerp(1, 1.1, sm(pr(t, T[11], DUR)));
  sky(t, 0, 0, 1); cam(540, 960, z, () => { hills(t, 0, 1700, .8); face(600, 1060, 1.2, t, { eye: 1, pupil: .9, mood: t > pl - .1 ? 'smug' : 'calm', mouth: talk(t, 11), tilt: t > fi ? -.07 : 0, look: t < pl ? [-.7, .1] : [0, 0] }) });
  phone(220, 980, .62, t, on, sm(pr(t, T[11] - .1, T[11] + .3)) * (1 - .5 * pr(t, fi, fi + .4)));
  if (t > pl - .1) { glowDot(526, 1012, 16, ICE, pr(t, pl, pl + .3)); glowDot(674, 1012, 16, ICE, pr(t, pl, pl + .3)) }
  if (t > fi - .1) X.poster('I HAD IT FIRST', 540, 330, { u: pr(t, fi - .1, fi + .5), size: 150 }) }
// ---------- timeline ----------
const SC = []; export const cues = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  const S = [[0, sHook], [T[1] - .05, sRude], [T[2] - .06, sDark], [T[3] - .06, sTired], [T[4] - .06, sSqueeze], [T[5] + .3, sBounce], [T[6] - .06, sThousand], [T[7] - .06, sFuzzy], [T[8] - .06, sUV], [T[9] - .06, sWolf], [T[10] - .1, sSplit], [T[11] - .08, sPay]]; SC.push(...S); cues.push(...S.map(s => s[0]));
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(COLOUR!|BLUE!|EYES\.\.\.|MONTHS|LONG!|WILD!|MORE|THOUSAND|fuzzy\.\.\.|ULTRAVIOLET!|DARK|WOLF\?!|FIRST!|gold\.\.\.|Gold|blue)$/;
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  const u = i > 0 ? pr(t, SC[i][0], SC[i][0] + .18) : 1;
  if (u < 1) { breath(t); SC[i - 1][1](t); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalAlpha = 1; const k = LAY.tmp || (LAY.tmp = (() => { const q = document.createElement('canvas'); q.width = W; q.height = H; return q })()), g = k.getContext('2d'), m = c; c = g; X.bindExplain(g); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.globalAlpha = 1; breath(t); SC[i][1](t); c = m; X.bindExplain(m); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = sm(u); c.drawImage(k, 0, 0); c.restore() }
  else { breath(t); SC[i][1](t) }
  c.setTransform(1, 0, 0, 1, 0, 0); const inEye = SC[i][1] === sSqueeze || SC[i][1] === sBounce; if (!inEye) snow(t, SC[i][1] === sWolf || SC[i][1] === sUV ? .5 : 1);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; X.caption(G, t, KEY, W, 1660, 'n') }
const LAY = {};
function breath(t) { const z = 1 + .022 * Math.sin(t * .9), dy = 10 * Math.sin(t * .6); c.translate(W / 2, H / 2 + dy); c.scale(z, z); c.translate(-W / 2, -H / 2) }
const FLAKES = Array.from({ length: 70 }, () => [R() * W, R() * H, 1.5 + R() * 2.5, 50 + R() * 50, R() * 6]);
function snow(t, a = 1) { c.save(); c.fillStyle = '#eef3ff'; for (const [x, y, r, v, p] of FLAKES) { const yy = (y + t * v) % (H + 40) - 20, xx = x + Math.sin(t * .8 + p) * 24; c.globalAlpha = a * (.25 + .35 * (r / 4)); c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill() } c.restore() }
