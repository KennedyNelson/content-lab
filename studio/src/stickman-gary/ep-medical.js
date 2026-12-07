// 2026-12-07 Kalu reel "Medical store" (lane a: embarrassing real-life scenario, spicy). Flat 2D bright cartoon (toon + kp).
// Shopkeeper shouts the product to the whole colony; a disguised customer behind Kalu wants the same one: it is Papa.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [];
const KEYS = /^(condom|protection|dheere|colony|chocolate|strawberry|chamakne|akhbaar|mujhe|papa|beta|mummy|maayke|iphone)/i;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w); if (groups.length) groups[0].s = -.2 }
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const KALU = { skin: '#6B3F22', hair: 'kalu', hairCol: '#14100D', top: 'shirt', topCol: '#1FA7A0', pant: '#34406B', shoe: '#F4F1E8', stubble: true };
const SHOP = { skin: '#C68E62', hair: 'kaluSq', hairCol: '#1B130E', mustache: '#1B130E', top: 'shirt', topCol: '#F7F7F2', pant: '#5B6472', shoe: '#3A2A20' };
const PAPA = { skin: '#8E5A36', hair: 'kaluSq', hairCol: '#9C9994', browCol: '#6E6B66', mustache: '#8F8C87', top: 'shirt', topCol: '#9E2F45', pant: '#6A6A58', shoe: '#5A3A22' };
const FLOOR = 1560;
const T_WIDE = 1.25, T_K1 = L[1][1] - .06, T_LIST = L[2][1] - .06, T_DAD = L[2][2] + .1, T_PAPAQ = L[4][1] - .08,
  T_CAUGHT = L[5][1] - .06, T_HOLD = L[5][2] + .1, T_REV = L[6][1] - .06, T_FRZ = L[6][2] + .1, T_BRIBE = L[7][1] - .08, T_PHONE = L[7][2] + .45, T_END = L[7][2] + 1.45;
