// 2026-12-26 FunWithKen (YouTube Short), Type 3 mild dark comedy with real facts: "Reheating Rice Won't Save You" (Bacillus cereus).
// Family D toy & retro: styles-pack PIXEL ART, NEW world: a midnight kitchen (navy night palette, wooden counter, microwave, fridge),
// a bubbling pot "hot tub", a dark microscope board, a bedroom at 2 AM and a frosty fridge shelf. 180x320 low-res canvas scaled x6,
// smoothing off, integer positions, 1-px ink outlines, Bayer-dither bands. Characters: the Spore (an armoured gold Bacillus cereus spore,
// villain, voice Chirag) + his crew; one pixel sleeper (curly hair, green hoodie). NOT the stickman engine or looks.js.
// Effects: Bayer pixel-dissolve transitions, whole-pixel push-ins, draw-on thermometer + count-up (121 C), time-lapse clock and moon,
// multiply sprite burst, <=3 px shake on BUFFET, frost creep dither, door-close wipe. Captions: explain.js caption() (no box, 1-2 amber key words).
// Sources (episodes/2026-12-26-rice/script.json): Food Standards Scotland (spores survive cooking; cool within 1 h; eat within 24 h; reheat once,
// steaming hot); HealthyWA (5-60 C, reheating does not kill spores or toxin); MPI New Zealand (1-6 h, nausea/vomiting, recover in 6-24 h);
// UF/IFAS FS269 (emetic toxin heat-stable to 121 C, needs >80 min at 121 C; steaming hot not enough).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920, LW = 180, LH = 320, R = Math.round;
let c, g, low, WORDS = [], G = [], BG = {};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const s = 1.7; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (w, line, k = 0) => { const x = WORDS.filter(o => o.line === line && nz(o.w) === w)[k]; if (!x) { console.error('no word', w, line); return T[line] } return x.s };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? Math.abs(Math.sin((t - w.s) * 11 + .6)) : 0 };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dith = (x, y, k) => k * 16 > BAYER[(y & 3) * 4 + (x & 3)];
const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(R(x), R(y), Math.max(1, R(w)), Math.max(1, R(h))) };
const P = { ink: '#141320', wall1: '#1d2340', wall2: '#262e56', wallL: '#343e70', win: '#0b1028', winL: '#18204a', moon: '#f4ecc2', star: '#c9d3ff',
  wood: '#8a5a3a', woodL: '#a8714a', woodD: '#5e3b25', cab: '#3b3150', cabL: '#4b4066', rice: '#f6f2e6', riceS: '#d6cfb8',
  bowl: '#e86f4d', bowlD: '#b44a33', bowlL: '#f59a7a', spore: '#f2b93b', sporeD: '#b9821c', sporeL: '#ffe08a', arm: '#9aaec4', armD: '#5d6f84',
  red: '#e2473b', tox: '#8ae04a', toxD: '#3f9a2a', steam: '#cfd8e6', fr: '#e9eef5', frD: '#b8c3d2', frost: '#cdeeff', ice: '#8fd0ff', cold: '#86b9f0',
  mic: '#9aa4b4', micD: '#6b7486', micL: '#c5ccd8', glass: '#232a40', glow: '#ffcf6a', glowD: '#e69a2e', amber: '#f5b63a', mint: '#2fc27a', white: '#fbfbf6',
  water: '#4fa8e0', waterL: '#8fd0f5', pot: '#7b8496', potD: '#4d5566', potL: '#aab3c4', flame: '#ff8a2a', flameL: '#ffd04a',
  board: '#0f1529', board2: '#16203a', grid: '#1c2846', skin: '#c88a5c', skinD: '#9c6440', hair: '#2a1b12', hood: '#3aa37a', hoodD: '#27795a', sheet: '#6a5acd', sheetL: '#8a7cf0', cream: '#f4ead2', creamD: '#e2d4b2' };
// ---------- 3x5 bitmap font ----------
const F = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101111011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '.': '000000000000010', '!': '010010010000010', '?': '110001010000010', '-': '000000111000000', '%': '101001010100101', "'": '010010000000000', '/': '001001010100100', ' ': '000000000000000',
  ':': '000010000010000', '+': '000010111010000', '=': '000111000111000', '<': '001010100010001', '>': '100010001010100', '°': '010101010000000', '~': '000011110000000', ',': '000000000010100' };
