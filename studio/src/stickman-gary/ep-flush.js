// 2026-12-08 FunWithKen (YouTube Short), Type 3 mild dark comedy (real facts): the invisible toilet-flush spray.
// Family D toy & retro: styles-pack PIXEL ART (180x320 low-res canvas scaled x6, smoothing off, integer positions, 1-px ink outlines,
// limited palette, Bayer-dither bands). Character-light: narrator Diya (off screen) + Kalu (pixel, dark brown skin, NEW look:
// high-top fade, mustard hoodie with teal drawstrings, toothbrush). Effects: Bayer-dither pixel dissolves between scenes,
// whole-pixel camera push-ins, ruler + timer count-ups, small (<=4 px) shake on ROCKET, one stamp (NOPE).
// Captions: explain.js caption() (no box, 60 px, 1-2 amber key words). Sources in episodes/2026-12-08-flush/script.json:
// CU Boulder / Crimaldi et al., Scientific Reports 2022 (green lasers; ~2 m/s, up to 1.5 m / ~5 ft within 8 s, lid-less toilet);
// University of Arizona / Gerba 2024 (closing the lid did not stop viral particles reaching floor, lid and walls; spray forced out
// sideways between seat and cover; disinfectant + brush cut contamination in the bowl water by 99.99%).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920, LW = 180, LH = 320, R = Math.round;
let c, g, low, WORDS = [], G = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; low = document.createElement('canvas'); low.width = LW; low.height = LH; g = low.getContext('2d'); g.imageSmoothingEnabled = false; buildCaptions() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const wt = (w, line, after = 0) => { const x = WORDS.find(o => o.line === line && o.s >= after - .001 && o.w.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === w.toLowerCase()); return x ? x.s : T[line] };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dith = (x, y, k) => k * 16 > BAYER[(y & 3) * 4 + (x & 3)];
const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(R(x), R(y), Math.max(1, R(w)), Math.max(1, R(h))) };
// ---------- palette (24 colours, chosen for a bright bathroom + a dark lab) ----------
const P = { ink: '#141320', tile1: '#cfe6e2', tile2: '#b6d6d1', grout: '#9fc1bc', wallTop: '#e9f2ee', floor1: '#5d6f8a', floor2: '#4c5c75',
  por1: '#f4f4f0', por2: '#d9dbe2', por3: '#b4b8c6', water: '#55b8e8', chrome: '#a9b3c2', chromeL: '#e3e8f0',
  spray: '#2f8fe8', sprayD: '#1559b0', lab: '#0c1118', lab2: '#131b26', laser: '#47ff7a', laserD: '#1b8f45',
  skin: '#6b4226', skinD: '#4e2f1a', skinL: '#875535', hair: '#16110e', hood: '#e0a526', hoodD: '#b07d14', hoodL: '#f2c454', teal: '#1fa39a',
  white: '#fbfbf6', red: '#e2473b', amber: '#f5b63a', mint: '#2fc27a', brush: '#4f7cf0', foam: '#ffffff', mirror: '#a9d3e6', mirrorL: '#d6eef7', wood: '#8a5a3a' };
