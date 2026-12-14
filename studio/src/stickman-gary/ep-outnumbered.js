// 2026-12-14 FunWithKen (YouTube Short), Type 3 mild dark comedy with real facts (+ warm twist): "For every person alive, about 14 are dead".
// Family D toy & retro: styles-pack TOY BRICK look, drawn in 2D canvas (glossy plastic bricks with studs, stop-motion on twos, snap-together assembly).
// Toy figures are our own blocky design (square head with a stud, hinge arms, block legs), NOT a trademarked minifigure, no logos. Not the stickman engine, not looks.js.
// Sources (episodes/2026-12-14-outnumbered/script.json): PRB, Kaneda & Haub, "How Many People Have Ever Lived on Earth?" (2022 estimate: ~117 billion ever born since ~190,000 BCE;
// those alive in 2022 = 6.8% / "nearly 7%"; life expectancy at birth "probably averaged only about 10 years for most of human history"). 14:1 = (117 - 8) / 8, derived and labelled approx.
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end), PH = L.map(l => l.ph), SP = L.map(l => l.sp);
const W = 1080, H = 1920;
let main, c, town, plate, field, scratch, sc, WORDS = [], G = [];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const s = 1.7; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2) };
function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const step2 = (t) => Math.floor(t * 12) / 12;   // stop-motion: character poses update on twos (12 fps)
function wt(word, line, after = -1) { const w = WORDS.find(w => w.line === line && w.s > after && w.w.replace(/[^\w']/g, '').toLowerCase().startsWith(word.toLowerCase())); return w ? w.s : T[line] }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; const f = (v) => Math.round(clamp(k > 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)); return `rgb(${f(r)},${f(g)},${f(b)})` }
// ---------------- brick primitives ----------------
function stud(x, y, r, col, a = 1) {   // short cylinder seen from slightly above
  c.save(); c.globalAlpha *= a; c.fillStyle = shade(col, -.25); c.beginPath(); c.ellipse(x, y + r * .35, r, r * .45, 0, 0, 7); c.fill(); c.fillRect(x - r, y, r * 2, r * .35);
  c.fillStyle = shade(col, .12); c.beginPath(); c.ellipse(x, y, r, r * .45, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x - r * .35, y - r * .1, r * .32, r * .14, -.3, 0, 7); c.fill(); c.restore() }
function brick(x, y, w, h, col, studs = 0, o = {}) {   // x,y = top-left of the front face; glossy plastic with a lit top lip and a seam
  c.save(); if (o.a != null) c.globalAlpha *= o.a; const d = Math.min(16, h * .22);
  c.fillStyle = shade(col, .22); c.beginPath(); c.moveTo(x, y); c.lineTo(x + d, y - d); c.lineTo(x + w + d, y - d); c.lineTo(x + w, y); c.fill();       // top
  c.fillStyle = shade(col, -.32); c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + d, y - d); c.lineTo(x + w + d, y + h - d); c.lineTo(x + w, y + h); c.fill(); // side
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, shade(col, .08)); g.addColorStop(1, shade(col, -.12)); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 6, y + 5, w - 12, Math.max(3, h * .08));          // gloss
  c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, w - 2, h - 2);              // seam
  if (studs) { const sp = w / studs; for (let i = 0; i < studs; i++) stud(x + sp * (i + .5) + d * .5, y - d * .5 - 6, Math.min(sp * .3, 22), col) }
  c.restore() }
// ---------------- toy figure (own design) ----------------
// x = centre, y = feet. o: skin, hair, torso, legs, arms {l:[dx,dy], r:[dx,dy]} hand targets relative to shoulders, eyes, mouth, talk, hop, ghost, phone, hat
const POSE = { down: [[-18, 118], [18, 118]], up: [[-70, -105], [70, -105]], head: [[-12, -112], [12, -112]], wave: [[-18, 118], [60, -100]], point: [[-18, 118], [120, 10]],
  shh: [[-18, 118], [-58, -48]], shoulder: [[-18, 118], [132, -36]], phone: [[40, 40], [120, 10]], hold: [[40, 40], [18, 118]], back: [[-90, 40], [90, 40]] };
