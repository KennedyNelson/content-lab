// 2026-12-20 FunWithKen (YouTube Short), Type 1 funny knowledge, lane B taboo-but-normal (mild, non-sexual body education): "Your Love Bite Is Just a Bruise".
// Family D toy & retro: styles-pack CLAY 3D EXPLAINER look (zackd-films.md) drawn in 2D canvas: soft vinyl-clay shading (radial key light top-left,
// cool fill, broad soft shadows, specular glints), rounded friendly shapes, pastel studio sweeps, cutaways of the inside.
// Own characters (NOT the stickman engine or looks.js): Cappy the capillary (small red clay tube with big eyes, stubby arms), a faceless clay bust (side view),
// a gingerbread-style clay figure. World: inside the skin (peach/pink/yellow layered slab), a pastel studio, a dark night lab for the stroke story.
// Sources (episodes/2026-12-20-hickey/script.json): WebMD "Hickeys: What You Need to Know" (suction breaks little blood vessels; 3 days to 2 weeks;
// colour stages; serious injuries incl. stroke are rare; avoid the carotid area), Healthline "How Long Do Hickeys Last?" (suction damages capillaries,
// blood trapped under the skin), NBC News 2011 report of the New Zealand Medical Journal case (44-year-old woman, clot in the artery under the hickey,
// stroke, could not move her left arm, anticoagulant, clot gone within a week).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920;
const INK = '#2b2233', CREAM = '#fff6ea', RED = '#e2473f', PURP = '#7b3fa0', GRN = '#7fae4a', YEL = '#f2c94c', SKIN = '#e9a07e', PEACH = '#f6c3a5', DERM = '#f3a3a0', FAT = '#f6d77c', BLUE = '#334FB4', AMB = '#F5B63A', CORAL = '#E8553D', MINT = '#2FA37A', NAVY = '#1c2140';
let c, WORDS = [], G = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; buildCaptions() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const k = 1.6; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2) };
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const m = WORDS.filter(x => x.line === line && nrm(x.w) === nrm(word)); return m.length ? m[Math.min(k, m.length - 1)].s : T[line] };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const R = rng(1220), CELLS = Array.from({ length: 26 }, () => [R(), R(), 10 + R() * 26, R()]);
const hx = (s) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const rgb = (a) => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
function shade(col, k) { const a = hx(col); return rgb(a.map(v => k > 0 ? v + (255 - v) * k : v * (1 + k))) }
function mixC(a, b, u) { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join('') }
function ramp(stops, u) { u = clamp(u); const n = stops.length - 1, k = Math.min(n - 1, Math.floor(u * n)); return mixC(stops[k], stops[k + 1], u * n - k) }
// ---------- clay primitives ----------
function clay(path, col, cx, cy, r, o = {}) {
  c.save(); if (!o.flat) { c.shadowColor = o.sh || 'rgba(70,35,30,.28)'; c.shadowBlur = o.blur || 34; c.shadowOffsetY = o.dy == null ? 16 : o.dy }
  path(); const g = c.createRadialGradient(cx - r * .38, cy - r * .48, r * .04, cx, cy, r * 1.3); g.addColorStop(0, shade(col, .42)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.32)); c.fillStyle = g; c.fill(); c.restore();
  if (o.gloss !== false) { c.save(); path(); c.clip(); const h = c.createRadialGradient(cx - r * .4, cy - r * .55, 1, cx - r * .4, cy - r * .55, r * .5); h.addColorStop(0, 'rgba(255,255,255,.55)'); h.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = h; c.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); c.restore() } }
const circ = (x, y, r) => () => { c.beginPath(); c.arc(x, y, r, 0, 7) };
const ell = (x, y, rx, ry, rot = 0) => () => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7) };
const rr = (x, y, w, h, r) => () => { c.beginPath(); c.roundRect(x, y, w, h, r) };
function studio(top, bot, t, cells = 1) { // soft pastel sweep + floor glow + slow floating cells
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const f = c.createRadialGradient(W / 2, H * .62, 40, W / 2, H * .62, H * .55); f.addColorStop(0, 'rgba(255,255,255,.28)'); f.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = f; c.fillRect(0, 0, W, H);
  if (cells) for (const [u, v, r, p] of CELLS) { const y = ((v * H - t * (14 + p * 16)) % H + H) % H, x = u * W + Math.sin(t * .5 + p * 9) * 18; c.save(); c.globalAlpha = .12 * cells; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() } }
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col = INK, a = 1, o = {}) { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); const z = o.pop ? lerp(.55, 1, ob(a)) : 1; c.translate(x, y); c.rotate((o.rot || 0) * Math.PI / 180); c.scale(z, z);
  c.font = `${o.w || 900} ${size}px Inter, sans-serif`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; const w = c.measureText(s).width, mx = o.max || 980; if (w > mx) c.scale(mx / w, mx / w);
  if (o.shadow !== false) { c.fillStyle = 'rgba(60,30,40,.18)'; c.fillText(s, 0, 7) } c.fillStyle = col; c.fillText(s, 0, 0); c.restore() }
function hl(parts, y, size, a = 1, o = {}) { // headline with coloured key word(s), centred
  if (a <= 0) return; c.save(); c.font = `900 ${size}px Inter, sans-serif`; const ws = parts.map(p => c.measureText(p[0]).width), sp = size * .28, tw = ws.reduce((s, v) => s + v, 0) + sp * (parts.length - 1); c.restore();
  const fit = Math.min(1, 980 / tw); let x = W / 2 - tw * fit / 2; const z = o.pop ? lerp(.7, 1, ob(a)) : 1;
  c.save(); c.translate(W / 2, y); c.scale(z, z); c.translate(-W / 2, -y);
  parts.forEach((p, i) => { txt(p[0], x + ws[i] * fit / 2, y, size * fit, p[1] || INK, a); x += (ws[i] + sp) * fit }); c.restore() }