function drawT(s, x, y, col, k) { for (let i = 0; i < s.length; i++) { const gl = F[s[i]] || F[' ']; for (let j = 0; j < 15; j++) if (gl[j] === '1') px(x + i * 4 * k + (j % 3) * k, y + Math.floor(j / 3) * k, k, k, col) } }
function txt(s, x, y, col, k = 1, ink = P.ink) { s = s.toUpperCase(); if (ink) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]]) drawT(s, x + dx, y + dy, ink, k); drawT(s, x, y, col, k); return s.length * 4 * k }
const txtC = (s, cx, y, col, k = 1, ink = P.ink) => txt(s, R(cx - (s.length * 4 * k - k) / 2), y, col, k, ink);
const txtPop = (s, cx, y, col, k, u, ink) => { const n = Math.ceil(s.length * clamp(u)); if (n > 0) txtC(s.slice(0, n).padEnd(s.length, ' '), cx, y, col, k, ink) };
function ell(cx, cy, rx, ry, col) { for (let y = -R(ry); y <= R(ry); y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + .01)))); px(cx - w, cy + y, 2 * w + 1, 1, col) } }
const box = (x, y, w, h, col, ink = P.ink) => { px(x - 1, y - 1, w + 2, h + 2, ink); px(x, y, w, h, col) };
function layer(fn) { const k = document.createElement('canvas'); k.width = LW; k.height = LH; const o = g; g = k.getContext('2d'); g.imageSmoothingEnabled = false; fn(); g = o; return k }
function vgrad(y0, y1, a, b) { for (let y = y0; y < y1; y++) for (let x = 0; x < LW; x++) px(x, y, 1, 1, dith(x, y, (y - y0) / (y1 - y0)) ? b : a) }
// ---------- characters ----------
// The Spore: gold armoured capsule. o: talk 0..1, mood 'smug'|'happy'|'sleep'|'shock'|'cold', arms 'up'|'down'|'rim'|'spoon', s scale, cold 0..1, towel
function spore(cx, cy, s, o = {}, t = 0) {
  const rx = 4 * s, ry = 6 * s, cold = o.cold || 0, base = cold > .5 ? P.cold : P.spore, dark = cold > .5 ? '#4f7fc0' : P.sporeD, lite = cold > .5 ? P.frost : P.sporeL;
  cx = R(cx + (o.shiver ? (Math.floor(t * 20) % 2 ? 1 : -1) * Math.max(1, s >> 1) : 0)); cy = R(cy);
  const arms = o.arms || 'down', ac = P.ink, aw = Math.max(1, s >> 1);
  const armL = (dx, dy, len, up) => { for (let k = 0; k < len; k++) px(cx + dx * (rx + k * .6), cy + (up ? -k : k * .5) + dy, aw + 1, aw + 1, ac) };
  if (arms === 'up') { armL(-1, -s, 3 * s, 1); armL(1, -s, 3 * s, 1) } else if (arms === 'rim') { for (let k = 0; k < 4 * s; k++) { px(cx - rx - k, cy - s - (k >> 1), aw + 1, aw + 1, ac); px(cx + rx + k, cy - s - (k >> 1), aw + 1, aw + 1, ac) } }
  else if (arms === 'spoon') { armL(-1, 0, 2 * s, 0); const up = Math.abs(Math.sin(t * 12)) * 3 * s; for (let k = 0; k < 3 * s; k++) px(cx + rx + k * .5, cy - s - k * .8 - up * .3, aw + 1, aw + 1, ac); const hx = cx + rx + 1.5 * s, hy = cy - 3.5 * s - up * .3; px(hx, hy - 5 * s, s, 6 * s, P.micL); ell(hx + s * .5, hy - 6 * s, 1.5 * s, 2 * s, P.micL) }
  else { armL(-1, s, 2 * s, 0); armL(1, s, 2 * s, 0) }
  ell(cx, cy, rx + 1, ry + 1, P.ink); ell(cx, cy, rx, ry, base); ell(cx - R(rx * .35), cy - R(ry * .4), R(rx * .35), R(ry * .3), lite);
  // armour: helmet cap + two plates
  for (let y = -ry; y < -ry * .45; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry)))); px(cx - w, cy + y, 2 * w + 1, 1, cold > .5 ? P.frost : P.arm) }
  px(cx - rx, cy + R(ry * .45), 2 * rx + 1, Math.max(1, s >> 1), cold > .5 ? P.frost : P.armD); px(cx - rx + 1, cy - R(ry * .45), 2 * rx - 1, 1, P.armD);
  // face
  const ey = cy - R(ry * .15), ex = R(rx * .45), es = Math.max(1, s >> 1) + 1, mood = o.mood || 'smug';
  if (mood === 'sleep' || (o.blink && Math.floor(t * 3) % 7 === 0)) { px(cx - ex - es, ey, es * 2, Math.max(1, s >> 1), P.ink); px(cx + ex - es + 1, ey, es * 2, Math.max(1, s >> 1), P.ink) }
  else { const big = mood === 'shock' ? 1 : 0; [-1, 1].forEach(d => { px(cx + d * ex - es + (d > 0 ? 1 : 0), ey - es - big, es * 2, es * 2 + big, P.white); px(cx + d * ex - (d < 0 ? 0 : 0) + (o.look || 0), ey - es + 1, Math.max(1, es - 1), Math.max(1, es - 1) + big, mood === 'cold' ? P.ink : P.red) });
    if (mood === 'smug' || mood === 'happy') [-1, 1].forEach(d => { for (let k = 0; k < es * 2; k++) px(cx + d * ex - es + k + (d > 0 ? 1 : 0), ey - es - 2 - R((d < 0 ? k : es * 2 - k) * .35 * (mood === 'smug' ? 1 : -.4)), 1, Math.max(1, s >> 1), P.ink) }) }
  const m = o.talk || 0, mw = R(rx * .9), mh = Math.max(1, R(m * s * 2.2)), my = cy + R(ry * .28);
  if (mood === 'happy' || mood === 'smug') { px(cx - mw / 2, my, mw, 1, P.ink); px(cx - mw / 2 - 1, my - 1, 1, 1, P.ink); px(cx + mw / 2, my - 1, 1, 1, P.ink); if (m > .05) px(cx - mw / 2 + 1, my, mw - 2, mh, '#5a1c20') }
  else if (mood === 'cold') { for (let k = 0; k < mw; k++) px(cx - mw / 2 + k, my + (k % 2), 1, 1, P.ink) } else if (mood !== 'sleep') px(cx - mw / 4, my - 1, mw / 2, Math.max(2, mh + 1), '#5a1c20');
  if (o.towel) { ell(cx, cy - ry - s, rx * .8, 2 * s, P.white); px(cx - rx * .8, cy - ry - s, rx * 1.6, s, P.steam) }
  if (o.crown) { const y0 = cy - ry - 2 * s; px(cx - 2 * s, y0, 4 * s + 1, s + 1, P.amber); for (const d of [-2, 0, 2]) px(cx + d * s, y0 - s, s, s, P.amber) }
  if (o.icicle) { for (let k = 0; k < 3 * s; k++) px(cx + rx * .5 - (k >> 2), cy - ry + 1 + k, Math.max(1, 3 - (k >> 1)), 1, P.ice) }
}
// sleeper: sits up in bed holding belly. q queasy 0..1
function sleeper(cx, by, s, q, t) {
  const wob = R(Math.sin(t * 5) * q * 1.5);
  box(cx - 8 * s, by - 13 * s, 16 * s, 13 * s, P.hood); px(cx - 8 * s, by - 13 * s, 3 * s, 13 * s, P.hoodD); // torso
  ell(cx + wob, by - 19 * s, 5 * s + 1, 5 * s + 1, P.ink); ell(cx + wob, by - 19 * s, 5 * s, 5 * s, P.skin);
  for (let y = -5 * s; y < 5 * s; y++) for (let x = -5 * s; x < 5 * s; x++) if (Math.hypot(x, y) < 5 * s && dith(cx + x, by + y, q * .55)) px(cx + wob + x, by - 19 * s + y, 1, 1, '#8fbf6a');
  for (let k = 0; k < 9; k++) ell(cx + wob - 4 * s + k * s, by - 24 * s + (k % 2), 1.6 * s, 1.4 * s, P.hair);
  px(cx + wob - 3 * s, by - 20 * s, 2 * s, 1, P.ink); px(cx + wob + s, by - 20 * s, 2 * s, 1, P.ink); // squeezed eyes
  for (let k = 0; k < 3 * s; k++) px(cx + wob - 1.5 * s + k, by - 16 * s + ((k >> 1) % 2), 1, 1, P.ink);
  px(cx - 6 * s, by - 7 * s, 12 * s, 2 * s, P.skinD); px(cx - 6 * s, by - 7 * s, 12 * s, 1, P.ink) // arms across belly
}
// ---------- props ----------
function riceMound(cx, cy, rx, ry, seed = 1, eaten = 0) {
  for (let y = -ry; y <= 0; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry)))); for (let x = -w; x <= w; x++) { if (eaten && rnd(x * 31 + y * 7 + seed) < eaten) continue; px(cx + x, cy + y, 1, 1, rnd(x * 13 + y * 17 + seed) < .22 ? P.riceS : P.rice) } }
}
function bowl(cx, by, rx, o = {}) { // by = bowl bottom; rice on top
  const ry = R(rx * .55); if (!o.empty) riceMound(cx, by - ry, R(rx * .9), R(rx * .45), 3, o.eaten || 0);
  for (let y = 0; y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry)))); px(cx - w - 1, by - ry + y, 2 * w + 3, 1, P.ink); px(cx - w, by - ry + y, 2 * w + 1, 1, y < 2 ? P.bowlL : (y > ry * .6 ? P.bowlD : P.bowl)) }
  px(cx - rx - 1, by - ry - 1, 2 * rx + 3, 1, P.ink); px(cx - rx * .3, by - ry + 3, rx * .6, 1, P.bowlL)
}
function microwave(x, y, w, h, o = {}, t = 0) {
  box(x, y, w, h, P.mic); px(x, y, w, 2, P.micL); px(x, y + h - 2, w, 2, P.micD); const gw = R(w * .66);
  box(x + 3, y + 3, gw, h - 6, o.on ? P.glowD : P.glass); if (o.on) for (let yy = 0; yy < h - 6; yy++) for (let xx = 0; xx < gw; xx++) if (dith(x + xx, y + yy, .55 + .15 * Math.sin(t * 6))) px(x + 3 + xx, y + 3 + yy, 1, 1, P.glow);
  if (o.inside) o.inside(x + 3, y + 3, gw, h - 6);
  const px0 = x + 6 + gw; box(px0, y + 4, w - gw - 9, 6, '#0c1a12'); txt(o.disp || '0:00', px0 + 1, y + 5, P.mint, 1, null);
  for (let k = 0; k < 3; k++) box(px0 + 1 + k * 4, y + 14, 2, 2, P.micD, null); px(px0 + 2, y + h - 10, w - gw - 12, 4, P.micD)
}
function fridgeIcon(x, y, s) { box(x, y, 8 * s, 14 * s, P.fr); px(x, y + 5 * s, 8 * s, 1, P.frD); px(x + 6 * s, y + 2 * s, 1, 2 * s, P.frD); px(x + 6 * s, y + 7 * s, 1, 3 * s, P.frD) }
function flame(x, y, s, t) { for (let k = 0; k < 3; k++) { const h = (4 + 2 * Math.sin(t * 13 + k * 2)) * s; ell(x + (k - 1) * 3 * s, y - h / 2, 1.4 * s, h / 2, P.flame); ell(x + (k - 1) * 3 * s, y - h / 3, .8 * s, h / 4, P.flameL) } }
function steamPuffs(x, y, w, t, n = 6, col = P.steam) { for (let i = 0; i < n; i++) { const a = (t * .6 + rnd(i)) % 1, xx = x + rnd(i + 9) * w + Math.sin(t * 2 + i) * 3; if (dith(R(xx), R(y - a * 40), 1 - a)) ell(xx, y - a * 40, 1 + a * 2, 1 + a * 2, col) } }
function thermo(x, y0, y1, f, col, o = {}) { // vertical thermometer, f 0..1
  box(x, y0, 5, y1 - y0, P.white); ell(x + 2, y1 + 3, 4, 4, P.ink); ell(x + 2, y1 + 3, 3, 3, col); const hh = R((y1 - y0 - 2) * clamp(f)); px(x + 1, y1 - hh, 3, hh + 1, col) }
