// 2026-12-07 FunWithKen (YouTube Short), Type 1 funny knowledge, lane C everyday mystery: why your recorded voice sounds "wrong".
// Family F comic & illustration: styles-pack COMIC ART (cream paper, heavy ink, flat red/blue/yellow, Ben-Day halftone, print misregistration).
// No sound words, no decoration (clean screen); one stamp. Narrator off screen (AI Awaaz V3 Kavya), so no lip-sync.
// Sources (script.json): Scientific American (Hullar): bone conduction enhances lower frequencies, recording removes it;
// The Conversation / PopSci (Bhatt 2021): bone conduction boosts low frequencies, recorded voice thinner; others hear something closer to the recording;
// Hughes & Harrison 2013, Perception (Albright College release via ScienceDaily): 80 people, own voice slipped in unknowingly, rated own voice more attractive than others rated it.
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920;
const PAPER = '#f3e6c8', INK = '#17130f', RED = '#e2402f', BLUE = '#2c63c9', YEL = '#ffcf33', SKIN = '#7a4a2c', HAIR = '#1b1410', HOOD = '#1f9e8f', GREY = '#b9ad94', NIGHT = '#20263a';
let c, WORDS = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; buildCaptions() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const k = 1.6; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2) };
const wt = (w, line, after = 0) => { const x = WORDS.find(o => o.line === line && o.s >= after - .001 && o.w.replace(/[^A-Za-z']/g, '').toLowerCase() === w.toLowerCase()); return x ? x.s : T[line] };
// ---------- comic primitives ----------
function ink(w = 9, col = INK) { c.lineWidth = w; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() }
// misregistered flat fill (colour plate shifted 4,3 px under the ink line)
function plate(path, fill, w = 9, a = 1) { c.save(); c.globalAlpha *= a; c.save(); c.translate(4, 3); path(); c.fillStyle = fill; c.fill(); c.restore(); path(); ink(w); c.restore() }
function halftone(path, col = 'rgba(23,19,15,.22)', step = 20, maxR = 6, dir = [.6, .8], box = [0, 0, W, H]) {
  c.save(); path(); c.clip(); c.fillStyle = col; const [x0, y0, bw, bh] = box;
  for (let y = y0; y < y0 + bh + step; y += step) for (let x = x0 + (((y - y0) / step) % 2 ? step / 2 : 0); x < x0 + bw + step; x += step) {
    const k = clamp(((x - x0) * dir[0] + (y - y0) * dir[1]) / (bw * dir[0] + bh * dir[1])); if (k < .05) continue; c.beginPath(); c.arc(x, y, maxR * k, 0, 7); c.fill() }
  c.restore() }
function paper(t, dark = 0) {
  c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(120,90,40,.07)'; for (let y = 0; y < H; y += 26) for (let x = (y / 26) % 2 ? 13 : 0; x < W; x += 26) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill() }
  if (dark > 0) { c.fillStyle = `rgba(32,38,58,${.92 * dark})`; c.fillRect(0, 0, W, H) }
  const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(80,50,10,.18)'); c.fillStyle = v; c.fillRect(0, 0, W, H) }
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function letter(s, x, y, size, o = {}) { // bold comic lettering, ink outline, misregistered fill
  const a = o.a == null ? 1 : o.a; if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); const z = o.pop ? lerp(.6, 1, ob(a)) : 1; c.translate(x, y); c.rotate((o.rot || 0) * Math.PI / 180); c.scale(z, z);
  c.font = `900 ${size}px Inter, sans-serif`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.lineWidth = size * .2; c.strokeStyle = INK; c.strokeText(s, 0, 0); c.fillStyle = o.col || YEL; c.fillText(s, 3, 2); c.lineWidth = size * .04; c.strokeText(s, 0, 0); c.restore() }
function small(s, x, y, size, col = INK, a = 1, align = 'center') { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.font = `800 ${size}px Inter, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function burst(x, y, r0, r1, n, col, t, a = 1) { // calm radial speed lines (comic emphasis), slow rotation
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(t * .05); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, da = Math.PI / n * .55; c.beginPath(); c.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0); c.lineTo(Math.cos(a0 - da) * r1, Math.sin(a0 - da) * r1); c.lineTo(Math.cos(a0 + da) * r1, Math.sin(a0 + da) * r1); c.closePath(); c.fill() } c.restore() }
function arrow(pts, k, col, w = 16, head = true) { // draw-on thick comic arrow along a polyline (smoothed by quadratic joins)
  if (k <= 0) return; let tot = 0; const Ls = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); Ls.push(d); tot += d }
  const up = tot * clamp(k); const P = [pts[0]]; let acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + Ls[i - 1] <= up) { P.push(pts[i]); acc += Ls[i - 1] } else { const f = (up - acc) / Ls[i - 1]; P.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break } }
  const path = () => { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]) };
  c.save(); path(); ink(w + 12); path(); ink(w, col); c.restore();
  if (head && P.length > 1) { const [x1, y1] = P[P.length - 1], [x0, y0] = P[P.length - 2], an = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x1, y1); c.rotate(an); const hp = () => { c.beginPath(); c.moveTo(26, 0); c.lineTo(-18, -24); c.lineTo(-18, 24); c.closePath() }; plate(hp, col, 7); c.restore() } }
function curve(p0, p1, p2, n = 30) { return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [(1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]] }) }
// ---------- the hero (comic-drawn, new look: dark brown skin, curly top, teal hoodie) ----------
function face(x, y, s, o = {}) {
  const e = o.expr || 'calm'; c.save(); c.translate(x, y); c.scale(s, s);
  // hoodie shoulders
  if (!o.noBody) { const body = () => { c.beginPath(); c.moveTo(-200, 330); c.quadraticCurveTo(-190, 170, -70, 150); c.lineTo(70, 150); c.quadraticCurveTo(190, 170, 200, 330); c.closePath() }; plate(body, o.hood || HOOD); halftone(body, 'rgba(23,19,15,.25)', 16, 5, [.9, .4], [-200, 150, 400, 180]);
    c.beginPath(); c.moveTo(-30, 160); c.lineTo(-36, 250); c.moveTo(30, 160); c.lineTo(36, 250); ink(5) }
  // ears + head
  const earP = (sx) => () => { c.beginPath(); c.ellipse(sx * 128, 10, 26, 36, 0, 0, 7) }; plate(earP(-1), SKIN); plate(earP(1), SKIN);
  const head = () => { c.beginPath(); c.ellipse(0, 0, 130, 160, 0, 0, 7) }; plate(head, SKIN); halftone(head, 'rgba(23,19,15,.2)', 15, 5, [.9, .5], [-130, -160, 260, 320]);
  // curly hair (top bumps)
  const hair = () => { c.beginPath(); c.moveTo(-128, -40); for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI, r = 150; c.arc(Math.cos(a) * 112, Math.sin(a) * 135 - 18, 34, a - 1.3, a + 1.3) } c.lineTo(128, -40); c.quadraticCurveTo(60, -95, 0, -88); c.quadraticCurveTo(-60, -95, -128, -40); c.closePath() }; plate(hair, HAIR, 8);
  // eyes
  const lx = o.look || 0;
  if (e === 'cringe') { c.beginPath(); c.moveTo(-78, -4); c.lineTo(-38, 10); c.lineTo(-78, 24); c.moveTo(78, -4); c.lineTo(38, 10); c.lineTo(78, 24); ink(9) }
  else if (o.shades) { const sh = () => { c.beginPath(); c.roundRect(-100, -18, 88, 50, 18); c.roundRect(12, -18, 88, 50, 18) }; plate(sh, INK, 6); c.beginPath(); c.moveTo(-12, -2); c.lineTo(12, -2); ink(8); c.save(); c.globalAlpha = .55; c.fillStyle = '#fff'; c.fillRect(-84, -8, 24, 8); c.fillRect(28, -8, 24, 8); c.restore() }
  else { const er = e === 'shock' ? 34 : e === 'flat' ? 18 : 26; [-55, 55].forEach(ex => { const ep = () => { c.beginPath(); c.ellipse(ex, 8, 30, e === 'flat' ? 14 : er, 0, 0, 7) }; plate(ep, '#fffaf0', 6); c.fillStyle = INK; c.beginPath(); c.arc(ex + lx * 9, 10 + (e === 'flat' ? 2 : 0), e === 'shock' ? 9 : 12, 0, 7); c.fill() });
    if (e === 'flat') { c.beginPath(); c.moveTo(-88, 0); c.lineTo(-22, 0); c.moveTo(22, 0); c.lineTo(88, 0); ink(8) } }
  // brows
  c.beginPath(); const by = { shock: -62, cringe: -30, flat: -32, smug: -40, puzzled: -50, smile: -46, calm: -44, proud: -48 }[e] ?? -44;
  if (e === 'cringe') { c.moveTo(-92, by - 18); c.lineTo(-32, by); c.moveTo(92, by - 18); c.lineTo(32, by) }
  else if (e === 'smug') { c.moveTo(-92, by - 6); c.lineTo(-30, by + 4); c.moveTo(30, by - 14); c.lineTo(92, by - 2) }
  else if (e === 'puzzled') { c.moveTo(-92, by + 10); c.lineTo(-30, by - 6); c.moveTo(30, by + 8); c.lineTo(92, by + 8) }
  else { c.moveTo(-90, by); c.quadraticCurveTo(-60, by - 12, -30, by); c.moveTo(30, by); c.quadraticCurveTo(60, by - 12, 90, by) } ink(11, HAIR);
  // nose
  c.beginPath(); c.moveTo(4, 30); c.quadraticCurveTo(22, 62, -2, 68); ink(6);
  // mouth
  c.beginPath();
  if (e === 'cringe') { c.moveTo(-58, 105); for (let i = 1; i <= 6; i++) c.lineTo(-58 + i * 19.3, 105 + (i % 2 ? -12 : 12)); ink(8) }
  else if (e === 'shock') { const m = () => { c.beginPath(); c.ellipse(0, 112, 30, 38, 0, 0, 7) }; plate(m, '#5a1a14', 7) }
  else if (e === 'flat') { c.moveTo(-40, 110); c.lineTo(40, 110); ink(8) }
  else if (e === 'smug' || o.shades) { c.moveTo(-44, 102); c.quadraticCurveTo(10, 126, 52, 92); ink(8) }
  else if (e === 'puzzled') { c.moveTo(-34, 112); c.quadraticCurveTo(0, 100, 30, 116); ink(8) }
  else if (e === 'smile' || e === 'proud') { const m = () => { c.beginPath(); c.moveTo(-56, 94); c.quadraticCurveTo(0, 150, 56, 94); c.quadraticCurveTo(0, 112, -56, 94); c.closePath() }; plate(m, '#fffaf0', 7) }
  else { c.moveTo(-36, 104); c.quadraticCurveTo(0, 120, 36, 104); ink(8) }
  if (o.blush) { c.save(); c.globalAlpha = .55 * o.blush; c.fillStyle = RED; [-80, 80].forEach(bx => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(bx - 16 + i * 16, 58 + j * 14, 5, 0, 7); c.fill() } }); c.restore() }
  if (o.sweat) { const sw = () => { c.beginPath(); c.moveTo(118, -70); c.quadraticCurveTo(140, -30, 118, -22); c.quadraticCurveTo(98, -30, 118, -70) }; plate(sw, '#9fd3ff', 5, o.sweat) }
  if (o.phones) { c.beginPath(); c.arc(0, -10, 150, Math.PI * 1.05, Math.PI * 1.95); ink(22); ink(12, RED);[-1, 1].forEach(sx => plate(() => { c.beginPath(); c.roundRect(sx * 150 - 26, -40, 52, 96, 20) }, RED, 8)) }
  if (o.hands) { [-1, 1].forEach(sx => plate(() => { c.beginPath(); c.ellipse(sx * 150, 80, 46, 60, sx * .3, 0, 7) }, SKIN, 8)) }
  c.restore() }
function listener(x, y, s, skin, hair, top, expr = 'calm', a = 1) { // small side character (other people who hear you)
  if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.translate(x, y + (1 - ob(a)) * 60); c.scale(s, s);
  const b = () => { c.beginPath(); c.moveTo(-110, 190); c.quadraticCurveTo(-100, 95, 0, 90); c.quadraticCurveTo(100, 95, 110, 190); c.closePath() }; plate(b, top, 8);
  const h = () => { c.beginPath(); c.ellipse(0, 0, 72, 86, 0, 0, 7) }; plate(h, skin, 8); halftone(h, 'rgba(23,19,15,.18)', 12, 4, [.9, .5], [-72, -86, 144, 172]);
  const hr = () => { c.beginPath(); c.ellipse(0, -46, 76, 46, 0, Math.PI, 0); c.lineTo(76, -30); c.quadraticCurveTo(0, -66, -76, -30); c.closePath() }; plate(hr, hair, 7);
  c.fillStyle = INK;[-26, 26].forEach(ex => { c.beginPath(); c.arc(ex, 4, 7, 0, 7); c.fill() });
  c.beginPath(); if (expr === 'smile') { c.moveTo(-26, 40); c.quadraticCurveTo(0, 62, 26, 40) } else { c.moveTo(-20, 44); c.lineTo(20, 44) } ink(6); c.restore() }
// ---------- objects ----------
function phone(x, y, s, t, amp = 1, rot = 0, thin = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  plate(() => { c.beginPath(); c.roundRect(-95, -180, 190, 360, 30) }, INK, 8);
  const scr = () => { c.beginPath(); c.roundRect(-78, -150, 156, 300, 16) }; plate(scr, '#cfe3ff', 4); halftone(scr, 'rgba(44,99,201,.25)', 14, 5, [.3, .9], [-78, -150, 156, 300]);
  for (let i = 0; i < 9; i++) { const hgt = thin ? 6 + 5 * Math.abs(Math.sin(t * 13 + i * 2.1)) : (22 + 60 * Math.abs(Math.sin(t * 7 + i * 1.7))) * amp + 8; c.fillStyle = thin ? '#4a5a78' : BLUE; c.beginPath(); c.roundRect(-64 + i * 15, -10 - hgt / 2, 9, hgt, 4); c.fill() }
  plate(() => { c.beginPath(); c.moveTo(-14, 92); c.lineTo(18, 110); c.lineTo(-14, 128); c.closePath() }, RED, 5);
  c.restore() }
function waves(x, y, dir, n, t, col = BLUE, a = 1, r0 = 40, sp = 46) { // sound arcs
  c.save(); c.globalAlpha *= a; for (let i = 0; i < n; i++) { const r = r0 + ((t * 70 + i * sp) % (sp * n)); c.globalAlpha = a * (1 - r / (r0 + sp * n)); c.beginPath(); c.arc(x, y, r, dir - .7, dir + .7); ink(10, col) } c.restore() }
function mic(x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  plate(() => { c.beginPath(); c.roundRect(-26, 120, 52, 300, 18) }, INK, 8);
  const hd = () => { c.beginPath(); c.roundRect(-110, -170, 220, 300, 110) }; plate(hd, '#d9d9d9', 10); halftone(hd, 'rgba(23,19,15,.35)', 18, 6, [.9, .4], [-110, -170, 220, 300]);
  c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(-100, -20 + i * 34); c.lineTo(100, -20 + i * 34) } c.save(); hd(); c.clip(); c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(-110, -20 + i * 34); c.lineTo(110, -20 + i * 34); c.moveTo(i * 34, -170); c.lineTo(i * 34, 130) } ink(4, 'rgba(23,19,15,.5)'); c.restore();
  plate(() => { c.beginPath(); c.roundRect(-120, 110, 240, 34, 12) }, RED, 8); c.restore() }
function eq(x, y, w, h, vals, a = 1) { // bass..treble bars
  c.save(); c.globalAlpha *= clamp(a); const n = vals.length, bw = w / n * .62;
  vals.forEach((v, i) => { const hh = Math.max(10, v * h), bx = x + i * w / n + (w / n - bw) / 2; plate(() => { c.beginPath(); c.roundRect(bx, y - hh, bw, hh, 10) }, i < 3 ? RED : i < 5 ? YEL : BLUE, 7) });
  c.beginPath(); c.moveTo(x - 10, y + 6); c.lineTo(x + w + 10, y + 6); ink(8); c.restore() }
// side-profile head (facing right) with cross-section skull, cochlea and voice box
function profile(x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const head = () => { c.beginPath(); c.moveTo(-40, 330); c.lineTo(-30, 210); c.bezierCurveTo(-170, 190, -220, 40, -200, -60); c.bezierCurveTo(-180, -220, 40, -260, 140, -150); c.bezierCurveTo(175, -110, 170, -60, 168, -30);
    c.lineTo(212, 40); c.lineTo(172, 52); c.lineTo(178, 86); c.lineTo(190, 104); c.lineTo(176, 116); c.lineTo(180, 140); c.bezierCurveTo(178, 186, 120, 196, 80, 190); c.lineTo(70, 330); c.closePath() };
  plate(head, o.skin || SKIN, 10); halftone(head, 'rgba(23,19,15,.2)', 16, 5, [-.7, .7], [-220, -260, 440, 590]);
  const hr = () => { c.beginPath(); c.moveTo(-205, -20); c.bezierCurveTo(-230, -170, -60, -290, 110, -190); c.bezierCurveTo(140, -170, 150, -150, 150, -130); c.bezierCurveTo(60, -170, -60, -170, -120, -60); c.bezierCurveTo(-140, -30, -170, -10, -205, -20); c.closePath() }; plate(hr, HAIR, 8);
  if (o.skull > 0) { c.save(); c.globalAlpha *= o.skull; const sk = () => { c.beginPath(); c.moveTo(-150, 120); c.bezierCurveTo(-200, 0, -170, -170, 0, -190); c.bezierCurveTo(110, -190, 150, -100, 140, -20); c.lineTo(150, 60); c.lineTo(120, 150); c.lineTo(40, 165); c.lineTo(-10, 120); c.closePath() }; plate(sk, '#efe3c6', 9, .92); halftone(sk, 'rgba(23,19,15,.25)', 14, 4, [.5, .8], [-200, -190, 350, 360]); c.restore() }
  plate(() => { c.beginPath(); c.ellipse(-60, 20, 30, 44, 0, 0, 7) }, o.skin || SKIN, 8); // ear
  if (o.cochlea > 0) { c.save(); c.globalAlpha *= o.cochlea; c.beginPath(); for (let i = 0; i < 40; i++) { const a = i * .42, r = 4 + i * .55; i ? c.lineTo(-20 + Math.cos(a) * r, 22 + Math.sin(a) * r) : c.moveTo(-20, 22) } ink(7, RED); c.restore() }
  c.fillStyle = INK; c.beginPath(); c.arc(110, -40, 10, 0, 7); c.fill(); c.beginPath(); c.moveTo(80, -74); c.lineTo(132, -70); ink(8, HAIR);
  c.beginPath(); c.moveTo(150, 92); c.lineTo(178, 94); ink(6);
  if (o.box > 0) { c.save(); c.globalAlpha *= o.box; plate(() => { c.beginPath(); c.ellipse(36, 250, 26, 18, 0, 0, 7) }, RED, 6); c.restore() }
  c.restore() }
// ---------- scenes ----------
const PROFILE = [430, 900, 1.25];
function P(px, py, [x, y, s] = PROFILE) { return [x + px * s, y + py * s] }
function s1(t) { // hook: you cringe at your recorded voice; everyone hears THAT voice
  paper(t); const everyone = wt('EXACTLY', 0) - .35, z = 1.0 + .012 * t;
  c.save(); cam(540, 900, z);
  burst(620, 760, 200, 900, 22, 'rgba(255,207,51,.55)', t);
  face(640, 760, 1.45, { expr: 'cringe', sweat: pr(t, .6, 1), look: -1 });
  phone(250, 1130, 1.15, t, 1, -.18);
  waves(330, 1030, -.75, 3, t, BLUE, .9);
  const pop = (k) => pr(t, everyone + k * .14, everyone + k * .14 + .35);
  listener(150, 1430, .95, '#e0a77a', '#6b3b1d', RED, 'calm', pop(0)); listener(540, 1450, .95, '#b97a4c', '#151010', BLUE, 'calm', pop(1)); listener(925, 1430, .95, '#f2c9a5', '#d9a441', YEL, 'calm', pop(2));
  c.restore();
  letter('THE VOICE YOU HATE', 540, 250, 92, { a: 1, rot: -3 });
}
function s2(t0, t) { // shock: who's been talking in my head?
  const lt = t - t0, sh = lt < .6 ? Math.sin(lt * 50) * 4 * (1 - lt / .6) : 0; paper(t);
  c.save(); c.translate(sh, 0); cam(540, 920, 1.0 + .02 * lt);
  burst(540, 900, 260, 1200, 26, 'rgba(226,64,47,.45)', t);
  face(540, 960, 2.0, { expr: 'shock', hands: 1 });
  const b = pr(t, wt('Then', 1) - .1, wt('Then', 1) + .3);
  if (b > 0) { c.save(); c.globalAlpha = b; [[770, 600, 16], [810, 540, 24]].forEach(([x, y, r]) => plate(() => { c.beginPath(); c.arc(x, y, r, 0, 7) }, '#fffaf0', 6));
    plate(() => { c.beginPath(); c.ellipse(830, 400, 170, 120, 0, 0, 7) }, '#fffaf0', 9); face(830, 410, .42, { expr: 'smug', noBody: 1, shades: 1 }); letter('?', 960, 330, 90, { col: RED, a: b }); c.restore() }
  c.restore() }
function s3(t0, t) { // two roads: air + skull
  const lt = t - t0; paper(t); c.save(); cam(520, 900, 1.0 + .015 * lt);
  const two = wt('TWO', 2) - .1, air = wt('air', 2) - .15, sk = wt('SKULL', 2) - .2;
  profile(...PROFILE, { skull: pr(t, air + .1, air + .6), cochlea: pr(t, two + .6, two + 1.0), box: pr(t, air, air + .3) });
  const mouth = P(190, 112), earp = P(-60, 20);
  arrow([mouth, ...curve(P(330, 120), P(390, -150), P(110, -140), 24), P(-40, -10)], pr(t, two + .25, two + 1.1), BLUE);
  arrow([P(36, 250), P(60, 170), P(10, 90), P(-30, 34)], pr(t, air + .25, air + .9), RED, 14);
  small('AIR', P(330, -170)[0], P(330, -170)[1], 60, BLUE, pr(t, two + .4, two + .7)); small('BONE', P(-190, 270)[0], P(-190, 270)[1], 60, RED, pr(t, air + .4, air + .7));
  c.restore() }
function s4(t0, t) { // skull boosts the bass -> movie-trailer you
  const lt = t - t0, boost = wt('BOOSTS', 3) - .15, so = wt('So', 3) - .1, mv = wt('MOVIE', 3) - .2; paper(t);
  if (t < so + .3) { const u = sm(pr(t, boost, boost + .5)); const v = [.25, .3, .28, .3, .32, .3, .28, .26].map((b, i) => i < 3 ? lerp(b, [.95, .82, .7][i], ob(u)) : b + .02 * Math.sin(t * 6 + i));
    c.save(); cam(540, 900, 1 + .02 * lt); const sk = () => { c.beginPath(); c.ellipse(540, 520, 160, 150, 0, 0, 7) }; profile(540, 560, .55, { skull: 1, cochlea: 1 });
    eq(180, 1320, 720, 520, v); small('BASS', 290, 1390, 48, RED, 1); small('TREBLE', 790, 1390, 48, BLUE, 1); letter('+ BASS', 300, 700, 80, { a: u, pop: 1, col: RED, rot: -6 }); c.restore() }
  const k = pr(t, so, so + .35); if (k > 0) { c.save(); c.translate(0, (1 - oc(k)) * H); c.fillStyle = NIGHT; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = .35 + .1 * Math.sin(t * 2);[-1, 1].forEach(sx => { c.fillStyle = YEL; c.beginPath(); c.moveTo(540 + sx * 520, -40); c.lineTo(540 + sx * 60, 1500); c.lineTo(540 + sx * 300, 1500); c.closePath(); c.fill() }); c.restore();
    c.save(); cam(540, 950, 1 + .03 * (t - so)); face(540, 1000, 1.7, { shades: 1, hood: HOOD }); c.restore();
    letter('IN YOUR HEAD', 540, 300, 84, { a: pr(t, so + .2, so + .5), col: YEL }); letter('BLOCKBUSTER VOICE', 540, 420, 62, { a: pr(t, mv, mv + .3), col: '#fffaf0', pop: 1 }); c.restore() }
}
function s5(t0, t) { // mic hears only air: no skull, no bass, just THAT
  const lt = t - t0, ns = wt('skull', 4, T[4] + 1) - .15, nb = wt('bass', 4) - .25, just = wt('Just', 4) - .2, that = wt('THAT', 4) - .15; paper(t);
  if (t < just + .32) { c.save(); cam(540, 900, 1 + .012 * lt);
    profile(260, 900, .62, { skull: 1 - pr(t, ns, ns + .4) * .7, cochlea: 1 });
    mic(820, 860, .95);
    const mo = [260 + 190 * .62, 900 + 112 * .62]; arrow([mo, [560, 830], [690, 840]], pr(lt, .2, 1.0), BLUE);
    waves(700, 840, 0, 3, t, BLUE, .8, 20, 30);
    const xa = pr(t, ns, ns + .3); if (xa > 0) { c.save(); c.globalAlpha = xa; c.translate(250, 860); c.beginPath(); c.moveTo(-60, -60); c.lineTo(60, 60); c.moveTo(60, -60); c.lineTo(-60, 60); ink(26); ink(14, RED); c.restore(); small('NO SKULL', 260, 640, 52, RED, xa) }
    const u = sm(pr(t, nb, nb + .5)); eq(300, 1420, 480, 260, [.9, .8, .7, .32, .3, .28, .26, .24].map((b, i) => i < 3 ? lerp(b, .08, u) : b)); small('NO BASS', 540, 1500, 48, RED, pr(t, nb, nb + .3));
    c.restore() }
  const k = pr(t, just, just + .3); if (k > 0) { c.save(); c.translate(0, (1 - oc(k)) * H); paper(t); c.fillStyle = INK; c.fillRect(0, -14, W, 14); c.save(); cam(540, 900, 1.04 + .02 * (t - just));
    face(540, 640, 1.15, { expr: 'flat' }); phone(540, 1180, 1.25, t, 1, 0, 1); c.restore();
    X.stamp('THIN.', 820, 1010, { u: pr(t, that, that + .5), color: 'coral', size: 70, rot: -10 }); c.restore() }
}
const TILE_SK = [['#e0a77a', '#6b3b1d'], ['#f2c9a5', '#d9a441'], ['#b97a4c', '#151010'], ['#8a5a3a', '#2b1d14'], [SKIN, HAIR], ['#f0c3a0', '#8b2f1c'], ['#c98d62', '#3b2a1e'], ['#e8b48c', '#151010'], ['#9c6640', '#5a3a24']];
function tile(x, y, i, a, hl, t) {
  if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.translate(x, y); const z = lerp(.5, 1, ob(a)); c.scale(z, z);
  plate(() => { c.beginPath(); c.roundRect(-130, -110, 260, 220, 18) }, hl ? YEL : '#fffaf0', 8);
  if (hl) face(-62, -6, .3, { expr: 'smug', noBody: 1 }); else listener(-62, -18, .52, TILE_SK[i][0], TILE_SK[i][1], GREY, 'calm');
  for (let k = 0; k < 6; k++) { const h = 16 + 40 * Math.abs(Math.sin(t * 5 + k * 1.3 + i)); c.fillStyle = hl ? RED : BLUE; c.beginPath(); c.roundRect(10 + k * 18, -h / 2, 10, h, 4); c.fill() }
  c.restore() }
function s6(t0, t) { // the twist: own voice secretly slipped into strangers' recordings
  const lt = t - t0, sci = wt('Scientists', 5) - .15, own = wt('OWN', 5) - .15, str = wt('strangers', 5) - .15;
  paper(t, 1 - pr(t, sci - .1, sci + .3));
  c.save(); c.globalAlpha = 1 - pr(t, sci - .1, sci + .2); face(540, 900, 1.5, { expr: 'smug', look: 1 }); letter('THE TWIST', 540, 380, 96, { a: pr(lt, 0, .3), pop: 1, col: YEL, rot: -4 }); c.restore();
  if (t > sci - .1) { c.save(); cam(540, 900, 1 + .015 * (t - sci));
    const order = [0, 1, 2, 3, 5, 6, 7, 8]; order.forEach((i, j) => { const gx = 220 + (i % 3) * 320, gy = 560 + Math.floor(i / 3) * 290; tile(gx, gy + Math.sin(t * 2 + i) * 4, i, pr(t, sci + j * .1, sci + j * .1 + .35), 0, t) });
    const ha = pr(t, own, own + .4); tile(540, 850 + (1 - oc(ha)) * 600, 4, ha, 1, t);
    small('ALBRIGHT COLLEGE · PERCEPTION JOURNAL, 2013', 540, 1330, 30, 'rgba(23,19,15,.6)', pr(t, str, str + .4)); c.restore() }
}
function s7(t0, t) { // most didn't recognise; rated own voice more attractive
  const lt = t - t0, rated = wt('rated', 6) - .2, attr = wt('attractive', 6) - .25; paper(t);
  c.save(); cam(540, 900, 1 + .012 * lt);
  const up = sm(pr(t, rated - .2, rated + .3)); face(540, lerp(860, 560, up), lerp(1.4, .95, up), { expr: t < attr ? 'puzzled' : 'proud', phones: 1, blush: pr(t, attr, attr + .4) });
  letter('?', 790, lerp(560, 330, up), 120, { a: pr(lt, .3, .7) * (1 - pr(t, attr - .2, attr + .1)), col: RED, rot: 8 });
  const bA = pr(t, rated, rated + .3); if (bA > 0) { const x0 = 160, wmax = 760;
    small('OTHERS RATED IT', x0, 1060, 44, INK, bA, 'left'); plate(() => { c.beginPath(); c.roundRect(x0, 1095, Math.max(20, wmax * .52 * oc(pr(t, rated + .1, rated + .9))), 80, 14) }, BLUE, 8, bA);
    small('THEY RATED THEMSELVES', x0, 1250, 44, INK, pr(t, attr - .2, attr + .1), 'left'); const w2 = wmax * .86 * ob(pr(t, attr, attr + .8)); if (t > attr) plate(() => { c.beginPath(); c.roundRect(x0, 1285, Math.max(20, w2), 80, 14) }, YEL, 8);
    small('80 people · own voice hidden among strangers · bars not to scale', 540, 1430, 24, 'rgba(23,19,15,.6)', bA) }
  c.restore() }
function s8(t0, t) { // payoff: you just never heard it from the outside
  const lt = t - t0, out = wt("You've", 7) - .15, k = sm(pr(t, out, out + 1.6)); paper(t);
  c.save(); cam(540, lerp(840, 960, k), lerp(1.12, .86, k));
  burst(540, 820, 220, 1100, 22, 'rgba(255,207,51,.4)', t, k);
  face(540, 820, 1.35, { expr: 'smile', look: 0 });
  const mouth = [540, 820 + 112 * 1.35];
  [[-1, 150, 1500, '#e0a77a', '#6b3b1d', RED], [0, 540, 1580, '#b97a4c', '#151010', BLUE], [1, 930, 1500, '#f2c9a5', '#d9a441', YEL]].forEach(([d, x, y, sk, hr, top], j) => {
    listener(x, y, .95, sk, hr, top, 'smile', pr(t, out + .2 + j * .15, out + .6 + j * .15)); });
  waves(mouth[0], mouth[1] + 40, Math.PI / 2, 4, t, BLUE, k, 60, 70); waves(mouth[0] - 60, mouth[1], Math.PI * .8, 3, t, BLUE, k, 60, 70); waves(mouth[0] + 60, mouth[1], Math.PI * .2, 3, t, BLUE, k, 60, 70);
  c.restore();
  letter('THE OUTSIDE YOU', 540, 250, 88, { a: pr(t, wt('OUTSIDE', 7) - .2, wt('OUTSIDE', 7) + .2), pop: 1, rot: -3 });
}
// ---------- captions ----------
let G = [];
const KEYS = [/^(HATE|EXACTLY)/, /^WHAT/, /^(TWO|SKULL)/, /^(BOOSTS|MOVIE)/, /^THAT/, /^(OWN|secretly)/, /^(OWN|attractive)/, /^OUTSIDE/];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((L[G[i].line].end || G[i].e) + .25, nx ? nx.s : DUR) }
}
const SCENES = [(t0, t) => s1(t), s2, s3, s4, s5, s6, s7, s8];
const ST = () => T.map((x, k) => k === 3 ? wt('It', 3) - .1 : x);
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const S0 = ST(); let i = 0; for (let k = 1; k < SCENES.length; k++) if (t >= S0[k] - .18) i = k;
  const t0 = i ? S0[i] - .18 : 0, u = i ? oc(pr(t, t0, t0 + .32)) : 1;
  if (u < 1) { c.save(); c.translate(-W * u, 0); SCENES[i - 1](i > 1 ? S0[i - 1] - .18 : 0, t); c.restore(); c.save(); c.translate(W * (1 - u), 0); SCENES[i](t0, t); c.restore();
    c.fillStyle = INK; c.fillRect(W * (1 - u) - 14, 0, 14, H) } // comic panel gutter on the slide
  else { c.save(); SCENES[i](t0, t); c.restore() }
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1700, 'n');
  c.fillStyle = 'rgba(23,19,15,.35)'; c.fillRect(0, 0, W * t / DUR, 6);
  c.restore();
}
export const cues = [];