function leader(x0, y0, x1, y1, label, u, col = INK, size = 40) { if (u <= 0) return; const k = oc(u); c.save(); c.globalAlpha *= clamp(u * 2); c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(x0, y0, 9, 0, 7); c.fill(); c.restore();
  txt(label, x1 + (x1 > x0 ? 14 : -14), y1, size, col, pr(u, .5, 1), { align: x1 > x0 ? 'left' : 'right', max: 420 }) }
function pebble(x, y, r, col, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); const z = lerp(.4, 1, ob(a)); c.translate(x, y); c.scale(z, z); clay(ell(0, 0, r, r * .86), col, 0, 0, r); c.restore() }
function stamp(s, x, y, u, col = CORAL, rot = -8, size = 72) { if (u <= 0) return; const z = u < .35 ? lerp(1.8, 1, oc(u / .35)) : 1; c.save(); c.translate(x, y); c.rotate(rot * Math.PI / 180); c.scale(z, z); c.globalAlpha = clamp(u * 4);
  c.font = `900 ${size}px Inter, sans-serif`; const w = c.measureText(s).width + 60, h = size * 1.45; clay(rr(-w / 2, -h / 2, w, h, 22), CREAM, 0, 0, w / 2, { blur: 20, dy: 8 }); c.lineWidth = 7; c.strokeStyle = col; c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 14); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 4); c.restore() }
function talkAmt(t, line) { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .25 + .75 * Math.abs(Math.sin((t - w.s) * 13 + .5)) : 0 }
// ---------- Cappy the capillary ----------
function cappy(x, y, s, o = {}) {
  const t = o.t || 0, mood = o.mood || 'happy', col = o.col || RED, bob = Math.sin(t * 3.1) * 6 * (o.still ? 0 : 1); c.save(); c.translate(x, y + bob); c.rotate(o.rot || 0); c.scale(s, s);
  // stubby legs
  [-60, 60].forEach(lx => clay(rr(lx - 16, 40, 32, 70, 16), shade(col, -.15), lx, 75, 40, { blur: 14, dy: 8 }));
  // arms
  const arm = (sx, pose) => { const P = { down: [sx * 150, 20, sx * 175, 75], wave: [sx * 150, -10, sx * 205 + Math.sin(t * 10) * 18, -95], up: [sx * 150, -10, sx * 195, -120], hips: [sx * 150, 0, sx * 120, 50], grab: [sx * 150, -10, sx * 120, -110], point: [sx * 150, -5, sx * 245, -25] }[pose];
    c.save(); c.lineCap = 'round'; c.strokeStyle = shade(col, -.2); c.lineWidth = 26; c.beginPath(); c.moveTo(sx * 120, 0); c.quadraticCurveTo(P[0], P[1], P[2], P[3]); c.stroke(); c.restore(); clay(circ(P[2], P[3], 24), CREAM, P[2], P[3], 24, { blur: 10, dy: 5 }) };
  arm(-1, o.armL || 'down'); arm(1, o.armR || 'down');
  // tube body (capsule with open vessel rings at the ends)
  const body = rr(-160, -75, 320, 150, 75); clay(body, col, 0, -10, 170);
  [-150, 150].forEach(ex => { clay(ell(ex, 0, 26, 70), shade(col, -.25), ex, 0, 60, { flat: 1, gloss: false }); c.save(); c.fillStyle = shade(col, -.5); c.beginPath(); c.ellipse(ex, 0, 13, 42, 0, 0, 7); c.fill(); c.restore() });
  if (o.cracks) { c.save(); c.strokeStyle = shade(col, -.55); c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-40, 70); c.lineTo(-25, 40); c.lineTo(-45, 20); c.moveTo(70, 72); c.lineTo(85, 45); c.stroke(); c.restore() }
  // face
  const wide = { panic: 42, shock: 46, happy: 34, angry: 26, smug: 20, sad: 30 }[mood] ?? 34;
  [-48, 48].forEach(ex => { clay(ell(ex, -20, 30, wide), '#ffffff', ex, -20, 40, { blur: 6, dy: 3 }); if (mood === 'happy' && o.squint) return; const lx = (o.look || 0) * 8;
    c.fillStyle = INK; c.beginPath(); c.arc(ex + lx, -14 + (mood === 'smug' ? 6 : 0), mood === 'shock' || mood === 'panic' ? 9 : 14, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + lx - 4, -20, 4, 0, 7); c.fill() });
  c.save(); c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); const by = -66 - (wide - 34) * .6;
  if (mood === 'angry') { c.moveTo(-80, by - 10); c.lineTo(-22, by + 10); c.moveTo(80, by - 10); c.lineTo(22, by + 10) }
  else if (mood === 'panic' || mood === 'shock' || mood === 'sad') { c.moveTo(-78, by + 6); c.lineTo(-24, by - 12); c.moveTo(78, by + 6); c.lineTo(24, by - 12) }
  else if (mood === 'smug') { c.moveTo(-78, by + 8); c.lineTo(-22, by + 8); c.moveTo(22, by - 6); c.quadraticCurveTo(50, by - 22, 78, by - 6) }
  else { c.moveTo(-76, by); c.quadraticCurveTo(-48, by - 14, -22, by); c.moveTo(22, by); c.quadraticCurveTo(48, by - 14, 76, by) } c.stroke();
  const m = o.talk || 0;
  if (mood === 'panic' || mood === 'shock' || (mood === 'angry' && m > 0)) { c.fillStyle = '#5a1620'; c.beginPath(); c.ellipse(0, 40, 22 + m * 6, 12 + m * 18, 0, 0, 7); c.fill() }
  else if (mood === 'smug') { c.beginPath(); c.moveTo(-30, 38); c.quadraticCurveTo(10, 52 + m * 8, 36, 28); c.stroke() }
  else if (mood === 'sad') { c.beginPath(); c.moveTo(-26, 48); c.quadraticCurveTo(0, 34 - m * 6, 26, 48); c.stroke() }
  else if (mood === 'angry') { c.beginPath(); c.moveTo(-26, 42); c.lineTo(26, 42); c.stroke() }
  else { c.fillStyle = '#5a1620'; c.beginPath(); c.moveTo(-32, 32); c.quadraticCurveTo(0, 62 + m * 14, 32, 32); c.closePath(); c.fill() }
  c.restore();
  if (o.band) { c.save(); c.translate(70, -60); c.rotate(.5); clay(rr(-70, -22, 140, 44, 18), '#f1c9a0', 0, 0, 70, { blur: 8, dy: 4 }); c.fillStyle = 'rgba(120,80,50,.35)'; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(-20 + (k % 3) * 20, -8 + Math.floor(k / 3) * 16, 3, 0, 7); c.fill() } c.restore() }
  if (o.sweat) { c.save(); c.globalAlpha = o.sweat; clay(() => { c.beginPath(); c.moveTo(150, -110); c.quadraticCurveTo(172, -70, 150, -60); c.quadraticCurveTo(128, -70, 150, -110) }, '#9fd3ff', 150, -80, 30, { blur: 6, dy: 3 }); c.restore() }
  c.restore() }