function pot(cx, by, rw, h, t, o = {}) { // big pot cross-section with bubbling water
  box(cx - rw, by - h, rw * 2, h, P.pot); px(cx - rw, by - h, 3, h, P.potL); px(cx + rw - 3, by - h, 3, h, P.potD); px(cx - rw - 4, by - h, 4, 3, P.potD); px(cx + rw, by - h, 4, 3, P.potD);
  const wy = by - h + 6; px(cx - rw + 3, wy, rw * 2 - 6, h - 9, P.water); for (let i = 0; i < 14; i++) { const a = (t * 1.3 + rnd(i)) % 1, bx = cx - rw + 6 + rnd(i + 3) * (rw * 2 - 12), byy = by - 5 - a * (h - 12); ell(bx, byy, 1 + (i % 2), 1 + (i % 2), P.waterL) }
  for (let x = cx - rw + 3; x < cx + rw - 3; x++) px(x, wy + R(Math.sin(x * .5 + t * 8)), 1, 1, P.waterL);
  if (o.flame !== false) flame(cx, by + 8, 2, t)
}
function stamp(s, cx, y, col, k, u) { if (u <= 0) return; const z = u < .3 ? 2 : 1, kk = k * z; const w = s.length * 4 * kk + 4 * kk; box(R(cx - w / 2), y - 2 * kk, w, 9 * kk, col); txtC(s, cx, y, P.white, kk, null) }
// ---------- backgrounds (pre-drawn) ----------
function kitchenBG() { vgrad(0, 200, P.wall1, P.wall2); for (let x = 0; x < LW; x += 12) for (let y = 120; y < 200; y += 10) px(x, y, 12, 1, P.wall1); for (let x = 0; x < LW; x += 12) for (let y = 120; y < 200; y++) if ((y - 120) % 10 < 1 || x % 24 === 0) px(x, y, 1, 1, P.wall1);
  box(14, 30, 58, 60, P.win); for (let i = 0; i < 18; i++) px(16 + rnd(i) * 54, 32 + rnd(i + 4) * 54, 1, 1, P.star); px(42, 30, 1, 60, P.wallL); px(14, 59, 58, 1, P.wallL);
  px(0, 200, LW, 6, P.woodL); px(0, 206, LW, 4, P.wood); px(0, 210, LW, 1, P.ink); for (let x = 2; x < LW; x += 44) { box(x, 213, 40, 60, P.cab); px(x + 34, 238, 2, 8, P.cabL) } px(0, 274, LW, 46, '#121733') }
