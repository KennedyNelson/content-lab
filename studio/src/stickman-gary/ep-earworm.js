// 2026-12-12 FunWithKen Short "Earworm off switch" (Type 2 relatable comedy with real facts). Family A flat cinematic 2D (toon engine, kp goggle-eye toon).
// Late-night laundromat. Battery has an invented jingle ("Fresh-o, fresh-o, bubble POP") stuck in his head; Kalu explains earworms and two tested fixes
// (chewing gum, a just-right anagram). Payoff: the tune jumps to Kalu. Four CLEAN boards (no boxes): 90%+ weekly, snippet loop, gum, anagram + difficulty gauge.
// Effects: kinetic type hook, whip-pan ghost blur, slow push-ins, punch-in + soft flash, count-up, draw-on replay loop, tile shuffle, gauge needle, light leak, gold poster.
import { W, H, bind, lerp, clamp, ease, back, easeOut, fillEll, ell, poly, line, rrect, shadowBlob, OUT, dark, light, groupWords, finish } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
let c, groups = [], WORDS = [];
const KEYS = /^(OFF|ninety|WEEK|week|snippet|replay|gum|anagram|GONE|NO)/;
export function init(cx, w) { c = cx; bind(c); WORDS = w; groups = groupWords(w); keyTimes() }
const L = META.lines;   // [sp,start,end]
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i < a.length ? (a[Math.max(0, i)] || 0) : 0 };
const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
const nz = (t, k) => Math.sin(t * 17.3 + k) * .5 + Math.sin(t * 9.1 + k * 2) * .5;
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const tk = (i, t, pad = .12) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const wt = (re, line, from = 0) => { const w = WORDS.find(x => x.line === line && x.s >= from && re.test(x.w)); return w ? w.s : L[line][1] };
// looks (new for this Short): Kalu curly top, teal tee, charcoal trousers, cream sneakers; Battery top-knot, orange-frame clear specs, mustard shirt, denim shorts, white sneakers
const KALU = { skin: '#5A3820', hair: 'curly', hairCol: '#16110E', top: 'tee', topCol: '#2F8F83', pant: '#3A3A46', shoe: '#EDE5D2', stubble: true };
const BATT = { skin: '#D6A77A', hair: 'topknot', hairCol: '#2A1A12', band: '#E5484D', specs: 'clear', specCol: '#E0703A', top: 'shirt', topCol: '#E9B949', pant: '#4B6A9B', shorts: true, shoe: '#F6F4EE' };
const BX = 300, KX = 790, HIPY = 1330, S = .8, FLOOR = 1545;
const headW = (x, flip) => [x + (flip ? -1 : 1) * 6 * S, HIPY - 470 * S];
// key moments
let T_OFF, T_SHOWER, T_MEET, T_DREAM, T_OVER, T_GONE, T_NO, B1;
function keyTimes() { T_OFF = wt(/^OFF/, 0); T_SHOWER = wt(/SHOWER/, 1); T_MEET = wt(/MEETING/, 1); T_DREAM = wt(/DREAMS/, 1); T_OVER = wt(/^Over$/, 2); T_GONE = wt(/GONE/, 9); T_NO = wt(/^NO/, 10); B1 = [T_OVER - .15, L[2][2] + .15] }
const B2 = [L[4][1] - .1, L[4][2] + .12], B3 = [L[6][1] - .1, L[6][2] + .12], B4 = [L[8][1] - .1, L[8][2] + .14];
// ---- camera: [t, zoom, cx, cy] ----
const KH = headW(KX, true), BH = headW(BX, false);
function camKeys() {
  return [[0, 1.22, 545, 1110], [L[0][1] + .4, 1.26, 560, 1100], [T_OFF - .35, 1.42, 640, 1060], [T_OFF - .05, 1.85, KH[0] - 20, KH[1] + 70], [L[0][2] + .4, 1.92, KH[0] - 20, KH[1] + 70],
    [L[1][1] - .08, 1.92, KH[0] - 20, KH[1] + 70], [L[1][1] + .18, 1.7, BH[0] + 50, BH[1] + 90], [L[1][2], 1.88, BH[0] + 50, BH[1] + 80],
    [L[2][1] - .05, 1.88, BH[0] + 50, BH[1] + 80], [L[2][1] + .2, 1.6, KH[0] - 60, KH[1] + 110], [B1[0] + .2, 1.66, KH[0] - 60, KH[1] + 110],
    [L[3][1] - .1, 1.45, 470, 1040], [L[3][1] + .15, 1.5, 420, 1030], [L[3][2], 1.72, BH[0] + 80, BH[1] + 60],
    [L[5][1] - .1, 1.3, 545, 1100], [L[5][1] + .12, 1.3, 545, 1100], [L[5][2], 1.42, 545, 1090],
    [L[7][1] - .1, 1.8, BH[0] + 60, BH[1] + 100], [L[7][1] + .12, 1.85, BH[0] + 60, BH[1] + 100], [L[7][2], 2.0, BH[0] + 60, BH[1] + 90],
    [L[9][1] - .1, 1.25, 545, 1110], [L[9][1] + .12, 1.25, 545, 1110], [L[9][2], 1.4, 470, 1080],
    [L[10][1] - .05, 1.4, 470, 1080], [L[10][1] + .25, 1.75, KH[0] - 40, KH[1] + 60], [T_NO - .08, 1.9, KH[0] - 40, KH[1] + 60], [T_NO + .1, 2.3, KH[0] - 10, KH[1] + 20], [DUR, 2.38, KH[0] - 10, KH[1] + 20]];
}
let CK = null;
function cam(t) {
  if (!CK) CK = camKeys();
  let i = 0; while (i < CK.length - 2 && t >= CK[i + 1][0]) i++;
  const a = CK[i], b = CK[i + 1], d = b[0] - a[0], u = clamp((t - a[0]) / d), e = d < .4 ? sm(u) : ease(u);
  let z = lerp(a[1], b[1], e), cx = lerp(a[2], b[2], e), cy = lerp(a[3], b[3], e);
  const v = Math.hypot(b[2] - a[2], b[3] - a[3]) / Math.max(.05, d) * (u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0);
  if (tk(5, t, 0)) { const k = clamp(1 - (t - L[5][1]) / 1.6); cx += Math.sin(t * 55) * 3 * k; cy += Math.cos(t * 43) * 3 * k }   // tiny shake on "TELL ME" (<=4 px)
  return { z, cx, cy, blur: v > 700 ? clamp((v - 700) / 2200, 0, 1) : 0 };
}
// ---- world: 24-hour laundromat at night ----
const CLOTH = ['#E5484D', '#2A6F97', '#F2C14E', '#6DBE8C', '#B07CC6', '#F08A5D'];
function washer(x, y, w, h, t, k, spin) {
  rrect(x, y, w, h, 16, '#E8ECEF', () => { c.fillStyle = '#D3D9DE'; c.fillRect(x, y + h - 30, w, 30); c.fillStyle = '#F7F9FA'; c.fillRect(x + 8, y + 8, w - 16, 10) }, 6);
  // control strip
  c.fillStyle = '#C7CED4'; c.fillRect(x + 14, y + 22, w - 28, 34); fillEll(x + w - 44, y + 39, 11, 11, '#5B6670'); fillEll(x + 34, y + 39, 6, 6, (Math.sin(t * 3 + k) > 0 || !spin) ? '#3CCB7F' : '#1E6B45');
  // door with spinning clothes
  const cx = x + w / 2, cy = y + h / 2 + 22, r = w * .33;
  ell(cx, cy, r + 14, r + 14, '#9AA6B0', null, 6);
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); c.fillStyle = '#26384D'; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const a = spin ? t * (2.2 + k * .17) : k;
  for (let i = 0; i < 6; i++) { const an = a + i * 1.05, rr = r * (.35 + (i % 3) * .18); fillEll(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr * .9 + r * .25, r * .32, r * .2, CLOTH[(i + k) % 6], an) }
  c.fillStyle = 'rgba(180,220,255,.25)'; c.fillRect(cx - r, cy + r * .45, 2 * r, r * .6);   // water line
  c.restore();
  c.save(); c.globalAlpha = .35; c.strokeStyle = '#FFFFFF'; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, r * .78, -2.4, -1.6); c.stroke(); c.restore();
}
function laundromat(t) {
  c.fillStyle = '#1E2A3A'; c.fillRect(-1600, -900, 4300, 2600);
  // upper wall: mint paint, fluorescent tubes, small neon sign
  c.fillStyle = '#3E7A73'; c.fillRect(-1600, 0, 4300, 560);
  for (const x of [80, 640]) { rrect(x, 90, 360, 26, 13, '#FDFDF2', null, 5); c.save(); c.globalAlpha = .18; fillEll(x + 180, 160, 260, 90, '#FFFFE0'); c.restore() }
  c.save(); c.font = '900 64px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#FF5FA2'; c.shadowBlur = 24; c.fillStyle = '#FF8CC0'; c.fillText('OPEN 24/7', 545, 300 + Math.sin(t * .8) * 2); c.restore();
  // round wall clock at 2:10 am
  ell(900, 300, 64, 64, '#F6F0E1', () => {}, 6); line([[900, 300], [900 + 26, 300 - 18]], 7, OUT, false); line([[900, 300], [900 + 4, 300 - 48]], 5, OUT, false);
  // two rows of front-loaders
  const xs = [-250, 60, 370, 680, 990];
  xs.forEach((x, k) => washer(x, 560, 300, 320, t, k, k !== 2));
  xs.forEach((x, k) => washer(x, 890, 300, 320, t, k + 5, k % 2 === 0));
  // warm light pool and floor tiles (teal/cream checker)
  c.fillStyle = '#C9D6D1'; c.fillRect(-1600, 1210, 4300, 1300);
  for (let r = 0; r < 8; r++) for (let q = -10; q < 14; q++) { if ((r + q) % 2) continue; const y0 = 1210 + r * 55 + r * r * 4, y1 = y0 + 55 + (2 * r + 1) * 4, sp = 120 + r * 18; poly([[540 + q * sp - sp / 2, y0], [540 + (q + 1) * sp - sp / 2, y0], [540 + (q + 1) * (sp + 18) - (sp + 18) / 2, y1], [540 + q * (sp + 18) - (sp + 18) / 2, y1]], '#7FB3AA', null, 0) }
  c.fillStyle = '#AEBDB8'; c.fillRect(-1600, 1205, 4300, 10);
  const g = c.createRadialGradient(545, 1150, 40, 545, 1150, 700); g.addColorStop(0, 'rgba(255,226,170,.22)'); g.addColorStop(1, 'rgba(255,226,170,0)'); c.fillStyle = g; c.fillRect(-300, 400, 1700, 1300);
}
function props(t) {
  // laundry basket on the floor between them, folded towels
  shadowBlob(545, FLOOR + 8, 150, 18, .3);
  poly([[440, 1400], [650, 1400], [630, 1540], [460, 1540]], '#5DA9E9', () => { for (let i = 0; i < 5; i++) line([[470 + i * 36, 1420], [478 + i * 34, 1525]], 5, dark('#5DA9E9', .25), false) }, 6);
  rrect(450, 1370, 90, 40, 10, '#F2A7B5', null, 5); rrect(530, 1362, 100, 44, 10, '#FFF4D6', null, 5);
}
function chair(x) { rrect(x - 80, HIPY + 6, 160, 24, 10, '#E5484D', null, 5); line([[x - 60, HIPY + 30], [x - 70, FLOOR - 6]], 10, '#9AA6B0', false); line([[x + 60, HIPY + 30], [x + 70, FLOOR - 6]], 10, '#9AA6B0', false) }
// music notes that orbit a head (the earworm). a = visibility, sp = speed
function note(x, y, s, col, dbl) {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = OUT; c.lineWidth = 4;
  const hd = (hx) => { c.beginPath(); c.ellipse(hx, 0, 15, 11, -.4, 0, 7); c.fill(); c.stroke() };
  c.fillRect(11, -58, 6, 58); if (dbl) { c.fillRect(51, -66, 6, 58); c.beginPath(); c.moveTo(11, -58); c.lineTo(57, -66); c.lineTo(57, -54); c.lineTo(11, -46); c.closePath(); c.fill() } else { c.beginPath(); c.moveTo(17, -58); c.quadraticCurveTo(40, -44, 30, -22); c.quadraticCurveTo(34, -40, 17, -44); c.fill() }
  hd(0); if (dbl) hd(40); c.restore();
}
function notes(hx, hy, t, a, sp = 1, col = '#FFE08A') {
  if (a <= 0) return; c.save(); c.globalAlpha = a;
  for (let i = 0; i < 5; i++) { const an = t * 1.6 * sp + i * 1.2566, rx = 170, ry = 52; const x = hx + Math.cos(an) * rx, y = hy - 150 + Math.sin(an) * ry + Math.sin(t * 4 + i) * 6; const front = Math.sin(an) > 0;
    note(x, y, front ? .95 : .7, i % 2 ? col : '#9CF0C4', i % 2 === 0) }
  c.restore();
}
// icons that pop beside Battery on SHOWER / MEETING / DREAMS
function icons(t) {
  const items = [[T_SHOWER, 'shower'], [T_MEET, 'laptop'], [T_DREAM, 'pillow']]; const end = L[1][2] + .25;
  items.forEach(([t0, k], i) => { const u = back(clamp((t - t0) / .28)); const out = clamp((t - end) / .2); if (u <= 0 || out >= 1) return;
    c.save(); c.translate(130 + i * 160, 720 - (i % 2) * 40); c.scale(u * (1 - out), u * (1 - out)); c.rotate(-.06 + i * .06);
    fillEll(0, 0, 70, 70, 'rgba(255,255,255,.92)');
    if (k === 'shower') { line([[-30, -30], [10, -30], [26, -14]], 8, '#5B6670', false); ell(26, -6, 22, 10, '#9AA6B0', null, 4); for (let d = 0; d < 4; d++) { const y = ((t * 2 + d * .25) % 1) * 40; fillEll(14 + d * 9, 12 + y, 3, 6, '#5DA9E9') } }
    if (k === 'laptop') { rrect(-38, -30, 76, 48, 6, '#2B3A55', () => { c.fillStyle = '#7FB3AA'; c.fillRect(-30, -22, 60, 32) }, 4); rrect(-48, 18, 96, 10, 4, '#9AA6B0', null, 4) }
    if (k === 'pillow') { rrect(-46, -14, 92, 44, 20, '#FFF4D6', null, 4); c.fillStyle = '#334FB4'; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('z', 22, -26); c.font = '900 22px Inter'; c.fillText('z', 38, -46) }
    c.restore() });
}
// ---- Battery (left, faces right) ----
const REST = { near: { e: [30, 150], h: [140, 250], hand: 'rest' }, far: { e: [40, 140], h: [150, 240], hand: 'rest' } };
const HEADHOLD = (t, k = 0) => ({ near: { e: [40, 140], h: [170, 250 + Math.sin(t * k) * 10], hand: 'fist' }, far: { e: [120, -20], h: [60, -200 + Math.cos(t * k) * 8], hand: 'open' } });
function battState(t) {
  let f = { brow: .7, browUp: .8, lid: .25, look: [.5, -.2], mouth: 'sad' }, arms = HEADHOLD(t, 0), lean = 0, hop = 0, turn = .55, tilt = 0, nod = .15;
  const talk = (k = 1, lo = .12, hi = .85) => clamp(env('b', t) * k, lo, hi);
  if (t < L[1][1] - .05) { tilt = Math.sin(t * 2.4) * .05; if (t > T_OFF) { f = { brow: .5, browUp: 1, eye: 1.2, look: [.8, -.05], mouth: 'o', open: .4 }; arms = REST; nod = 0 } }   // misery, then hope at "OFF switch"
  else if (tk(1, t)) { f = { brow: .9, browUp: 1, eye: 1.2, pupil: .6, look: [.7, -.1], mouth: 'talk', open: talk(1.1, .25, .95), wide: .32 + nz(t * 2, 1) * .05 }; lean = .05; hop = env('b', t) > .5 ? Math.abs(Math.sin(t * 11)) * 8 : 0; arms = HEADHOLD(t, 14); nod = 0 }
  else if (t < L[3][1] - .05) { f = { brow: .6, browUp: .7, eye: 1.1, look: [.8, 0], mouth: 'o', open: .3 }; arms = REST; nod = 0 }
  else if (tk(3, t, .3)) { const loud = t > L[3][1] + 1.0; f = { brow: .9, browUp: 1, eye: loud ? 1.25 : 1.1, pupil: .5, look: loud ? [.8, -.1] : [-.6, -.4], mouth: env('b', t) > .06 ? 'talk' : 'o', open: talk(loud ? 1.1 : .6, .1, .9), wide: .26 }; turn = loud ? .55 : .2; tilt = loud ? 0 : -.08; nod = 0;
    arms = loud ? { far: { e: [90, 40], h: [190, -40 + Math.sin(t * 9) * 14], hand: 'open' }, near: { e: [100, 50], h: [210, -20 + Math.cos(t * 9) * 14], hand: 'open' } } : REST }   // whispers at the spinning drum, then whines at Kalu
  else if (t < L[5][1] - .05) { f = { brow: .7, browUp: .8, eye: 1.1, look: [.8, 0], mouth: 'flat' }; arms = REST; nod = 0 }
  else if (tk(5, t, .15)) { const u = sm((t - L[5][1]) / .3); f = { brow: .95, browUp: 1, eye: 1.25, pupil: .5, look: [.9, 0], mouth: 'talk', open: talk(1.2, .3, 1), wide: .34 }; lean = .14 * u; hop = Math.abs(Math.sin(t * 12)) * (env('b', t) > .5 ? 8 : 0); nod = 0;
    arms = { near: { e: [140, 60], h: [300, 40 + Math.sin(t * 16) * 10], hand: 'fist' }, far: { e: [130, 40], h: [290, 10 + Math.cos(t * 16) * 10], hand: 'open' } } }   // grabs at Kalu's sleeve
  else if (t < L[7][1] - .05) { f = { brow: .4, browUp: .5, eye: 1, look: [.8, 0], mouth: 'flat' }; arms = REST; nod = 0 }
  else if (tk(7, t, .2)) { f = { brow: .2, lid: .5, look: [.4, .5], mouth: env('b', t) > .06 ? 'talk' : 'flat', open: talk(.6, .08, .45), wide: .22 }; nod = .1; turn = .4;
    arms = { near: { e: [40, 140], h: [150, 280 + Math.abs(Math.sin(t * 7)) * -20], hand: 'open' }, far: { e: [50, 140], h: [160, 270 + Math.abs(Math.cos(t * 7)) * -20], hand: 'open' } } }   // pats empty pockets, deadpan
  else if (t < L[9][1] - .05) { const ch = Math.abs(Math.sin(t * 9)); f = { brow: .3, browUp: .4, lid: .2, look: [.3, -.5], mouth: 'talk', open: .1 + ch * .2, wide: .2 }; arms = REST; nod = 0; turn = .35 }   // chewing, listening inward
  else if (tk(9, t, .25)) { const joy = t > T_GONE; f = joy ? { brow: .2, browUp: 1, eye: 1.2, look: [.6, -.3], mouth: 'talk', open: talk(1.2, .35, 1), wide: .36 } : { brow: .5, browUp: .7, lid: 0, look: [-.2, -.7], mouth: env('b', t) > .06 ? 'talk' : 'flat', open: talk(.6, .08, .4), wide: .2 }; nod = 0; turn = joy ? .55 : .3;
    if (joy) { hop = Math.abs(Math.sin(t * 9)) * 12; arms = { near: { e: [70, -120], h: [120, -280 + Math.sin(t * 8) * 10], hand: 'open' }, far: { e: [80, -130], h: [130, -300 + Math.cos(t * 8) * 10], hand: 'open' } } } else arms = REST }
  else { const shock = t > T_NO - .1; f = shock ? { brow: .2, browUp: .6, eye: 1.1, look: [.9, 0], mouth: 'smirk' } : { brow: .4, browUp: .9, eye: 1.15, look: [.9, 0], mouth: 'o', open: .4 }; arms = REST; nod = 0 }
  if (!f.closed && blink(t, .7) && !tk(1, t)) f = { ...f, closed: 'flat' };
  return { face: f, arms, lean, hop, turn, headTilt: tilt, nod };
}
// ---- Kalu (right, faces left) ----
function kaluState(t) {
  let f = { brow: -.1, lid: .2, look: [.6, 0], mouth: 'smile' }, arms = REST, lean = 0, hop = 0, tilt = 0, nod = 0;
  const talk = (k = 1, lo = .12, hi = .85) => clamp(env('k', t) * k, lo, hi);
  if (tk(0, t)) { const rev = t > T_OFF - .25; f = { brow: rev ? -.4 : .1, browUp: rev ? .7 : .4, lid: rev ? 0 : .35, eye: rev ? 1.15 : 1, look: [.7, 0], mouth: 'talk', open: talk(rev ? 1.1 : .6, .1, .9), wide: .26 + nz(t * 1.7, 1) * .04 }; lean = rev ? .02 : .1; tilt = rev ? -.04 : .06;
    arms = rev ? { ...REST, far: { e: [110, -30], h: [150, -230], hand: 'point' } } : { ...REST, near: { e: [70, 90], h: [200, 70], hand: 'open' } } }   // leans in to whisper, then finger up on "OFF switch"
  else if (t < L[2][1]) { f = { brow: .1, lid: .3, look: [.7, 0], mouth: 'smirk' } }
  else if (tk(2, t)) { f = { brow: -.2, browUp: .6, eye: 1.05, look: [.7, 0], mouth: 'talk', open: talk(1, .15, .9), wide: .28 }; arms = { near: { e: [80, 60], h: [200, 20], hand: 'open' }, far: { e: [80, 60], h: [190, 30], hand: 'open' } } }
  else if (tk(4, t)) { f = { brow: .2, lid: .4, look: [.7, .1], mouth: 'talk', open: talk(.9, .1, .8), wide: .24 }; lean = .1; const a = t * 5; arms = { ...REST, far: { e: [110, -20], h: [190 + Math.cos(a) * 30, -170 + Math.sin(a) * 30], hand: 'point' } } }
  else if (tk(5, t, .15)) { f = { brow: .5, browUp: .9, eye: 1.2, look: [.7, 0], mouth: 'o', open: .5 }; lean = -.08 }
  else if (tk(6, t) || tk(8, t)) { f = { brow: -.2, browUp: .5, look: [.7, 0], mouth: 'talk', open: talk(1, .15, .9), wide: .28 }; arms = { ...REST, far: { e: [110, -30], h: [170, -200], hand: 'point' } } }
  else if (tk(7, t, .15)) { f = { brow: .1, lid: .45, look: [.7, .2], mouth: 'smirk' }; nod = .1 }
  else if (tk(9, t, .25)) { f = { brow: -.1, lid: .2, look: [.7, -.05], mouth: 'smile' }; nod = Math.max(0, Math.sin(t * 2)) * .15 }
  else if (t >= L[10][1] - .05) { const hum = t < T_NO - .15; if (hum) { f = { brow: -.2, closed: 'happy', look: [.5, -.2], mouth: env('k', t) > .06 ? 'o' : 'smile', open: talk(.6, .2, .5) }; tilt = Math.sin(t * 5) * .08 }
    else { f = { brow: .9, browUp: 1, eye: 1.35, pupil: .45, look: [.95, 0], mouth: env('k', t) > .06 ? 'talk' : 'o', open: talk(1.1, .4, 1), wide: .3 }; arms = { near: { e: [60, 120], h: [200, 160], hand: 'open' }, far: { e: [120, -20], h: [60, -200], hand: 'open' } } } }   // hums happily, then freezes, hands to face
  if (!f.closed && blink(t, .2)) f = { ...f, closed: 'flat' };
  return { face: f, arms, lean, hop, headTilt: tilt, nod, turn: .55 };
}
// ---- clean explainer boards (screen space, no boxes) ----
const NAVY = '#14213D', CREAM = '#F4EFE3', BLUE = '#8FB0FF', DBLUE = '#334FB4', AMBER = '#FFB84C', MINT = '#2FA37A', CORAL = '#E8553D', INK = '#1B1E2E';
function txt(s, x, y, size, col, align = 'center', wt = 900) { c.font = `${wt} ${size}px Inter`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) }
function boardIn(t, w) { return sm((t - w[0]) / .22) * (1 - sm((t - w[1] + .2) / .2)) }
function head(t, lt, words, y, size = 104) { words.forEach(([w, col], i) => { const u = easeOut((lt - .05 - i * .16) / .35); c.save(); c.globalAlpha *= clamp(u * 1.5); txt(w, W / 2, y + i * size * 1.12 + (1 - u) * 50, size, col); c.restore() }) }
function src(s, col) { c.save(); c.globalAlpha *= .6; txt(s, W / 2, 1535, 25, col, 'center', 800); c.restore() }
function personIcon(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.arc(0, -40, 26, 0, 7); c.fill(); c.beginPath(); c.roundRect(-34, -8, 68, 70, 30); c.fill(); c.restore() }
function board1(t) {   // OVER 90% get an earworm every week
  const a = boardIn(t, B1); if (a <= 0) return; const lt = t - B1[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * 120, 0); c.fillStyle = NAVY; c.fillRect(-200, 0, W + 400, H);
  txt('OVER', W / 2, 300, 70, CREAM); const n = Math.round(easeOut(clamp((lt - .15) / 1.1)) * 90);
  const u = back(clamp((lt - .1) / .3)); c.save(); c.translate(W / 2, 470); c.scale(u, u); txt(n + '%', 0, 0, 230, AMBER); c.restore();
  c.save(); c.globalAlpha *= clamp((lt - .5) / .3); txt('of people get an earworm', W / 2, 650, 52, CREAM, 'center', 800); c.restore();
  for (let i = 0; i < 10; i++) { const col = i % 5, row = Math.floor(i / 5), x = 220 + col * 160, y = 860 + row * 240, pop = back(clamp((lt - .4 - i * .06) / .3)); if (pop <= 0) continue;
    c.save(); c.translate(x, y); c.scale(pop, pop); personIcon(0, 0, 1.25, i < 9 ? BLUE : '#3A4A6E'); if (i < 9) { c.globalAlpha *= .95; note(28, -96 + Math.sin(t * 5 + i) * 6, .7, AMBER, i % 2) } c.restore() }
  const w = easeOut((lt - 1.4) / .35); if (w > 0) { c.save(); c.globalAlpha *= w; c.translate(0, (1 - w) * 30); txt('EVERY', W / 2 - 150, 1390, 96, CREAM); txt('WEEK', W / 2 + 190, 1390, 96, BLUE); c.restore() }
  src('WILLIAMSON ET AL. · PLOS ONE 2014 (LIIKKANEN SURVEY, N = 12,519)', CREAM);
  c.restore();
}
function board2(t) {   // a tiny snippet, unfinished, replays
  const a = boardIn(t, B2); if (a <= 0) return; const lt = t - B2[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * -120, 0); c.fillStyle = CREAM; c.fillRect(-200, 0, W + 400, H);
  head(t, lt, [['YOUR BRAIN KEEPS', INK], ['A TINY SNIPPET', DBLUE]], 260, 86);
  // the whole song: a long faint strip of notes
  const su = easeOut((lt - .3) / .5); c.save(); c.globalAlpha *= su; txt('the whole song', 120, 520, 40, 'rgba(27,30,46,.55)', 'left', 800);
  c.fillStyle = 'rgba(27,30,46,.12)'; c.beginPath(); c.roundRect(110, 560, 860 * su, 70, 35); c.fill();
  for (let i = 0; i < 17; i++) if (i / 17 < su) note(140 + i * 50, 620, .55, 'rgba(27,30,46,.35)', i % 3 === 0); c.restore();
  // the snippet lifts out and loops
  const lu = easeOut((lt - 1.0) / .5); const sx = lerp(420, W / 2 - 110, lu), sy = lerp(560, 920, lu);
  if (lt > .8) { c.save(); c.fillStyle = DBLUE; c.beginPath(); c.roundRect(sx, sy, 220, 70, 35); c.fill(); for (let i = 0; i < 4; i++) note(sx + 34 + i * 50, sy + 60, .55, '#FFFFFF', i % 2); c.restore() }
  const du = clamp((lt - 1.6) / .9); if (du > 0) { const R = 250, cx = W / 2, cy = 955; c.save(); c.strokeStyle = DBLUE; c.lineWidth = 12; c.lineCap = 'round'; const a0 = -Math.PI / 2 + lt * 1.6 * (lt > 2.5 ? 1 : 0); c.beginPath(); c.arc(cx, cy, R, a0, a0 + du * Math.PI * 1.75); c.stroke();
    const ae = a0 + du * Math.PI * 1.75, hx = cx + Math.cos(ae) * R, hy = cy + Math.sin(ae) * R, tg = ae + Math.PI / 2; c.fillStyle = DBLUE; c.beginPath(); c.moveTo(hx + Math.cos(tg) * 34, hy + Math.sin(tg) * 34); c.lineTo(hx + Math.cos(tg - 2.4) * 26, hy + Math.sin(tg - 2.4) * 26); c.lineTo(hx + Math.cos(tg + 2.4) * 26, hy + Math.sin(tg + 2.4) * 26); c.closePath(); c.fill(); c.restore() }
  const r1 = easeOut((lt - 2.0) / .35); if (r1 > 0) { c.save(); c.globalAlpha *= r1; txt('unfinished', W / 2, 1290, 76, INK); c.restore() }
  const r2 = easeOut((lt - 2.9) / .35); if (r2 > 0) { c.save(); c.globalAlpha *= r2; c.translate(0, (1 - r2) * 30); txt('→ REPLAY', W / 2, 1400, 92, DBLUE); c.restore() }
  src('HYMAN ET AL. · APPLIED COGNITIVE PSYCHOLOGY 2012', INK);
  c.restore();
}
function board3(t) {   // chew gum: busy mouth, quieter inner voice
  const a = boardIn(t, B3); if (a <= 0) return; const lt = t - B3[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * 120, 0); c.fillStyle = NAVY; c.fillRect(-200, 0, W + 400, H);
  head(t, lt, [['CHEW', CREAM], ['GUM', BLUE]], 280, 150);
  // chewing face in profile-ish: big round mouth area with gum, jaw moving
  const fu = back(clamp((lt - .5) / .35)); if (fu > 0) { c.save(); c.translate(300, 820); c.scale(fu, fu); const jaw = Math.abs(Math.sin(lt * 7)) * 26;
    ell(0, 0, 150, 160, '#8A5A3B', null, 6); fillEll(-50, -40, 18, 22, '#16110E'); fillEll(50, -40, 18, 22, '#16110E');
    ell(0, 70 + jaw * .3, 60, 22 + jaw, '#5A1717', null, 5); fillEll(16, 70 + jaw * .5, 26, 12 + jaw * .3, '#FF8CC0'); c.restore();
    c.save(); c.globalAlpha *= fu; txt('busy mouth', 300, 1060, 44, CREAM, 'center', 800); c.restore() }
  // inner voice bubble with notes, which fade and get crossed out
  const bu = back(clamp((lt - 1.3) / .35)); if (bu > 0) { c.save(); c.translate(780, 780); c.scale(bu, bu); c.fillStyle = 'rgba(246,239,223,.1)'; c.beginPath(); c.ellipse(0, 0, 200, 150, 0, 0, 7); c.fill(); c.beginPath(); c.arc(-170, 150, 22, 0, 7); c.arc(-215, 195, 12, 0, 7); c.fill();
    const fade = clamp((lt - 3.2) / .8); c.globalAlpha *= 1 - fade * .7; for (let i = 0; i < 3; i++) note(-90 + i * 70, 40 + Math.sin(t * 5 + i) * 8, .9, AMBER, i % 2); c.restore();
    c.save(); c.globalAlpha *= bu; txt('inner voice', 780, 1060, 44, CREAM, 'center', 800); c.restore();
    if (fade > 0) { c.save(); c.strokeStyle = CORAL; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(640, 700); c.lineTo(640 + 280 * fade, 700 + 160 * fade); c.stroke(); c.restore() } }
  // qualitative bars (illustration): how often the tune replays
  const b1 = easeOut((lt - 2.4) / .5), b2 = easeOut((lt - 3.0) / .5);
  if (b1 > 0) { c.save(); c.globalAlpha *= b1; txt('no gum', 120, 1230, 44, CREAM, 'left', 800); c.fillStyle = CORAL; c.beginPath(); c.roundRect(340, 1205, 600 * b1, 50, 25); c.fill(); c.restore() }
  if (b2 > 0) { c.save(); c.globalAlpha *= b2; txt('gum', 120, 1330, 44, CREAM, 'left', 800); c.fillStyle = MINT; c.beginPath(); c.roundRect(340, 1305, 380 * b2, 50, 25); c.fill(); txt('fewer replays', 740, 1330, 40, '#7FD8B4', 'left', 800); c.restore() }
  if (b2 > 0) { c.save(); c.globalAlpha *= b2 * .55; txt('bars: illustration', W / 2, 1430, 28, CREAM, 'center', 800); c.restore() }
  src('BEAMAN ET AL. · Q. J. EXP. PSYCHOLOGY 2015 (3 EXPERIMENTS)', CREAM);
  c.restore();
}
function board4(t) {   // anagram tiles + difficulty gauge
  const a = boardIn(t, B4); if (a <= 0) return; const lt = t - B4[0];
  c.save(); c.globalAlpha = a; c.translate((1 - a) * -120, 0); c.fillStyle = CREAM; c.fillRect(-200, 0, W + 400, H);
  head(t, lt, [['SOLVE AN', INK], ['ANAGRAM', DBLUE]], 260, 110);
  const scr = 'ROWMERA', ans = 'EARWORM'; const pos0 = [...scr].map((ch, i) => i); const used = []; const target = [...scr].map(ch => { const j = [...ans].findIndex((x, k) => x === ch && !used.includes(k)); used.push(j); return j });
  const su = ease(clamp((lt - 1.0) / .8));
  for (let i = 0; i < 7; i++) { const pop = back(clamp((lt - .3 - i * .05) / .3)); if (pop <= 0) continue; const x0 = 150 + pos0[i] * 130, x1 = 150 + target[i] * 130, x = lerp(x0, x1, su), y = 620 - Math.sin(su * Math.PI) * (i % 2 ? 80 : -80);
    c.save(); c.translate(x, y); c.scale(pop, pop); c.fillStyle = su >= 1 ? DBLUE : '#E6DCC4'; c.beginPath(); c.roundRect(-55, -60, 110, 120, 18); c.fill(); txt(scr[i], 0, 4, 80, su >= 1 ? '#FFFFFF' : INK); c.restore() }
  // gauge: too easy / just right / too hard (needle settles in the middle)
  const gu = clamp((lt - 1.9) / .3); if (gu > 0) { c.save(); c.globalAlpha *= gu; const cx = W / 2, cy = 1150, R = 300, cols = ['#B9C3D6', MINT, '#B9C3D6'];
    for (let i = 0; i < 3; i++) { const a0 = Math.PI + i * Math.PI / 3 + .03, a1 = Math.PI + (i + 1) * Math.PI / 3 - .03; c.beginPath(); c.arc(cx, cy, R, a0, a1); c.arc(cx, cy, R * .64, a1, a0, true); c.closePath(); c.fillStyle = cols[i]; c.fill() }
    const sw = clamp((lt - 2.0) / 1.6), f = sw < 1 ? .5 + Math.sin(sw * 9) * .42 * (1 - sw) : .5, ang = Math.PI + f * Math.PI;
    c.strokeStyle = INK; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * R * .84, cy + Math.sin(ang) * R * .84); c.stroke(); fillEll(cx, cy, 22, 22, INK);
    txt('TOO EASY', cx - R + 20, cy + 50, 34, 'rgba(27,30,46,.6)'); txt('TOO HARD', cx + R - 20, cy + 50, 34, 'rgba(27,30,46,.6)'); c.restore() }
  const ju = easeOut((lt - 3.1) / .35); if (ju > 0) { c.save(); c.globalAlpha *= ju; txt('JUST RIGHT', W / 2, 1290, 84, MINT); c.restore() }
  src('HYMAN ET AL. 2012 · VIA THE WEEK / BPS RESEARCH DIGEST', INK);
  c.restore();
}
// hook headline on frame 1 (readable on mute): plain text, dark outline, no box
function hookTitle(t) {
  const out = clamp((t - (L[0][2] + .2)) / .25); if (out >= 1) return;
  const lines = [['SONG STUCK IN', '#FFFFFF'], ['YOUR HEAD?', AMBER]];
  lines.forEach(([s, col], i) => { const u = back(clamp((t + .3 - i * .1) / .32)); c.save(); c.globalAlpha = (1 - out) * clamp(u * 2); c.translate(W / 2, 250 + i * 118); c.scale(u, u);
    c.font = '900 108px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = 'rgba(12,14,28,.95)'; c.strokeText(s, 0, 0); c.fillStyle = col; c.fillText(s, 0, 0); c.restore() });
}
// one stamp (GONE!) and the gold poster at the end (Inter, no box)
function stampGone(t) { const u = clamp((t - T_GONE) / .35); const out = clamp((t - (L[9][2] + .1)) / .2); if (u <= 0 || out >= 1) return; const z = u < .4 ? lerp(1.7, 1, easeOut(u / .4)) : 1;
  c.save(); c.globalAlpha = 1 - out; c.translate(780, 520); c.rotate(-.12); c.scale(z, z); c.font = '900 92px Inter'; const w = c.measureText('GONE!').width + 60; c.lineWidth = 9; c.strokeStyle = MINT; c.beginPath(); c.roundRect(-w / 2, -66, w, 132, 16); c.stroke(); c.fillStyle = MINT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GONE!', 0, 6); c.restore() }
function goldPoster(t) {
  const t0 = T_NO + .55, u = clamp((t - t0) / .4); if (u <= 0) return; const z = u < .3 ? lerp(1.5, 1, easeOut(u / .3)) : 1;
  [['NOW IT\'S STUCK', 0], ['IN YOURS.', 1]].forEach(([s, i]) => { const uu = clamp((t - t0 - i * .25) / .3); if (uu <= 0) return; c.save(); c.globalAlpha = clamp(uu * 3); c.translate(W / 2, 330 + i * 130); c.scale(i ? lerp(1.5, 1, easeOut(uu)) : z, i ? lerp(1.5, 1, easeOut(uu)) : z);
    c.font = '900 120px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 14; c.strokeStyle = 'rgba(10,14,34,.92)'; c.strokeText(s, 0, 0);
    const g = c.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#FFE49A'); g.addColorStop(.55, '#F5B63A'); g.addColorStop(1, '#C98410'); c.fillStyle = g; c.fillText(s, 0, 0); c.restore() });
}
// captions: plain text, dark outline, 1-2 key words amber, NO box (owner 2026-12-05), 60 px
function caps(t, y = 1690) {
  let g = null; for (const k of groups) if (t >= k.s - .04 && t < k.e) g = k; if (!g) return;
  const u = clamp((t - g.s) / .11), z = lerp(.85, 1, back(u)); c.save(); c.translate(W / 2, y); c.scale(z, z); c.font = '900 60px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  const parts = g.txt.split(' '), sp = 18, ws = parts.map(p => c.measureText(p).width); const tw = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1); const fit = tw > 940 ? 940 / tw : 1; c.scale(fit, fit); let x = -tw / 2;
  let hi = 0; parts.forEach((p, i) => { c.lineJoin = 'round'; c.strokeStyle = 'rgba(10,8,20,.95)'; c.lineWidth = 13; c.strokeText(p, x, 0); const k = hi < 2 && KEYS.test(p.replace(/^\W+/, '')); if (k) hi++; c.fillStyle = k ? AMBER : '#FFFFFF'; c.fillText(p, x, 0); x += ws[i] + sp }); c.restore();
}
function scene(t) {
  laundromat(t); props(t); chair(BX); chair(KX);
  const b = battState(t), k = kaluState(t);
  shadowBlob(BX + 60, FLOOR + 4, 120, 14, .25); shadowBlob(KX - 60, FLOOR + 4, 120, 14, .25);
  kpSeated({ ...BATT, x: BX, y: HIPY, s: S, ...b });
  kpSeated({ ...KALU, x: KX, y: HIPY, s: S, flip: true, ...k });
  // the earworm: notes orbit Battery's head until it's GONE, then reappear around Kalu at the payoff
  const bA = 1 - clamp((t - (T_GONE - .3)) / .4), bSp = tk(1, t) ? 2.2 : tk(5, t) ? 1.8 : 1;
  notes(BH[0] + 40, BH[1] - b.hop, t, t < L[9][1] ? 1 : bA, bSp);
  const kA = clamp((t - L[10][1]) / .5); notes(KH[0] - 30, KH[1], t, kA, t > T_NO ? 2 : 1);
  icons(t);
}
export function draw(t) {
  const cm = cam(t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1E2A3A'; c.fillRect(0, 0, W, H);
  const ghosts = cm.blur > .05 ? [-1, -.5, 0, .5, 1] : [0];
  for (const gi of ghosts) { c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur + .05; c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 70, -cm.cy); scene(t); c.restore() }
  c.restore();
  // warm light leak when the silence arrives
  const ll = clamp((t - T_GONE) / .5) * (1 - clamp((t - L[9][2]) / .5)); if (ll > 0) { const g = c.createRadialGradient(W * .15, H * .2, 50, W * .15, H * .2, 900); g.addColorStop(0, `rgba(255,196,120,${.35 * ll})`); g.addColorStop(1, 'rgba(255,196,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H) }
  // soft punch flashes on the reveals (OFF switch, GONE, Oh NO)
  for (const ft of [T_OFF, T_GONE, T_NO]) { const pf = clamp(1 - Math.abs(t - ft) / .1); if (pf > 0) { c.save(); c.globalAlpha = pf * .25; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  hookTitle(t); board1(t); board2(t); board3(t); board4(t); stampGone(t); goldPoster(t);
  caps(t); finish(t);
}
export const cues = [];