// ---------- skin slab cross-section ----------
function slab(x, y, w, t, o = {}) { // layered skin block, front cut. o.dome 0..1 (suction lift), o.brk 0..1 (vessels torn), o.pool 0..1, o.poolCol
  const dome = o.dome || 0, cx = x + w / 2, gs = (xx, sd) => Math.exp(-Math.pow((xx - cx) / sd, 2));
  const top = (xx) => y - dome * 190 * gs(xx, 150), b1 = (xx) => y + 70 - dome * 150 * gs(xx, 160), b2 = (xx) => y + 330 - dome * 70 * gs(xx, 190), bot = y + 560;
  const band = (f0, f1, col, lab) => { const p = () => { c.beginPath(); for (let k = 0; k <= 48; k++) { const xx = x + w * k / 48; k ? c.lineTo(xx, f0(xx)) : c.moveTo(xx, f0(xx)) } for (let k = 48; k >= 0; k--) { const xx = x + w * k / 48; c.lineTo(xx, f1(xx)) } c.closePath() }; clay(p, col, cx, (f0(cx) + f1(cx)) / 2, w * .55, { blur: 0, dy: 0, gloss: false }) };
  c.save(); c.shadowColor = 'rgba(70,35,30,.3)'; c.shadowBlur = 50; c.shadowOffsetY = 26; c.fillStyle = FAT; c.beginPath(); c.roundRect(x, y - 10, w, bot - y + 10, 40); c.fill(); c.restore();
  c.save(); c.beginPath(); c.roundRect(x, y - 260, w, bot - y + 260, 40); c.clip();
  band(b2, () => bot, FAT); for (let k = 0; k < 7; k++) { const fx = x + 70 + k * (w - 140) / 6, fy = b2(fx) + 120 + (k % 2) * 60; clay(ell(fx, fy, 62, 52), shade(FAT, .05), fx, fy, 60, { blur: 8, dy: 4 }) }
  band(b1, b2, DERM);
  // capillary loops in the dermis
  const vy = (xx) => (b1(xx) + b2(xx)) / 2 - 30;
  c.save(); c.lineCap = 'round'; for (const [off, amp] of [[0, 24], [70, 18]]) { const segs = 60; for (let pass = 0; pass < 2; pass++) { c.beginPath(); for (let k = 0; k <= segs; k++) { const xx = x + w * k / segs, yy = vy(xx) + off + Math.sin(k * .55 + off) * amp; const gap = o.brk > 0 && Math.abs(xx - cx) < 46 * o.brk && off === 0; if (gap) { c.stroke(); c.beginPath(); continue } k ? c.lineTo(xx, yy) : c.moveTo(xx, yy) } c.strokeStyle = pass ? 'rgba(255,190,180,.7)' : shade(RED, -.1); c.lineWidth = pass ? 6 : 20; if (pass) { c.save(); c.translate(-3, -5) } c.stroke(); if (pass) c.restore() } } c.restore();
  if (o.pool > 0) { const pc = o.poolCol || RED, py = vy(cx) + 10, rx = 60 + 230 * oc(o.pool), ry = 30 + 70 * oc(o.pool); clay(ell(cx, py, rx, ry), pc, cx, py, rx, { blur: 12, dy: 4 });
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28 + t * .6, d = rx * .7; clay(circ(cx + Math.cos(a) * d, py + Math.sin(a) * ry * .7, 18), shade(pc, .1), cx, py, 18, { blur: 4, dy: 2 }) } }
  band(top, b1, PEACH);
  c.restore();
  if (o.labels) { const u = o.labels; txt('SKIN', x + w + 20, top(x + w) + 35, 38, INK, u, { align: 'left', max: 200 }); txt('BLOOD VESSELS', x + w + 20, vy(x + w), 38, RED, u, { align: 'left', max: 260 }) } }