function boardBG() { px(0, 0, LW, LH, P.board); for (let x = 0; x < LW; x += 10) px(x, 0, 1, LH, P.grid); for (let y = 0; y < LH; y += 10) px(0, y, LW, 1, P.grid); }
function bedroomBG() { vgrad(0, 230, '#141a36', '#1b2246'); box(120, 30, 44, 50, P.win); ell(150, 48, 7, 7, P.moon); ell(153, 46, 6, 6, P.win); px(141, 30, 1, 50, P.wallL); px(0, 230, LW, 90, '#2a2140'); }
function fridgeBG() { px(0, 0, LW, LH, '#dcebf7'); vgrad(0, LH, '#e8f3fb', '#c7dcee'); for (const y of [90, 190]) { px(0, y, LW, 3, P.white); px(0, y + 3, LW, 1, P.frD) } box(140, 20, 30, 14, P.white); txtC('<5°C', 155, 24, P.water, 1, null); ell(90, 0, 50, 6, '#fffbe6') }
// ---------- scenes ----------
const SC = [
  // 0 HOOK: midnight kitchen, last night's rice spinning in the microwave; text flips to NOT SAFE
  (t) => { g.drawImage(BG.k, 0, 0); const tN = wt('not', 0); ell(58, 44, 6, 6, P.moon);
    microwave(46, 128, 92, 64, { on: 1, disp: '0:' + String(Math.max(0, 30 - Math.floor(t * 4))).padStart(2, '0'), inside: (x, y, w, h) => { const a = t * 2.2; bowl(R(x + w / 2 + Math.sin(a) * 8), y + h - 6, 16) } }, t);
    px(40, 192, 104, 8, P.woodD);
    const u = pr(t, 0, .01); txtC("LAST NIGHT'S", 90, 222, P.white, 3); txtC('RICE', 90, 242, P.white, 3);
    if (t < tN - .05) txtC('+ MICROWAVE = SAFE?', 90, 104, P.amber, 2); else { const sh = t < tN + .25 ? R(Math.sin(t * 60) * 2) : 0; txtC('NOT SAFE!', 90 + sh, 96, P.red, 4) } },
  // 1 The Spore pops out of the rice
  (t) => { g.drawImage(BG.k, 0, 0); px(0, 120, LW, 90, 'rgba(10,12,30,.35)'); bowl(90, 236, 62); const u = ob(pr(t, T[1], T[1] + .45)), y = R(lerp(250, 150, u));
    spore(90, y, 5, { talk: talk(t, 1), mood: t < wt('somebody', 1) ? 'shock' : 'happy', arms: 'up', crown: 1 }, t); bowl(90, 236, 62, { empty: 0 });
    for (let i = 0; i < 8; i++) { const a = pr(t, T[1] + .05, T[1] + .6); if (a > 0 && a < 1) px(90 + Math.cos(i) * 40 * a, 150 - Math.sin(i * 1.7) * 30 * a, 2, 2, P.rice) } },
  // 2 Meet Bacillus cereus: microscope -> raw rice -> armour -> boiling pot
  (t) => { g.drawImage(BG.b, 0, 0); const tA = wt('already', 2), tR = wt('armour', 2), tB = wt('boiling', 2), tS = wt('survive', 2);
    if (t < tA - .05) { ell(90, 120, 62, 62, P.ink); ell(90, 120, 60, 60, '#20324f'); for (let i = 0; i < 9; i++) { const x = 50 + rnd(i) * 80, y = 80 + rnd(i + 2) * 80 + Math.sin(t * 2 + i) * 2; if (Math.hypot(x - 90, y - 120) < 52) { box(R(x) - 6, R(y) - 2, 12, 4, P.spore) } }
      txtPop('BACILLUS', 90, 196, P.white, 3, pr(t, T[2] + .1, T[2] + .6)); txtPop('CEREUS', 90, 216, P.amber, 3, pr(t, T[2] + .4, T[2] + .9)) }
    else if (t < tB - .05) { const u = ob(pr(t, tR - .2, tR + .3)); if (u <= 0) { const gi = pr(t, tA - .05, tA + .4); for (let i = 0; i < 5; i++) { if (gi * 5 < i) continue; const x = 38 + (i % 3) * 52 + (i > 2 ? 26 : 0), y = 120 + (i > 2 ? 44 : 0); ell(x, y, 21, 9, P.ink); ell(x, y, 20, 8, P.rice); px(x - 12, y - 4, 10, 2, P.white); for (let k = 0; k < 3; k++) box(x - 8 + k * 7, y + 1 - (k % 2) * 3, 3, 2, P.spore) } txtC('ON RAW RICE', 90, 210, P.white, 2) }
      else { spore(90, 140, R(lerp(1, 6, u)) || 1, { mood: 'smug', arms: 'down' }, t); txtC('SPORE = ARMOUR', 90, 210, P.amber, 2) } }
    else { pot(90, 200, 50, 70, t); spore(90, 172, 3, { mood: 'smug', arms: 'down' }, t); steamPuffs(45, 128, 90, t); txtC('BOILING 100°C', 90, 50, P.white, 2); stamp('SURVIVES', 90, 230, P.mint, 2, pr(t, tS - .05, tS + .5)) } },
  // 3 Hot-tub spore: lounging in the boiling pot, towel on head
  (t) => { px(0, 0, LW, LH, '#2b3358'); vgrad(0, 160, '#1e2547', '#2b3358'); pot(90, 250, 72, 110, t); spore(90, 186, 6, { talk: talk(t, 3), mood: 'smug', arms: 'rim', towel: 1, blink: 1 }, t); steamPuffs(30, 140, 120, t, 10) },
  // 4 The mistake: rice on the counter all night (time-lapse clock + moon), 5-60 C band, spores wake and multiply
  (t) => { g.drawImage(BG.k, 0, 0); const tM = wt('mistake', 4), tF = wt('five', 4), tW = wt('wake', 4), tX = wt('multiply', 4); const tl = pr(t, tM, tF);
    const mx = R(lerp(24, 64, tl)), my = R(48 - Math.sin(tl * 3.14) * 10); ell(mx, my, 5, 5, P.moon);
    ell(140, 40, 15, 15, P.ink); ell(140, 40, 14, 14, P.white); const ang = tl * 12 * 6.283 + (t > tF ? (t - tF) * 3 : 0); for (let k = 0; k < 10; k++) px(140 + Math.sin(ang) * k, 40 - Math.cos(ang) * k, 1, 1, P.ink); for (let k = 0; k < 7; k++) px(140 + Math.sin(ang / 12) * k, 40 - Math.cos(ang / 12) * k, 2, 2, P.ink);
    if (t < tF) txtPop('ALL NIGHT', 140, 62, P.amber, 2, pr(t, wt('all', 4), wt('all', 4) + .4));
    bowl(80, 200, 46); const woke = t > tW - .1, n = t < tX ? 5 : R(5 + 60 * sm(pr(t, tX, tX + 1.2)));
    for (let i = 0; i < n; i++) { const x = 46 + rnd(i * 3) * 68, y = 170 + rnd(i * 5) * 12 - Math.abs(x - 80) * .12; spore(R(x), R(y), 1, { mood: woke ? 'happy' : 'sleep', arms: 'down' }, t) }
    if (!woke && t > T[4] + .3) for (let i = 0; i < 3; i++) txt('Z', 84 + i * 5, 148 - i * 6 - R((t * 6) % 4), P.white, 1, null);
    if (t > tF - .1) { const u = pr(t, tF - .1, tF + .5); thermo(160, 90, 190, .3 * u, P.red); for (let y = 0; y <= 100; y += 1) { const v = 70 - y * .7; if (v >= 5 && v <= 60) px(156, 90 + y, 3, 1, dith(156, 90 + y, u) ? P.red : P.wall2) } txt('60°', 128, 103, P.white, 1); txt('5°', 136, 180, P.white, 1); txtPop('DANGER ZONE', 112, 74, P.red, 2, u) } },
  // 5 BUFFET: crew devours the rice; leader bangs a spoon
  (t) => { g.drawImage(BG.k, 0, 0); const tB = wt('buffet', 5), sh = t > tB - .05 && t < tB + .4 ? R(Math.sin(t * 50) * 3) : 0; g.save(); g.translate(sh, 0);
    const ea = .7 * sm(pr(t, tB - .2, E[5] + .2)); bowl(90, 240, 64, { eaten: ea }); for (let i = 0; i < 14; i++) { const x = 40 + (i % 7) * 17, y = 196 + Math.floor(i / 7) * 12 + R(Math.abs(Math.sin(t * 8 + i)) * -3); spore(x, y, 1.5, { mood: 'happy', talk: Math.abs(Math.sin(t * 9 + i)), arms: 'up' }, t) }
    spore(90, 130, 5, { talk: talk(t, 5), mood: 'happy', arms: 'spoon', crown: 1 }, t); g.restore();
    if (t > tB - .05) txtC('BUFFET!', 90, 40, P.amber, 4) },
  // 6 The twist: toxin left behind, survives 121 C for 80+ minutes; microwave X
  (t) => { g.drawImage(BG.b, 0, 0); const tT = wt('toxin', 6), tD = wt('121', 6), tH = wt('hour', 6), tM = wt('microwave', 6);
    if (t < tD - .1) { bowl(90, 200, 52, { eaten: .3 }); const u = pr(t, tT - .1, tT + .5); for (let i = 0; i < 16; i++) { if (u * 16 < i) continue; const x = 52 + rnd(i * 7) * 76, y = 160 + rnd(i * 3) * 14; ell(x, y, 2, 2, P.toxD); px(x - 1, y - 1, 1, 1, P.tox) } txtPop('TOXIN', 90, 96, P.tox, 4, u); txtPop('LEFT IN THE RICE', 90, 126, P.white, 1, pr(t, tT + .3, tT + .8)) }
    else if (t < tM - .1) { const u = oc(pr(t, tD - .1, tD + .9)); thermo(40, 60, 230, u * .92, P.red); for (let k = 0; k <= 5; k++) px(46, 230 - k * 34, 4, 1, P.white); const v = R(121 * u); txt(v + '°C', 62, 110, P.amber, 5); const hu = pr(t, tH - .3, tH + .3); if (hu > 0) { txt('FOR', 64, 170, P.white, 2); txt('80+ MIN', 64, 186, P.white, 3) } }
    else { const u = pr(t, tM - .1, tM + .3); microwave(42, 110, 96, 66, { disp: 'HIGH' }, t); if (t > wt('no', 6) - .1) { const z = pr(t, wt('no', 6) - .1, wt('no', 6) + .25); for (let k = -30; k <= 30; k++) { if (Math.abs(k) / 30 > z) continue; px(90 + k * 1.3 - 2, 143 + k, 5, 5, P.red); px(90 - k * 1.3 - 2, 143 + k, 5, 5, P.red) } txtC('NO CHANCE', 90, 200, P.white, 3) } } },
  // 7 Inside the microwave: spore rides the turntable, toxin glows in the rice
  (t) => { px(0, 0, LW, LH, P.glowD); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if (dith(x, y, .55 + .25 * Math.sin(t * 5 + y * .03))) px(x, y, 1, 1, P.glow);
    ell(90, 236, 74, 14, P.ink); ell(90, 236, 72, 12, '#f2e6c8'); const a = t * 1.6, bx = R(90 + Math.sin(a) * 18); bowl(bx, 236, 46); for (let i = 0; i < 10; i++) { const x = bx - 34 + rnd(i * 5) * 68, y = 206 + rnd(i) * 8; ell(x, y, 2, 2, P.toxD); if (Math.floor(t * 4 + i) % 3) px(x, y - 1, 1, 1, P.tox) }
    spore(bx, 150, 5, { talk: talk(t, 7), mood: 'smug', arms: t < wt('poisons', 7) ? 'up' : 'down', crown: 1, look: Math.sin(a) > 0 ? 1 : -1 }, t); },
  // 8 1-6 hours later: queasy sleeper, fried rice syndrome, usually over in a day
  (t) => { g.drawImage(BG.bed, 0, 0); const tN = wt('nausea', 8), tV = wt('vomiting', 8), tF = wt('fried', 8), tU = wt('usually', 8);
    box(20, 226, 140, 30, P.sheet); px(20, 226, 140, 4, P.sheetL); box(22, 214, 30, 12, P.white); sleeper(96, 232, 3, sm(pr(t, tN - .2, tN + .6)), t); box(20, 256, 4, 30, P.woodD); box(156, 256, 4, 30, P.woodD);
    if (t > tV - .1) { box(150, 268, 20, 18, P.micD); px(150, 268, 20, 2, P.micL) }
    if (t < tF - .05) { txtPop('1-6 HOURS LATER', 90, 112, P.white, 2, pr(t, T[8] + .1, T[8] + .7)); if (t > tN - .1) txtC('NAUSEA', 60, 136, P.tox, 2); if (t > tV - .1) txtC('VOMITING', 120, 150, P.tox, 2) }
    else if (t < tU - .05) { txtC('FRIED RICE', 90, 96, P.amber, 4); txtC('SYNDROME', 90, 122, P.amber, 4) }
    else { box(66, 92, 48, 46, P.white); px(66, 92, 48, 10, P.red); txtC('24H', 90, 112, P.ink, 3, null); txtC('USUALLY OVER IN A DAY', 90, 150, P.white, 1) } },
  // 9 What to do: four-row checklist on a cream board
  (t) => { px(0, 0, LW, LH, P.cream); for (let y = 0; y < LH; y += 2) px(0, y, LW, 1, P.creamD); txtC('DO THIS', 90, 24, P.ink, 3, null);
    const rows = [['cool', 'COOL IN 1 HOUR'], ['fridge', 'INTO THE FRIDGE'], ['eat', 'EAT IN 1 DAY'], ['reheat', 'REHEAT ONCE']];
    rows.forEach(([w, s], k) => { const t0 = wt(w, 9), u = pr(t, t0 - .15, t0 + .2); if (u <= 0) return; const y = 66 + k * 54, x0 = R(lerp(-40, 10, oc(u)));
      if (k === 0) { box(x0 + 4, y + 10, 26, 6, P.micL); riceMound(x0 + 17, y + 10, 11, 3, 5); for (let j = 0; j < 3; j++) px(x0 + 6 + j * 8, y + 2 - R((t * 8 + j * 2) % 6), 1, 3, P.water) }
      if (k === 1) fridgeIcon(x0 + 8, y, 2); if (k === 2) { box(x0 + 6, y + 2, 22, 22, P.white); px(x0 + 6, y + 2, 22, 6, P.red); txtC('1', x0 + 17, y + 11, P.ink, 2, null) }
      if (k === 3) { box(x0 + 4, y + 14, 26, 10, P.pot); flame(x0 + 17, y + 31, 1, t); steamPuffs(x0 + 6, y + 12, 20, t, 4, '#9aa8bd') }
      txt(s, x0 + 38, y + 8, P.ink, 2, null); const ck = pr(t, t0 + .1, t0 + .35); if (ck > 0) { for (let j = 0; j < 4 * ck; j++) { px(x0 + 22 + j, y + 22 + j, 3, 3, P.ink); px(x0 + 22 + j, y + 22 + j, 2, 2, P.mint) } for (let j = 0; j < 9 * ck; j++) { px(x0 + 26 + j, y + 25 - j, 3, 3, P.ink); px(x0 + 26 + j, y + 25 - j, 2, 2, P.mint) } }
      if (k === 3) { const sh = pr(t, wt('steaming', 9) - .1, wt('steaming', 9) + .3); if (sh > 0) txt('STEAMING HOT', x0 + 38, y + 24, P.red, 1, null) } }) },
  // 10 PAYOFF: the fridge; spore freezes, frost creeps in, door closes
  (t) => { g.drawImage(BG.fr, 0, 0); const tC = wt('cold', 10), tG = wt('grow', 10); const fz = sm(pr(t, tC - .3, E[10] + .2));
    box(40, 166, 100, 24, P.white); px(40, 166, 100, 4, '#e3edf6'); riceMound(90, 166, 44, 14, 9); spore(90, 128, 5, { talk: talk(t, 10), mood: t < tC - .2 ? 'shock' : (t > tG ? 'sleep' : 'cold'), cold: t > tC - .25 ? 1 : 0, shiver: t > tC - .25, arms: t < tC ? 'up' : 'down', crown: 1, icicle: t > tG - .2 }, t);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const d = Math.min(x, LW - 1 - x, y, LH - 1 - y) / 60; if (dith(x, y, fz * 1.2 - d)) px(x, y, 1, 1, P.frost) }
    for (let i = 0; i < 14; i++) { const a = (t * .3 + rnd(i)) % 1; px(rnd(i + 2) * LW, a * LH, 1, 1, P.white) }
    const dc = pr(t, E[10] - .1, E[10] + .55); if (dc > 0) { const xw = R(LW * (1 - .62 * oc(dc))); px(xw, 0, LW - xw, LH, P.fr); px(xw, 0, 2, LH, P.frD) } },
];
const ZOOM = [[1, 1.05], [1, 1.06], [1, 1.03], [1, 1.05], [1, 1.04], [1.02, 1.07], [1, 1.04], [1, 1.06], [1, 1.04], [1, 1.02], [1, 1.07]];
const FOC = [[90, 160], [90, 170], [90, 150], [90, 190], [80, 170], [90, 170], [90, 150], [90, 180], [90, 200], [90, 140], [90, 140]];
const ST = () => SC.map((_, i) => i ? T[i] - .12 : 0);
function scene(i, t) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, LW, LH); SC[i](t) }
const KEYS = [/^(NOT|SAFE!)$/, /^FINALLY!$/, /^(cereus\.|armour\.)$/, /^WARMER$/, /^(MULTIPLY!|sixty)$/, /^BUFFET$/, /^(121|DEGREES!)$/, /^(IN|poison's)$/, /^(fried|syndrome!)$/, /^(hour\.|once,)$/, /^FRIDGE\?!$/];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4 || /[.!?,]$/.test(cur.txt)) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ } }
  cur && G.push(cur);
  // merge 1-word fragments into the next group of the same line where they fit
  for (let k = G.length - 2; k >= 0; k--) if (G[k].n === 1 && G[k + 1].line === G[k].line && G[k + 1].n <= 3) { G[k].txt += ' ' + G[k + 1].txt; G[k].e = G[k + 1].e; G[k].n += G[k + 1].n; G.splice(k + 1, 1) }
  for (let k = 0; k < G.length; k++) G[k].e = k < G.length - 1 ? (G[k + 1].line === G[k].line ? G[k + 1].s : Math.min(G[k + 1].s, G[k].e + .5)) : G[k].e + .8;
}
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; low = document.createElement('canvas'); low.width = LW; low.height = LH; g = low.getContext('2d'); g.imageSmoothingEnabled = false;
  BG.k = layer(kitchenBG); BG.b = layer(boardBG); BG.bed = layer(bedroomBG); BG.fr = layer(fridgeBG); buildCaptions() }