function fig(x, y, s, o = {}) {
  const skin = o.skin || '#8a5a3c', torso = o.torso || '#e8742c', legs = o.legs || '#27406e', hair = o.hair || '#1aa39a';
  c.save(); c.translate(x, y - (o.hop || 0)); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.lean || 0);
  // legs (block legs, a tiny gap) and hips
  const lg = (dx, k) => { c.save(); c.translate(dx, -118); c.rotate(k); brickR(-31, 0, 58, 118, legs, 8); brickR(-33, 96, 64, 22, shade(legs, -.3), 6); c.restore() };
  const st = o.stride || 0; lg(-34, st); lg(34, -st);
  brickR(-70, -142, 140, 30, shade(legs, -.1), 8);
  // arms behind? (shoulder at +-70,-290). Draw back arm first when pointing across
  const A = POSE[o.arms || 'down'], wv = o.arms === 'wave' ? Math.sin((o.t || 0) * 9) * 22 : 0;
  const arm = (sx, [hx, hy], k) => { const ex = sx + hx * (sx < 0 && k === 0 ? 1 : 1) + (k ? wv : 0), ey = -290 + hy; c.save(); c.lineCap = 'round'; c.strokeStyle = shade(torso, -.38); c.lineWidth = 42; c.beginPath(); c.moveTo(sx, -282); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = torso; c.lineWidth = 34; c.beginPath(); c.moveTo(sx, -284); c.lineTo(ex, ey - 2); c.stroke();
    c.fillStyle = skin; c.beginPath(); c.arc(ex, ey, 21, 0, 7); c.fill(); c.fillStyle = shade(skin, -.3); c.beginPath(); c.arc(ex, ey, 9, 0, 7); c.fill(); c.restore(); return [ex, ey] };
  // torso: tapered block with a chest stripe
  c.save(); const tg = c.createLinearGradient(-75, 0, 75, 0); tg.addColorStop(0, shade(torso, -.12)); tg.addColorStop(.45, shade(torso, .1)); tg.addColorStop(1, shade(torso, -.2)); c.fillStyle = tg;
  c.beginPath(); c.moveTo(-58, -300); c.lineTo(58, -300); c.lineTo(74, -140); c.lineTo(-74, -140); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = o.stripe || 'rgba(255,255,255,.8)'; c.fillRect(-64, -230, 128, 16); c.restore();
  const hands = [arm(-66, A[0], 0), arm(66, A[1], 1)];
  if (o.phone) { const [hx, hy] = hands[0]; c.save(); c.translate(hx + 6, hy - 30); c.rotate(-.12); brickR(-26, -44, 52, 88, '#22252e', 8); c.fillStyle = o.phoneLit ? '#9fd8ff' : '#3a4a66'; c.fillRect(-19, -36, 38, 66); c.restore() }
  // neck + head (square head with rounded corners and a top stud)
  c.fillStyle = shade(skin, -.2); c.fillRect(-24, -318, 48, 22);
  c.save(); const hg = c.createLinearGradient(-60, 0, 60, 0); hg.addColorStop(0, shade(skin, -.1)); hg.addColorStop(.4, shade(skin, .12)); hg.addColorStop(1, shade(skin, -.18)); c.fillStyle = hg; c.beginPath(); c.roundRect(-60, -428, 120, 112, 26); c.fill(); c.restore();
  if (!o.hat) stud(0, -432, 24, skin);
  // hair piece: slanted cap brick
  if (o.hairStyle !== 'bald') { c.save(); c.fillStyle = hair; c.beginPath(); c.moveTo(-66, -380); c.lineTo(-66, -430); c.quadraticCurveTo(-60, -462, -10, -462); c.lineTo(56, -458); c.quadraticCurveTo(70, -452, 68, -420); c.lineTo(38, -414); c.lineTo(20, -428); c.lineTo(-40, -420); c.lineTo(-52, -380); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-20, -448, 30, 7, -.05, 0, 7); c.fill(); c.restore() }
  if (o.hat) { brickR(-72, -452, 144, 22, o.hat, 10); brickR(-48, -510, 96, 62, o.hat, 10); stud(0, -514, 22, o.hat) }
  // face
  const ey = o.eyes || 'n', blink = ((o.t || 0) % 3.3) > 3.18; c.fillStyle = '#1c1a1f';
  if (ey === 'wide') { [-24, 24].forEach(ex => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, -378, 15, 18, 0, 0, 7); c.fill(); c.fillStyle = '#1c1a1f'; c.beginPath(); c.arc(ex, -376, 7, 0, 7); c.fill() }) }
  else if (ey === 'closed' || blink) { c.strokeStyle = '#1c1a1f'; c.lineWidth = 6; c.lineCap = 'round'; [-24, 24].forEach(ex => { c.beginPath(); c.arc(ex, -380, 10, .2, Math.PI - .2); c.stroke() }) }
  else [-24, 24].forEach(ex => { c.beginPath(); c.ellipse(ex, -378, 8, 10, 0, 0, 7); c.fill() });
  const br = o.brows || 0; c.strokeStyle = '#1c1a1f'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-36, -404 - br * 6); c.lineTo(-12, -400 - br * 2 + (o.angry ? 6 : 0)); c.moveTo(12, -400 - br * 2 + (o.angry ? 6 : 0)); c.lineTo(36, -404 - br * 6); c.stroke();
  if (o.mustache) { c.fillStyle = '#e9eef7'; c.beginPath(); c.ellipse(-16, -350, 20, 8, .2, 0, 7); c.ellipse(16, -350, 20, 8, -.2, 0, 7); c.fill() }
  const m = o.mouth || 'smile', tk = o.talk || 0; c.lineWidth = 6;
  if (tk > .05) { c.fillStyle = '#3b1620'; c.beginPath(); c.ellipse(0, -342, 14 + 4 * tk, 4 + 13 * tk, 0, 0, 7); c.fill() }
  else if (m === 'smile') { c.beginPath(); c.arc(0, -352, 20, .3, Math.PI - .3); c.stroke() }
  else if (m === 'grin') { c.fillStyle = '#3b1620'; c.beginPath(); c.arc(0, -350, 22, 0, Math.PI); c.fill(); c.fillStyle = '#fff'; c.fillRect(-16, -350, 32, 6) }
  else if (m === 'o') { c.fillStyle = '#3b1620'; c.beginPath(); c.ellipse(0, -340, 11, 15, 0, 0, 7); c.fill() }
  else if (m === 'frown') { c.beginPath(); c.arc(0, -326, 18, Math.PI + .5, Math.PI * 2 - .5); c.stroke() }
  else { c.beginPath(); c.moveTo(-14, -342); c.lineTo(14, -342); c.stroke() }
  c.restore() }