// ---------- bust (side view, faceless clay) ----------
function bust(x, y, s, o = {}) { const t = o.t || 0; c.save(); c.translate(x, y); c.scale(s, s);
  clay(() => { c.beginPath(); c.moveTo(-330, 520); c.quadraticCurveTo(-300, 300, -90, 270); c.lineTo(150, 270); c.quadraticCurveTo(330, 300, 360, 520); c.closePath() }, o.shirt || '#5b8def', 0, 380, 360);
  clay(rr(-80, 60, 190, 260, 70), SKIN, 15, 180, 160);
  clay(ell(20, -60, 175, 195), SKIN, 20, -60, 200);
  clay(ell(190, -40, 30, 40, .3), SKIN, 190, -40, 40, { blur: 8, dy: 4 });
  clay(ell(-40, -10, 36, 48), shade(SKIN, -.06), -40, -10, 48, { blur: 6, dy: 3 });
  clay(() => { c.beginPath(); c.ellipse(5, -120, 185, 150, 0, Math.PI * .98, Math.PI * 2.05); c.quadraticCurveTo(60, -120, -120, -80); c.closePath() }, o.hair || '#3a2a36', 0, -170, 200);
  c.save(); c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(118, -60); c.quadraticCurveTo(135, -50, 150, -60); c.stroke(); c.beginPath(); c.moveTo(130, 40); c.quadraticCurveTo(150, 52, 168, 38); c.stroke(); c.restore();
  if (o.mark > 0) { const mc = o.markCol || PURP, z = lerp(.3, 1, ob(o.mark)); c.save(); c.translate(-10, 190); c.scale(z, z); const g = c.createRadialGradient(0, 0, 4, 0, 0, 70); g.addColorStop(0, mc); g.addColorStop(.6, mixC(mc, SKIN, .3)); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.globalAlpha = clamp(o.mark * 1.5); c.beginPath(); c.ellipse(0, 0, 70, 55, -.3, 0, 7); c.fill(); c.restore() }
  if (o.artery > 0) { c.save(); c.globalAlpha = o.artery; c.lineCap = 'round'; c.strokeStyle = shade(RED, -.1); c.lineWidth = 46; c.beginPath(); c.moveTo(0, 420); c.bezierCurveTo(-20, 300, 0, 180, 10, 75); c.stroke(); c.strokeStyle = 'rgba(255,200,190,.6)'; c.lineWidth = 10; c.beginPath(); c.moveTo(-10, 400); c.bezierCurveTo(-30, 290, -10, 180, -2, 80); c.stroke(); c.restore() }
  if (o.clot > 0) { clay(ell(-2, 220, 22 * o.clot + 4, 30 * o.clot + 4), '#4a1424', -2, 220, 30, { blur: 10, dy: 3 }) }
  if (o.zone > 0) { c.save(); c.globalAlpha = .32 * o.zone; c.fillStyle = CORAL; c.beginPath(); c.ellipse(10, 185, 72, 105, -.1, 0, 7); c.fill(); c.globalAlpha = o.zone; c.setLineDash([16, 12]); c.lineWidth = 6; c.strokeStyle = CORAL; c.stroke(); c.restore() }
  c.restore() }
// ---------- small props ----------
function plunger(x, y, s, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); clay(rr(-22, -520, 44, 470, 22), '#b9834f', 0, -300, 200); clay(() => { c.beginPath(); c.ellipse(0, -20, 150, 110, 0, Math.PI, 0); c.closePath() }, RED, 0, -60, 150); clay(rr(-160, -32, 320, 34, 17), shade(RED, -.2), 0, -15, 160, { blur: 8, dy: 4 }); c.restore() }
function drops(x, y, t, n, a = 1, spread = 1) { if (a <= 0) return; for (let k = 0; k < n; k++) { const ph = (t * 1.4 + k / n) % 1, ang = -Math.PI / 2 + (k / (n - 1) - .5) * 2.2 * spread, d = 40 + ph * 260; const xx = x + Math.cos(ang) * d, yy = y + Math.sin(ang) * d + ph * ph * 260; c.save(); c.globalAlpha = a * (1 - ph * .6); clay(() => { c.beginPath(); c.moveTo(xx, yy - 26); c.quadraticCurveTo(xx + 18, yy, xx, yy + 14); c.quadraticCurveTo(xx - 18, yy, xx, yy - 26) }, RED, xx, yy, 22, { blur: 6, dy: 3 }); c.restore() } }
function wrench(x, y, s, rot, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s * lerp(.4, 1, ob(a)), s * lerp(.4, 1, ob(a))); clay(rr(-18, -10, 36, 220, 18), '#9aa7b8', 0, 100, 110); clay(() => { c.beginPath(); c.arc(0, -40, 62, Math.PI * .65, Math.PI * 2.35); c.lineTo(18, -60); c.lineTo(-18, -60); c.closePath() }, '#9aa7b8', 0, -40, 62); c.restore() }
function tape(y, rot, u, label = 'CRIME SCENE  ·  DO NOT CROSS  ·  ') { if (u <= 0) return; c.save(); c.translate(W / 2, y); c.rotate(rot); const L2 = 1500 * oc(u); c.beginPath(); c.rect(-750, -48, L2, 96); c.clip(); clay(rr(-750, -48, 1500, 96, 10), YEL, 0, 0, 500, { blur: 18, dy: 8 }); c.font = '900 50px Inter, sans-serif'; c.fillStyle = INK; c.textBaseline = 'middle'; let xx = -740; while (xx < 760) { c.fillText(label, xx, 4); xx += c.measureText(label).width } c.restore() }
function pill(x, y, s, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(-.5); c.scale(s, s); c.save(); c.beginPath(); c.rect(-120, -60, 120, 120); c.clip(); clay(rr(-120, -50, 240, 100, 50), '#ffffff', -40, 0, 120); c.restore(); c.save(); c.beginPath(); c.rect(0, -60, 120, 120); c.clip(); clay(rr(-120, -50, 240, 100, 50), MINT, 40, 0, 120); c.restore(); c.restore() }
function figure(x, y, s, armDrop = 0, a = 1) { // small gingerbread-style clay figure, its LEFT arm (viewer's right) greys and drops
  if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s); const col = '#d79a6c';
  clay(rr(-70, 60, 50, 170, 25), col, -45, 140, 90); clay(rr(20, 60, 50, 170, 25), col, 45, 140, 90);
  c.save(); c.translate(-80, -40); c.rotate(-.5); clay(rr(-25, 0, 50, 160, 25), col, 0, 80, 90); c.restore();
  c.save(); c.translate(80, -40); c.rotate(lerp(.5, .05, armDrop)); clay(rr(-25, 0, 50, 160, 25), mixC(col, '#9a9aa8', armDrop), 0, 80, 90); c.restore();
  clay(rr(-90, -60, 180, 160, 60), col, 0, 0, 120); clay(circ(0, -140, 80), col, 0, -140, 90);
  c.fillStyle = INK; [-28, 28].forEach(ex => { c.beginPath(); c.arc(ex, -150, 9, 0, 7); c.fill() }); c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, -100); c.quadraticCurveTo(0, -112 - armDrop * 8, 22, -100); c.stroke(); c.restore() }