export const cues = [];
export function draw(t) {
  const S0 = ST(); let i = 0; for (let k = 1; k < SC.length; k++) if (t >= S0[k]) i = k;
  scene(i, t); const D = .3, u = i ? pr(t, S0[i], S0[i] + D) : 1;
  if (u < 1) { const cur = g.getImageData(0, 0, LW, LH); scene(i - 1, t); const prev = g.getImageData(0, 0, LW, LH);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { if (u * 16 > BAYER[((y >> 1) & 3) * 4 + ((x >> 1) & 3)]) { const q = (y * LW + x) * 4; prev.data[q] = cur.data[q]; prev.data[q + 1] = cur.data[q + 1]; prev.data[q + 2] = cur.data[q + 2] } }
    g.putImageData(prev, 0, 0) }
  const z0 = ZOOM[i], tt = pr(t, S0[i], i < S0.length - 1 ? S0[i + 1] : DUR), z = lerp(z0[0], z0[1], sm(tt)), [fx, fy] = FOC[i];
  const sw = LW / z, sh = LH / z, sx = clamp(fx - sw * (fx / LW), 0, LW - sw), sy = clamp(fy - sh * (fy / LH), 0, LH - sh);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(low, sx, sy, sw, sh, 0, 0, W, H);
  const gr = G.filter(x => t >= x.s - .03 && t < x.e); const key = gr.length ? KEYS[gr[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1720, 'n'); c.restore();
}