// ---------- 3x5 bitmap font ----------
const F = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101111011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '.': '000000000000010', '!': '010010010000010', '?': '110001010000010', '-': '000000111000000', '%': '101001010100101', "'": '010010000000000', '/': '001001010100100', ' ': '000000000000000' };
function drawT(s, x, y, col, k) { for (let i = 0; i < s.length; i++) { const gl = F[s[i]] || F[' ']; for (let j = 0; j < 15; j++) if (gl[j] === '1') px(x + i * 4 * k + (j % 3) * k, y + Math.floor(j / 3) * k, k, k, col) } }
function txt(s, x, y, col, k = 1, ink = P.ink) { s = s.toUpperCase(); if (ink) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]]) drawT(s, x + dx, y + dy, ink, k); drawT(s, x, y, col, k); return s.length * 4 * k }
const txtC = (s, cx, y, col, k = 1, ink = P.ink) => txt(s, R(cx - (s.length * 4 * k - k) / 2), y, col, k, ink);
// typewriter-ish pop: letters appear over dur
const txtPop = (s, cx, y, col, k, u) => { const n = Math.ceil(s.length * clamp(u)); if (n > 0) txtC(s.slice(0, n).padEnd(s.length, ' '), cx, y, col, k) };
function ell(cx, cy, rx, ry, col) { for (let y = -ry; y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + .01)))); px(cx - w, cy + y, 2 * w + 1, 1, col) } }
const box = (x, y, w, h, col, ink = P.ink) => { px(x - 1, y - 1, w + 2, h + 2, ink); px(x, y, w, h, col) };
// ---------- bathroom (side view) ----------
function bathroom(t, o = {}) {
  px(0, 0, LW, LH, P.wallTop);
  for (let y = 70; y < 232; y++) px(0, y, LW, 1, P.tile1);
  for (let y = 70; y < 232; y += 12) px(0, y, LW, 1, P.grout); for (let y = 70; y < 232; y += 12) for (let x = ((y - 70) / 12) % 2 ? 6 : 0; x < LW; x += 12) px(x, y, 1, 12, P.grout);
  for (let y = 70; y < 232; y++) for (let x = 0; x < LW; x++) if (dith(x, y, .18 * pr(y, 70, 232))) px(x, y, 1, 1, P.tile2);
  px(0, 69, LW, 2, P.ink);
  if (o.wallHi) for (let y = 72; y < 230; y++) for (let x = 0; x < LW; x++) if (dith(x, y, o.wallHi * .45)) px(x, y, 1, 1, P.mint);
  // floor
  px(0, 232, LW, 88, P.floor1); px(0, 232, LW, 2, P.ink);
  for (let y = 236; y < LH; y += 10) px(0, y, LW, 1, P.floor2); for (let y = 236; y < LH; y += 10) for (let x = ((y - 236) / 10) % 2 ? 9 : 0; x < LW; x += 18) px(x, y, 1, 10, P.floor2);
  if (o.floorHi) for (let y = 234; y < 270; y++) for (let x = 0; x < LW; x++) if (dith(x, y, o.floorHi * .55)) px(x, y, 1, 1, P.mint);
  // mirror + sink
  box(118, 86, 44, 50, P.mirror); for (let i = 0; i < 6; i++) px(124 + i * 2, 96 + i * 3, 3, 1, P.mirrorL);
  box(112, 160, 56, 10, P.por1); px(112, 168, 56, 2, P.por3); box(134, 170, 12, 62, P.por2); px(134, 170, 3, 62, P.por3);
  box(136, 150, 6, 10, P.chrome); px(136, 150, 6, 2, P.chromeL); px(141, 154, 8, 3, P.chrome);
  if (!o.noCup) cup(122, 147, o.cupHi || 0, t);
}
function cup(x, y, hi, t) {
  box(x, y, 9, 13, '#f07fae'); px(x, y, 9, 2, '#ffb1d1');
  px(x + 2, y - 12, 2, 13, P.brush); px(x + 1, y - 15, 4, 4, P.white); px(x + 1, y - 15, 4, 1, P.por3); // toothbrush, bristles up
  px(x + 6, y - 10, 2, 11, P.mint); px(x + 5, y - 13, 4, 4, P.white);
  if (hi > 0) { const on = Math.floor(t * 4) % 2 === 0; if (on) { for (const [dx, dy, w, h] of [[-4, -18, 17, 1], [-4, 14, 17, 1], [-4, -18, 1, 33], [12, -18, 1, 33]]) px(x + dx, y + dy, w, h, P.red) } }
}
// toilet seen from the side. lid: 0 = no lid (commercial), 1 = lid up, 2 = lid closed (closing anim by k)
function toilet(x, y, o = {}) { // x = bowl centre, y = floor
  const k = o.k == null ? 1 : o.k;
  // flushometer pipe (commercial) or tank
  if (o.lid === 0) { box(x - 22, y - 98, 4, 44, P.chrome); box(x - 22, y - 100, 12, 5, P.chrome); px(x - 21, y - 98, 1, 44, P.chromeL); box(x - 26, y - 82, 6, 3, P.chrome) }
  else { box(x - 30, y - 96, 14, 44, P.por1); px(x - 30, y - 96, 14, 3, P.por2); px(x - 19, y - 96, 3, 44, P.por3); box(x - 26, y - 100, 6, 4, P.chrome) }
  // base + bowl
  box(x - 8, y - 32, 18, 32, P.por1); px(x + 6, y - 32, 4, 32, P.por3); box(x - 10, y - 4, 22, 4, P.por2);
  ell(x + 4, y - 44, 22, 13, P.ink); ell(x + 4, y - 44, 21, 12, P.por1); for (let yy = -2; yy < 12; yy++) px(x + 4 + R(21 * Math.sqrt(Math.max(0, 1 - (yy * yy) / 144))) - 4, y - 44 + yy, 4, 1, P.por3);
  px(x - 17, y - 58, 44, 4, P.ink); px(x - 16, y - 57, 42, 2, P.por2); // rim / seat
  px(x - 12, y - 55, 34, 2, P.water); // water line glimpse
  if (o.lid === 1 || (o.lid === 2 && k < 1)) { // lid up (rotating down when closing)
    const a = (o.lid === 2 ? k : 0) * Math.PI / 2; for (let i = 0; i < 40; i++) { const xx = x - 16 + Math.sin(a) * i, yy = y - 58 - Math.cos(a) * i; px(xx, yy, 3, 3, P.ink); px(xx + 1, yy + 1, 1, 1, P.por2) } }
  if (o.lid === 2 && k >= 1) { px(x - 18, y - 63, 46, 5, P.ink); px(x - 17, y - 62, 44, 3, P.por1); px(x - 17, y - 62, 44, 1, P.white); if (o.lidHi) for (let i = 0; i < 44; i++) if (dith(i, 0, o.lidHi)) px(x - 17 + i, y - 61, 1, 2, P.mint) }
}
// plume particles from the bowl. t0 = flush start; reach = height in px; dur = rise time; mode 'up' | 'side'
function plume(t, t0, cx, rimY, o = {}) {
  if (t < t0) return; const n = o.n || 220, reach = o.reach || 140, dur = o.dur || 3, col = o.col || P.spray, colD = o.colD || P.sprayD;
  for (let i = 0; i < n; i++) {
    const born = t0 + rnd(i) * (o.spawn || 2.2), age = t - born; if (age < 0) continue;
    const life = clamp(age / (dur * (.7 + .6 * rnd(i + 9)))); if (o.mode === 'side') {
      const dir = rnd(i + 3) < .5 ? -1 : 1, sp = 40 + 60 * rnd(i + 5); const xx = cx + dir * (24 + sp * Math.min(age, 1.6)), yy = rimY - 6 + (rnd(i + 7) - .5) * 8 + 22 * Math.pow(Math.min(age, 2), 2) * rnd(i + 11);
      if (yy > (o.floor || 230)) continue; px(xx, yy, 2, 2, rnd(i + 13) < .6 ? col : colD); continue }
    const yy = rimY - reach * oc(life) * (.55 + .45 * rnd(i + 2)), spread = (rnd(i + 4) - .5) * (14 + 70 * life) + Math.sin(age * 2 + i) * 3 * life;
    const fade = o.fade ? 1 - clamp((age - dur * 1.4) / 2) : 1; if (fade <= 0 || !dith(R(cx + spread) & 3, R(yy) & 3, fade)) continue;
    px(cx + spread, yy, o.sz || 2, o.sz || 2, rnd(i + 6) < .55 ? col : colD);
  }
}
function ruler(x, yBot, yTop, u, label = true) { // vertical ruler with feet ticks, draws on with u
  const top = R(lerp(yBot, yTop, oc(u))); px(x, top, 2, yBot - top, P.ink); for (let f = 0; f <= 5; f++) { const yy = R(lerp(yBot, yTop, f / 5)); if (yy >= top) { px(x - 3, yy, 5, 1, P.ink); if (label && f) txt(String(f), x + 4, yy - 2, P.ink, 1, null) } }
  const ft = 5 * oc(u); return ft;
}
// ---------- Kalu (front close-up / medium). mood: shock | smug | scared | happy ----------
function kalu(cx, cy, u, mood, t, o = {}) {
  const open = o.talk ? env('k', t) : 0, bob = o.talk ? R(Math.sin(t * 9) * open) : 0; cy += bob;
  // hoodie shoulders
  ell(cx, cy + R(13 * u), R(11 * u), R(6 * u), P.ink); ell(cx, cy + R(13 * u), R(11 * u) - 1, R(6 * u) - 1, P.hood);
  { const bh = Math.max(R(8 * u), LH - (cy + R(14 * u))); px(cx - R(11 * u), cy + R(14 * u), R(22 * u), bh, P.hood); px(cx - R(11 * u), cy + R(14 * u), R(2 * u), bh, P.hoodD); px(cx - R(11 * u) - 1, cy + R(14 * u), 1, bh, P.ink); px(cx + R(11 * u), cy + R(14 * u), 1, bh, P.ink); const jy = cy + R(30 * u); if (jy < LH) { px(cx - R(10 * u), jy, R(20 * u), LH - jy, '#2d3a55'); px(cx - R(10 * u), jy, R(20 * u), 2, P.ink); px(cx, jy + R(4 * u), 1, LH, P.ink) } }
  px(cx - R(3 * u), cy + R(8 * u), R(6 * u), R(4 * u), P.hoodL); px(cx - R(2 * u), cy + R(11 * u), 1, R(5 * u), P.teal); px(cx + R(2 * u), cy + R(11 * u), 1, R(5 * u), P.teal);
  // neck + head
  px(cx - R(2 * u), cy + R(5 * u), R(4 * u), R(4 * u), P.skinD);
  ell(cx - R(5.2 * u), cy + u, R(1 * u), R(1.4 * u), P.skinD); ell(cx + R(5.2 * u), cy + u, R(1 * u), R(1.4 * u), P.skinD);
  ell(cx, cy, R(5.2 * u) + 1, R(5.6 * u) + 1, P.ink); ell(cx, cy, R(5.2 * u), R(5.6 * u), P.skin);
  for (let y = 0; y < R(5 * u); y++) px(cx + R(3.6 * u), cy - R(2 * u) + y, R(1.4 * u), 1, P.skinD);
  // high-top fade: flat-topped block of hair
  px(cx - R(5 * u) - 1, cy - R(10.4 * u) - 1, R(10 * u) + 3, R(6.2 * u) + 2, P.ink); px(cx - R(5 * u), cy - R(10.4 * u), R(10 * u) + 1, R(6.2 * u), P.hair);
  for (let i = 0; i < 4; i++) px(cx - R(4 * u) + i * R(2.6 * u), cy - R(9.8 * u), 1, 1, '#2c221c');
  px(cx - R(5.4 * u), cy - R(4.6 * u), R(1.2 * u), R(2.4 * u), P.hair); px(cx + R(4.3 * u), cy - R(4.6 * u), R(1.2 * u), R(2.4 * u), P.hair);
  // eyes
  const e = Math.max(3, R(2 * u)) + (mood === 'shock' || mood === 'scared' ? 1 : 0), ey = cy - R(1.4 * u);
  for (const q of [-1, 1]) {
    const ex = cx + q * R(2.2 * u) - R(e / 2);
    if (mood === 'smug') { px(ex - 1, ey + R(e / 2), e + 2, 2, P.ink); px(ex, ey + R(e / 2) + 2, e, 1, P.white) }
    else { px(ex - 1, ey - 1, e + 2, e + 2, P.ink); px(ex, ey, e, e, P.white); const pw = mood === 'shock' ? 1 : 2; const lk = o.look || 0; px(ex + R((e - pw) / 2) + lk, ey + R((e - pw) / 2), pw, pw, P.ink) }
    // brows
    const bw = Math.max(3, R(2.4 * u)), by = ey - R(1.4 * u) - (mood === 'shock' ? R(.8 * u) : 0);
    for (let i = 0; i < bw; i++) { const inner = q > 0 ? i : bw - 1 - i; const slope = mood === 'scared' ? -1 : mood === 'smug' ? (q > 0 ? .6 : 0) : mood === 'shock' ? -.4 : 0; px(cx + q * R(2.2 * u) - R(bw / 2) + i, by + R((bw - 1 - inner) * slope * .5), 1, Math.max(1, R(u * .45)), P.ink) }
  }
  // nose
  px(cx - 1, cy + R(.8 * u), Math.max(2, R(.9 * u)), Math.max(2, R(.8 * u)), P.skinD);
  // mouth
  const my = cy + R(2.9 * u), mw = R(3.2 * u);
  if (mood === 'happy' && open < .15) { px(cx - R(mw / 2), my, mw, 1, P.ink); px(cx - R(mw / 2) - 1, my - 1, 1, 1, P.ink); px(cx + R(mw / 2), my - 1, 1, 1, P.ink) }
  else if (mood === 'smug' && open < .15) { px(cx - R(mw / 2), my, mw, 1, P.ink); px(cx + R(mw / 2), my - 1, 1, 1, P.ink); px(cx + R(mw / 2) + 1, my - 2, 1, 1, P.ink) }
  else { const h = Math.max(mood === 'shock' ? 3 : 1, R(2.4 * u * Math.max(open, mood === 'shock' ? .6 : mood === 'scared' ? .25 : 0))); px(cx - R(mw / 2) - 1, my - 1, mw + 2, h + 2, P.ink); px(cx - R(mw / 2), my, mw, h, '#6e1f2a'); if (h > 3) px(cx - R(mw / 2) + 1, my, mw - 2, 1, P.white) }
  if (o.foam) { ell(cx + R(1.6 * u), my + 1, R(1.4 * u), R(.9 * u), P.foam); px(cx + R(1.5 * u), my, R(6 * u), 2, P.brush); px(cx + R(6.8 * u), my - 2, 3, 3, P.white) } // toothbrush in mouth
  if (mood === 'shock' || mood === 'scared') { const sx = cx + R(5.6 * u), sy = cy - R(4 * u) + R((t * 6) % 3); px(sx, sy, 1, 1, P.spray); px(sx - 1, sy + 1, 3, 2, P.spray); px(sx, sy + 3, 1, 1, P.spray) }
}
function arms(cx, cy, u, pose, t) { // over the hoodie
  const hand = (x, y) => { ell(x, y, R(1.5 * u), R(1.3 * u), P.ink); ell(x, y, R(1.5 * u) - 1, R(1.3 * u) - 1, P.skin) };
  if (pose === 'cross') { for (const q of [-1, 1]) { for (let i = 0; i < R(9 * u); i++) px(cx + q * R(9 * u) - q * i, cy + R(16 * u) + R(i * .25), 1, R(3 * u), P.hoodD) } hand(cx - R(1.5 * u), cy + R(18 * u)); hand(cx + R(1.5 * u), cy + R(17.5 * u)) }
  if (pose === 'thumb') { const yy = cy + R(11 * u); px(cx + R(8 * u), yy + R(2 * u), R(3 * u), R(9 * u), P.hoodD); hand(cx + R(9.5 * u), yy); px(cx + R(9 * u), yy - R(3 * u), R(1.2 * u), R(2.6 * u), P.ink); px(cx + R(9 * u) + 1, yy - R(3 * u) + 1, R(1.2 * u) - 2, R(2.6 * u) - 1, P.skin) }
  if (pose === 'hug') { px(cx - R(.5 * u), cy + R(7 * u), 3, R(9 * u), P.ink); px(cx - R(.5 * u) + 1, cy + R(7 * u), 1, R(9 * u), P.brush); px(cx - R(1 * u), cy + R(6 * u), 5, 3, P.white); hand(cx - R(1.6 * u), cy + R(15 * u)); hand(cx + R(1.6 * u), cy + R(14.6 * u)) }
  if (pose === 'cup') { cup(cx - R(12 * u), cy + R(3 * u), 0, t); hand(cx - R(10.5 * u), cy + R(7 * u)) }
}
// ---------- dark lab ----------
function lab(t) { px(0, 0, LW, LH, P.lab); for (let y = 0; y < 240; y++) for (let x = 0; x < LW; x++) if (dith(x, y, .35 * (1 - y / 240))) px(x, y, 1, 1, P.lab2); px(0, 232, LW, 88, '#0f1620'); px(0, 232, LW, 1, '#263247') }
function laserSheet(cx, top, bot, u, t) { if (u <= 0) return; const w = 26; for (let y = R(lerp(bot, top, oc(u))); y < bot; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) if (dith(R(x) & 3, y & 3, .22 + .05 * Math.sin(t * 6 + y * .2))) px(x, y, 1, 1, P.laserD);
  px(cx - 1, bot + 2, 3, 6, P.laser); box(cx - 4, bot + 8, 9, 6, '#2b3445') }