// ---------- scenes ----------
function sHook(t0, t) { // bust, push-in to the neck; hickey appears; "not a love bite" (heart crossed); BRUISE; darken; STROKE?!
  const lt = t - t0, hk = wt('hickey', 0) - .12, nt = wt('not', 0) - .1, br = wt('bruise', 0) - .15, on = wt('once', 0) - .2, st = wt('stroke', 0) - .15;
  const dark = pr(t, on - .1, on + .5); studio(mixC('#ffe1cf', '#3a2d55', dark), mixC('#f6b7a0', '#171433', dark), t);
  c.save(); cam(lerp(560, 520, sm(pr(t, hk - .4, hk + .6))), lerp(900, 1020, sm(pr(t, hk - .4, hk + .6))), lerp(1, 1.35, sm(pr(t, hk - .4, hk + .8))) + .02 * lt);
  bust(560, 960, 1.22, { t, mark: pr(t, hk, hk + .45), markCol: ramp([RED, PURP], pr(t, hk, br)) }); c.restore();
  // frame 1 headline (works on mute)
  hl([['A HICKEY', dark > .5 ? CREAM : INK], ['IS...', dark > .5 ? CREAM : INK]], 210, 110, 1);
  const hv = pr(t, nt, nt + .3), hx2 = pr(t, nt + .35, nt + .6); if (hv > 0 && t < br + .3) { c.save(); c.translate(170, 500); const z = lerp(.4, 1, ob(hv)) * .85; c.scale(z, z); clay(() => { c.beginPath(); c.moveTo(0, 60); c.bezierCurveTo(-110, -10, -80, -110, 0, -55); c.bezierCurveTo(80, -110, 110, -10, 0, 60) }, '#ff7aa2', 0, -20, 90); if (hx2 > 0) { c.strokeStyle = INK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-80, -90); c.lineTo(lerp(-80, 80, hx2), lerp(-90, 70, hx2)); c.stroke() } c.restore(); txt('LOVE BITE?', 175, 620, 42, INK, hv) }
  const bv = pr(t, br, br + .3); if (bv > 0) txt('A BRUISE!', W / 2, 360, 150, dark > .5 ? AMB : PURP, bv, { pop: 1 });
  stamp('STROKE?!', W / 2, 1420, pr(t, st, st + .5), CORAL, -7, 96) }
function sMeet(t0, t) { // into the skin: cross-section, Cappy waves; thinner than a hair
  const lt = t - t0, hr = wt('thinner', 1) - .15, un = wt('under', 1) - .2; studio('#ffe9dc', '#f7c7b5', t);
  c.save(); cam(540, 960, lerp(1.12, 1.0, sm(pr(lt, 0, .9))) + .02 * lt);
  slab(90, 980, 900, t, { labels: 0 });
  const ent = oc(pr(lt, .1, .6)); cappy(540, lerp(1500, 760, ent), .95, { t, mood: 'happy', armR: t < hr ? 'wave' : 'point', armL: 'down', talk: talkAmt(t, 1) });
  c.restore();
  hl([['MEET', INK], ['CAPPY', RED]], 220, 96, pr(lt, .05, .35), { pop: 1 }); txt('a capillary: your tiniest blood vessel', W / 2, 318, 38, 'rgba(43,34,51,.7)', pr(lt, .3, .6), { w: 800 });
  const hu = pr(t, hr, hr + .4); if (hu > 0) { c.save(); c.globalAlpha = hu; const hx0 = lerp(1200, 860, oc(hu)); clay(rr(hx0 - 40, 470, 80, 430, 40), '#5a3b2a', hx0, 640, 260); txt('HAIR', hx0, 945, 44, INK, 1); c.restore();
    c.save(); c.globalAlpha = hu; c.strokeStyle = RED; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(760, 470); c.lineTo(760, 900); c.stroke(); c.restore(); txt('CAPPY', 735, 945, 44, RED, hu, { align: 'right' }); txt('THINNER THAN A HAIR', W / 2, 400, 60, RED, pr(t, hr + .2, hr + .5)) }
  txt('↓ right under your skin', 330, 930, 40, INK, pr(t, un, un + .4), { w: 800 }) }
