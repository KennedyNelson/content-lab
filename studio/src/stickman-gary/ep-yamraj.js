// 2026-12-21 Kalu reel "Yamraj pickup" (lane b: dark/absurd). Flat 2D bright cartoon (toon + kp), night bedroom.
// Yamraj arrives at 3 AM; Kalu only cares about his phone history. Condolence-hall projector insert, push-up ending.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [], SHOTS = [];
const KEYS = /^(uth|mar|history|nahi|delete|shok|sabha|screen|mummy|cancel)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_MAR, T_HIST, T_ZAR, T_SHOK, T_SCREEN, T_CANCEL, T_MAIN, E;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_MAR = wt(0, /^Tu$/i, .45) - .05; T_HIST = wt(1, /^HISTORY/i, .65) - .1; T_ZAR = wt(2, /zaroorat/i, .5);
  T_SHOK = wt(4, /^teri$/i, .2) - .08; T_SCREEN = wt(4, /^badi$/i, .65) - .05; T_CANCEL = wt(5, /^CANCEL/i, .4) - .08; T_MAIN = wt(5, /^Main/i, .6) - .05; E = L[5][2] + .25;
  buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const talk = (k, t, g = 1.7, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .08, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#8A5530', hair: 'curly', hairCol: '#14100D', top: 'tee', topCol: '#F4EBD6', pant: '#3F7FC4', shoe: '#8A4A2E', stubble: true };
const YAM = { skin: '#3E8F86', hair: 'mane', hairCol: '#140F14', hairHi: '#4A3A55', mustache: '#140F14', tilak: true, top: 'tee', topCol: '#7A2E8C', pant: '#D7361E', shoe: '#C99A2E', browCol: '#0C0810' };
const MUM = { skin: '#8A5530', hair: 'dadi', hairCol: '#1C1210', bindi: true, top: 'tee', topCol: '#F4F1E8', pant: '#E9E4D8', shoe: '#C9A86A' };
const F = 1620, KS = .88, YS = 1.04, KX = 320, KY = 1440, YX = 790;
const KHY = KY - 470 * KS, YHY = F - 245 * YS - 675 * YS;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
// ---------- bedroom at night ----------
function buffalo(x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 2.2) * .05);
  for (const d of [-1, 1]) poly([[d * 50, -60], ['q', d * 190, -70, d * 170, -170], ['q', d * 125, -105, d * 40, -100]], '#D9D2C0', null, 6);
  fillEll(0, 0, 92, 106, '#2A2630'); for (const d of [-1, 1]) { fillEll(d * 108, -35, 38, 18, '#2A2630', d * .4); fillEll(d * 36, -30, 24, 24, '#fff'); fillEll(d * 36, -26, 10, ((t % 2.6) < .12) ? 2 : 10, '#111') }
  fillEll(0, 56, 72, 46, '#8B6F78'); for (const d of [-1, 1]) fillEll(d * 28, 52, 11, 15, '#2A2630'); line([[-10, 92], ['q', 0, 140, 20, 100]], 9, '#F0C14B'); c.restore();
}
function room(t) {
  const g = c.createLinearGradient(0, -200, 0, 1450); g.addColorStop(0, '#1F2158'); g.addColorStop(1, '#46479A'); c.fillStyle = g; c.fillRect(-1400, -900, 4200, 2600);
  for (let x = -1350; x < 2800; x += 210) for (let y = -760; y < 1350; y += 210) fillEll(x + ((y / 210) % 2 ? 105 : 0), y, 8, 8, 'rgba(255,255,255,.12)');
  // window with moon and the buffalo waiting outside
  rrect(430, 460, 330, 400, 20, '#0E1030', null, 10); fillEll(500, 540, 44, 44, '#FFF2B8'); fillEll(520, 528, 38, 38, '#0E1030');
  for (const [x, y] of [[600, 510], [700, 560], [660, 490], [470, 650], [730, 480]]) fillEll(x, y, 4 + Math.sin(t * 4 + x) * 1.5, 4, '#FFF2B8');
  c.save(); c.beginPath(); c.rect(436, 466, 318, 388); c.clip(); buffalo(600, 790 + Math.sin(t * 1.6) * 8, .95, t); c.restore();
  line([[595, 460], [595, 860]], 9); rrect(410, 850, 370, 30, 10, '#8B5A3C', null, 6);
  // wall clock: 3:00
  fillEll(150, 560, 92, 92, '#FFF8EA'); c.lineWidth = 10; c.strokeStyle = '#1E1814'; c.beginPath(); c.arc(150, 560, 92, 0, 7); c.stroke(); line([[150, 560], [205, 560]], 12); line([[150, 560], [150, 490]], 8); fillEll(150, 560, 9, 9, '#D7261E');
  // floor
  c.fillStyle = '#5A3550'; c.fillRect(-1400, 1450, 4200, 1600); line([[-1400, 1450], [2800, 1450]], 10, '#2E1A30', false);
  for (let y = 1600; y < 2600; y += 170) line([[-1400, y], [2800, y]], 4, '#46283F', false);
  fillEll(760, 1640, 330, 70, '#C8434E'); fillEll(760, 1640, 250, 48, '#F2B01E');
}
function bedBack() { rrect(-20, 1000, 110, 560, 40, '#8B5A3C', null, 9); rrect(70, 1150, 260, 190, 60, '#FFF8EA', null, 8) }
function blanket(t) {
  poly([[40, 1400], ['q', 230, 1340 + Math.sin(t * 3) * 5, 420, 1385], ['q', 560, 1360, 640, 1430], [640, 1560], [40, 1560]], '#2FA38A', null, 9);
  for (let i = 0; i < 5; i++) fillEll(110 + i * 115, 1480 + (i % 2) * 28, 18, 18, '#FFD02B');
  rrect(10, 1540, 660, 70, 26, '#8B5A3C', null, 9); for (const x of [50, 590]) rrect(x, 1600, 40, 60, 8, '#63392A', null, 6);
}
// ---------- characters ----------
function crown(x, y, s, tilt = 0) {
  c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s);
  for (const d of [-1, 1]) poly([[d * 105, -10], ['q', d * 215, -30, d * 190, -150], ['q', d * 150, -70, d * 95, -55]], '#F4EBD6', null, 6);
  poly([[-118, 14], [-128, -92], [-66, -42], [0, -150], [66, -42], [128, -92], [118, 14], ['q', 0, -30, -118, 14]], '#F6C21C', null, 7);
  fillEll(0, -48, 22, 26, '#D7261E'); for (const d of [-1, 1]) fillEll(d * 68, -18, 13, 13, '#2E9E78'); c.restore();
}
function gada(x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rrect(-16, -250, 32, 330, 12, '#C98A2E', null, 6); fillEll(0, -310, 86, 86, '#F6C21C'); c.lineWidth = 7; c.strokeStyle = '#1E1814'; c.beginPath(); c.arc(0, -310, 86, 0, 7); c.stroke(); line([[-84, -310], ['q', 0, -272, 84, -310]], 6, '#B67E12'); line([[0, -396], ['q', -44, -310, 0, -224]], 6, '#B67E12'); poly([[-16, -394], [0, -434], [16, -394]], '#F6C21C', null, 6); c.restore() }
function yam(t, x = YX) {
  let f = { brow: -.6, browUp: .5, look: [.9, .3], mouth: 'flat', lid: .15 }, near = { e: [-60, 130], h: [-105, 90], hand: 'fist' }, far = LOW, tilt = 0, hop = 0, gr = .05;
  if (inL(0, t)) { const m = t > T_MAR; f = { brow: -1, browUp: m ? 1.4 : .6, eye: m ? 1.4 : 1.15, pupil: .45, look: [.8, .4], ...talk('y', t, 2, m ? .62 : .5) }; far = m ? { e: [90, 30], h: [200, -20], hand: 'point' } : LOW; hop = m ? Math.abs(Math.sin(t * 14)) * 16 : 0; gr = .06 + Math.sin(t * 18) * .07 }
  else if (inL(1, t)) f = { brow: -.3, browUp: .7, lid: .45, look: [.9, .3], mouth: 'flat' };
  else if (inL(2, t)) { f = { brow: .2, browUp: .6, lid: .55, look: t > T_ZAR ? [.9, .2] : [-.3, -.7], ...talk('y', t, 1.6, .36) }; tilt = .14; far = { e: [70, 60], h: [120, -50], hand: 'open' } }
  else if (inL(3, t)) f = { brow: -.2, browUp: .9, lid: .4, look: [.9, .3], mouth: 'smirk', wide: .5 };
  else if (inL(4, t)) { const sc = t > T_SCREEN; f = sc ? { brow: -1, browUp: 1.6, eye: 1.45, pupil: .3, look: [.8, .4], ...talk('y', t, 2.1, .62) } : { brow: -.2, browUp: 1, lid: .5, look: [.9, .3], ...talk('y', t, 1.4, .26) }; tilt = sc ? -.06 : .1; if (sc) { far = { e: [-150, -20], h: [-190, -160], hand: 'open' }; hop = Math.abs(Math.sin(t * 13)) * 20 } }
  else if (inL(5, t, .3)) f = { brow: .5, browUp: 1.3, eye: 1.25, pupil: .4, look: [.9, .3], mouth: 'o', open: .5 };
  else if (t > E) { f = { brow: .9, browUp: .4, closed: 'flat', mouth: 'sad' }; near = { e: [120, 20], h: [66, -176], hand: 'open' }; tilt = .12 }
  if (!f.closed && blink(t, .4) && t > 2) f = { ...f, closed: 'flat' };
  const y = F - 245 * YS;
  kpSeated({ ...YAM, s: YS, x, y, stand: 1, straight: true, turn: .45, flip: true, face: f, arms: { near, far }, headTilt: tilt, hop });
  // necklace, crown and mace
  const ny = y - (205 + 300 + hop) * YS; for (let i = 0; i <= 10; i++) { const u = i / 10, px = x - 62 * YS + u * 124 * YS; fillEll(px, ny + Math.sin(u * Math.PI) * 74, 11, 11, i === 5 ? '#D7261E' : '#F6C21C') }
  crown(x - 6 * YS, YHY - hop * YS - 112 * YS, YS * .92, -tilt);
  if (t <= E) gada(x - (-70 + near.h[0]) * YS, y - (505 - near.h[1] + hop) * YS + 20, gr, YS * .8);
}
function kalu(t) {
  let f = { brow: .8, browUp: 1.5, eye: 1.4, pupil: .3, look: [.9, -.5], mouth: 'o', open: .6 }, near = { e: [70, 90], h: [120, -10], hand: 'open' }, far = LOW, tilt = 0, hop = 0, dx = 0, sweat = true;
  if (inL(0, t)) { dx = Math.sin(t * 44) * (t > T_MAR ? 9 : 4); hop = t > T_MAR ? 26 : 0 }
  else if (inL(1, t)) { const h = t > T_HIST; f = { brow: .9, browUp: 1.7, eye: 1.45, pupil: h ? .25 : .4, look: [.9, -.5], tears: h, ...talk('k', t, 2, h ? .56 : .46) }; near = h ? { e: [40, 70], h: [110, -40], hand: 'fist' } : { e: [110, 0], h: [210, -70], hand: 'open' }; far = h ? { e: [-20, 90], h: [30, -20], hand: 'fist' } : { e: [-130, -10], h: [-190, -120], hand: 'open' }; dx = Math.sin(t * 34) * 7; hop = Math.abs(Math.sin(t * 13)) * 24 }
  else if (inL(2, t)) f = { brow: .7, browUp: .8, eye: 1.2, look: [.9, -.5], mouth: 'grit', wide: .34 };
  else if (inL(3, t)) { sweat = false; f = { brow: .5, browUp: 1.7, eye: 1.4, pupil: 1.35, look: [.9, -.5], blush: true, ...talk('k', t, 1.8, .46) }; near = { e: [60, 60], h: [70, -40], hand: 'fist' }; far = { e: [-20, 90], h: [60, -30], hand: 'fist' }; tilt = .12; hop = Math.abs(Math.sin(t * 9)) * 26 }
  else if (inL(4, t)) { const s2 = t > T_SHOK; f = s2 ? { brow: .9, browUp: 1.9, eye: 1.5, pupil: .18, look: [.9, -.5], mouth: 'o', open: .9 } : { brow: .5, browUp: 1, eye: 1.25, pupil: 1, look: [.9, -.5], mouth: 'smile', wide: .4 }; dx = s2 ? Math.sin(t * 40) * 6 : 0 }
  else if (t >= L[5][1] - .08 && t < T_CANCEL) { f = { brow: .9, browUp: 1.9, eye: 1.5, pupil: .2, look: [.9, -.4], tears: true, ...talk('k', t, 2.1, .62) }; near = { e: [130, -20], h: [210, -130], hand: 'open' }; far = { e: [-150, -20], h: [-220, -130], hand: 'open' }; dx = Math.sin(t * 46) * 9; hop = 20 }
  else if (t >= T_CANCEL) { sweat = false; const calm = t > T_MAIN; f = { brow: -.8, browUp: calm ? .1 : .5, lid: calm ? .42 : .15, look: calm ? [0, 0] : [.9, -.4], ...(t < L[5][2] ? talk('k', t, 1.5, .34) : { mouth: 'flat' }) }; near = calm ? { e: [60, 100], h: [130, -10], hand: 'fist' } : { e: [110, 10], h: [220, -30], hand: 'open' } }
  if (!f.closed && blink(t, 1.7) && t > 2) f = { ...f, closed: 'flat' };
  kpSeated({ ...KALU, s: KS, x: KX + dx, y: KY, stand: 0, turn: t > T_MAIN ? .1 : .45, face: f, arms: { near, far }, hop, headTilt: tilt });
  if (sweat) for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1, x = KX + [-140, 150, -110][i], y = KHY - 100 + p * 170; poly([[x, y - 26], ['q', x + 20, y + 8, x, y + 14], ['q', x - 20, y + 8, x, y - 26]], '#BDE8FF', null, 5) }
}
function pushups(t) {
  const u = t - E, p = (Math.sin(u * 11) + 1) / 2, ang = lerp(1.2, 1.42, p), s = .74, fx = 110, fy = 1700;
  shadowBlob(420, 1720, 380, 34, .3);
  c.save(); c.translate(fx, fy); c.rotate(ang);
  const arm = { e: [lerp(125, 70, p), lerp(10, 90, p)], h: [lerp(250, 175, p), lerp(20, 10, p)], hand: 'open' };
  kpSeated({ ...KALU, s, x: 0, y: -245 * s, stand: 1, straight: true, turn: .3, headTilt: -ang * .72, face: { brow: -.9, browUp: .3, eye: 1.2, pupil: .35, look: [0, 0], mouth: 'grit', wide: .46 }, arms: { near: arm, far: arm } });
  c.restore();
  const hx = fx + Math.sin(ang) * 920 * s, hy = fy - Math.cos(ang) * 920 * s;
  c.save(); c.translate(hx, hy); c.rotate(ang * .28); rrect(-96, -108, 192, 34, 14, '#E5484D', null, 6); poly([[-94, -96], [-162, -78], [-134, -64], [-162, -40], [-92, -74]], '#E5484D', null, 5); c.restore();
  for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; const x = hx - 130 + i * 130, y = hy - 120 + q * 120; poly([[x, y - 22], ['q', x + 17, y + 7, x, y + 12], ['q', x - 17, y + 7, x, y - 22]], '#BDE8FF', null, 4) }
  // karela juice
  rrect(860, 1600, 100, 150, 16, 'rgba(255,255,255,.55)', null, 7); rrect(872, 1634, 76, 104, 10, '#6DBE45', null, 0); line([[920, 1640], [955, 1540]], 10, '#E5484D'); fillEll(850, 1745, 52, 18, '#3F8F3A', -.3); for (let i = 0; i < 4; i++) fillEll(822 + i * 19, 1744 - i * 6, 5, 5, '#2C6B2A');
}
// ---------- condolence-hall insert (screen space) ----------
function sabha(t) {
  const u = t - T_SHOK, sc = t > T_SCREEN, z = 1.02 + u * .045 + (sc ? .08 * back((t - T_SCREEN) / .2) : 0);
  const sh = sc ? Math.max(0, 1 - (t - T_SCREEN) / .6) * 16 : 0;
  c.save(); c.translate(W / 2 + Math.sin(t * 90) * sh, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2 + lerp(30, -20, clamp(u / 3)));
  c.fillStyle = '#2B1B33'; c.fillRect(-200, -200, W + 400, H + 400);
  for (let x = -100; x < 1200; x += 150) rrect(x, -200, 80, 900, 30, '#3A2545', null, 0);
  // projector beam + screen
  c.save(); c.globalAlpha = .16; poly([[500, 1920], [580, 1920], [1020, 560], [60, 560]], '#FFF6C0', null, 0); c.restore();
  rrect(70, 500, 940, 620, 18, '#F4F8FF', null, 12); rrect(70, 500, 940, 120, 18, '#D7261E', null, 0); txt("KALU KI SEARCH HISTORY", 540, 562, 56, '#FFFFFF');
  for (let i = 0; i < 6; i++) { const y = 670 + i * 72, show = u > i * .14; if (!show) continue; c.lineWidth = 9; c.strokeStyle = '#5B6275'; c.beginPath(); c.arc(140, y, 17, 0, 7); c.stroke(); line([[152, y + 12], [168, y + 28]], 9, '#5B6275'); const w = [610, 480, 700, 540, 660, 430][i]; for (let k = 0; k < w; k += 44) rrect(200 + k, y - 20 + Math.sin(k + i) * 3, 38, 42, 6, ['#8E94A6', '#A9AFC0', '#777E92'][(k / 44 + i) % 3], null, 0) }
  // garlanded photo
  c.save(); c.translate(230, 1270); rrect(-130, -130, 260, 270, 14, '#FFF3DC', null, 9); c.save(); c.translate(0, 26); c.scale(.62, .62); kpHead({ r: 128, ...KALU, turn: 0, face: { closed: 'happy', mouth: 'laugh', open: .7, brow: .2 } }); c.restore(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; fillEll(-140 + i * 20, -120 + Math.sin(a) * 250, 19, 19, i % 2 ? '#FF8A1F' : '#FFD02B') } c.restore();
  // audience backs
  for (const [x, y, col] of [[120, 1760, '#F4F1E8'], [420, 1790, '#E9E4D8'], [950, 1740, '#F4F1E8']]) { fillEll(x, y + 130, 160, 150, col); fillEll(x, y - 40, 92, 100, '#1C1210') }
  // Mummy turns around in the front row
  kpSeated({ ...MUM, s: .9, x: 760, y: 1700, stand: 0, flip: true, turn: .35, face: sc ? { brow: -.9, browUp: 1.5, eye: 1.45, pupil: .2, look: [-.6, 0], mouth: 'o', open: .7 } : { brow: .2, browUp: .5, lid: .3, look: [.6, -.7], mouth: 'flat' }, arms: { near: { e: [70, 90], h: [120, -20], hand: 'open' }, far: LOW } });
  c.restore();
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
function buildShots() {
  const b = L[5][1];
  SHOTS = [
    [0, 1.68, YX - 5, YHY + 85, -.04, .05],
    [T_MAR, 1.22, 545, 900, .03, .1],
    [L[1][1] - .04, 2.15, KX + 20, KHY + 40, .06, .1],
    [T_HIST, 1.35, 500, KHY - 170, -.03, .08],
    [L[2][1] - .04, 1.95, YX - 20, YHY + 20, .03, .1],
    [T_ZAR, 1.4, 560, 910, -.02, .06],
    [L[3][1] - .04, 2.3, KX + 10, KHY + 30, -.06, .14],
    [L[4][1] - .05, 2.15, YX - 25, YHY - 5, .05, .1],
    [T_SHOK, 1, 540, 960, 0, 0],
    [b - .08, 2.3, KX + 20, KHY + 20, .07, .14],
    [T_CANCEL, 1.3, 540, 900, -.03, .08],
    [T_MAIN, 2.55, KX + 5, KHY + 20, 0, .16],
    [E, 1.02, 540, 1130, -.02, .1],
    [E + 1.3, 1.45, 690, 1500, .03, .05]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .5, 16); shake(T_MAR, .7, 20); shake(T_HIST, .5, 12); shake(L[5][1], .7, 18); shake(T_CANCEL, .4, 12);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 130 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  if (t >= T_SHOK && t < L[5][1] - .08) return sabha(t);
  const cm = cam(t); c.fillStyle = '#1F2158'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); shadowBlob(YX, F + 8, 160, 26, .3); bedBack();
    if (t < E) { kalu(t); blanket(t); yam(t) } else { blanket(t); yam(t, 850); pushups(t) }
    c.restore();
  }
}
// ---------- motion graphics (screen space) ----------
function card(x, y, w, h, k, rot) { c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-w / 2 + 12, -h / 2 + 12, w, h, 28, '#10112E', null, 0); rrect(-w / 2, -h / 2, w, h, 28, '#FFF3DC', null, 7) }
function stamp(s, x, y, size, col, u, w) { const k = back(u / .18); c.save(); c.translate(x, y); c.rotate(-.1); c.scale(k, k); rrect(-w / 2, -size * .85, w, size * 1.7, 20, col, null, 8); txt(s, 0, 4, size, '#FFFFFF'); c.restore() }
function graphics(t) {
  if (t < L[0][2] + .05) { c.save(); card(540, 1420, 700, 170, 1 + Math.sin(t * 8) * .02, -.025); txt('YAMLOK PICKUP ORDER', 0, -34, 46, '#D7261E'); txt('NAAM: KALU  ·  3:00 AM', 0, 36, 40, '#1E1814'); c.restore() }
  if (t >= T_HIST && t < L[2][1] - .04) { const u = t - T_HIST; c.save(); card(330, 570, 480, 330, back(u / .2), -.05); txt('📱 HISTORY', 0, -110, 50, '#1E1814'); txt(Math.round(lerp(12, 4812, clamp(u / .8))).toLocaleString('en-IN') + ' items', 0, -40, 62, '#D7261E'); for (let i = 0; i < 3; i++) for (let k = 0; k < 8; k++) rrect(-200 + k * 50, 20 + i * 46, 44, 30, 6, ['#8E94A6', '#C3C8D6'][(i + k) % 2], null, 0); c.restore() }
  if (t >= L[3][1] + .9 && t < L[4][1] - .05) for (let i = 0; i < 9; i++) { const a = i * .7 + t * 1.5, r = 330 + Math.sin(t * 6 + i) * 30; txt('✦', 540 + Math.cos(a) * r, 880 + Math.sin(a) * r * 1.1, 56 + (i % 3) * 14, '#FFE36E') }
  if (t >= T_CANCEL && t < T_MAIN) { c.save(); card(540, 500, 700, 190, 1, -.03); txt('YAMLOK PICKUP ORDER', 0, -30, 46, '#1E1814'); txt('NAAM: KALU', 0, 40, 38, '#1E1814'); c.restore(); stamp('CANCELLED', 540, 505, 92, '#D7261E', t - T_CANCEL, 640) }
  if (t >= E + .35) stamp('FITNESS ERA: DAY 1', 540, t < E + 1.3 ? 930 : 520, 62, '#13857C', t - E - .35, 800);
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t); graphics(t);
  c.restore();
  for (const tp of [T_MAR, T_SHOK, L[5][1] - .08, T_CANCEL, E]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab ', '#111'], ['YAMRAAJ', '#D7261E'], [' raat 3 baje', '#111']], [['LENE', '#D7261E'], [' aa jaaye', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 50px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -90, 880, 180, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -34 + li * 70); x += ws[i] }) });
  c.restore();
  if (t < L[5][2] + .3) captions(groups, t, KEYS, t >= T_SHOK && t < L[5][1] - .08 ? 1520 : 1665);
}
export const cues = [];