function brickR(x, y, w, h, col, r = 8) { c.save(); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, shade(col, .1)); g.addColorStop(1, shade(col, -.15)); c.fillStyle = g; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2.5; c.stroke(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 6, y + 4, w - 12, Math.max(2, h * .07)); c.restore() }
// ghosts: drawn opaque into a scratch canvas, then composited translucent with a soft glow (no overlapping seams)
const GHOST = { skin: '#dfe8ff', torso: '#c8d6f6', legs: '#b5c4ea', hair: '#eef3ff', stripe: 'rgba(255,255,255,.6)' };
function ghosts(list, a, glow = 26) {
  if (a <= 0) return; const prev = c; c = sc; c.setTransform(prev.getTransform()); c.clearRect(-5000, -5000, 20000, 20000);
  list.forEach(g => fig(g.x, g.y, g.s, { ...GHOST, ...g.o })); c = prev;
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha = a; c.shadowColor = 'rgba(170,200,255,.9)'; c.shadowBlur = glow; c.drawImage(scratch, 0, 0); c.restore() }
// ---------------- worlds ----------------
const YOU = { skin: '#7a4a2e', torso: '#e8742c', legs: '#263f73', hair: '#14a397', stripe: '#f6efdf' };
const GRANDPA = { hairStyle: 'bald', hat: '#c8d6f6', mustache: true };
function buildTown() {
  town = document.createElement('canvas'); town.width = W; town.height = H; const prev = c; c = town.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 1250); g.addColorStop(0, '#2b2459'); g.addColorStop(.55, '#7a4a7e'); g.addColorStop(1, '#f2a46a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,240,210,.9)'; c.beginPath(); c.arc(790, 520, 92, 0, 7); c.fill(); c.fillStyle = 'rgba(255,220,170,.18)'; c.beginPath(); c.arc(790, 520, 160, 0, 7); c.fill();
  const R = rng(5); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.3 + R() * .5})`; c.fillRect(R() * W, R() * 420, 3, 3) }
  // brick skyline: stacked bricks with lit tile windows
  const cols = ['#3d5a8a', '#8a3d4f', '#4b6b49', '#6c4f8a', '#2f6f7a', '#8a6a3d'];
  let x = -40; let k = 0; while (x < W + 40) { const w = 120 + R() * 110, hb = 6 + Math.floor(R() * 9), col = cols[k++ % cols.length];
    for (let j = 0; j < hb; j++) { const y = 1230 - (j + 1) * 52; brick(x, y, w, 52, col, j === hb - 1 ? Math.round(w / 40) : 0) ; if (j > 0 && j < hb - 1) for (let q = 0; q < Math.floor(w / 46); q++) if (R() > .45) { c.fillStyle = R() > .3 ? 'rgba(255,214,120,.9)' : 'rgba(30,30,60,.6)'; c.fillRect(x + 14 + q * 46, y + 14, 24, 24) } }
    x += w + 8 }
  // baseplate ground with stud rows (pseudo perspective)
  const gg = c.createLinearGradient(0, 1230, 0, H); gg.addColorStop(0, '#3f8a4a'); gg.addColorStop(1, '#2c6b37'); c.fillStyle = gg; c.fillRect(0, 1230, W, H - 1230);
  for (let r = 0; r < 18; r++) { const y = 1250 + r * r * 2.2 + r * 18, sp = 40 + r * 5, rr = 6 + r * 1.2; for (let xx = (r % 2) * sp / 2 - sp; xx < W + sp; xx += sp) stud(xx, y, rr, '#3f8a4a', .9) }
  c.fillStyle = 'rgba(20,10,40,.18)'; c.fillRect(0, 1230, W, 8);
  c = prev }
function buildPlate() {   // dark toy baseplate board for the explainer beats (clean: one idea per screen)
  plate = document.createElement('canvas'); plate.width = W; plate.height = H; const prev = c; c = plate.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2550'); g.addColorStop(1, '#0f1530'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let y = 40; y < H; y += 72) for (let x = 36; x < W; x += 72) { c.globalAlpha = .16; stud(x, y, 18, '#3a4c96'); c.globalAlpha = 1 }
  const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .85); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  c = prev }
function buildField() {   // 117 billion tries: a huge field of faint ghost studs (illustration, not to scale)
  field = document.createElement('canvas'); field.width = W * 2; field.height = H * 2; const f = field.getContext('2d'); const R = rng(9);
  f.fillStyle = '#0d1229'; f.fillRect(0, 0, W * 2, H * 2);
  for (let y = 10; y < H * 2; y += 22) for (let x = 10 + (y / 22 % 2) * 11; x < W * 2; x += 22) { f.fillStyle = `rgba(190,210,255,${.25 + R() * .35})`; f.beginPath(); f.arc(x, y, 7.5, 0, 7); f.fill() } }
export function init(cx, words) {
  main = cx; X.bindExplain(main); WORDS = words || [];
  scratch = document.createElement('canvas'); scratch.width = W; scratch.height = H; sc = scratch.getContext('2d');
  buildTown(); buildPlate(); buildField(); buildCaptions();
}
const talking = (t, i) => (t >= T[i] && t <= E[i]) ? clamp(.35 + .65 * Math.abs(Math.sin(t * 15.7)) * (Math.sin(t * 3.1) > -.6 ? 1 : 0)) : 0;
const talkAny = (t, who) => { for (let i = 0; i < L.length; i++) if (SP[i] === who && t >= T[i] && t <= E[i]) return talking(t, i); return 0 };
// camera helper: zoom z about (fx,fy), then draw world
let OX = 0; const rt = () => c.setTransform(1, 0, 0, 1, OX, 0);
function cam(z, fx, fy, ox = 0, oy = 0) { c.setTransform(z, 0, 0, z, W / 2 - fx * z + ox + OX, H / 2 - fy * z + oy) }
// 14 ghosts behind YOU in the hook: two rows, they snap in on "FOURTEEN"
const CROWD = Array.from({ length: 14 }, (_, i) => { const row = i < 7 ? 0 : 1, k = i % 7; return { x: 130 + k * 137 + (row ? 68 : 0), y: row ? 1330 : 1270, s: row ? .62 : .5, d: i * .05 } });
// ---------------- scenes ----------------
function sceneHook(t) {
  const st = step2(t), z = 1 + .16 * sm(pr(t, 0, E[0] + .6)), tF = wt('FOURTEEN', 0), look = t > 1.3 && t < tF - .2 ? Math.sin(step2(t) * 2.4) : 0;
  rt(); c.drawImage(town, 0, 0);
  cam(z, W / 2, 1150);
  const vis = CROWD.filter(g => t >= tF - .1 + g.d).map((g, i) => { const u = pr(t, tF - .1 + g.d, tF + .25 + g.d); return { x: g.x, y: g.y - (1 - ob(u)) * 120 + Math.sin(st * 2 + i) * 6, s: g.s, o: { t: st + i, mouth: 'smile', arms: i % 3 === 0 ? 'wave' : 'down', hairStyle: i % 4 === 1 ? 'bald' : undefined, hat: i % 5 === 2 ? '#c8d6f6' : undefined, mustache: i % 4 === 1 } } });
  ghosts(vis, .55);
  const dead = t > wt('dead', 0) - .1; fig(540, 1560, 1.25, { ...YOU, t: st, eyes: dead ? 'wide' : 'n', mouth: dead ? 'o' : 'smile', hop: t < .5 ? (1 - ob(pr(t, 0, .45))) * 160 : 0, arms: look > .3 ? 'point' : 'down', lean: look * .06, flip: look < -.3, brows: look ? 1 : 0 });
  rt();
  // kinetic hook title (fully in on frame 1)
  X.headline(['FOR EVERY *1* ALIVE...'], W, 250, t, -1, 'dark', 104);
  if (t > tF - .05) { const u = pr(t, tF - .05, tF + .35); c.save(); c.globalAlpha = clamp(u * 3); c.font = `150px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(W / 2, 400); const zz = lerp(1.4, 1, oc(u)); c.scale(zz, zz); c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = 'rgba(15,19,34,.95)'; c.strokeText('~14 ARE DEAD', 0, 0); c.fillStyle = X.PAL.amber; c.fillText('~14', -c.measureText(' ARE DEAD').width / 2, 0); c.fillStyle = X.PAL.cream; c.fillText(' ARE DEAD', c.measureText('~14').width / 2, 0); c.restore() }
}
function sceneReact(t, i) {   // l2, l6, l8: the boy panics; ghosts float behind
  const st = step2(t), u = pr(t, T[i] - .2, E[i]), z = 1.32 + .06 * sm(u);
  rt(); c.drawImage(town, -40 * sm(u), 0);
  cam(z, 540, 1180);
  const gl = CROWD.slice(0, 7).map((g, k) => ({ x: g.x, y: g.y + Math.sin(st * 2 + k) * 8, s: g.s, o: { t: st + k, arms: 'wave', mouth: 'smile' } }));
  if (i >= 5) gl.push({ x: 820, y: 1480 + Math.sin(st * 2) * 10, s: 1.0, o: { ...GRANDPA, t: st, arms: 'wave', mouth: 'smile' } });
  ghosts(gl, .5);
  const hp = i === 1 ? (1 - ob(pr(t, T[i], T[i] + .35))) * -70 + 0 : 0;
  const o = i === 1 ? { arms: 'up', eyes: 'wide', brows: 2, lean: -.08 } : i === 5 ? { arms: 'back', eyes: 'wide', brows: 1, lean: -.12 } : { arms: 'head', eyes: 'wide', brows: 2 };
  const hop = i === 7 ? Math.abs(Math.sin(st * 7)) * 18 * (t < T[i] + .6 ? 1 : 0) : (i === 1 ? Math.max(0, -hp) * .4 : 0);
  fig(i === 5 ? 470 - 40 * sm(u) : 470, 1560, 1.25, { ...YOU, ...o, t: st, hop, talk: talking(t, i), mouth: 'o' });
  if (i === 7) { const bu = pr(t, wt('HOMEWORK', 7) - .2, wt('HOMEWORK', 7) + .25); if (bu > 0) { c.save(); c.translate(250, lerp(900, 1500, oc(bu))); c.rotate(.2 - .2 * bu); brickR(-80, -40, 160, 80, '#d94b3d', 10); c.fillStyle = '#fff'; c.font = '800 26px Inter'; c.textAlign = 'center'; c.fillText('HOMEWORK', 0, 10); c.restore() } }
  rt();
}
function sceneBillion(t) {    // l3: brick tower stacks while 117 BILLION counts up
  const i = 2, tB = wt('117', 2); rt(); c.drawImage(plate, 0, 0);
  X.progress(W, 96, pr(t, T[i], E[i]), 'dark'); X.source('PRB 2022 ESTIMATE', W, 150, 'dark');
  X.label('SINCE THE FIRST MODERN HUMANS', W / 2, 360, 'dark', { size: 40, align: 'center', a: clamp(pr(t, T[i] + .6, T[i] + 1.2)) });
  X.label('~190,000 BCE', W / 2, 415, 'dark', { size: 34, align: 'center', color: X.PAL.blueSoft, font: X.FONT.mono, weight: 700, a: clamp(pr(t, T[i] + 1, T[i] + 1.6)) });
  X.headline(['SCIENTISTS *COUNTED*'], W, 230, t, T[i] + .9, 'dark', 80); const u = pr(t, T[i] + 2.4, tB + .5); X.bigNumber(117, W / 2, 600, 'dark', { u, size: 260 });
  X.label('BILLION', W / 2, 790, 'dark', { size: 96, align: 'center', font: X.FONT.head, weight: 400, a: clamp(pr(t, tB + .6, tB + 1)) });
  X.label('PEOPLE BORN', W / 2, 880, 'dark', { size: 44, align: 'center', a: clamp(pr(t, tB + .8, tB + 1.2)) });
  const cols = ['#e8553d', '#f5b63a', '#334fb4', '#2fa37a', '#f6efdf', '#8fa3f0', '#e8742c'], st = step2(t);
  for (let k = 0; k < 16; k++) { const at = T[i] + .5 + k * ((tB + .6 - T[i] - .5) / 16); if (st < at) break; const v = pr(st, at, at + .3), row = k, w = 200 + (k % 3) * 40, x = W / 2 - w / 2 + ((k * 37) % 50 - 25), y = 1580 - row * 30;
    brick(x, lerp(y - 260, y, oc(v)), w, 30, cols[k % cols.length], k === 15 ? 4 : 0, { a: clamp(v * 3) }) }
}
function scenePercent(t) {    // l4: 100 studs, 7 alive, 93 logged off
  const i = 3; rt(); c.drawImage(plate, 0, 0); X.progress(W, 96, pr(t, T[i], E[i]), 'dark'); X.source('PRB: 6.8% IN 2022', W, 150, 'dark');
  X.headline(['*8 BILLION* ALIVE TODAY'], W, 300, t, T[i] + .05, 'dark', 92);
  const t7 = wt('seven', 3), tL = wt('logged', 3), off = pr(t, tL - .3, tL + .4);
  const S = 86, x0 = W / 2 - S * 4.5, y0 = 640;
  for (let r = 0; r < 10; r++) for (let q = 0; q < 10; q++) { const k = r * 10 + q, alive = k >= 93, u = pr(t, T[i] + .3 + k * .012, T[i] + .6 + k * .012); if (u <= 0) continue;
    const x = x0 + q * S, y = y0 + r * S * .92 - (1 - oc(u)) * 40, hi = alive && t > t7 - .1;
    c.save(); c.globalAlpha = alive ? 1 : lerp(.85, .28, off); if (!alive) { c.shadowColor = 'rgba(170,200,255,.6)'; c.shadowBlur = 10 } stud(x, y, 30, alive ? (hi ? '#f5b63a' : '#e8742c') : '#c8d6f6'); c.restore() }
  if (t > t7 - .1) X.bigNumber(7, W / 2, 1560, 'dark', { u: pr(t, t7 - .1, t7 + .5), size: 200, suffix: '%' });
  if (off > 0) X.label('93% LOGGED OFF', W / 2, 565, 'dark', { size: 36, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.muteDark, a: off });
}
function sceneGhost(t) {      // l5: grandpa ghost greets, crowd of ghosts to the horizon
  const i = 4, st = step2(t), u = pr(t, T[i] - .2, E[i]), tq = wt('quiet', 4);
  rt(); c.drawImage(town, 0, 0); c.fillStyle = 'rgba(20,16,60,.35)'; c.fillRect(0, 0, W, H);
  cam(1.05 + .07 * sm(u), 540, 1200);
  const far = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) far.push({ x: 60 + k * 120 + (r % 2) * 60, y: 1250 + r * 30, s: .26 + r * .05, o: { t: st + k + r, arms: 'down', mouth: 'smile' } });
  ghosts(far, .32, 14);
  const shh = t > tq - .7;
  ghosts([{ x: 540, y: 1600 + Math.sin(st * 2.2) * 14, s: 1.35, o: { ...GRANDPA, t: st, arms: shh ? 'shh' : 'wave', talk: talking(t, i), mouth: 'smile', eyes: shh ? 'closed' : 'n' } }], lerp(.78, .55, pr(t, tq - .3, tq + .5)), 34);
  rt();
  const tm = wt('majority', 4); if (t > tm - .1 && t < tq - .4) X.label('THE MAJORITY', W / 2, 360, 'dark', { size: 90, align: 'center', font: X.FONT.head, weight: 400, color: '#dfe8ff', a: pr(t, tm - .1, tm + .3) });
}
function sceneTime(t) {       // l7: 200,000-year brick road, then life expectancy ~10
  const i = 6, st = step2(t), tL = wt('life', 6), road = t < tL - .25;
  rt(); c.drawImage(plate, 0, 0); X.progress(W, 96, pr(t, T[i], E[i]), 'dark'); X.source('PRB · KANEDA & HAUB', W, 150, 'dark');
  if (road) {
    X.headline(['ALMOST *200,000* YEARS'], W, 320, t, T[i] + .5, 'dark', 92);
    const n = 9; for (let k = 0; k < n; k++) { const at = T[i] + .5 + k * .2; if (st < at) break; const v = pr(st, at, at + .25); brick(70 + k * 104, lerp(820, 1000, oc(v)), 100, 46, k === n - 1 ? '#f5b63a' : '#8fa3f0', 3, { a: clamp(v * 3) }) }
    X.label('190,000 BCE', 110, 1120, 'dark', { size: 34, font: X.FONT.mono, weight: 700, a: pr(t, T[i] + .6, T[i] + 1) }); X.label('TODAY', 990, 1120, 'dark', { size: 34, font: X.FONT.mono, weight: 700, align: 'right', color: X.PAL.amber, a: pr(t, T[i] + 2, T[i] + 2.4) });
    const wx = lerp(120, 940, sm(pr(st, T[i] + .6, tL - .3))); fig(wx, 990, .42, { ...YOU, t: st, stride: Math.sin(st * 10) * .25, mouth: 'smile' });
  } else {
    const u = pr(t, tL - .25, tL + .2); c.save(); c.globalAlpha = clamp(u * 2);
    X.label('LIFE EXPECTANCY AT BIRTH', W / 2, 420, 'dark', { size: 48, align: 'center' }); X.label('for most of human history', W / 2, 490, 'dark', { size: 36, align: 'center', color: X.PAL.muteDark, weight: 700 });
    c.restore();
    const t10 = wt('ten', 6); X.bigNumber(10, W / 2, 820, 'dark', { u: pr(t, tL + .3, t10 + .3), size: 340 });
    X.label('YEARS (AVERAGE)', W / 2, 1030, 'dark', { size: 52, align: 'center', font: X.FONT.head, weight: 400, a: pr(t, t10, t10 + .3) });
    // ten little candles = ten bricks on a cake plate
    for (let k = 0; k < 10; k++) { const v = pr(st, tL + k * .1, tL + .25 + k * .1); if (v <= 0) continue; brick(250 + k * 58, lerp(1180, 1300, oc(v)), 46, 70, k % 2 ? '#f6efdf' : '#e8553d', 1, { a: clamp(v * 3) }) }
    brick(200, 1370, 680, 60, '#8a6a3d', 12);
  }
}
function sceneTries(t) {      // l9: zoom out over 117 billion tries, one lit stud, then YOU holding the phone, pointing at the viewer
  const i = 8, st = step2(t), tH = wt('holding', 8) - .5;
  if (t < tH) {
    const u = pr(t, T[i] - .2, tH), z = lerp(2.6, 1, oc(pr(t, T[i] - .2, T[i] + 3.2))), zi = 1 + 5 * Math.pow(pr(t, tH - .6, tH), 2);
    rt(); c.fillStyle = '#0d1229'; c.fillRect(0, 0, W, H);
    const Z = z * zi * .5; c.setTransform(Z, 0, 0, Z, W / 2 - 1083 * Z + OX, H / 2 - 1925 * Z); c.drawImage(field, 0, 0);
    rt(); const pulse = 1 + .15 * Math.sin(t * 6); c.save(); c.shadowColor = '#f5b63a'; c.shadowBlur = 40; c.fillStyle = '#f5b63a'; c.beginPath(); c.arc(W / 2, H / 2, Math.max(14, 9 * Z) * pulse, 0, 7); c.fill(); c.restore();
    X.headline(['*117 BILLION* TRIES'], W, 300, t, T[i] + .2, 'dark', 96);
    const ta = wt('alive', 8); if (t > ta - .3) X.label('ONLY A TINY SLICE ALIVE AT ONCE', W / 2, 420, 'dark', { size: 40, align: 'center', a: pr(t, ta - .3, ta + .2) });
    X.label('YOU ARE HERE', W / 2 + 20, H / 2 + 80, 'dark', { size: 36, font: X.FONT.mono, weight: 700, align: 'center', color: X.PAL.amber, a: pr(t, T[i] + 2.5, T[i] + 3) * (1 - pr(t, tH - .6, tH - .3)) });
    if (u > .97) { c.fillStyle = `rgba(245,182,58,${pr(t, tH - .15, tH)})`; c.fillRect(0, 0, W, H) }
  } else {
    const u = pr(t, tH, E[i] + .2); rt(); c.drawImage(town, 0, 0);
    cam(1.75 - .08 * sm(u), 540, 1150);
    const tp = wt('phone', 8);
    fig(540, 1560, 1.25, { ...YOU, t: st, arms: t > tp - .4 ? 'point' : 'hold', phone: true, phoneLit: true, mouth: 'grin', eyes: 'n' });
    rt();
    if (t > tp - .3) { const v = pr(t, tp - .3, tp + .3); c.save(); c.globalAlpha = v; c.strokeStyle = X.PAL.amber; c.lineWidth = 10; c.beginPath(); c.roundRect(28 + (1 - oc(v)) * 60, 28 + (1 - oc(v)) * 100, W - 56 - (1 - oc(v)) * 120, H - 56 - (1 - oc(v)) * 200, 60); c.stroke(); c.restore() }   // "this phone" = the viewer's screen frame
    c.fillStyle = `rgba(245,182,58,${1 - pr(t, tH, tH + .3)})`; c.fillRect(0, 0, W, H);
  }
}
function scenePayoff(t) {     // l10: grandpa ghost's hand on YOU's shoulder, warm light leak, USE IT.
  const i = 9, st = step2(t), u = pr(t, T[i] - .2, DUR), tU = wt('USE', 9), tC = wt('can', 9);
  rt(); c.drawImage(town, 0, 0);
  cam(1.22 + .08 * sm(u), 560, 1200);
  fig(400, 1560, 1.2, { ...YOU, t: st, mouth: t > tC ? 'smile' : 'o', eyes: t > tU ? 'n' : 'wide', arms: 'hold', phone: true, phoneLit: true });
  ghosts([{ x: 720, y: 1590 + Math.sin(st * 2) * 8, s: 1.2, o: { ...GRANDPA, t: st, arms: t > T[i] + 1.2 ? 'shoulder' : 'shh', flip: true, talk: talking(t, i), mouth: 'smile', eyes: t > tC ? 'closed' : 'n' } }], lerp(.7, .42, pr(t, tC - .2, tC + .8)), 34);
  rt();
  // warm light leak drifting slowly from the right (effect)
  const lx = lerp(1150, 700, sm(u)); const g = c.createRadialGradient(lx, 520, 40, lx, 520, 900); g.addColorStop(0, 'rgba(255,190,110,.42)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  if (t > tU - .15) X.poster('USE IT.', W / 2, 400, { u: pr(t, tU - .15, tU + .9), size: 200 });
  const tR = wt('rarest', 9); if (t > tR - .2 && t < tU - .2) X.label('RAREST CLUB ON EARTH', W / 2, 400, 'dark', { size: 64, align: 'center', font: X.FONT.head, weight: 400, a: pr(t, tR - .2, tR + .2) });
}
function scene(i, t) {
  if (i === 0) return sceneHook(t);
  if (i === 1 || i === 5 || i === 7) return sceneReact(t, i);
  if (i === 2) return sceneBillion(t);
  if (i === 3) return scenePercent(t);
  if (i === 4) return sceneGhost(t);
  if (i === 6) return sceneTime(t);
  if (i === 8) return sceneTries(t);
  return scenePayoff(t);
}
// ---------------- captions (box-free, explain.js) ----------------
const KEYS = [/^(FOURTEEN|dead)/i, /^WINNING/, /^(117|BILLION)/, /^(seven|percent)/i, /^majority/i, /^SO$/, /^(Time|ten)/i, /^(TEN|HOMEWORK)/, /^(117|phone)/i, /^(rarest|USE)/];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 4 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((E[G[i].line] || G[i].e) + .25, nx ? nx.s : DUR) }
}
// transitions: whip-pan push with motion blur between scenes (0.3 s), calm (one per cut)
export function draw(t) {
  let i = 0; for (let k = 1; k < L.length; k++) if (t >= T[k] - .18) i = k;
  const ws = i ? T[i] - .18 : 0, wu = i ? pr(t, ws, ws + .3) : 1;
  c = main; OX = 0; rt(); c.clearRect(0, 0, W, H);
  if (wu < 1) {
    const off = Math.round(sm(wu) * W), bl = 'blur(' + (Math.sin(wu * Math.PI) * 14).toFixed(1) + 'px)';
    OX = -off; c.save(); c.filter = bl; scene(i - 1, t); c.restore();
    OX = W - off; c.save(); c.filter = bl; c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(W - off, 0, off, H); c.clip(); scene(i, t); c.restore(); OX = 0;
  } else scene(i, t);
  OX = 0; c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none';
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1720, 'n');
  main.fillStyle = 'rgba(246,239,223,.25)'; main.fillRect(0, 0, W * t / DUR, 5);
}
// scenes use absolute setTransform; during the whip we need them relative to the slide offset
function sceneT(i, t) { scene(i, t) }
export const cues = [];