function sSuck(t0, t) { // plunger suction lifts the skin; vessels break
  const lt = t - t0, su = wt('suction', 2) - .2, up = wt('up', 2) - .1, bk = wt('break', 2) - .12; studio('#e7f0ff', '#b9cdf3', t);
  const dome = sm(pr(t, up - .3, up + 1.4)), brk = pr(t, bk, bk + .25), sh = t > bk && t < bk + .35 ? Math.sin(t * 70) * 4 : 0;
  c.save(); c.translate(sh, 0); cam(540, 1000, 1.02 + .025 * lt);
  slab(90, 1000, 900, t, { dome, brk });
  const pu = pr(t, su - .3, su + .2); plunger(540, lerp(300, 1000 - dome * 190 + 10, oc(pu)), 1.0, pu);
  if (brk > 0) { c.save(); c.globalAlpha = (1 - pr(t, bk + .3, bk + .9)); c.fillStyle = AMB; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, r1 = 40 + brk * 120; c.beginPath(); c.moveTo(540 + Math.cos(a) * 30, 1180 + Math.sin(a) * 30); c.lineTo(540 + Math.cos(a + .1) * r1, 1180 + Math.sin(a + .1) * r1); c.lineTo(540 + Math.cos(a - .1) * r1, 1180 + Math.sin(a - .1) * r1); c.fill() } c.restore() }
  c.restore();
  hl([['SUCTION', BLUE]], 230, 120, pr(t, su - .1, su + .2), { pop: 1 });
  const up3 = [0, 1, 2].map(k => pr(t, wt('up', 2, k) - .05, wt('up', 2, k) + .15)); up3.forEach((u, k) => txt('UP', 820, 760 - k * 90, 60 + k * 14, BLUE, u, { pop: 1, rot: -6 }));
  txt('THEY BREAK!', W / 2, 400, 96, CORAL, pr(t, bk, bk + .25), { pop: 1 }) }
function sLeak(t0, t) { // Cappy leaking, calls a plumber
  const lt = t - t0, pl = wt('plumber', 3) - .2, sh = lt < .8 ? Math.sin(t * 60) * 3 : 0; studio('#ffe2e2', '#f4a9a9', t);
  c.save(); c.translate(sh, 0); cam(540, 980, 1.1 + .03 * lt);
  cappy(540, 1000, 1.25, { t, mood: 'panic', armL: 'up', armR: 'up', cracks: 1, talk: talkAmt(t, 3), sweat: .9 });
  drops(500, 1080, t, 7, 1); drops(640, 1070, t + .37, 5, 1, .7);
  c.restore();
  wrench(800, 500, 1.1, .5 + Math.sin(t * 4) * .08, pr(t, pl - .1, pl + .3));
  hl([['LEAK!', CORAL]], 250, 130, pr(lt, 0, .25), { pop: 1 }) }
function sPool(t0, t) { // blood pools under the skin, red -> deep purple; "love bite"
  const lt = t - t0, po = wt('pools', 4) - .2, rd = wt('red', 4) - .15, pu = wt('purple', 4) - .15, lb = wt('love', 4) - .15; studio('#fff0e4', '#f6cdb5', t);
  const col = mixC(RED, PURP, sm(pr(t, pu - .3, pu + .5)));
  c.save(); cam(540, lerp(1080, 1140, sm(pr(lt, 0, 3))), 1.08 + .02 * lt);
  slab(90, 1000, 900, t, { brk: 1, pool: pr(t, po - .4, po + 1.4), poolCol: col }); c.restore();
  // top-view inset: the mark you see
  const iu = pr(t, rd - .2, rd + .3); if (iu > 0) { c.save(); c.translate(540, 600); const z = lerp(.5, 1, ob(iu)); c.scale(z * .88, z * .88); clay(circ(0, 0, 210), PEACH, 0, 0, 210); const g = c.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, col); g.addColorStop(.7, mixC(col, PEACH, .45)); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 150, 115, -.3, 0, 7); c.fill(); c.restore();
    txt('what you see', 540, 810, 34, 'rgba(43,34,51,.65)', iu, { w: 800 }) }
  hl([['POOLS', RED], ['UNDER THE SKIN', INK]], 230, 84, pr(lt, 0, .3));
  txt('RED', 190, 600, 64, RED, pr(t, rd, rd + .2), { pop: 1 }); txt('PURPLE', 890, 600, 64, PURP, pr(t, pu, pu + .2), { pop: 1 });
  txt('= "LOVE BITE"', W / 2, 335, 60, PURP, pr(t, lb, lb + .25), { pop: 1 }) }
function sCrime(t0, t) { // Cappy offended: crime scene tape
  const lt = t - t0, ex = wt('excuse', 5) - .15, cr = wt('crime', 5) - .15; studio('#e9e4ff', '#b9acee', t);
  c.save(); cam(540, 960, 1.04 + .025 * lt);
  cappy(540, 960, 1.2, { t, mood: t < ex ? 'shock' : 'angry', armL: 'hips', armR: t > cr ? 'point' : 'hips', col: mixC(RED, PURP, .55), band: 1, talk: talkAmt(t, 5) }); c.restore();
  tape(560, -.12, pr(t, cr - .15, cr + .35)); tape(1380, .1, pr(t, cr + .05, cr + .55));
  txt('"LOVE BITE"?', W / 2, 260, 96, PURP, pr(lt, 0, .3), { pop: 1 }) }