// ---------- scenes ----------
const ST = () => [0, T[1] - .1, T[2] - .08, T[3] - .08, T[4] - .1, T[5] - .08, T[6] - .1];
const SCENES = [
  // 0 HOOK: commercial lid-less toilet flushes, spray rises next to a ruler up to 5 FT; title on frame 1
  (t) => { const tF = .15; bathroom(t, { cupHi: t > wt('five', 0) ? 1 : 0 }); toilet(46, 232, { lid: 0 });
    const ft = ruler(84, 174, 74, pr(t, wt('flush', 0), wt('five', 0) + .3)); plume(t, tF, 50, 174, { reach: 100, dur: 3.4, n: 260, spawn: 2.4 });
    if (t > wt('flush', 0)) txt((ft >= 4.95 ? '5' : ft.toFixed(1)) + ' FT', 89, R(lerp(174, 74, ft / 5)) - 3, P.ink, 2, null);
    txtC('EVERY FLUSH', 90, 12, P.ink, 3, null); txtC('SPRAYS UP TO', 90, 32, P.ink, 3, null); const u = pr(t, wt('five', 0), wt('five', 0) + .25); if (u > 0) txtC('5 FEET', 90, 50, P.red, 3, null) },
  // 1 KALU at the sink, toothbrush in mouth, then cut-in to the toothbrush cup
  (t) => { const tc = wt('toothbrush', 1); if (t < tc - .05) { bathroom(t, { noCup: true }); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if (dith(x, y, .25)) px(x, y, 1, 1, '#cfe6e2'); kalu(90, 150, 6, 'shock', t, { talk: true, foam: true }); }
    else { bathroom(t, { cupHi: 1 }); plume(t, T[1] - 2, 60, 174, { reach: 140, dur: 3.2, n: 200, spawn: 3 }); txtC('RIGHT THERE', 126, 76, P.red, 2, null) } },
  // 2 LAB: green laser sheet lights the droplets; ROCKET plume; ruler 5 FT + timer to 8 s; source line
  (t) => { lab(t); const tl = wt('green', 2), tr = wt('rocket', 2), tf = wt('five', 2), te = wt('seconds', 2) + .2;
    const sh = t > tr && t < tr + .5 ? R(Math.sin(t * 60) * 1.4 * (1 - pr(t, tr, tr + .5))) : 0; g.save(); g.translate(sh, 0);
    // toilet silhouette
    g.globalAlpha = .55; toilet(70, 232, { lid: 0 }); g.globalAlpha = 1;
    laserSheet(74, 30, 220, pr(t, tl - .2, tl + .5), t);
    if (t < tr) plume(t, T[2] + .2, 74, 176, { reach: 30, dur: 2, n: 120, col: P.laser, colD: P.laserD, spawn: 4, sz: 1 });
    else plume(t, tr - .1, 74, 176, { reach: 146, dur: 1.4, n: 300, col: P.laser, colD: P.laserD, spawn: 1.6, sz: 1 });
    g.restore();
    if (t > tf - .1) { const ft = ruler(112, 176, 30, pr(t, tf, te)); txt((ft >= 4.95 ? '5' : ft.toFixed(1)) + ' FT', 118, R(lerp(176, 30, ft / 5)) - 3, P.amber, 2, P.lab); const s = 8 * pr(t, tf, te); txtC((s >= 7.99 ? '8' : s.toFixed(1)) + ' SEC', 90, 250, P.white, 3, P.lab) }
    txt('CU BOULDER - SCI REPORTS 2022', 4, 4, '#8aa0b8', 1, null); if (t > tr - .05 && t < tf) txtC('ROCKET!', 90, 36, P.laser, 4, P.lab) },
  // 3 KALU smug: 'I'll just close the lid' -> lid slams, thumbs up
  (t) => { const tcl = wt('close', 3), td = wt('DONE', 3); bathroom(t, {}); toilet(46, 232, { lid: 2, k: pr(t, tcl, tcl + .25) });
    kalu(128, 134, 4, t > td - .1 ? 'smug' : 'smug', t, { talk: true }); arms(128, 134, 4, t > td - .1 ? 'thumb' : 'cross', t);
    if (t > tcl && t < tcl + .3) { px(20, 170, 4, 1, P.ink); px(70, 170, 4, 1, P.ink) } },
  // 4 TWIST: lid closed, flush, spray squeezes out SIDEWAYS; floor / lid / walls light up; stamp NOPE; source
  (t) => { const tS = wt('sideways', 4), tFl = wt('floor', 4), tLi = wt('lid', 4, tFl), tWa = wt('walls', 4);
    const hi = (a) => t > a ? 1 - .5 * pr(t, a + .4, a + 1.2) : 0; bathroom(t, { floorHi: hi(tFl), wallHi: hi(tWa), noCup: false });
    toilet(46, 232, { lid: 2, k: 1, lidHi: hi(tLi) }); plume(t, wt('closed', 4) + .2, 50, 172, { mode: 'side', n: 420, spawn: 5 });
    if (t > tFl) txtC('FLOOR', 46, 276 - 20, P.white, 2); if (t > tLi) txtC('LID', 46, 150, P.white, 2); if (t > tWa) txtC('WALLS', 120, 76, P.ink, 2, P.white);
    const tn = T[4] + .25, un = pr(t, tn, tn + .3); if (un > 0 && t < wt('2024', 4)) { const z = un < 1 ? 5 - un : 4; txtC('NOPE', 90, 30, P.red, R(z), P.white) }
    if (t > wt('2024', 4) - .1) txt('U. OF ARIZONA STUDY 2024', 4, 4, P.ink, 1, null);
    if (t > tS - .05 && t < tFl) txtC('SIDEWAYS', 90, 30, P.red, 3, P.white);
    else if (t > wt('2024', 4) && t < tS - .05) { txtC('LID CLOSED.', 90, 26, P.ink, 3, null); txtC('FLUSH.', 90, 46, P.ink, 3, null) } },
  // 5 KALU horrified close-up, hugging his toothbrush, droplets drifting around him
  (t) => { px(0, 0, LW, LH, '#9fc1bc'); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if (dith(x, y, .5 * Math.hypot(x - 90, y - 150) / 170)) px(x, y, 1, 1, '#5d6f8a');
    for (let i = 0; i < 70; i++) { const x = R((rnd(i) * 180 + t * 6 * (rnd(i + 1) - .5)) % 180), y = R((rnd(i + 2) * 300 + t * 10) % 300); px(x, y, 1, 1, rnd(i + 3) < .5 ? P.spray : P.sprayD) }
    const z = 6 + .5 * sm(pr(t, T[5], E[5])); kalu(90, 140, z, 'scared', t, { talk: true, look: R(Math.sin(t * 3)) }); arms(90, 140, z, 'hug', t) },
  // 6 PAYOFF: disinfect + scrub the bowl; -99.99 % in the bowl water; then Kalu carries his toothbrush cup far away
  (t) => { const tD = wt('disinfect', 6), tSc = wt('SCRUB', 6), tM = wt('move', 6);
    if (t < tM - .35) { bathroom(t, { noCup: true }); toilet(46, 232, { lid: 1 });
      // spray bottle + brush
      const ub = pr(t, tD - .2, tD + .2); if (ub > 0) { const bx = 104, by = R(130 + (1 - oc(ub)) * 40); box(bx, by, 12, 22, P.mint); box(bx + 2, by - 6, 6, 6, P.white); px(bx + 8, by - 5, 6, 2, P.white); txt('BLEACH', bx - 4, by + 26, P.ink, 1, null);
        if (t > tD) for (let i = 0; i < 18; i++) { const a = t - tD - i * .03; if (a > 0 && a < .6) px(bx - 6 - a * 60, by - 4 + (rnd(i) - .5) * 14 * a, 1, 1, P.mint) } }
      if (t > tSc - .1) { const sx = 50 + R(Math.sin(t * 14) * 6); px(sx, 150, 2, 30, P.wood); box(sx - 3, 176, 8, 6, P.brush); for (let i = 0; i < 14; i++) { const bx = 34 + R(rnd(i) * 32), by = 172 - R(((t * 18 + rnd(i + 5) * 20) % 22)); ell(bx, by, 1, 1, P.white) }
        txtC('-99.99%', 100, 40, P.amber, 4); txtC('IN THE BOWL WATER', 96, 64, P.ink, 2, null) } }
    else { bathroom(t, { noCup: true }); toilet(46, 232, { lid: 2, k: 1 }); const u = pr(t, tM - .35, E[6] + .4), x = R(lerp(110, 215, sm(u)));
      kalu(x, 150, 4, 'happy', t, {}); arms(x, 150, 4, 'cup', t);
      if (u > .15) txtC('BYE BYE GERMS', 90, 24, P.ink, 3, null) } },
];
// ---------- compositing: Bayer pixel-dissolve between scenes + whole-pixel push-in ----------
let tmp = null;
function scene(i, t) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, LW, LH); SCENES[i](t) }
const ZOOM = [[1, 1.04], [1.06, 1.06], [1, 1.05], [1, 1.05], [1, 1.04], [1.02, 1.08], [1, 1.03]], FOC = [[60, 150], [90, 150], [80, 150], [100, 160], [60, 190], [90, 140], [80, 170]];
export function draw(t) {
  const S0 = ST(); let i = 0; for (let k = 1; k < SCENES.length; k++) if (t >= S0[k]) i = k;
  scene(i, t); const D = .3, u = i ? pr(t, S0[i], S0[i] + D) : 1;
  if (u < 1) { const cur = g.getImageData(0, 0, LW, LH); scene(i - 1, t); const prev = g.getImageData(0, 0, LW, LH);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { if (u * 16 > BAYER[((y >> 1) & 3) * 4 + ((x >> 1) & 3)]) { const q = (y * LW + x) * 4; prev.data[q] = cur.data[q]; prev.data[q + 1] = cur.data[q + 1]; prev.data[q + 2] = cur.data[q + 2] } }
    g.putImageData(prev, 0, 0) }
  const z0 = ZOOM[i], tt = pr(t, S0[i], i < S0.length - 1 ? S0[i + 1] : DUR), z = lerp(z0[0], z0[1], sm(tt)), [fx, fy] = FOC[i];
  const sw = LW / z, sh = LH / z, sx = clamp(fx - sw * (fx / LW), 0, LW - sw), sy = clamp(fy - sh * (fy / LH), 0, LH - sh);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(low, sx, sy, sw, sh, 0, 0, W, H);
  const gr = G.filter(x => t >= x.s - .03 && t < x.e); const key = gr.length ? KEYS[gr[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1700, 'n'); c.restore();
}
const KEYS = [/^(FIVE|invisible)/, /^(TOOTHBRUSH|FEET)/, /^(ROCKET|eight)/, /^(lid|DONE)/, /^SIDEWAYS/, /^(BATHROOM|nowhere)/, /^(SCRUB|toothbrush)/];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4 || /[.!?]$/.test(cur.txt)) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
  }
  cur && G.push(cur); for (let k = 0; k < G.length; k++) G[k].e = k < G.length - 1 ? (G[k + 1].line === G[k].line ? G[k + 1].s : Math.min(G[k + 1].s, G[k].e + .5)) : G[k].e + .8;
}
export const cues = [];
