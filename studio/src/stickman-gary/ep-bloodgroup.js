// 2026-12-16 Kalu reel "Blood group" (lane a: embarrassing family secret, spicy). Flat 2D bright cartoon (toon + kp)
// with one explainer-system beat (O + O = O). The hereditary white streak is the visual giveaway.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(papa|ab|negative|sunita|lab|bach|jaan|mera|sharma|beta|main|hi)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_AB, T_SUN, T_BOARD, T_JI, T_BACH, T_WAH, T_MERA, T_SH, T_MAIN, E;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_AB = wt(0, /^AB/, .7) - .1; T_SUN = wt(1, /^SUNITA/i, .25) - .08; T_BOARD = wt(1, /^Ye$/, .55) - .15;
  T_JI = wt(2, /^JI/, .85) - .1; T_BACH = wt(3, /^BACH/, .35) - .1; T_WAH = wt(4, /WAAH/, .45) - .1; T_MERA = wt(4, /^MERA/, .75) - .1;
  T_SH = wt(5, /^SHARMA/, .5) - .12; T_MAIN = wt(5, /^MAIN/, .75) - .1; E = L[5][2]; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const talk = (k, t, g = 1.3, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#6B3F22', hair: 'swirl', hairCol: '#14100D', streak: true, top: 'tee', topCol: '#F26B5E', pant: '#3E6FA8', shoe: '#F4F1E8', stubble: true };
const PAPA = { skin: '#A86B43', hair: 'bald', hairCol: '#4A4038', mustache: '#2A201C', specs: true, top: 'tee', topCol: '#F4F1E8', pant: '#7C8FC4', shoe: '#6B4A36' };
const PGREY = { ...PAPA, skin: '#A9A4A2', topCol: '#D8D8D8', pant: '#8A8A90', shoe: '#66666A' };
const MUM = { skin: '#C98A5E', hair: 'mane', hairCol: '#1C1210', hairHi: '#4A322A', bindi: true, top: 'tee', topCol: '#8E4FC0', pant: '#F2B33D', shoe: '#C8434E' };
const SHARMA = { skin: '#8A5530', hair: 'swirl', hairCol: '#14100D', streak: true, mustache: '#14100D', top: 'shirt', topCol: '#2E9E78', pant: '#4A4250', shoe: '#3A2A20' };
const S = .84, F = 1560;
const MX = 130, PX = 450, KX = 800, DX = 1330, SX = 1150;
const headY = (stand = 1) => F - 245 * S * stand - (470 + 205 * stand) * S + (stand ? 0 : 0);
const KH = F - 245 * S - 675 * S, PH = F - 245 * S - 470 * S;   // head centres: standing / seated
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
const person = (look, o) => kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, y: F - 245 * S, ...o });
// ---------- living room ----------
function room(t) {
  const g = c.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#2F9C95'); g.addColorStop(1, '#7FD0BD'); c.fillStyle = g; c.fillRect(-1200, -900, 4000, 2500);
  for (let x = -1150; x < 2800; x += 150) { c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(x, -900, 60, 2300) }
  // window with evening sky
  rrect(20, 360, 340, 380, 18, '#FFB877', null, 9); fillEll(250, 470, 55, 55, '#FFF0A0');
  for (let i = 0; i < 4; i++) rrect(40 + i * 82, 640 - (i * 37) % 90, 70, 90 + (i * 37) % 90, 4, '#8A5E8E', null, 4);
  line([[190, 360], [190, 740]], 9); line([[20, 550], [360, 550]], 9);
  poly([[-20, 320], [60, 320], ['q', 40, 620, 90, 780], [-40, 790]], '#E9566B', null, 7); poly([[320, 320], [400, 320], [420, 790], ['q', 300, 620, 320, 320]], '#E9566B', null, 7);
  // framed family photo + calendar + clock
  rrect(560, 340, 330, 250, 12, '#7A4A36', null, 8); rrect(585, 365, 280, 200, 6, '#FFE9C9', null, 4);
  for (const [x, col] of [[660, '#F4F1E8'], [730, '#F26B5E'], [800, '#8E4FC0']]) { fillEll(x, 450, 34, 40, '#A86B43'); rrect(x - 38, 488, 76, 70, 24, col, null, 4) }
  c.save(); c.translate(1020, 450); fillEll(0, 0, 74, 74, '#1E1814'); fillEll(0, 0, 64, 64, '#FFFFFF'); line([[0, 0], [0, -44]], 8); c.rotate(t * .9); line([[0, 0], [34, 0]], 6, '#D7261E'); c.restore();
  // fan
  c.save(); c.translate(540, 130); c.scale(1, .22); c.rotate(t * 7); for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); rrect(30, -55, 330, 110, 50, '#F4E9D0', null, 6) } c.restore(); fillEll(540, 130, 55, 36, '#C9A86A'); line([[540, -200], [540, 100]], 14, '#C9A86A', false);
  // floor
  c.fillStyle = '#B86B4B'; c.fillRect(-1200, 1420, 4000, 1400); line([[-1200, 1420], [2800, 1420]], 9, '#6E3527', false);
  for (let x = -1100; x < 2800; x += 220) line([[x, 1420], [x + (x - 540) * .6, 2400]], 4, '#93503A', false);
  for (let y = 1560; y < 2400; y += 170) line([[-1200, y], [2800, y]], 4, '#93503A', false);
  fillEll(560, 1650, 620, 130, '#E5B04A'); fillEll(560, 1650, 520, 100, '#C8434E'); fillEll(560, 1650, 380, 68, '#E5B04A');
  // sofa
  rrect(250, 1030, 420, 340, 70, '#C8434E', null, 9); rrect(230, 1350, 460, 140, 46, '#B23642', null, 9); rrect(220, 1220, 90, 260, 42, '#D8525C', null, 8); rrect(610, 1220, 90, 260, 42, '#D8525C', null, 8);
}
function door(t) {
  const u = sm((t - L[4][1] + .35) / .25);
  rrect(1200, 560, 360, 900, 10, '#6B3B28', null, 9); rrect(1225, 590, 310, 870, 6, u > 0 ? '#FFD58A' : '#8E5236', null, 6);
  if (u <= 0) { rrect(1260, 640, 240, 300, 8, '#7A4430', null, 4); rrect(1260, 1000, 240, 380, 8, '#7A4430', null, 4); fillEll(1270, 990, 18, 18, '#E5B04A') }
  else { c.save(); c.translate(1535, 590); c.scale(lerp(1, .22, u), 1); rrect(0, 0, 70 + 240 * (1 - u), 870, 6, '#8E5236', null, 7); c.restore() }
}
// ---------- report paper ----------
function report(x, y, k = 1, rot = 0, big = false) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-105, -135, 210, 270, 14, '#FFFFFF', null, 7);
  rrect(-105, -135, 210, 56, 14, '#D7261E', null, 0); txt('BLOOD REPORT', 0, -106, 22, '#FFFFFF');
  txt('KALU', 0, -46, 34, '#1E1814'); txt('AB−', 0, 34, 84, '#D7261E'); for (let i = 0; i < 2; i++) line([[-70, 92 + i * 22], [70, 92 + i * 22]], 6, '#B9B9C2', false); c.restore();
}
// ---------- characters ----------
function kalu(t) {
  let f = { brow: .3, browUp: .8, look: [-.8, 0], mouth: 'flat' }, near = LOW, far = LOW, hop = 0, tilt = 0, lean = 0, holds = true, turn = .45;
  if (inL(0, t, .2)) {
    const boom = t > T_AB;
    f = { brow: boom ? .9 : .7, browUp: boom ? 1.8 : 1.1, eye: boom ? 1.45 : 1.2, pupil: boom ? .4 : .7, look: [.6, .1], ...talk('k', t, 1.8, boom ? .56 : .36) };
    near = { e: [90, 100], h: [150, -20], hand: 'fist' }; far = boom ? { e: [-110, -20], h: [-150, -170], hand: 'open' } : LOW; hop = boom ? Math.abs(Math.sin(t * 15)) * 30 : 0; tilt = Math.sin(t * 9) * .05;
  } else if (inL(5, t, 10)) {
    const top = t > T_SH, win = t > T_MAIN && t < 40;
    f = t < L[5][1] ? f : { brow: .8, browUp: win ? 1.8 : 1.1, ...(win ? { closed: 'happy' } : { eye: 1.3, pupil: .6, look: [.5, 0] }), ...talk('k', t, 1.8, win ? .6 : .4) };
    if (t > E) f = { brow: .7, browUp: 1.4, closed: 'happy', mouth: 'smile', wide: .62 };
    turn = -.1;
    far = { e: [-135, -5], h: [-215, -120], hand: 'open' };
    near = top ? { e: [135, -5], h: [215, -120], hand: 'open' } : LOW;
    hop = t > L[5][1] && t < E + .4 ? Math.abs(Math.sin(t * 13)) * (win ? 62 : 20) : 0; holds = false;
    if (t > E + .4) { far = { e: [30, 100], h: [-30, 110], hand: 'fist' }; near = { e: [60, 120], h: [20, 80], hand: 'point' }; f = { brow: .1, browUp: .9, lid: .45, look: [-.2, 0], mouth: 'smirk', wide: .5 } }
  } else if (inL(1, t)) { f = { brow: .6, browUp: 1.2, eye: 1.2, look: [.9, 0], mouth: 'o', open: .4 }; near = { e: [60, 110], h: [110, 40], hand: 'fist' } }
  else if (inL(2, t) || inL(3, t)) { f = { brow: .2, browUp: .5, lid: .35, look: [.9, 0], mouth: 'flat' }; near = { e: [60, 110], h: [110, 60], hand: 'fist' } }
  else if (inL(4, t)) { f = { brow: .5, browUp: 1.4, eye: 1.35, pupil: .5, look: [-.9, 0], mouth: 'o', open: t > T_MERA ? .8 : .3 }; turn = t > T_WAH ? -.45 : .45; holds = false }
  if (!f.closed && blink(t, 1.7) && t > 3) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX, flip: true, face: f, arms: { near, far }, hop, headTilt: tilt, lean, turn });
  if (holds && !(t >= T_SUN && t < T_BOARD) && !(t >= L[3][1] - .05 && t < T_BACH + .5)) report(KX - 112 * S, F - 245 * S - 470 * S + 170 - hop * S, .82, -.1 + Math.sin(t * (inL(0, t) ? 22 : 2)) * .04);
}
function papa(t) {
  let f = { brow: 0, browUp: .2, lid: .3, look: [.6, 0], mouth: 'flat' }, near = { e: [50, 120], h: [150, 110], hand: 'fist' }, far = LOW, tilt = 0, dx = 0, dy = 0, lean = 0, cup = true, look = PAPA;
  if (inL(0, t, 0) && t > T_AB) f = { brow: .5, browUp: 1.2, eye: 1.3, pupil: .5, look: [.9, 0], mouth: 'o', open: .5 };
  if (inL(1, t)) {
    const roar = t > T_SUN, q = t > T_BOARD;
    f = { brow: roar ? -.8 : .5, browUp: roar ? 1.6 : .7, eye: roar ? 1.4 : 1.1, pupil: .4, look: [q ? .2 : -.9, 0], ...talk('p', t, 1.8, roar ? .6 : .26) };
    cup = !roar; if (roar) { near = { e: [110, -10], h: [210, -80], hand: 'point' }; far = { e: [-110, -20], h: [-140, -180], hand: 'open' }; dx = Math.sin(t * 46) * 7; tilt = Math.sin(t * 19) * .05 }
  } else if (inL(2, t)) f = { brow: -.5, browUp: .6, lid: .4, look: [-.9, 0], mouth: 'flat' };
  else if (inL(3, t)) {
    const b = t > T_BACH;
    f = { brow: .8, browUp: b ? 1.5 : .8, ...(b ? { closed: 'happy' } : { eye: 1.2, look: [-.3, -.6] }), ...talk('p', t, 1.6, b ? .55 : .24) };
    cup = false; near = { e: [40, 100], h: [-50, 40], hand: 'open' }; lean = -.07; tilt = -.08; dy = b ? Math.abs(Math.sin(t * 11)) * 10 : 0;
  } else if (inL(4, t)) { const m = t > T_MERA; f = { brow: m ? -.7 : .1, browUp: m ? 1.6 : .3, eye: m ? 1.4 : 1, pupil: .4, look: [.9, 0], mouth: m ? 'o' : 'smile', open: .7, wide: .4 }; cup = !m }
  else if (t >= L[5][1] - .05) {
    cup = false; const gone = t > T_MAIN;
    f = gone ? { brow: .7, browUp: 1.2, eye: 1.45, pupil: .22, look: [0, 0], mouth: 'o', open: .9 } : { brow: .6, browUp: 1.5, eye: 1.4, pupil: .35, look: [.9, 0], mouth: 'o', open: .5 };
    if (gone) { look = t > T_MAIN + .5 ? PGREY : PAPA; const u = sm((t - E - .1) / .5); lean = -.1 - u * .2; tilt = -.1 - u * .5; dy = u * 60; if (u > .9) f = { brow: .5, browUp: .6, closed: 'flat', mouth: 'o', open: .5 } }
    near = REST; far = LOW;
  }
  if (!f.closed && blink(t, .5) && t > 3 && t < T_SH) f = { ...f, closed: 'flat' };
  kpSeated({ ...look, s: S, x: PX + dx, y: F - 245 * S + dy, stand: 0, turn: .5, face: f, arms: { near, far }, headTilt: tilt, lean });
  if (cup) { c.save(); c.translate(PX + 150 * S + 6, F - 245 * S - 215); rrect(-30, -34, 60, 66, 12, '#FFFFFF', null, 6); line([[30, -16], ['q', 58, -4, 30, 16]], 7); fillEll(0, -30, 24, 7, '#B4713D'); c.restore(); }
  // dropped cup on the roar
  if (t > T_SUN && t < L[2][1]) { const u = t - T_SUN, x = PX + 160 + u * 200, y = Math.min(1600, F - 420 - u * 500 + u * u * 1700); c.save(); c.translate(x, y); c.rotate(u * 9); rrect(-30, -34, 60, 66, 12, '#FFFFFF', null, 6); c.restore(); for (let i = 0; i < 8; i++) { const p = clamp(u * 1.6); fillEll(PX + 150 + Math.cos(i) * p * 220, F - 450 + Math.sin(i * 2) * p * 90 + p * p * 260, 13 * (1 - p * .6), 18 * (1 - p * .6), '#B4713D') } }
}
function mum(t) {
  let f = { brow: 0, browUp: .2, lid: .3, look: [.8, 0], mouth: 'smile', wide: .34 }, near = LOW, far = LOW, tilt = 0, hop = 0, dx = 0;
  if (inL(0, t, 0) && t > T_AB) f = { brow: .6, browUp: 1.7, eye: 1.45, pupil: .25, look: [.9, 0], mouth: 'grit', wide: .4 };
  else if (inL(1, t)) f = { brow: .8, browUp: 1.3, eye: 1.35, pupil: .35, look: [t > T_SUN ? -.7 : .8, .3], mouth: 'grit', wide: .42 };
  else if (inL(2, t)) {
    const ji = t > T_JI;
    f = { brow: .8, browUp: 1.2, ...(ji ? { closed: 'happy' } : { eye: 1.25, pupil: .45, look: [Math.sin(t * 13) > 0 ? .9 : -.9, 0] }), ...talk('m', t, 1.8, ji ? .55 : .3) };
    near = { e: [100, 40], h: [160 + Math.sin(t * 18) * 30, -80], hand: 'open' }; far = { e: [-70, 80], h: [30, -10], hand: 'open' }; tilt = Math.sin(t * 8) * .07; dx = Math.sin(t * 25) * 4;
  } else if (inL(3, t)) f = { brow: .3, browUp: .6, lid: .5, look: [.9, 0], mouth: 'smile', wide: .4 };
  else if (t >= L[4][1] - .05) { f = { brow: .7, browUp: 1.6, eye: 1.4, pupil: .25, look: [.9, 0], mouth: 'grit', wide: .4 }; if (t > E) f = { brow: .1, lid: .5, look: [-.2, .6], mouth: 'smirk', wide: .4 } }
  if (!f.closed && blink(t, 2.3) && t > 3) f = { ...f, closed: 'flat' };
  person(MUM, { x: MX + dx, face: f, arms: { near, far }, headTilt: tilt, hop });
  if (t > T_AB && t < L[3][1] || (t > T_MERA && t < E)) for (let i = 0; i < 4; i++) { const p = (t * 1.3 + i / 4) % 1, x = MX + (i % 2 ? 150 : -120) + (i > 1 ? 20 : 0), y = KH - 60 + p * 190; poly([[x, y - 30], ['q', x + 24, y + 10, x, y + 16], ['q', x - 24, y + 10, x, y - 30]], '#BDE8FF', null, 5) }
}
function sharma(t) {
  if (t < L[4][1] - .2) return;
  const walk = sm((t - L[4][1] + .15) / .45), x = lerp(DX + 90, SX, walk);
  let f = { brow: .5, browUp: .9, closed: 'happy', mouth: 'smile', wide: .55 }, near = { e: [60, 120], h: [170, 90], hand: 'fist' }, far = LOW, tilt = 0, hop = 0, katori = true;
  if (inL(4, t)) {
    const w = t > T_WAH, m = t > T_MERA;
    f = { brow: .6, browUp: w ? 1.8 : .7, ...(w ? { eye: 1.35, pupil: .7, look: [.8, 0] } : { closed: 'happy' }), ...talk('s', t, 1.7, w ? .58 : .34) };
    if (m) { far = { e: [-30, 100], h: [20, -20], hand: 'point' }; hop = Math.abs(Math.sin(t * 13)) * 34; tilt = Math.sin(t * 10) * .06 } else tilt = Math.sin(t * 3) * .08;
  } else if (t > L[5][1] - .1) {
    const hug = t > T_MAIN;
    f = hug ? { brow: .6, browUp: 1.2, closed: 'happy', mouth: 'smile', wide: .66 } : { brow: .5, browUp: 1.5, eye: 1.3, pupil: .6, look: [.9, 0], mouth: 'o', open: .5 };
    katori = !hug; if (hug) { near = { e: [120, 10], h: [200, -90], hand: 'open' }; far = { e: [-135, -5], h: [-215, -120], hand: 'open' }; hop = t < E + .4 ? Math.abs(Math.sin(t * 13 + 1)) * 50 : 0 }
    if (t > E + .4) { katori = false; near = { e: [60, 120], h: [20, 80], hand: 'point' }; far = { e: [30, 100], h: [-30, 110], hand: 'fist' }; f = { brow: .1, browUp: .9, lid: .45, look: [-.2, 0], mouth: 'smirk', wide: .5 } }
  }
  if (!f.closed && blink(t, 1.1)) f = { ...f, closed: 'flat' };
  const turn = t > T_MAIN - .1 ? .1 : .5;
  person(SHARMA, { x, flip: true, face: f, arms: { near, far }, headTilt: tilt, hop, turn });
  if (katori) { c.save(); c.translate(x - 170 * S, F - 245 * S - (505 - 115) * S - 20 - hop * S); poly([[-52, -16], [52, -16], ['q', 40, 42, 0, 42], ['q', -40, 42, -52, -16]], '#D7DCE4', null, 6); fillEll(0, -16, 52, 11, '#8F97A6'); c.restore() }
}
// ---------- explainer beat: O + O can only give O ----------
function board(t) {
  if (t < T_BOARD || t > L[2][1] - .02) return; const u = t - T_BOARD, k = back(u / .22);
  c.save(); c.translate(540, 560); c.scale(k * (1 + u * .025), k * (1 + u * .025)); c.rotate(-.015);
  rrect(-440 + 14, -190 + 14, 880, 390, 34, '#1B1E2E', null, 0); rrect(-440, -190, 880, 390, 34, '#F6EFDF', null, 7);
  const bub = (x, label, who, at) => { if (u < at) return; const z = back((u - at) / .2); c.save(); c.translate(x, -45); c.scale(z, z); fillEll(0, 0, 92, 92, '#334FB4'); txt(label, 0, 4, 92, '#F6EFDF'); txt(who, 0, 128, 38, '#1B1E2E'); c.restore() };
  bub(-300, 'O', 'PAPA', .05); txt('+', -165, -48, 80, '#1B1E2E'); bub(-30, 'O', 'MUMMY', .25); txt('=', 115, -48, 80, '#1B1E2E');
  if (u > .55) { const z = back((u - .55) / .22); c.save(); c.translate(285, -45); c.scale(z, z); rrect(-130, -92, 260, 184, 36, '#F5B63A', null, 7); txt('AB ?!', 0, 4, 84, '#1B1E2E'); c.restore(); }
  if (u > 1.1) { const z = back((u - 1.1) / .18); c.save(); c.translate(285, 135); c.rotate(-.09); c.scale(z, z); rrect(-135, -40, 270, 80, 18, '#D7261E', null, 6); txt('NAHI HOTA', 0, 3, 40, '#FFFFFF'); c.restore(); }
  c.restore();
}
// circles on the two matching white streaks
function match(t) {
  if (t < T_MAIN + .25 || (t >= E + .15 && t < E + .9)) return; const u = t - T_MAIN - .25, k = back(u / .25), y = KH - 150;
  for (const x of [KX + 14, SX - 14]) { c.save(); c.translate(x, y - (t < E + .4 ? 22 : 0)); c.scale(k, k); c.setLineDash([26, 16]); c.lineDashOffset = -t * 60; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.lineWidth = 12; c.strokeStyle = '#FFD93B'; c.stroke(); c.restore() }
  c.save(); c.setLineDash([30, 18]); c.lineDashOffset = -t * 80; line([[KX + 30, y - 110], ['q', 975, y - 250, SX - 30, y - 110]], 10, '#FFD93B'); c.restore();
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
let SHOTS = [];
function buildShots() {
  SHOTS = [
    [0, 1.95, KX + 45, KH + 95, -.04, .08],
    [T_AB, 2.15, KX + 15, KH + 20, .06, .12],
    [L[0][2] - .75, .97, 505, 1010, 0, .05],
    [L[1][1] - .02, 1.85, PX + 5, PH + 70, -.03, .14],
    [T_SUN, 2.25, PX - 5, PH + 60, .07, .08],
    [T_BOARD, 1.12, 480, 830, 0, .06],
    [L[2][1] - .02, 2.2, MX + 5, KH + 110, .05, .14],
    [T_JI, 2.3, MX + 15, KH + 30, -.07, .1],
    [L[3][1] - .05, 2.35, PX - 25, PH + 90, -.03, .14],
    [T_BACH + .5, .97, 505, 1020, .02, .05],
    [L[4][1] - .05, 1.22, 1075, KH + 220, -.02, .12],
    [T_WAH, 1.9, SX - 25, KH + 60, .05, .12],
    [T_MERA, .86, 700, 1010, -.02, .08],
    [L[5][1] - .04, 2.2, KX + 20, KH + 30, .05, .2],
    [T_SH, 1.45, 975, KH + 190, -.04, .1],
    [T_MAIN + .15, 1.5, 975, KH + 90, 0, .08],
    [E + .15, 2.45, PX - 40, PH + 100, -.06, .16],
    [E + .9, 1.3, 975, KH + 170, .02, .09]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .4, 9); shake(T_AB, .6, 15); shake(T_SUN, .9, 20); shake(T_MERA, .6, 16); shake(T_MAIN, .8, 18); shake(E + .55, .4, 14);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 140 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#2F9C95'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); door(t); shadowBlob(MX, F + 8, 130, 22, .25); mum(t); papa(t); sharma(t); shadowBlob(KX, F + 8, 130, 22, .25); kalu(t); match(t);
    c.restore();
  }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t); board(t);
  c.restore();
  for (const tp of [T_AB, T_SUN, L[4][1] - .05, T_MERA, T_MAIN]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab ', '#111'], ['BLOOD REPORT', '#D7261E']], [['Papa ke saamne padh lo', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-400, -92, 800, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < E + .1) captions(groups, t, KEYS, 1665);
}
export const cues = [];