function sColours(t0, t) { // the cleanup colour show: purple -> green -> yellow -> gone, up to two weeks
  const lt = t - t0, pp = wt('purple', 6) - .2, gr = wt('green', 6) - .2, ye = wt('yellow', 6) - .2, gw = wt('weeks', 6) - .2, sh = wt('show', 6) - .3; studio('#fdf6e6', '#f1dcb0', t);
  const prog = t < pp ? 0 : t < gr ? .33 * pr(t, pp, gr) : t < ye ? .33 + .33 * pr(t, gr, ye) : .66 + .34 * pr(t, ye, gw + .2);
  const col = ramp([PURP, '#5d8c56', GRN, YEL, '#e3c27c'], prog), fade = 1 - .85 * pr(t, gw - .4, gw + .3);
  c.save(); cam(540, 900, 1.0 + .03 * lt); clay(circ(540, 820, 330), PEACH, 540, 820, 330);
  c.save(); c.globalAlpha = fade; const g = c.createRadialGradient(540, 820, 10, 540, 820, 230); g.addColorStop(0, col); g.addColorStop(.7, mixC(col, PEACH, .4)); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(540, 820, 240 - prog * 40, 180 - prog * 30, -.3, 0, 7); c.fill(); c.restore();
  // tiny clean-up cells nibbling the mark
  for (let k = 0; k < 4; k++) { const a = t * .9 + k * 1.57, u = pr(t, sh, sh + .5); if (u <= 0) break; const xx = 540 + Math.cos(a) * 200, yy = 820 + Math.sin(a) * 150; c.save(); c.globalAlpha = u; clay(circ(xx, yy, 34), '#f4f1ff', xx, yy, 34, { blur: 10, dy: 5 }); c.fillStyle = INK; c.beginPath(); c.arc(xx - 9, yy - 5, 5, 0, 7); c.arc(xx + 9, yy - 5, 5, 0, 7); c.fill(); c.restore() }
  c.restore();
  hl([['YOUR BODY', INK], ['CLEANS UP', MINT]], 220, 84, pr(lt, .05, .35));
  const day = Math.max(1, Math.round(lerp(1, 14, prog))); txt(`DAY ${day}`, W / 2, 1300, 92, AMB, pr(t, pp - .2, pp + .1));
  [[PURP, 'DAY 1-2', pp], [GRN, 'DAY 5-10', gr], [YEL, 'DAY 10-14', ye]].forEach(([cc, lab, ts], k) => { const x = 250 + k * 290, u = pr(t, ts, ts + .3); pebble(x, 1440, 58, cc, u); txt(lab, x, 1535, 36, INK, u) });
  txt('gone in up to 2 weeks', W / 2, 360, 54, MINT, pr(t, gw - .5, gw - .1), { w: 900 }) }
function sStroke(t0, t) { // dark lab: New Zealand, 44; hickey right over the artery; clot; left arm
  const lt = t - t0, nz = wt('new', 7) - .15, f4 = wt('44yearold', 7) - .2, ro = wt('right', 7) - .2, cl = wt('clot', 7) - .2, la = wt('left', 7) - .25; studio('#262a52', '#0f1124', t, .5);
  const arm = t > la - .3;
  if (!arm) { c.save(); cam(lerp(540, 560, sm(pr(t, ro - .3, ro + .5))), lerp(960, 1080, sm(pr(t, ro - .3, ro + .5))), lerp(1, 1.4, sm(pr(t, ro - .3, ro + .6))) + .015 * lt);
    bust(560, 960, 1.05, { t, mark: 1, markCol: PURP, artery: pr(t, ro, ro + .4), clot: pr(t, cl, cl + .6), shirt: '#4a5fa8' }); c.restore();
    txt('NEW ZEALAND', W / 2, 230, 84, CREAM, pr(t, nz, nz + .3), { pop: 1 }); const fu = pr(t, f4, f4 + .3); if (fu > 0) { c.save(); c.translate(860, 420); const z = lerp(.4, 1, ob(fu)); c.scale(z, z); clay(circ(0, 0, 100), AMB, 0, 0, 100); txt('44', 0, 6, 92, INK, 1, { shadow: false }); c.restore(); txt('years old', 860, 550, 36, CREAM, fu, { w: 800 }) }
    leader(545, 1250, 300, 1440, 'NECK ARTERY', pr(t, ro + .3, ro + .8), '#ff9c90', 38);
    leader(600, 1200, 800, 1330, 'CLOT', pr(t, cl + .1, cl + .5), AMB, 52) }
  else { const u = pr(t, la - .3, la + .1); c.save(); c.globalAlpha = u; figure(540, 950, 1.9, sm(pr(t, la + .3, la + 1.2))); c.restore(); txt('LEFT ARM', 830, 760, 56, '#ff9c90', pr(t, la + .2, la + .5), { pop: 1 }); txt('stopped moving', W / 2, 1490, 64, CREAM, pr(t, wt('stopped', 7) - .1, wt('stopped', 7) + .2)) }
  txt('Case report, New Zealand Medical Journal (via NBC News)', W / 2, 1585, 30, 'rgba(255,246,234,.55)', pr(lt, .3, .8), { w: 700, shadow: false }) }