const T_DARK0 = L[2][1] + (L[2][2] - L[2][1]) * .56, T_DARK1 = L[2][2] + .06;
// ---------- world ----------
function cross(x, y, s, col) { rrect(x - s / 6, y - s / 2, s / 3, s, 4, col, null, 0); rrect(x - s / 2, y - s / 6, s, s / 3, 4, col, null, 0) }
function world(t) {
  c.fillStyle = '#8FD3F4'; c.fillRect(-900, -700, 3000, 2400);
  // colony buildings with windows behind the shop
  for (const [x, y, w, col] of [[-420, 180, 300, '#F4A261'], [-90, 320, 260, '#E9C46A'], [830, 250, 280, '#F28482'], [1140, 160, 300, '#84A98C']]) { rrect(x, y, w, 900, 8, col, null, 5); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) rrect(x + 40 + i * (w / 2 - 6), y + 50 + j * 130, 80, 74, 8, '#4D6A8F', null, 4) }
  // shop body
  rrect(-40, 470, 1160, 1100, 6, '#FFF3DC', null, 6);
  rrect(-60, 470, 1200, 128, 10, '#138A5E', null, 6);
  cross(150, 534, 70, '#FFFFFF'); cross(930, 534, 70, '#FFFFFF');
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 58px Inter'; c.fillStyle = '#FFFFFF'; c.fillText('APNA MEDICAL STORE', 540, 536);
  for (let i = 0; i < 13; i++) poly([[-60 + i * 94, 598], [34 + i * 94, 598], ['q', -13 + i * 94, 672, -60 + i * 94, 598]], i % 2 ? '#FFFFFF' : '#E5484D', null, 4);
  // shelves
  const cols = ['#4C9BE8', '#F25F5C', '#FFD166', '#7BC96F', '#B388EB', '#FF9F68'];
  for (let j = 0; j < 4; j++) { const y = 770 + j * 118; for (let i = 0; i < 15; i++) { const x = 8 + i * 72, h = 56 + ((i * 7 + j * 3) % 4) * 11; rrect(x, y - h, 56, h, 6, cols[(i + j * 2) % 6], null, 3.5); rrect(x + 10, y - h + 14, 36, 14, 3, '#FFFFFF', null, 0) } rrect(-30, y, 1140, 16, 4, '#9A6B45', null, 4) }
  // pavement
  c.fillStyle = '#C9B79C'; c.fillRect(-900, FLOOR - 20, 3000, 800); c.fillStyle = '#AD997C'; c.fillRect(-900, FLOOR - 20, 3000, 14);
  for (let x = -600; x < 1700; x += 190) line([[x, FLOOR], [x - 120, 2100]], 3, '#AD997C', false);
}
function counter() {
  rrect(-60, 1175, 590, 44, 12, '#7B4A2A', null, 6);
  rrect(-40, 1215, 550, 350, 10, '#B9743F', null, 6);
  rrect(0, 1245, 470, 250, 12, '#BFE6F2', null, 5);
  for (let i = 0; i < 5; i++) { rrect(34 + i * 86, 1285, 62, 76, 8, ['#F25F5C', '#FFD166', '#7BC96F', '#4C9BE8', '#B388EB'][i], null, 3.5); rrect(44 + i * 86, 1405, 44, 66, 10, '#FFFFFF', null, 3.5); rrect(50 + i * 86, 1392, 32, 16, 4, '#E5484D', null, 3) }
  line([[30, 1260], [130, 1475]], 8, '#FFFFFF', false);
}
// ---------- characters ----------
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' };
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
function shop(t) {
  let f = { brow: .3, browUp: .6, eye: 1.05, look: [.7, .1], mouth: 'smile' }, near = { e: [50, 120], h: [150, 150], hand: 'rest' }, far = { e: [20, 130], h: [60, 230], hand: 'rest' }, lean = .02, tilt = 0, hop = 0;
  if (inL(0, t) || t < L[0][1]) { const u = lu(0, t), soft = u > .3 && u < .46; f = { brow: .9, browUp: 1, eye: soft ? 1 : 1.3, pupil: soft ? .9 : .6, look: [.75, 0], ...talk('s', t, 1.35, soft ? .22 : .46) }; near = soft ? { e: [70, 60], h: [60, -40], hand: 'open' } : { e: [90, 20], h: [180, -90], hand: 'open' }; far = { e: [-60, 40], h: [-130, -80], hand: 'open' }; hop = soft ? 0 : Math.abs(Math.sin(t * 15)) * 12; tilt = soft ? .12 : -.06; lean = soft ? .12 : .02 }
  else if (inL(1, t)) { f = { brow: .5, browUp: .8, eye: 1.1, look: [.8, .1], mouth: 'smile' } }
  else if (inL(2, t)) { const u = lu(2, t), sec = u > .42 && u < .6, big = u >= .6; f = { brow: .8, browUp: 1, eye: big ? 1.35 : 1.1, lid: sec ? .4 : 0, look: [.8, 0], ...talk('s', t, 1.3, big ? .46 : sec ? .2 : .36) }; near = big ? { e: [90, -10], h: [150, -150], hand: 'open' } : { e: [80, 70], h: [190, 20], hand: 'open' }; lean = sec ? .14 : .04; tilt = sec ? .1 : Math.sin(t * 9) * .06; hop = big ? Math.abs(Math.sin(t * 17)) * 14 : 0 }
  else if (t >= T_DAD && t < T_CAUGHT) { f = { brow: .5, browUp: 1, eye: 1.15, look: [.9, 0], mouth: 'smile' } }
  else if (t >= T_REV) { f = { brow: .9, browUp: 1.4, eye: 1.4, pupil: .4, look: [.9, 0], mouth: 'o', open: .7 }; if (t > T_END) { near = { e: [50, 20], h: [70, -110], hand: 'open' } } }
  else if (t >= T_CAUGHT) { f = { brow: .7, browUp: 1, eye: 1.2, pupil: .6, look: [.9, 0], mouth: 'o', open: .35 } }
  if (!f.closed && blink(t, .4) && t > 1.5 && t < T_REV) f = { ...f, closed: 'flat' };
  kpSeated({ ...SHOP, x: 270, y: 1385, s: .85, face: f, arms: { near, far }, lean, headTilt: tilt, hop, stand: 1, turn: .45 });
}
function kalu(t) {
  let f = { brow: .5, browUp: .7, eye: 1.05, look: [-.8, .1], mouth: 'flat' }, near = REST, far = { e: [10, 140], h: [60, 250], hand: 'rest' }, lean = 0, nod = 0, tilt = 0, hop = 0, turn = .55, flip = true, phone = false;
  if (t < T_K1) { const shocked = t > .25; f = { brow: .9, browUp: 1, eye: shocked ? 1.4 : 1, pupil: .35, look: [Math.sin(t * 7) * .8, 0], mouth: 'o', open: .5, blush: 1 }; hop = Math.max(0, 1 - Math.abs(t - .4) / .25) * 26; near = { e: [60, 60], h: [120, -20], hand: 'open' } }
  else if (inL(1, t)) { const u = lu(1, t), loud = u > .32 && u < .75; f = { brow: .9, browUp: 1, eye: loud ? 1.3 : .95, pupil: .55, look: loud ? [-.8, 0] : [Math.sin(t * 11), .1], blush: 1, ...talk('k', t, 1.2, loud ? .42 : .18) }; near = loud ? { e: [90, 40], h: [170, -30], hand: 'open' } : { e: [70, 50], h: [60, -50], hand: 'point' }; lean = loud ? .1 : .18; tilt = loud ? -.05 : .1; hop = loud ? Math.abs(Math.sin(t * 18)) * 9 : 0 }
  else if (inL(2, t)) { f = { brow: .8, browUp: 1, eye: 1.2, pupil: .5, look: [-.8, .1], mouth: 'sad', blush: 1 }; nod = .15 }
  else if (t >= T_DAD && t < T_PAPAQ) { const u = (t - L[3][1]) / (L[3][2] - L[3][1]); f = { brow: .5, browUp: .8, eye: 1.1, lid: u > .55 ? .3 : 0, look: [u > .2 ? .9 : -.8, 0], mouth: 'flat' }; tilt = u > .55 ? .1 : 0 }
  else if (inL(4, t)) { const crack = lu(4, t) > .55; flip = false; f = { brow: .8, browUp: 1.2, eye: crack ? 1.5 : 1.15, pupil: crack ? .3 : .7, look: [.85, -.1], ...talk('k', t, 1.2, crack ? .44 : .2) }; hop = crack ? 18 : 0; tilt = crack ? -.07 : .08 }
  else if (t >= T_CAUGHT && t < T_REV) { flip = false; const hold = t >= T_HOLD; f = { brow: hold ? -.3 : .6, lid: hold ? .45 : 0, eye: hold ? 1 : 1.3, pupil: .55, look: [.85, 0], mouth: 'flat' }; nod = hold ? .1 : 0 }
  else if (inL(6, t, .02)) { flip = false; const u = lu(6, t); f = { brow: -.2 - u * .6, lid: u < .3 ? .45 : 0, eye: 1 + u * .3, pupil: .75, look: [.85, 0], ...talk('k', t, 1.1 + u * .3, .22 + u * .2) }; lean = u * .12; tilt = -.05; near = u > .45 ? { e: [90, 60], h: [190, 0], hand: 'point' } : REST; hop = u > .6 ? Math.abs(Math.sin(t * 13)) * 7 : 0 }
  else if (t >= T_FRZ && t < T_BRIBE) { flip = false; f = { brow: -.7, lid: .3, look: [.85, 0], mouth: 'flat' }; near = { e: [90, 60], h: [190, 0], hand: 'point' } }
  else if (t >= T_BRIBE) { flip = false; const grin = t > L[7][1] + 1.6; f = grin ? { brow: -.4, browUp: .3, lid: .42, look: [.85, .1], mouth: 'smirk', wide: .4 } : { brow: .4, browUp: .9, eye: 1.1, look: [.85, 0], mouth: 'flat' }; tilt = grin ? -.12 : 0; near = grin ? { e: [90, 90], h: [185, 40], hand: 'fist' } : REST; phone = grin }
  if (!f.closed && blink(t, 1.9) && t > T_K1 && t < T_FRZ) f = { ...f, closed: 'flat' };
  const s = .82, x = 690, y = FLOOR - 245 * s;
  kpSeated({ ...KALU, x, y, s, flip, face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 1, turn });
  if (phone) { const S = [-70, -300], hx = x + (S[0] + near.h[0]) * s, hy = y - 205 * s + (S[1] + near.h[1]) * s; c.save(); c.translate(hx + 6, hy - 26); c.rotate(.14); rrect(-38, -68, 76, 136, 14, '#15151C', null, 5); rrect(-30, -58, 60, 116, 7, '#DFF7E8', null, 0); fillEll(0, -22, 19, 19, '#E5487A'); fillEll(0, 30, 17, 17, '#1DBF60'); c.restore() }
}
function papa(t) {
  const u = back((t - T_DAD) / .5);
  let f = { brow: .1, look: [-.6, 0], mouth: 'smirk' }, near = REST, far = REST, tilt = 0, nod = 0, lean = 0, hop = 0, x = 945 + (1 - u) * 330;
  const revealed = t >= T_CAUGHT;
  if (inL(3, t)) { const loud = lu(3, t) > .62; f = { brow: .5, browUp: loud ? 1 : .3, look: [-.8, 0], ...talk('p', t, 1.1, loud ? .38 : .2) }; near = loud ? { e: [80, 30], h: [130, -80], hand: 'point' } : { e: [60, 100], h: [150, 80], hand: 'open' }; lean = .08; tilt = -.05 }
  else if (inL(5, t)) { const wh = lu(5, t) > .5; f = wh ? { brow: .8, browUp: 1, eye: 1.2, pupil: .5, look: [Math.sin(t * 8), 0], blush: 1, ...talk('p', t, 1.1, .17) } : { brow: 1, browUp: 1.4, eye: 1.5, pupil: .28, look: [-.9, 0], ...talk('p', t, 1.35, .46) }; near = wh ? { e: [60, 60], h: [60, -50], hand: 'open' } : { e: [-70, 20], h: [-120, -120], hand: 'open' }; far = wh ? REST : { e: [80, 20], h: [130, -120], hand: 'open' }; lean = wh ? .05 : -.04; hop = wh ? 0 : 20 * Math.abs(Math.sin(t * 19)) }
  else if (t >= T_HOLD && t < T_FRZ) { const late = lu(6, t); f = { brow: .7, browUp: .8, eye: 1 + late * .4, pupil: .7 - late * .4, look: [-.9, 0], mouth: late > .4 ? 'o' : 'smile', open: late * .5 } }
  else if (t >= T_FRZ && t < T_BRIBE) { f = { brow: 1, browUp: 1.5, eye: 1.55, pupil: .18, look: [0, 0], mouth: 'o', open: .6 }; hop = Math.sin(t * 60) * 2 }
  else if (t >= T_BRIBE) { const spk = inL(7, t, .02), hope = lu(7, t) > .55; f = { brow: .9, browUp: 1, eye: hope ? 1.25 : .95, tears: hope ? 1 : 0, look: [-.85, hope ? -.2 : .5], ...(spk ? talk('p', t, 1.15, hope ? .34 : .18) : { mouth: 'smile', wide: .34 }) }; near = hope || !spk ? { e: [90, 60], h: [150, -10], hand: 'open' } : { e: [70, 90], h: [120, 30], hand: 'fist' }; far = hope || !spk ? { e: [-20, 70], h: [70, 0], hand: 'open' } : REST; lean = .05; nod = .12; tilt = .09 + Math.sin(t * 6) * .02 }
  if (t < T_DAD) return;
  const s = .82, y = FLOOR - 245 * s;
  const disguise = !revealed;
  kpSeated({ ...PAPA, x, y, s, flip: true, face: revealed ? f : { ...f, sunOff: false }, arms: { near, far }, headTilt: tilt, nod, lean, hop, stand: 1, turn: .5, sun: disguise, cap: '#2F5D50' });
  // muffler (down under the chin so the mouth stays visible)
  const ny = y - 205 * s - hop * s - 322 * s;
  c.save(); c.translate(x - 6, ny); c.rotate(-lean); rrect(-66, -6, 132, 40, 20, '#E9A23B', () => { c.fillStyle = '#C8822A'; for (let i = 0; i < 6; i++) c.fillRect(-60 + i * 24, -8, 9, 46) }, 5); rrect(-50, 22, 34, 96, 12, '#E9A23B', () => { c.fillStyle = '#C8822A'; for (let i = 0; i < 4; i++) c.fillRect(-52, 36 + i * 22, 40, 8) }, 5); c.restore();
  // sunglasses fall off when he is caught
  if (revealed && t < T_CAUGHT + .8) { const q = (t - T_CAUGHT) / .8; c.save(); c.translate(x - 40 - q * 120, y - 205 * s - 485 * s + q * q * 560); c.rotate(-q * 4); for (const dx of [-38, 38]) rrect(dx - 32, -24, 64, 48, 18, '#0B0B0E', null, 5); line([[-8, -8], [8, -8]], 7, '#0B0B0E'); c.restore() }
}
function peeker(t, x, y, rot, o, t0, side) {
  const u = back((t - t0) / .28) * (1 - sm((t - (T_K1 - .12)) / .18)); if (t < t0 || u <= 0) return;
  c.save(); c.translate(x + side * (1 - u) * 260, y); c.rotate(rot); kpHead({ r: 74, ...o, turn: -side * .5, face: { brow: .9, browUp: 1.4, eye: 1.35, pupil: .4, look: [-side * .9, .2], mouth: 'o', open: .7 } }); c.restore();
}
function waves(t) {
  if (!((t < L[0][1] + 1.2) || (t > T_WIDE && t < L[0][2]))) return;
  if (env('s', t) < .15) return;
  c.save(); c.translate(370, 862); for (let i = 0; i < 3; i++) { const p = (t * 1.9 + i / 3) % 1; c.globalAlpha = (1 - p) * .9; c.strokeStyle = '#E5484D'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 70 + p * 125, -.55, .55); c.stroke() } c.restore();
}
function carton(x, y, s, col, rot, glow) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (glow) { const g = c.createRadialGradient(0, 0, 20, 0, 0, 190); g.addColorStop(0, 'rgba(160,255,120,.85)'); g.addColorStop(1, 'rgba(160,255,120,0)'); c.fillStyle = g; c.fillRect(-200, -200, 400, 400) }
  rrect(-52, -68, 104, 136, 14, col, null, 6); rrect(-36, -46, 72, 26, 8, '#FFFFFF', null, 0); fillEll(0, 22, 24, 24, '#FFFFFF'); c.restore();
}
const GX = 540, GY = 690;
function cartons(t) {
  if (t < T_LIST || t >= T_DAD) return;
  const d = L[2][2] - L[2][1], list = [[400, '#8A5330', .03, -.14], [540, '#FF6FA5', .2, .04]];
  for (const [x, col, k, rot] of list) { const u = (t - (L[2][1] + d * k)) / .22; if (u > 0 && t < L[2][2] + .15) carton(x, GY + Math.sin(t * 5 + x) * 8, back(u) * .95, col, rot) }
}
function glowBox(t) {
  if (t < T_DARK0 || t >= T_DARK1 + .15) return;
  const k = sm((t - T_DARK0) / .12) * (1 - sm((t - T_DARK1) / .15));
  c.save(); c.globalAlpha = .72 * k; c.fillStyle = '#07111F'; c.fillRect(-900, -700, 3000, 3000); c.restore();
  carton(492, 628, back((t - T_DARK0) / .25) * 1.15, '#8CF26A', .14 + Math.sin(t * 7) * .05, true);
}
// ---------- inserts ----------
function phoneInsert(t) {
  const u = clamp((t - T_PHONE) / (T_END - T_PHONE));
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2D6A4F'); g.addColorStop(1, '#10261C'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, 990); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283 + t * .5; line([[Math.cos(a) * 520, Math.sin(a) * 700], [Math.cos(a) * 1100, Math.sin(a) * 1500]], 14, '#3E8662', false) }
  c.scale(1 + u * .12, 1 + u * .12); c.rotate(-.05 + Math.sin(t * 5) * .015);
  rrect(-260, -460, 520, 940, 68, '#17171F', null, 10); rrect(-232, -430, 464, 880, 46, '#FFF6EC', null, 0); rrect(-76, -416, 152, 32, 16, '#17171F', null, 0);
  fillEll(0, -190, 120, 120, '#E5487A'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#FFFFFF'; c.font = '900 130px Inter'; c.fillText('M', 0, -184);
  c.fillStyle = '#1E1814'; c.font = '900 92px Inter'; c.fillText('Mummy', 0, 10);
  const p = (t * 1.6) % 1; c.save(); c.globalAlpha = 1 - p; c.strokeStyle = '#1DBF60'; c.lineWidth = 14; c.beginPath(); c.arc(0, 250, 105 + p * 80, 0, 7); c.stroke(); c.restore();
  fillEll(0, 250, 105, 105, '#1DBF60'); c.save(); c.translate(0, 250); c.rotate(-.75); rrect(-62, -16, 124, 34, 17, '#FFFFFF', null, 0); rrect(-66, -4, 38, 44, 14, '#FFFFFF', null, 0); rrect(28, -4, 38, 44, 14, '#FFFFFF', null, 0); c.restore();
  // thumb hovering over the call button
  const ty = lerp(470, 318, sm(u * 1.5)) + Math.sin(t * 13) * 9;
  poly([[60, ty], ['q', 20, ty + 4, 44, ty + 80], [190, ty + 360], [360, ty + 300], ['q', 200, ty + 80, 120, ty + 14], ['q', 90, ty - 18, 60, ty]], '#6B3F22', null, 7);
  c.restore();
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
const SHOTS = [
  [0, 1.55, 482, 878, -.03, .1], [T_WIDE, 1.04, 540, 960, 0, .07], [T_K1, 2.0, 665, 865, .05, .1], [T_LIST, 1.38, 445, 880, -.02, .08],
  [T_DAD, 1.5, 800, 900, 0, .1], [T_PAPAQ, 2.35, 690, 855, .06, .12], [T_CAUGHT, 1.95, 925, 880, -.06, .1],
  [T_HOLD, 1.55, 815, 905, 0, .04], [T_REV, 1.8, 790, 875, .02, .12], [T_FRZ, 2.5, 940, 835, 0, .14], [T_BRIBE, 1.95, 925, 880, .04, .12],
  [T_BRIBE + 1.75, 1.5, 815, 900, -.02, .06], [T_END, 1.06, 560, 950, 0, .05]];
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, nx - s[0]));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 || s[0] === T_FRZ ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .9, 12); shake(T_DARK0, .5, 8); shake(L[4][2] - .55, .55, 11); shake(T_FRZ, .5, 12);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 5, cy: s[3] + sy + Math.cos(t * .7) * 4, rot: s[4] * (1 + p * .3), blur };
}
// single shots: leave the other face out instead of cutting it at the frame edge
const solo = (t, who) => who === 'k' ? (t >= T_PAPAQ && t < T_CAUGHT) : ((t >= T_CAUGHT && t < T_HOLD) || (t >= T_FRZ && t < T_BRIBE + 1.75));
function scene(t) {
  const cm = cam(t); c.fillStyle = '#8FD3F4'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    world(t); if (!(t >= T_K1 && t < T_LIST)) shop(t); counter(); cartons(t);
    peeker(t, 112, 668, .25, { skin: '#D9A576', hair: 'mane', hairCol: '#3A2418' }, 1.35, -1);
    peeker(t, 958, 660, -.25, { skin: '#B98055', hair: 'battery', hairCol: '#777470', specs: true }, 1.6, 1);
    shadowBlob(690, FLOOR + 8, 125, 20, .25); if (t >= T_DAD) shadowBlob(945, FLOOR + 8, 125, 20, .25);
    if (!solo(t, 'k')) papa(t); if (!solo(t, 'p')) kalu(t); glowBox(t); waves(t);
    c.restore();
  }
  if (t >= T_FRZ && t < T_BRIBE) { c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.translate(W / 2, 900); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283 + Math.floor(t * 14) * .11; line([[Math.cos(a) * 560, Math.sin(a) * 760], [Math.cos(a) * 1100, Math.sin(a) * 1400]], 10, '#FFFFFF', false) } c.restore() }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= T_PHONE && t < T_END) phoneInsert(t); else scene(t);
  c.restore();
  for (const tp of [T_WIDE, T_PAPAQ, T_CAUGHT, T_FRZ, T_PHONE]) { const pf = clamp(1 - Math.abs(t - tp) / .09); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['25 ki umar ho gayi, phir bhi', '#111']], [['MEDICAL STORE', '#D7261E'], [' pe jaan nikalti hai', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 50px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-500, -92, 1000, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (!(t >= T_PHONE && t < T_END)) captions(groups, t, KEYS, 1580);
}
export const cues = [];
