// 2026-12-03 Professor Kaalu: "52 cards, an order never seen before" (Hindi voice, English captions). Rage bait with karma. Hook: HOOK-BANK #6 "You might disagree".
// Facts: 52! = 8.0658e67 (68 digits). A well-shuffled deck (about 7 riffle shuffles, Bayer & Diaconis 1992) gives an order that has almost certainly never existed (McGill OSS; Quanta 2026-06-17).
// Derived (approx): 8.2e9 people x 1e9 shuffles/s x 13.8e9 years = 3.6e36 = 4.4e-32 of all orders; one 0.05 mL drop / all ocean water (1.335e9 km3, NOAA) = 3.7e-26.
// Looks: Kalu spiky-emerald-jacket (KALU_LOOKS[9]), Battery curly-sky-hoodie + red muffler (BATTERY_LOOKS[9]). World: night sleeper-train compartment + explainer boards + open ocean. Calm motion.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const T = L.map(l => l.s), E = L.map(l => l.e);
const wt = (w, line, from = 0) => { const k = WD.find(x => x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase()) && x.s >= from); return k ? k.s : T[line] };
const KAL = { ...KALU_LOOKS[9], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[9], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const FLOOR = 1420;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
function cam(cx, cy, z, sx = 0, sy = 0) { c.translate(W / 2 + sx, H / 2 + sy); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, rot, o = {}) { c.save(); c.translate(px, py); c.rotate(rot); man({ ...look, x: 0, y: 0, s: sc, face, ...o }); c.restore() }
// ---------- playing cards ----------
const SUITS = ['♠', '♥', '♣', '♦'], RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const DECK = (() => { const d = []; for (let s = 0; s < 4; s++) for (let r = 0; r < 13; r++) d.push([RANKS[r], s]); for (let i = 51; i > 0; i--) { const j = Math.floor(rnd(i + 7) * (i + 1)); [d[i], d[j]] = [d[j], d[i]] } return d })();
function card(x, y, w, rot, k, back = false) { const h = w * 1.42; c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = back ? '#C93A3A' : '#FFFBF1'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, w * .12); c.fill(); c.lineWidth = Math.max(3, w * .045); c.strokeStyle = INK; c.stroke();
  if (back) { c.strokeStyle = '#F6EFDF'; c.lineWidth = Math.max(2, w * .035); c.beginPath(); c.roundRect(-w * .36, -h * .39, w * .72, h * .78, w * .08); c.stroke() }
  else { const [r, s] = DECK[k % 52]; c.fillStyle = s % 2 ? '#D63B2C' : INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${w * .4}px Inter`; c.fillText(r, 0, -h * .2); c.font = `${w * .58}px "DejaVu Sans"`; c.fillText(SUITS[s], 0, h * .17) } c.restore() }
// riffle: two half decks fall together
function riffle(cx, cy, t, sc = 1) { const ph = (t * 1.5) % 1; for (let side of [-1, 1]) { for (let i = 0; i < 6; i++) card(cx + side * (95 - 8 * i) * sc, cy - i * 5 * sc, 74 * sc, side * (.5 - .03 * i), 0, true) }
  for (let i = 0; i < 12; i++) { const u = (ph + i / 12) % 1, side = i % 2 ? 1 : -1; card(cx + side * lerp(60, 4, u) * sc, cy - lerp(60, -22, u) * sc, 74 * sc, side * lerp(.45, 0, u), i * 3, i % 3 !== 0) } }
// ---------- night sleeper compartment ----------
function trainBG(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#C9B79A'); g.addColorStop(1, '#A8937A'); c.fillStyle = g; c.fillRect(-1500, -900, 4200, 3800);
  // window with passing night
  c.save(); c.beginPath(); c.roundRect(190, 430, 700, 560, 60); c.clip(); const n = c.createLinearGradient(0, 430, 0, 990); n.addColorStop(0, '#101735'); n.addColorStop(1, '#2A3768'); c.fillStyle = n; c.fillRect(190, 430, 700, 560);
  oval(770, 540, 52, 52, '#FFF1C2', 0, INK, 0); for (let i = 0; i < 34; i++) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(190 + ((rnd(i) * 900 + 900 - t * 12) % 900), 440 + rnd(i + 40) * 300, 3, 0, 7); c.fill() }
  for (let i = 0; i < 6; i++) { const x = 1100 - ((i * 230 + t * 110) % 1380); oval(x, 1010, 190, 150 + 40 * rnd(i + 3), '#0B1026', 0, INK, 0) }
  for (let i = 0; i < 4; i++) { const x = 1050 - ((i * 340 + t * 220) % 1360); rect(x, 850, 14, 150, '#05081A', 0, INK, 0); oval(x + 7, 848, 17, 17, '#FFC95A', 0, INK, 0) }
  c.restore(); c.lineWidth = 22; c.strokeStyle = '#6E5A48'; c.beginPath(); c.roundRect(190, 430, 700, 560, 60); c.stroke(); c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.roundRect(178, 418, 724, 584, 70); c.stroke();
  for (let y of [520, 610]) line([[205, y + 330], [875, y + 330]], 10, '#8C7A68', .5);
  // upper berths and chains
  rect(-60, 150, 330, 90, '#2D5C8F', 8, INK, 1); rect(810, 150, 330, 90, '#2D5C8F', 8, INK, 1); line([[240, 150], [240, -80]], 8, '#555', .5); line([[840, 150], [840, -80]], 8, '#555', .5);
  // lower berths
  rect(-220, 1110, 420, 240, '#2D5C8F', 9, INK, 1); rect(880, 1110, 420, 240, '#2D5C8F', 9, INK, 1);
  rect(-1500, FLOOR - 40, 4200, 1200, '#7A6455', 0, INK, 0); line([[-1500, FLOOR - 40], [2700, FLOOR - 40]], 9, INK, .8);
  const lamp = c.createRadialGradient(540, 200, 20, 540, 600, 900); lamp.addColorStop(0, 'rgba(255,224,150,.35)'); lamp.addColorStop(1, 'rgba(255,224,150,0)'); c.fillStyle = lamp; c.fillRect(-200, -200, 1500, 1900); oval(540, 80, 70, 28, '#FFF0C0', 7, INK, 1)
}
function trunk() { rect(390, 1200, 300, 210, '#8A9097', 9, INK, 1.2); line([[390, 1262], [690, 1262]], 7, INK, .6); rect(515, 1248, 50, 44, '#D9B04A', 5, INK, .6); for (let x of [420, 660]) line([[x, 1205], [x, 1405]], 5, '#6B7178', .5) }
function muffler(px, py, sc) { const y = py - (BAT.legH + BAT.torso - 18) * sc; c.save(); c.fillStyle = '#E8553D'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(px - 62 * sc, y - 22, 124 * sc, 46 * sc, 20); c.fill(); c.stroke(); c.beginPath(); c.roundRect(px + 14 * sc, y + 10, 36 * sc, 130 * sc, 12); c.fill(); c.stroke(); c.restore() }
const KX = 255, BX = 825, SC = .92;
function kalu(t, face, o = {}) { puppet(KAL, kF(face), KX, FLOOR + 10, SC, 0, o) }
function batt(t, face, o = {}, dy = 0) { puppet(BAT, bF(face), BX, FLOOR + 10 - dy, SC, 0, o); muffler(BX + (o.lean || 0) * 200, FLOOR + 10 - dy, SC) }
const rest = [[-60, 110, -80, 200], [60, 110, 80, 200]];
const holdK = [[-30, 110, 90, 110], [80, 90, 200, 90]];
const sway = (t) => [Math.sin(t * 7) * 1.6, Math.sin(t * 11) * 1.2];
// ---------- scenes ----------
function sceneHookWide(t, a, b) { const tk = talking('k', t); c.save(); cam(540, 970, lerp(1.04, 1.11, sm(pr(t, a, b))), ...sway(t)); trainBG(t); trunk();
  kalu(t, { mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .7, eye: .8, look: [.8, 0] }, { arms: holdK, lean: .04 });
  batt(t, { mouth: 'flat', brow: -.4, eye: .95, look: [-.8, .2] }, { arms: rest, tilt: -.06 }); riffle(480, 1060, t, 1.05); c.restore() }
function sceneRiffle(t, a, b) { c.save(); cam(540, 960, lerp(1, 1.06, sm(pr(t, a, b))), ...sway(t)); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#C9CDD2'); g.addColorStop(1, '#9AA0A7'); c.fillStyle = g; c.fillRect(-200, -200, 1500, 2300);
  for (let y = 200; y < 1900; y += 220) line([[-100, y], [1200, y]], 6, '#7C828A', .6); riffle(540, 1120, t, 3);
  for (let side of [-1, 1]) { const x = 540 + side * 430; oval(x, 1190, 90, 70, side < 0 ? '#6b3f22' : '#6b3f22', 9, INK, 1.4); line([[x + side * 60, 1220], [x + side * 330, 1380]], 110, INK, .8); line([[x + side * 70, 1228], [x + side * 330, 1380]], 88, '#1F7A4D', .8) }
  c.restore() }
function sceneOrder(t, a) { X.board(W, H, 'cream', t); head(t, 'cream'); X.headline(['NEVER SEEN', '*BEFORE*'], W, 340, t, a, 'cream', 124);
  for (let i = 0; i < 12; i++) { const u = X.outBack(pr(t, a + .05 + i * .06, a + .35 + i * .06)); if (u <= 0) continue; const col = i % 4, row = Math.floor(i / 4); card(180 + col * 240, 760 + row * 285 + (1 - u) * 60, 172 * u, (rnd(i) - .5) * .12, i) }
  X.chip('ALMOST CERTAINLY · IF WELL SHUFFLED', 540, 1555, { center: true, size: 34 }) }
function sceneMock(t, a, b) { const tb = talking('b', t), u = t - a, hop = u < .9 ? Math.abs(Math.sin(u * 9)) * 40 : 0; c.save(); cam(580, 950, lerp(1.12, 1.18, sm(pr(t, a, b))), ...sway(t)); trainBG(t); trunk();
  kalu(t, { mouth: 'flat', brow: -.2, eye: .6, look: [.9, 0] }, { arms: rest, tilt: .07 });
  batt(t, { mouth: tb ? 'scream' : 'grin', open: flap(t, tb), brow: .8, eye: 1.15, pupil: .24, look: [-.7, 0] }, { arms: [[-90, 40, -250 + Math.sin(u * 10) * 14, 20], [70, -20, 130 + Math.sin(u * 12) * 18, -180]], lean: -.04 }, hop); c.restore() }
function scene52(t, a) { X.board(W, H, 'cream', t); head(t, 'cream'); X.headline(['ONLY *52* CARDS?'], W, 330, t, a, 'cream', 118);
  for (let i = 0; i < 52; i++) { const u = X.outBack(pr(t, a + i * .016, a + i * .016 + .25)); if (u <= 0) continue; const col = i % 8, row = Math.floor(i / 8); card(124 + col * 119 + (row === 6 ? 238 : 0), 560 + row * 158, 96 * u, 0, i) } }
function sceneCount(t, a, b) { const tk = talking('k', t); c.save(); cam(325, 900, lerp(1.69, 1.72, sm(pr(t, a, b))), ...sway(t)); trainBG(t); trunk();
  kalu(t, { mouth: tk ? 'open' : 'smile', open: flap(t, tk) * .6, brow: -.45, eye: .6, look: [.5, 0] }, { arms: [[-60, 110, -80, 200], [90, 60, 170, -40]], tilt: .08 });
  batt(t, { mouth: 'flat', brow: .2, eye: 1, look: [-.8, 0] }, { arms: rest }); card(KX + 205, 878, 96, .2, 0, false); c.restore() }
const FACT52 = '80658175170943878571660636856403766975289505440883277824000000000000';
function sceneNumber(t, a, b) { const e67 = wt('67', 2); X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['WAYS TO *ARRANGE*'], W, 330, t, a, 'dark', 112);
  const u = X.outBack(pr(t, a + .15, a + .55)); if (u > 0) { c.save(); c.translate(540, 650); c.scale(u, u); c.font = '330px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = X.PAL.amber; c.fillText('8', 0, 0); c.restore() }
  const n = Math.floor(67 * pr(t, a + .5, b - .55)); c.save(); c.font = '700 62px "DejaVu Sans Mono"'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 1; i <= 67; i++) { const k = i - 1, col = k % 17, row = Math.floor(k / 17); c.fillStyle = i <= n ? X.PAL.cream : 'rgba(246,239,223,.12)'; c.fillText(i <= n ? FACT52[i] : '_', 124 + col * 52, 940 + row * 92) } c.restore();
  if (n > 0) X.chip('+ ' + n + ' MORE DIGITS', 540, 1370, { center: true, size: 54 }); X.label('52! ≈ 8 × 10⁶⁷', 540, 1490, 'dark', { size: 44, font: X.FONT.mono, align: 'center', color: X.PAL.blueSoft, a: pr(t, e67 - .6, e67 - .3) }) }
function row(y, big, small, u) { if (u <= 0) return; c.save(); c.translate((1 - X.outCubic(u)) * 90, 0); X.card(90, y, 900, 190, 'dark', { u }); X.label(big, 540, y + 72, 'dark', { size: 62, align: 'center' }); X.label(small, 540, y + 140, 'dark', { size: 32, font: X.FONT.mono, align: 'center', color: X.PAL.blueSoft }); c.restore() }
function sceneUniverse(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['NOW SHUFFLE *NONSTOP*'], W, 330, t, a, 'dark', 108);
  const w1 = a + .15, w2 = wt('billion', 3) - .2, w3 = wt('since', 3) - .15;
  row(500, '8.2 BILLION PEOPLE', 'everyone on Earth', pr(t, w1, w1 + .4)); row(730, '× 1 BILLION', 'shuffles each, every second', pr(t, w2, w2 + .4)); row(960, '× 13.8 BILLION YEARS', 'since the universe began', pr(t, w3, w3 + .4));
  const u = pr(t, w3 + .7, w3 + 1.4); if (u > 0) { c.save(); c.font = '190px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = clamp(u * 2); c.translate(540, 1340); const z = lerp(.85, 1, X.outBack(u)); c.scale(z, z); c.fillStyle = X.PAL.amber; c.fillText('≈ 4 × 10³⁶', 0, 0); c.restore(); X.label('SHUFFLES · APPROX.', 540, 1500, 'dark', { size: 40, align: 'center', a: u }) } }
function sceneHope(t, a, b) { const tb = talking('b', t), u = t - a; c.save(); cam(760, 880, lerp(1.62, 1.72, sm(pr(t, a, b))), ...sway(t)); trainBG(t); trunk();
  kalu(t, { mouth: 'smile', brow: .1, eye: .7, look: [.8, 0] }, { arms: rest });
  batt(t, { mouth: tb ? 'open' : 'wobble', open: flap(t, tb) * .5, brow: .9, eye: 1.22, pupil: .25, look: [-.6, -.3] }, { arms: [[-70, 90, -120, 40], [40, 80, -30, 10]], lean: -.02 });
  for (let i = 0; i < 12; i++) { const v = u - .15 - i * .13; if (v < 0) continue; const y = Math.min(FLOOR - 10, 1000 + 330 * v * v + v * 120); card(BX - 140 + rnd(i) * 150 + Math.sin(v * 4 + i) * 26, y, 56, v * 2.4 * (rnd(i + 9) - .5) + i, i) } c.restore() }
function ocean(t, y0) { const cols = ['#2F7DD1', '#2566B0', '#1B4F8F', '#133A6E']; cols.forEach((col, k) => { const y = y0 + k * 120; c.beginPath(); c.moveTo(-50, H + 50); c.lineTo(-50, y); for (let x = -50; x <= 1140; x += 30) c.lineTo(x, y + Math.sin(x / 110 + t * (1.4 + k * .3) + k * 2) * (18 + k * 3)); c.lineTo(1140, H + 50); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke() }) }
function sceneOcean(t, a) { const wd = wt('one', 5), wo = wt('whole', 5); X.board(W, H, 'cream', t); head(t, 'cream'); c.save(); cam(540, 960, lerp(1, 1.05, sm(pr(t, a, DUR))));
  ocean(t, 1010);
  // paper boat with a very quiet Battery
  const by = 1085 + Math.sin(t * 2.2) * 12; c.save(); c.beginPath(); c.rect(0, 0, W, by + 6); c.clip(); puppet(BAT, bF({ mouth: 'wobble', brow: .9, eye: 1.2, pupil: .22, look: [-.8, -.7] }), 800, by + 175, .64, 0, { arms: rest }); muffler(800, by + 175, .64); c.restore(); shape([[665, by - 10], [935, by - 10], [885, by + 75], [715, by + 75]], '#FFFBF1', 8, INK, 1.2); for (let i = 0; i < 4; i++) card(700 + i * 65, by + 34, 30, (rnd(i) - .5), i);
  // the single drop
  const u = pr(t, wd - .2, wd + .35), dy = lerp(560, 760, X.outCubic(u)); if (u > 0) { shape([[290, dy - 95], [335, dy - 5], [325, dy + 38], [290, dy + 55], [255, dy + 38], [245, dy - 5]], '#4FA8F0', 9, INK, 1.2); oval(272, dy + 12, 9, 16, '#FFFFFF', 0, INK, 0);
    const r = pr(t, wd + .35, wd + .8); if (r > 0) { c.strokeStyle = X.PAL.coral; c.lineWidth = 9; c.beginPath(); c.arc(290, dy - 15, 135, -1.6, -1.6 + 6.3 * r); c.stroke() } }
  c.restore(); X.headline(['NOT EVEN', '*ONE DROP*'], W, 330, t, a + .15, 'cream', 132);
  const q = pr(t, wo - .1, wo + .25); if (q > 0) { X.chip('ORDERS EVER REACHED', 540, 1500, { center: true, size: 36 }); X.label('less than 1 drop vs all oceans · approx.', 540, 1575, 'dark', { size: 36, font: X.FONT.mono, align: 'center', a: q }) } }
function head(t, m) { X.tag('MATHS', 56, 64, m); X.source('52! · McGILL OSS · QUANTA 2026', W, 95, m); X.progress(W, 170, t / DUR, m) }
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const h1 = 1.75, h2 = 3.5, m1 = wt('Can', 1) + .55, m2 = wt('52', 1) - .35, n0 = wt('Ways', 2) - .08, d1 = T[3] - .06, hp = T[4] - .06, oc = T[5] - .08;
  if (t < h1) { sceneHookWide(t, 0, h1); X.headline(['YOUR *SHUFFLE*', 'MADE HISTORY'], W, 220, t, -1, 'cream', 112) }
  else if (t < h2) { sceneRiffle(t, h1, h2); X.headline(['SHUFFLED *WELL?*'], W, 330, t, h1 - .2, 'cream', 124) }
  else if (t < T[1] - .1) sceneOrder(t, h2);
  else if (t < m2) sceneMock(t, T[1] - .1, m2);
  else if (t < T[2] - .08) scene52(t, m2);
  else if (t < n0) sceneCount(t, T[2] - .08, n0);
  else if (t < d1) sceneNumber(t, n0, d1);
  else if (t < hp) sceneUniverse(t, d1, hp);
  else if (t < oc) sceneHope(t, hp, oc);
  else sceneOcean(t, oc);
  const ln = L.findIndex(l => t >= l.s - .05 && t <= l.e + .35);
  const keyFor = [/^first/i, /^52/, /^(8|67)/, /^(billion|universe)/i, /^every/i, /^(drop|ocean)/i][ln] || /^$/;
  X.caption(groups, t, keyFor, W, 1700, ln >= 0 ? L[ln].sp : null); c.restore()
}
export const cues = [];