function sShock(t0, t) { // Cappy: from a kiss?! seriously?!
  const lt = t - t0, ki = wt('kiss', 8) - .15, se = wt('seriously', 8) - .15; studio('#fff1d6', '#ffc985', t);
  c.save(); cam(540, 940, lerp(1.0, 1.18, sm(pr(t, ki - .2, ki + .3))) + .04 * lt); cappy(540, 960, 1.3, { t, mood: t < ki ? 'sad' : 'shock', armL: t > se ? 'up' : 'grab', armR: t > se ? 'up' : 'grab', col: mixC(RED, PURP, .55), band: 1, talk: talkAmt(t, 8) }); c.restore();
  txt('FROM A KISS?!', W / 2, 330, 120, CORAL, pr(t, ki, ki + .25), { pop: 1 }) }
function sDoctors(t0, t) { // blood thinners, clot gone within a week; SUPER RARE; keep it off the side of the neck
  const lt = t - t0, gv = wt('gave', 9) - .2, wk = wt('week', 9) - .3, sr = wt('super', 9) - .15, bu = wt('but', 9) - .2, si = wt('side', 9) - .2; const part2 = t > bu - .1;
  if (!part2) { studio('#e5fbf1', '#a9e3c9', t); c.save(); cam(540, 960, 1.02 + .02 * lt);
    const cu = 1 - sm(pr(t, gv + .5, wk + .3)); clay(rr(200, 760, 680, 220, 110), shade(RED, .15), 540, 870, 340); if (cu > .02) clay(ell(540, 870, 120 * cu + 8, 70 * cu + 6), '#4a1424', 540, 870, 120);
    txt('ARTERY', 540, 1040, 40, INK, 1);
    pill(lerp(1200, 780, oc(pr(t, gv, gv + .5))), 560, 1, pr(t, gv, gv + .4)); txt('blood thinner', 780, 690, 38, MINT, pr(t, gv + .2, gv + .6), { w: 800 });
    const days = Math.round(lerp(0, 7, pr(t, gv + .5, wk + .3))); for (let k = 0; k < 7; k++) pebble(240 + k * 100, 1260, 34, k < days ? MINT : '#d5e9df', 1); txt('CLOT GONE WITHIN A WEEK', W / 2, 1370, 56, INK, pr(t, wk, wk + .3));
    c.restore(); stamp('SUPER RARE', W / 2, 330, pr(t, sr, sr + .5), BLUE, -6, 86) }
  else { studio('#fff0e6', '#f9c9ae', t); c.save(); cam(560, 1000, lerp(1.25, 1.08, sm(pr(t, bu, bu + 1.2)))); bust(560, 960, 1.05, { t, zone: pr(t, si - .2, si + .3) }); c.restore();
    hl([['KEEP IT OFF', INK]], 220, 96, pr(t, bu + .2, bu + .5)); hl([['THE SIDE OF THE NECK', CORAL]], 340, 74, pr(t, si - .1, si + .2), { pop: 1 });
    txt('doctors\' advice: the big artery runs here', W / 2, 1520, 34, 'rgba(43,34,51,.7)', pr(t, si + .2, si + .6), { w: 800, shadow: false }) } }
function sEnd(t0, t) { // payoff: not a love bite, a bruise with a backstory
  const lt = t - t0, br = wt('bruise', 10) - .15, bs = wt('backstory', 10) - .2; studio('#ffe6ef', '#f3a9c4', t);
  c.save(); cam(540, 980, lerp(1.1, 1.0, sm(pr(lt, 0, 2.5)))); cappy(540, 1000, 1.45, { t, mood: 'smug', armL: 'hips', armR: t > bs ? 'wave' : 'hips', col: mixC(RED, YEL, .25 * pr(t, br, bs)), band: 1, talk: talkAmt(t, 10) }); c.restore();
  hl([['NOT A', INK], ['LOVE BITE.', '#d0457a']], 230, 90, pr(lt, .05, .35));
  txt('A BRUISE...', W / 2, 380, 120, PURP, pr(t, br, br + .25), { pop: 1 });
  txt('WITH A BACKSTORY', W / 2, 1450, 86, AMB, pr(t, bs, bs + .3), { pop: 1 }) }
// ---------- captions ----------
const KEYS = [/^(bruise|stroke)/i, /^capillary/i, /^(suction|break)/i, /^(leaking|plumber)/i, /^(pools|purple)/i, /^(crime|scene)/i, /^(two|weeks)/i, /^(44|artery|clot)/i, /^kiss/i, /^(rare|neck)/i, /^(bruise|backstory)/i];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…:']$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((L[G[i].line].end || G[i].e) + .25, nx ? nx.s : DUR) }
}
const SCENES = [(t0, t) => sHook(0, t), sMeet, sSuck, sLeak, sPool, sCrime, sColours, sStroke, sShock, sDoctors, sEnd];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const S0 = T; let i = 0; for (let k = 1; k < SCENES.length; k++) if (t >= S0[k] - .15) i = k;
  const t0 = i ? S0[i] - .15 : 0, u = i ? oc(pr(t, t0, t0 + .3)) : 1;
  if (u < 1) { c.save(); c.translate(0, -H * .18 * u); c.globalAlpha = 1; SCENES[i - 1](i > 1 ? S0[i - 1] - .15 : 0, t); c.restore(); c.save(); c.translate(0, H * (1 - u)); SCENES[i](t0, t); c.restore() }
  else { c.save(); SCENES[i](t0, t); c.restore() }
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1700, 'n');
  c.fillStyle = 'rgba(43,34,51,.3)'; c.fillRect(0, 0, W * t / DUR, 6);
  c.restore();
}
export const cues = [];
