// 2026-12-05 FunWithKen Short "Phantom vibration" (Type 2 relatable comedy with one real fact). Family A flat cinematic 2D (toon engine, kp goggle-eye toon).
// College library at night (exam season). Battery feels his phone buzz; Kalu is holding it. Two CLEAN explainer boards (no boxes): 9 of 10 students, why the brain fakes the buzz.
// Effects: whip-pan ghost blur between speakers, slow push-ins, punch-in + soft flash on reveals, kinetic type reveal, draw-on arrow, count-up, vibration ripples.
import { W, H, bind, lerp, clamp, ease, back, easeOut, fillEll, ell, poly, blob, line, rrect, shadowBlob, OUT, dark, light, groupWords, finish } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
let c, groups = [];
const KEYS = /^(buzz|hand|nine|fake|message|wrong|ignore|mom|real)/i;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w) }
const L = META.lines;   // [sp,start,end]
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i < a.length ? (a[Math.max(0, i)] || 0) : 0 };
const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
const nz = (t, k) => Math.sin(t * 17.3 + k) * .5 + Math.sin(t * 9.1 + k * 2) * .5;
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const tk = (i, t, pad = .12) => t >= L[i][1] - .03 && t < L[i][2] + pad;
// looks (new for this Short): Kalu square head, short cap hair, maroon tee, navy trousers, white sneakers; Battery auburn hair, blue-frame clear specs, lavender shirt, olive chinos
const KALU = { skin: '#5C3A21', hair: 'kaluSq', head: 'square', hairCol: '#120E0B', top: 'tee', topCol: '#8E2F3C', pant: '#24324F', shoe: '#F3F1EA', stubble: true };
const BATT = { skin: '#D2A274', hair: 'battery', hairCol: '#4A2A1B', specs: 'clear', specCol: '#2E6FD8', top: 'shirt', topCol: '#9C88D9', pant: '#6B6A3F', shoe: '#5A3A22' };
const BX = 300, KX = 790, HIPY = 1330, S = .8, FLOOR = 1545;
const CALL = L[6][1] - .95;   // real buzz starts (matches asm.py)
const B1 = [L[2][1] - .12, L[2][2] + .18], B2 = [L[4][1] - .12, L[4][2] + .16];   // board windows
// world position of a kp hand (local arm pose relative to the near shoulder)
const handW = (x, flip, h, st = 0) => [x + (flip ? -1 : 1) * (-70 + h[0]) * S, HIPY - st * 205 * S + (-300 + h[1]) * S];
// ---- camera: [t, zoom, cx, cy] ----
const KP = { e: [70, 90], h: [190, 70], hand: 'fist' };   // Kalu holding the phone out toward Battery at chest height
function camKeys() {
  const kh = handW(KX, true, KP.h);
  return [[0, 1.3, 545, 1130], [.5, 1.34, 545, 1125], [L[0][2] - 1.6, 1.5, 680, 1080], [L[0][2] - 1.25, 1.85, kh[0] + 30, kh[1] + 10], [L[0][2] + .5, 1.95, kh[0] + 30, kh[1] + 10],
    [L[1][1] - .1, 1.95, kh[0] + 30, kh[1] + 10], [L[1][1] + .16, 1.6, BX + 60, 1050], [L[1][2] + .2, 1.75, BX + 60, 1060],
    [L[3][1] - .1, 1.75, BX + 60, 1060], [L[3][1] + .12, 1.9, BX + 40, 1140], [L[3][2] + .3, 2.05, BX + 50, 1170],
    [L[5][1] - .1, 1.3, 545, 1120], [L[5][1] + .12, 1.3, 545, 1120], [L[5][2], 1.4, 530, 1110],
    [CALL + .05, 1.4, 530, 1110], [CALL + .3, 2.5, kh[0] + 10, kh[1] + 20], [L[6][1] + .9, 2.55, kh[0] + 10, kh[1] + 20], [L[6][1] + 1.15, 1.6, KX - 60, 1020], [L[6][2] + .1, 1.7, KX - 60, 1010],
    [L[7][1] - .05, 1.7, KX - 60, 1010], [L[7][1] + .18, 1.35, 540, 1110], [DUR, 1.42, 540, 1110]];
}
let CK = null;
function cam(t) {
  if (!CK) CK = camKeys();
  let i = 0; while (i < CK.length - 2 && t >= CK[i + 1][0]) i++;
  const a = CK[i], b = CK[i + 1], d = b[0] - a[0], u = clamp((t - a[0]) / d), e = d < .4 ? sm(u) : ease(u);
  let z = lerp(a[1], b[1], e), cx = lerp(a[2], b[2], e), cy = lerp(a[3], b[3], e);
  const v = Math.hypot(b[2] - a[2], b[3] - a[3]) / Math.max(.05, d) * (u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0);
  // tiny shake on the final lunge (<=4 px)
  if (t > L[7][1]) { const k = clamp(1 - (t - L[7][1]) / 1.4); cx += Math.sin(t * 60) * 3 * k; cy += Math.cos(t * 47) * 3 * k }
  return { z, cx, cy, blur: v > 700 ? clamp((v - 700) / 2200, 0, 1) : 0 };
}
// ---- world: college library at night ----
const BOOK = ['#C8553D', '#2A6F97', '#E9C46A', '#588157', '#8E5572', '#F4A261', '#3D5A80', '#B5838D', '#6D597A', '#D4A373'];
function library(t) {
  c.fillStyle = '#2B2340'; c.fillRect(-1600, -900, 4300, 2600);
  // tall arched window with night city and moon (centre back)
  rrect(400, 230, 290, 560, 145, '#1B2A4A', () => {
    fillEll(600, 360, 34, 34, '#F6E7B0'); fillEll(612, 352, 30, 30, '#1B2A4A');
    c.fillStyle = '#0F1830'; for (const [x, w, h] of [[400, 70, 180], [470, 60, 240], [530, 80, 150], [610, 50, 210], [650, 60, 170]]) c.fillRect(x, 790 - h, w, h);
    c.fillStyle = '#F2C66D'; for (let i = 0; i < 26; i++) { const x = 410 + (i * 53) % 270, y = 640 + (i * 37) % 140; if (((i * 7) % 5) && Math.sin(t * .7 + i) > -.6) c.fillRect(x, y, 7, 9) }
  }, 7);
  line([[545, 240], [545, 790]], 8, '#3B2A1E'); line([[400, 520], [690, 520]], 8, '#3B2A1E');
  // bookshelves left and right
  for (const [x0, w] of [[-260, 600], [740, 620]]) {
    rrect(x0, 160, w, 1260, 6, '#5A3A26', null, 7);
    for (let r = 0; r < 6; r++) {
      const y = 220 + r * 200; c.fillStyle = '#3E2819'; c.fillRect(x0 + 18, y + 150, w - 36, 22);
      let x = x0 + 26, k = r * 3 + (x0 > 0 ? 5 : 0);
      while (x < x0 + w - 60) { const bw = 26 + (k * 13) % 22, bh = 110 + (k * 29) % 38, col = BOOK[k % BOOK.length]; const tilt = (k % 11 === 0) ? .18 : 0;
        c.save(); c.translate(x, y + 150); c.rotate(tilt); c.fillStyle = col; c.fillRect(0, -bh, bw, bh); c.fillStyle = dark(col, .25); c.fillRect(0, -bh + 18, bw, 6); c.fillRect(0, -26, bw, 6); c.strokeStyle = OUT; c.lineWidth = 3; c.strokeRect(0, -bh, bw, bh); c.restore();
        x += bw + (tilt ? 18 : 3); k++ }
    }
  }
  // warm light pools on the wall
  const g = c.createRadialGradient(545, 1180, 40, 545, 1180, 620); g.addColorStop(0, 'rgba(255,214,140,.32)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(-300, 500, 1700, 1100);
  // floor
  c.fillStyle = '#6E4A33'; c.fillRect(-1600, FLOOR - 120, 4300, 1300); c.fillStyle = '#5A3B28'; c.fillRect(-1600, FLOOR - 120, 4300, 14);
  for (let x = -700; x < 1900; x += 180) line([[x, FLOOR - 106], [x - 140, 2100]], 3, '#5E3F2B', false);
}
function table(t, lit) {
  // round reading table between them, banker's lamp, open books, tea glass
  shadowBlob(545, FLOOR + 10, 240, 24, .3);
  rrect(530, 1300, 30, 240, 6, '#3E2819', null, 5);
  ell(545, 1300, 230, 46, '#8A5A3B', () => { c.fillStyle = '#7A4E33'; c.fillRect(300, 1310, 500, 40) }, 6);
  // books
  poly([[430, 1270], [540, 1258], [548, 1296], [436, 1306]], '#F6F0E1', () => { line([[470, 1272], [520, 1268]], 2, '#B9B0A0'); line([[468, 1284], [524, 1279]], 2, '#B9B0A0') }, 4);
  poly([[548, 1258], [652, 1270], [648, 1306], [552, 1296]], '#F6F0E1', () => { line([[570, 1272], [630, 1278]], 2, '#B9B0A0') }, 4);
  // lamp
  rrect(620, 1232, 16, 48, 4, '#C9A227', null, 4); ell(628, 1286, 34, 9, '#C9A227', null, 4);
  poly([[580, 1238], [676, 1238], [662, 1206], [594, 1206]], '#2F7D4F', () => { c.fillStyle = light('#2F7D4F', .25); c.fillRect(590, 1210, 70, 6) }, 5);
  c.save(); c.globalAlpha = .22 + Math.sin(t * 3) * .02; fillEll(628, 1262, 70, 26, '#FFE6A8'); c.restore();
  // chai glass
  rrect(462, 1238, 30, 40, 6, 'rgba(230,200,150,.9)', () => { c.fillStyle = '#B5793C'; c.fillRect(462, 1252, 30, 26) }, 3);
  for (let i = 0; i < 2; i++) { const u = (t * .5 + i * .5) % 1; c.save(); c.globalAlpha = (1 - u) * .35; line([[470 + i * 12, 1230 - u * 40], [476 + i * 12, 1215 - u * 40], [470 + i * 12, 1200 - u * 40]], 3, '#FFFFFF'); c.restore() }
}
function stool(x) { rrect(x - 70, HIPY + 6, 140, 26, 8, '#3E2819', null, 5); line([[x - 50, HIPY + 30], [x - 64, FLOOR - 10]], 12, '#3E2819', false); line([[x + 50, HIPY + 30], [x + 64, FLOOR - 10]], 12, '#3E2819', false) }
// vibration ripples (meaning: buzz)
function ripple(x, y, t0, t, col = '#FFE08A') {
  for (let k = 0; k < 3; k++) { const u = ((t - t0) * 1.6 + k / 3) % 1; if (t < t0) return; c.save(); c.globalAlpha = (1 - u) * .8; c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 18 + u * 70, -Math.PI * .85, -Math.PI * .15); c.stroke(); c.beginPath(); c.arc(x, y, 18 + u * 70, Math.PI * .15, Math.PI * .85); c.stroke(); c.restore() }
}
function phone(x, y, t, lit, ring) {
  const jx = ring ? Math.sin(t * 95) * 2.5 : 0;
  c.save(); c.translate(x + jx, y); c.rotate(-.12);
  rrect(-26, -50, 52, 100, 10, '#1D2230', () => {
    c.fillStyle = lit ? '#2B9C6A' : '#26304A'; c.fillRect(-21, -44, 42, 86);
    if (lit) { fillEll(0, -16, 12, 12, '#F7E2C6'); fillEll(0, -20, 5, 5, '#8A5A3B'); c.fillStyle = '#FFFFFF'; c.font = '900 13px Inter'; c.textAlign = 'center'; c.fillText('MOM', 0, 10); c.font = '800 8px Inter'; c.fillText('4th call', 0, 22);
      fillEll(-10, 34, 6, 6, '#E5484D'); fillEll(10, 34, 6, 6, '#3CCB7F') }
  }, 4);
  c.restore();
  if (ring) ripple(x + jx, y, CALL, t, '#9CF0C4');
}
// ---- Battery (left, faces right) ----
const B_REST = { near: { e: [30, 150], h: [140, 250], hand: 'rest' }, far: { e: [40, 140], h: [150, 240], hand: 'rest' } };
function battState(t) {
  let f = { brow: .1, look: [.6, 0], mouth: 'flat', lid: .1 }, arms = B_REST, lean = 0, hop = 0, turn = .55, tilt = 0, nod = 0;
  const talk = (k = 1, lo = .12, hi = .85) => clamp(env('b', t) * k, lo, hi);
  if (t < L[0][1] + .5) { const j = sm(t / .2) * (1 - sm((t - .5) / .3)); f = { brow: .7, browUp: 1, eye: 1.2, pupil: .6, look: [.1, .7], mouth: 'o', open: .5 }; hop = j * 20; arms = { ...B_REST, near: { e: [40, 140], h: [150, 288 + Math.sin(t * 30) * 6], hand: 'open' } } }   // jolt at the phantom buzz
  else if (t < L[1][1] - .05) { f = { brow: .55, browUp: .5, eye: 1.05, look: [.7, -.1], mouth: 'flat', lid: 0 }; arms = { ...B_REST, near: { e: [40, 140], h: [150, 288], hand: 'open' } } }     // hand on the pocket, listening
  else if (tk(1, t)) { f = { brow: .8, browUp: 1, eye: 1.15, pupil: .7, look: [.7, -.1], mouth: 'talk', open: talk(1.1, .25, .95), wide: .3 + nz(t * 2, 1) * .05 }; lean = .05; hop = Math.abs(Math.sin(t * 11)) * (env('b', t) > .4 ? 8 : 0);
    arms = { far: { e: [80, 60], h: [170, -20 + Math.sin(t * 9) * 12], hand: 'open' }, near: { e: [40, 140], h: [150, 280 + Math.abs(Math.sin(t * 14)) * -24], hand: 'open' } } }   // slaps the pocket, waves
  else if (t < L[3][1] - .05) { f = { brow: .6, browUp: .6, eye: 1.1, look: [.7, 0], mouth: 'o', open: .3 } }
  else if (tk(3, t, .5)) { f = { brow: .9, browUp: 1, eye: 1.25, pupil: .5, look: [.25, .9], mouth: env('b', t) > .06 ? 'talk' : 'o', open: talk(.6, .1, .4), wide: .18 }; turn = .35; tilt = .12; nod = .25;
    arms = { ...B_REST, near: { e: [30, 150], h: [150, 280], hand: 'open' } } }   // stares down at his own leg, whispering
  else if (t < L[5][1] - .05) { f = { brow: .7, browUp: .6, eye: 1.1, look: [.6, .2], mouth: 'flat' } }
  else if (tk(5, t, .1)) { const laugh = env('b', t) > .5; f = { brow: -.2, lid: .2, look: [.6, -.1], mouth: laugh ? 'laugh' : 'talk', open: talk(1, .2, .9), wide: .3, closed: (t - L[5][1]) < .5 ? 'happy' : null }; lean = -.06;
    arms = { near: { e: [70, 110], h: [170, 40], hand: 'fist' }, far: { e: [60, 110], h: [140, 30], hand: 'fist' } } }   // leans back, arms folded, smug
  else if (t < L[7][1] - .05) { const ring = t > CALL; f = ring ? { brow: .5, browUp: .4, eye: 1.05, look: [.8, .1], mouth: 'flat' } : { brow: -.2, lid: .25, look: [.6, -.1], mouth: 'smirk' }; lean = ring ? 0 : -.06;
    if (t > L[6][1] + 1.6) f = { brow: .95, browUp: 1, eye: 1.3, pupil: .45, look: [.8, 0], mouth: 'o', open: .8 };
    arms = ring ? B_REST : { near: { e: [70, 110], h: [170, 40], hand: 'fist' }, far: { e: [60, 110], h: [140, 30], hand: 'fist' } } }
  else { f = { brow: .95, browUp: 1, eye: 1.3, pupil: .5, look: [.9, 0], mouth: 'talk', open: talk(1.2, .4, 1), wide: .34 }; const u = sm((t - L[7][1]) / .3); lean = .16 * u; hop = Math.abs(Math.sin(t * 12)) * 10;
    arms = { near: { e: [120, 30], h: [270, 0 + Math.sin(t * 20) * 14], hand: 'open' }, far: { e: [110, 20], h: [260, -30 + Math.cos(t * 20) * 14], hand: 'open' } } }   // lunges for the phone
  if (!f.closed && blink(t, .7) && !(t > L[7][1])) f = { ...f, closed: 'flat' };
  return { face: f, arms, lean, hop, turn, headTilt: tilt, nod };
}
// ---- Kalu (right, faces left) ----
const K_REST = { near: { e: [30, 150], h: [140, 250], hand: 'rest' }, far: { e: [40, 140], h: [150, 240], hand: 'rest' } };
function kaluState(t) {
  let f = { brow: -.1, lid: .2, look: [.6, 0], mouth: 'flat' }, arms = { ...K_REST, near: KP }, lean = 0, hop = 0, tilt = 0, nod = 0;
  const talk = (k = 1, lo = .12, hi = .85) => clamp(env('k', t) * k, lo, hi);
  if (tk(0, t)) { const rev = t > L[0][2] - 1.5; f = { brow: rev ? -.5 : .15, browUp: rev ? .4 : .5, lid: rev ? 0 : .25, eye: rev ? 1.1 : 1, look: [.7, 0], mouth: 'talk', open: talk(rev ? 1.1 : .7, .12, .9), wide: .26 + nz(t * 1.7, 1) * .04 }; lean = rev ? .08 : .04; tilt = rev ? -.05 : .05 }
  else if (t < L[2][1]) { f = { brow: -.2, lid: .3, look: [.7, 0], mouth: 'smirk' } }
  else if (tk(2, t)) { f = { brow: -.3, browUp: .6, eye: 1.1, look: [.7, 0], mouth: 'talk', open: talk(1, .2, .9), wide: .3 } }
  else if (tk(4, t)) { f = { brow: .2, browUp: .7, eye: 1.1, look: [.7, -.1], mouth: 'talk', open: talk(1, .15, .9), wide: .28 } }
  else if (tk(5, t, .1)) { f = { brow: .1, lid: .45, look: [.7, .1], mouth: 'flat' }; nod = Math.max(0, Math.sin(t * 2)) * .2 }
  else if (t < L[7][1] - .05) { const sp = tk(6, t); f = { brow: sp ? .25 : .1, lid: sp ? .35 : .5, look: t < L[6][1] ? [-.2, .7] : [.7, 0], mouth: sp ? 'talk' : 'flat', open: talk(.8, .1, .7), wide: .22 };
    if (sp && t > L[6][2] - 1.1) f = { ...f, brow: -.3, browUp: .6, lid: 0, eye: 1.1 } }   // deadpan, crack at "fourth call?!"
  else { f = { brow: .4, browUp: .8, eye: 1.15, look: [.7, 0], mouth: 'o', open: .5 }; lean = -.08 }
  if (!f.closed && blink(t, .2)) f = { ...f, closed: 'flat' };
  return { face: f, arms, lean, hop, headTilt: tilt, nod, turn: .55 };
}
// ---- clean explainer boards (screen space, no boxes) ----
const NAVY = '#14213D', CREAM = '#F4EFE3', BLUE = '#8FB0FF', AMBER = '#FFB84C', MINT = '#3CCB7F', CORAL = '#FF6B6B';
function txt(s, x, y, size, col, align = 'center', wt = 900) { c.font = `${wt} ${size}px Inter`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) }
function boardIn(t, w) { const a = sm((t - w[0]) / .22) * (1 - sm((t - w[1] + .2) / .2)); return a }
function board1(t) {
  const a = boardIn(t, B1); if (a <= 0) return; const lt = t - B1[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * 120, 0); c.fillStyle = NAVY; c.fillRect(-200, 0, W + 400, H);
  // kinetic headline: words slide up one by one
  const words = [['PHANTOM', CREAM], ['VIBRATION', BLUE]];
  words.forEach(([w, col], i) => { const u = easeOut((lt - .1 - i * .18) / .35); c.save(); c.globalAlpha = a * u; txt(w, W / 2, 330 + i * 120 + (1 - u) * 50, 108, col); c.restore() });
  // 10 phones, 9 buzz on
  const on = Math.floor(clamp((lt - .9) / 1.3) * 9 + .001);
  for (let i = 0; i < 10; i++) { const col = i % 5, row = Math.floor(i / 5), x = 220 + col * 160, y = 760 + row * 230, pop = back(clamp((lt - .45 - i * .04) / .3));
    c.save(); c.translate(x, y); c.scale(pop, pop); const lit = i < on, sh = lit ? Math.sin(t * 70 + i) * 3 : 0;
    c.translate(sh, 0); c.beginPath(); c.roundRect(-40, -72, 80, 144, 16); c.fillStyle = lit ? AMBER : '#2C3A5E'; c.fill();
    c.beginPath(); c.roundRect(-30, -58, 60, 108, 8); c.fillStyle = lit ? '#FFE3B0' : '#22304F'; c.fill();
    if (lit) { c.strokeStyle = AMBER; c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); c.arc(0, 0, 70, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); c.stroke() } }
    c.restore() }
  // count-up 9 / 10
  const n = Math.round(clamp((lt - .9) / 1.3) * 9);
  if (lt > .8) { const u = back(clamp((lt - .8) / .3)); c.save(); c.translate(W / 2, 1300); c.scale(u, u); txt(String(n), -70, 0, 200, AMBER, 'right'); txt('/ 10', -40, 20, 110, CREAM, 'left'); c.restore();
    c.save(); c.globalAlpha = a * clamp((lt - 1.2) / .3); txt('students felt a buzz that never happened', W / 2, 1440, 40, CREAM, 'center', 800); c.restore() }
  c.save(); c.globalAlpha = a * .6; txt('DROUIN ET AL. · COMPUTERS IN HUMAN BEHAVIOR · 2012', W / 2, 1530, 26, CREAM, 'center', 800); c.restore();
  c.restore();
}
function board2(t) {
  const a = boardIn(t, B2); if (a <= 0) return; const lt = t - B2[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * -120, 0); c.fillStyle = CREAM; c.fillRect(-200, 0, W + 400, H);
  // left: tiny itch on a leg outline
  const u0 = easeOut(lt / .4); c.save(); c.globalAlpha = a * u0; c.lineWidth = 10; c.strokeStyle = NAVY; c.lineCap = 'round';
  c.beginPath(); c.moveTo(140, 420); c.quadraticCurveTo(190, 700, 170, 980); c.lineTo(310, 980); c.quadraticCurveTo(340, 700, 340, 420); c.closePath(); c.fillStyle = '#4F6FA8'; c.fill(); c.stroke();
  c.lineWidth = 6; c.strokeStyle = '#2E4775'; c.beginPath(); c.moveTo(170, 470); c.quadraticCurveTo(250, 560, 330, 470); c.stroke(); c.strokeStyle = '#E8C36A'; c.lineWidth = 4; c.setLineDash([10, 9]); c.beginPath(); c.moveTo(176, 490); c.quadraticCurveTo(250, 575, 324, 490); c.stroke(); c.setLineDash([]);
  for (let k = 0; k < 3; k++) { const w = Math.sin(t * 20 + k) * 6; c.strokeStyle = '#E07A5F'; c.lineWidth = 6; c.beginPath(); c.moveTo(220 + k * 18, 640 + w); c.lineTo(232 + k * 18, 620 - w); c.lineTo(244 + k * 18, 640 + w); c.stroke() }
  txt('tiny itch', 240, 1040, 46, NAVY, 'center', 800); c.restore();
  // draw-on arrow to the brain
  const ua = clamp((lt - .6) / .5); if (ua > 0) { c.save(); c.strokeStyle = '#334FB4'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(380, 680); c.lineTo(380 + 200 * ua, 640 - 60 * ua); c.stroke();
    if (ua > .95) { c.beginPath(); c.moveTo(580, 580); c.lineTo(548, 572); c.moveTo(580, 580); c.lineTo(560, 606); c.stroke() } c.restore() }
  // brain with goggle eyes, shouting MESSAGE?!
  const ub = back(clamp((lt - 1.0) / .35));
  if (ub > 0) { c.save(); c.translate(790, 560); c.scale(ub, ub); const jig = Math.sin(t * 30) * (lt > 1.6 && lt < 3.4 ? 4 : 0); c.translate(jig, 0);
    blob([[-150, 20], [-140, -90], [-60, -150], [40, -150], [130, -100], [160, 0], [120, 90], [-110, 95]], '#F4A6B8', () => { line([[-80, -100], [-40, -40], [-90, 10]], 5, '#D97D95'); line([[40, -120], [10, -50], [60, 0]], 5, '#D97D95'); line([[110, -40], [80, 30]], 5, '#D97D95') }, 6);
    for (const ex of [-40, 40]) { ell(ex, 0, 34, 40, '#FFFFFF', null, 5); fillEll(ex + 6, 6, 13, 13, '#16100C') }
    ell(0, 62, 22, 18, '#5A1717', null, 5); c.restore() }
  if (lt > 1.6) { const um = back(clamp((lt - 1.6) / .25)); c.save(); c.translate(790, 330); c.scale(um, um); c.rotate(-.06); txt('MESSAGE?!', 0, 0, 92, AMBER); c.restore() }
  // bottom rows: false alarm fine / missed call worse (key words coloured, no boxes)
  const r1 = easeOut((lt - 3.2) / .35), r2 = easeOut((lt - 3.7) / .35);
  if (r1 > 0) { c.save(); c.globalAlpha = a * r1; c.translate(-40 * (1 - r1), 0); txt('✓', 150, 1230, 80, MINT, 'center'); txt('false alarm', 220, 1230, 64, NAVY, 'left'); txt('= fine', 640, 1230, 64, MINT, 'left'); c.restore() }
  if (r2 > 0) { c.save(); c.globalAlpha = a * r2; c.translate(-40 * (1 - r2), 0); txt('✗', 150, 1360, 80, CORAL, 'center'); txt('missed call', 220, 1360, 64, NAVY, 'left'); txt('= worse', 640, 1360, 64, CORAL, 'left'); c.restore() }
  c.save(); c.globalAlpha = a * .55; txt('SIGNAL-DETECTION EXPLANATION · ROTHBERG ET AL. BMJ 2010', W / 2, 1530, 26, NAVY, 'center', 800); c.restore();
  c.restore();
}
// captions: plain text, dark outline, 1-2 key words amber, NO box (owner 2026-12-05), 62 px
function caps(t, y = 1690) {
  let g = null; for (const k of groups) if (t >= k.s - .04 && t < k.e) g = k; if (!g) return;
  const u = clamp((t - g.s) / .11), z = lerp(.8, 1, back(u)); c.save(); c.translate(W / 2, y); c.scale(z, z); c.font = '900 62px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  const parts = g.txt.split(' '), sp = 20, ws = parts.map(p => c.measureText(p).width); const tw = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1); const fit = tw > 960 ? 960 / tw : 1; c.scale(fit, fit); let x = -tw / 2;
  parts.forEach((p, i) => { c.lineJoin = 'round'; c.strokeStyle = 'rgba(10,8,20,.95)'; c.lineWidth = 14; c.strokeText(p, x, 0); c.fillStyle = KEYS.test(p.replace(/^\W+/, '')) ? AMBER : '#FFFFFF'; c.fillText(p, x, 0); x += ws[i] + sp }); c.restore();
}
function scene(t) {
  library(t); table(t);
  stool(BX); stool(KX);
  const b = battState(t), k = kaluState(t);
  shadowBlob(BX + 60, FLOOR + 4, 120, 14, .25); shadowBlob(KX - 60, FLOOR + 4, 120, 14, .25);
  kpSeated({ ...BATT, x: BX, y: HIPY, s: S, ...b });
  // phantom buzz ripples on Battery's pocket (frame 1) and again in his memory as he pats it
  const pocket = [BX + 95 * S, HIPY - 20 * S];
  if (t < .9) ripple(pocket[0], pocket[1], 0, t);
  kpSeated({ ...KALU, x: KX, y: HIPY, s: S, flip: true, ...k });
  const ph = handW(KX, true, KP.h); phone(ph[0] - 2, ph[1] - 14, t, t > CALL && t < L[7][2] + .4, t > CALL && t < L[6][1] + 1.2);
}
export function draw(t) {
  const cm = cam(t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2B2340'; c.fillRect(0, 0, W, H);
  const ghosts = cm.blur > .05 ? [-1, -.5, 0, .5, 1] : [0];
  for (const gi of ghosts) { c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur + .05; c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 70, -cm.cy); scene(t); c.restore() }
  c.restore();
  // soft punch flashes on the reveals (MY HAND, real call, GIVE IT)
  for (const ft of [L[0][2] - 1.25, CALL + .05, L[7][1] + .05]) { const pf = clamp(1 - Math.abs(t - ft) / .1); if (pf > 0) { c.save(); c.globalAlpha = pf * .28; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  board1(t); board2(t);
  caps(t); finish(t);
}
export const cues = [];
