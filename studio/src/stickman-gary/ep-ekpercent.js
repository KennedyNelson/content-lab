// 2026-12-05 Kalu reel "Ek percent" (lane c: invented world, ironic ending). Flat 2D bright cartoon (toon + kp engines).
// World rule: when your phone dies, your search history goes to the family group. Moving camera: phone insert hook, whip cuts,
// push-ins, dutch angles, chat motion graphics, Papa at the door, Battery under the blanket.
import { W, H, bind, lerp, clamp, ease, back, fillEll, ell, poly, line, rrect, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [];
const KEYS = /^(charger|papa|history|family|kidney|kya|normal|band|zindagi|link|khul)/i;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w) }
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .12) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const KALU = { skin: '#6B3F22', hair: 'kaluBun', hairCol: '#14100D', band: '#35C2A8', top: 'tee', topCol: '#F2682A', pant: '#2E2E3A', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C9976A', hair: 'battery', hairCol: '#1E1612', specs: true, top: 'tee', topCol: '#8F7BE8', pant: '#EDE7F6', shoe: '#C9976A' };
const PAPA = { skin: '#A8744C', hair: 'kaluSq', hairCol: '#A9A7A2', browCol: '#6E6B66', mustache: '#8F8C87', specs: 'clear', specCol: '#5A3A22', top: 'shirt', topCol: '#F6F2E4', pant: '#3F8F6B', shoe: '#7A4B2A' };
const FLOOR = 1530;
// ---------- timeline ----------
const T0 = 0, T_B1 = L[0][1] + 1.05, T_K1 = L[1][1] - .1, T_TWO = L[2][1] - .08, T_K2 = L[3][1] - .08, T_B2 = L[4][1] - .08,
  T_DIE = L[4][2] + .14, T_SCREAM = L[5][1] - .08, T_CHAT = L[5][2] + .12, T_PAPA = L[6][1] - .22, T_FRZ = L[6][2] + .12, T_END = L[6][2] + 1.15;
// ---------- world ----------
function door(t) {
  const o = sm((t - T_PAPA) / .22);
  rrect(414, 586, 282, 950, 10, '#7B4A2A', null, 6);
  c.save(); c.beginPath(); c.rect(430, 602, 250, 928); c.clip();
  if (o > 0) {
    c.fillStyle = '#FFD98A'; c.fillRect(430, 602, 250, 928); c.fillStyle = '#F6C45E'; c.fillRect(430, 1360, 250, 170);
    if (t >= T_PAPA && !(t >= T_FRZ && t < T_END)) papa(t);
  }
  const w = 250 * (1 - o * .93);
  if (w > 2) { rrect(430, 602, w, 928, 4, '#B9743F', () => { c.fillStyle = '#A3622F'; c.fillRect(430 + w * .12, 660, w * .76, 330); c.fillRect(430 + w * .12, 1070, w * .76, 380) }, 5); fillEll(430 + w * .86, 1040, 13 * (w / 250), 13, '#F2C94C') }
  c.restore();
}
function room(t) {
  c.fillStyle = '#3F7FD0'; c.fillRect(-1500, -900, 4100, 2500);
  for (let y = 60; y < 1400; y += 150) for (let x = -300; x < 1400; x += 150) { const o = (Math.round(y / 150) % 2) * 75; fillEll(x + o, y, 7, 7, '#5C97DF') }
  // window with moon
  rrect(72, 420, 270, 300, 14, '#F4F1E8', null, 6); rrect(90, 438, 234, 264, 6, '#1D2A5B', () => { fillEll(260, 505, 40, 40, '#FFF1B8'); fillEll(278, 494, 34, 34, '#1D2A5B'); c.fillStyle = '#FFFFFF'; for (const [x, y] of [[125, 480], [170, 560], [135, 640], [290, 620], [215, 665], [190, 468]]) { const r = 3 + Math.sin(t * 3 + x) * 1.5; c.fillRect(x, y, r + 2, r + 2) } }, 5); line([[207, 438], [207, 702]], 7, '#F4F1E8'); line([[90, 570], [324, 570]], 7, '#F4F1E8');
  // posters + shelf
  rrect(790, 470, 190, 250, 8, '#FFD166', () => { fillEll(885, 565, 55, 55, '#EF476F'); c.fillStyle = '#073B4C'; c.fillRect(815, 650, 140, 18); c.fillRect(835, 680, 100, 14) }, 6);
  rrect(760, 840, 260, 22, 6, '#8B5A2B', null, 5);
  for (const [x, col, h] of [[780, '#E63946', 90], [815, '#2A9D8F', 74], [848, '#F4A261', 100], [960, '#9B5DE5', 60]]) rrect(x, 840 - h, 30, h, 4, col, null, 4);
  // fairy lights
  line([[-100, 350], [150, 392], [420, 356], [700, 396], [940, 352], [1200, 390]], 4, '#1E2A44');
  for (let i = 0; i < 18; i++) { const x = -60 + i * 72, y = 372 + Math.sin(i * 1.62) * 20 + 12; const on = .55 + .45 * Math.sin(t * 4 + i * 2); c.save(); c.globalAlpha = .25 * on; fillEll(x, y, 22, 22, '#FFF3A0'); c.restore(); fillEll(x, y, 8, 11, ['#FFE066', '#FF7096', '#7CF5C4'][i % 3]) }
  // floor
  c.fillStyle = '#D9A066'; c.fillRect(-1500, FLOOR, 4100, 800); c.fillStyle = '#B77F4A'; c.fillRect(-1500, FLOOR, 4100, 12);
  for (let x = -400; x < 1500; x += 210) line([[x, FLOOR + 10], [x - 110, 2100]], 3, '#B77F4A', false);
  // wall socket on the right
  rrect(965, 1130, 70, 90, 10, '#F4F1E8', () => { fillEll(1000, 1160, 6, 9, '#444'); fillEll(1000, 1192, 6, 9, '#444') }, 4);
  door(t);
}
function bed() {
  rrect(30, 1000, 56, 540, 14, '#6A3D1E', null, 6);
  rrect(60, 1240, 520, 90, 12, '#6A3D1E', null, 6); for (const x of [90, 530]) rrect(x, 1320, 34, 215, 6, '#56301A', null, 5);
  rrect(70, 1180, 530, 100, 28, '#F25F5C', () => { c.fillStyle = '#D64A48'; c.fillRect(70, 1246, 530, 40); for (let i = 0; i < 8; i++) fillEll(115 + i * 66, 1212, 12, 12, '#FFD166') }, 6);
  rrect(86, 1108, 128, 80, 34, '#FFFDF5', null, 5);
}
function phoneSmall(x, y, s, pct, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  rrect(-34, -62, 68, 124, 13, '#15151C', null, 5); rrect(-27, -52, 54, 104, 7, pct ? '#2B2F45' : '#050508', null, 0);
  if (pct) { rrect(-18, -15, 36, 22, 4, '#FFFFFF', null, 0); c.fillStyle = '#2B2F45'; c.fillRect(-15, -12, 30, 16); c.fillStyle = '#FF3B30'; c.fillRect(-15, -12, 6, 16); }
  c.restore();
}
function charger(hx, hy, t, swing) {
  const a = Math.sin(t * 6) * .35 * swing, px = hx + Math.sin(a) * 120, py = hy + Math.cos(a) * 120;
  line([[hx, hy], [hx + Math.sin(a) * 40 - 26, hy + 70], [px, py]], 11, '#1E1814'); line([[hx, hy], [hx + Math.sin(a) * 40 - 26, hy + 70], [px, py]], 5, '#FFFFFF');
  c.save(); c.translate(px, py); c.rotate(-a); rrect(-26, 0, 52, 62, 12, '#FFFFFF', null, 5); c.fillStyle = '#9A9AA2'; c.fillRect(-14, 60, 8, 20); c.fillRect(6, 60, 8, 20); c.restore();
}
// ---------- characters ----------
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' };
function battery(t) {
  let f = { brow: .8, browUp: 1, eye: 1.2, pupil: .6, look: [.7, 0], mouth: 'o', open: .4 }, near = { e: [40, 120], h: [160, 110], hand: 'fist' }, far = { e: [30, 110], h: [90, 200], hand: 'rest' }, lean = 0, nod = 0, tilt = 0, hop = 0, pct = t < T_DIE + .45 ? 1 : 0;
  const talk = (g = 1.1, w = .3) => ({ mouth: 'talk', open: clamp(env('b', t) * g, .08, .95), wide: w });
  if (t < T_K1) { f = { brow: 1, browUp: 1, eye: 1.35, pupil: .45, look: [.75, -.1], ...talk(1.2, .38) }; near = { e: [60, 70], h: [150, 20 + Math.sin(t * 40) * 12], hand: 'fist' }; hop = Math.abs(Math.sin(t * 23)) * 9; tilt = Math.sin(t * 31) * .04; lean = .06 }
  else if (inL(2, t)) { f = { brow: 1, browUp: 1, eye: 1.25, pupil: .75, tears: 1, look: [.8, -.5], ...talk(1.2, .34) }; near = { e: [90, 70], h: [180, -10], hand: 'open' }; far = { e: [40, 80], h: [60, -30], hand: 'open' }; lean = .13; hop = Math.abs(Math.sin(t * 13)) * 8; tilt = .07 }
  else if (inL(4, t)) { const shy = t > L[4][1] + .85; f = { brow: .6, lid: shy ? .35 : 0, eye: shy ? 1 : 1.3, pupil: .55, look: shy ? [-.8, .6] : [Math.sin(t * 9) * .8, -.1], blush: shy ? 1 : 0, ...talk(shy ? .6 : 1.2, shy ? .17 : .36) }; near = shy ? { e: [30, 100], h: [30, 40], hand: 'point' } : { e: [60, 60], h: [150, -40], hand: 'open' }; tilt = shy ? .12 : -.03; hop = shy ? 0 : Math.abs(Math.sin(t * 20)) * 8 }
  else if (t >= T_SCREAM && t < T_CHAT) { f = { brow: 1, browUp: 1, eye: 1.45, pupil: .35, tears: 1, look: [.2, -.3], ...talk(1.35, .46) }; near = { e: [-80, 0], h: [-130, -140], hand: 'open' }; far = { e: [90, 0], h: [140, -150], hand: 'open' }; hop = Math.abs(Math.sin(t * 27)) * 18; tilt = Math.sin(t * 33) * .09 }
  else if (t >= T_PAPA) { f = { brow: 1, browUp: 1, eye: 1.45, pupil: .28, look: [.85, -.2], mouth: 'o', open: .55 }; hop = Math.sin(t * 55) * 2; if (t > T_END) { near = { e: [60, 40], h: [120, -60], hand: 'fist' }; far = { e: [60, 40], h: [80, -60], hand: 'fist' } } }
  else if (inL(1, t)) { f = { brow: .9, browUp: 1, eye: 1.15, pupil: .55, look: [.8, -.2], mouth: 'sad' } }
  else if (inL(3, t)) { f = { brow: .8, browUp: 1, eye: 1.2, pupil: .45, look: [-.7, .3], mouth: 'flat' }; nod = .1 }
  if (!f.closed && blink(t, .5) && t < T_SCREAM) f = { ...f, closed: 'flat' };
  kpSeated({ ...BATT, x: 300, y: 1240, s: .74, face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 0 });
  if (t < T_SCREAM) { const S = [-70, -300], hx = 300 + (S[0] + near.h[0]) * .74, hy = 1240 + (S[1] + near.h[1] - hop / .74) * .74; if (!(inL(2, t) || (inL(4, t)))) phoneSmall(hx + 12, hy - 20, .85, pct, .15) }
}
function kalu(t) {
  let f = { brow: .1, lid: .4, look: [-.8, .1], mouth: 'smirk' }, near = { e: [70, 90], h: [130, 40], hand: 'fist' }, far = REST, lean = 0, nod = 0, tilt = 0, hop = 0, sw = .5;
  const talk = (g = 1, w = .24) => ({ mouth: 'talk', open: clamp(env('k', t) * g, .07, .95), wide: w });
  if (t < T_K1) { f = { brow: .4, browUp: .5, eye: 1.05, look: [-.8, .1], mouth: 'flat' } }
  else if (inL(1, t)) { const first = t < L[1][1] + .7; f = first ? { brow: .8, browUp: 1, eye: 1.2, look: [-.8, 0], ...talk(1.3, .34) } : { brow: .2, lid: .42, look: [-.8, .15], ...talk(.9, .22) }; sw = 1; near = { e: [80, 80], h: [165, 20], hand: 'fist' }; tilt = first ? .05 : -.1; lean = first ? -.05 : .03; hop = first ? 8 : 0 }
  else if (inL(3, t)) { const u = (t - L[3][1]) / (L[3][2] - L[3][1]); const snap = u > .45 && u < .68; f = { brow: snap ? -.8 : .3, lid: snap ? 0 : u < .45 ? .1 : .5, eye: snap ? 1.3 : 1, pupil: snap ? .5 : .9, look: [-.85, .1], ...talk(snap ? 1.4 : .8, snap ? .42 : .2) }; lean = .06 + (snap ? .07 : 0); tilt = u < .45 ? -.12 : .05; hop = snap ? 14 : 0; far = { e: [70, 70], h: [150, 20], hand: 'point' }; sw = .3 }
  else if (inL(4, t)) { f = { brow: -.3, lid: .45, look: [-.85, .2], mouth: 'flat' } }
  else if (t >= T_SCREAM && t < T_CHAT) { f = { brow: .8, browUp: 1, eye: 1.3, pupil: .55, look: [-.8, 0], mouth: 'o', open: .7 }; hop = 5; sw = 1.4 }
  else if (t >= T_PAPA) { f = t > T_END ? { brow: -.1, lid: .5, look: [-.85, .2], mouth: 'smirk' } : { brow: .7, browUp: 1, eye: 1.3, pupil: .45, look: [-.85, 0], mouth: 'o', open: .4 }; sw = .2; near = { e: [20, 150], h: [100, 240], hand: 'fist' } }
  if (!f.closed && blink(t, 1.7)) f = { ...f, closed: 'flat' };
  const s = .82, x = 800, y = FLOOR - 232 * s;
  kpSeated({ ...KALU, x, y, s, flip: true, face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 1 });
  const S = [-70, -300], hx = x - (S[0] + near.h[0]) * s, hy = y - 205 * s - hop * s + (S[1] + near.h[1]) * s;
  charger(hx - 6, hy + 24, t, sw);
}
function papa(t) {
  const u = back((t - T_PAPA - .05) / .35), sp = inL(6, t, .02), fin = t > L[6][2] + .02;
  let f = { brow: .6, browUp: .7, eye: 1.05, look: [-.2, .1], mouth: 'smile' }, near = { e: [20, 110], h: [100, 40], hand: 'fist' }, far = REST, tilt = .06, nod = 0;
  if (sp) { const late = t > L[6][2] - 1.25; f = { brow: .8, browUp: 1, eye: late ? .9 : 1.1, lid: late ? .15 : 0, blush: 1, look: late ? [.6, .6] : [0, .1], mouth: 'talk', open: clamp(env('p', t) * 1.1, .08, .85), wide: .24 }; tilt = late ? .13 : -.03; nod = late ? .3 : 0 }
  if (fin) { f = { brow: .8, browUp: 1.4, closed: 'happy', blush: 1, mouth: 'laugh', open: .45, look: [0, 0] }; far = { e: [40, 40], h: [50, -50], hand: 'point' }; tilt = .1 + Math.sin(t * 9) * .03 }
  const s = .72, x = 552 + (1 - u) * 190;
  kpSeated({ ...PAPA, x, y: FLOOR - 245 * s, s, face: f, arms: { near, far }, headTilt: tilt, nod, hop: sp ? Math.abs(Math.sin(t * 5)) * 4 : 0, stand: 1, turn: .1 });
  const S = [-70, -300], hx = x + (S[0] + near.h[0]) * s, hy = FLOOR - 450 * s + (S[1] + near.h[1]) * s;
  phoneSmall(hx + 6, hy - 14, .78, 1, .2);
}
function blanket(t) {
  const u = back((t - T_END - .05) / .45); if (t < T_END) return;
  const top = lerp(1330, 922, u);
  poly([[96, top + 20], ['q', 180, top - 34, 300, top - 6], ['q', 420, top - 40, 510, top + 26], [560, 1300], ['q', 330, 1345, 70, 1300]], '#2EC4B6', () => { c.fillStyle = '#26A69A'; for (let i = 0; i < 7; i++) c.fillRect(100 + i * 70, top - 50, 22, 500) }, 6);
  for (const x of [168, 448]) fillEll(x, top + 4, 30, 22, '#C9976A');
}
// ---------- inserts ----------
function phoneInsert(t, dying) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, dying ? '#141322' : '#7A1220'); g.addColorStop(1, '#0C0B14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, H / 2);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 + t * .35; line([[Math.cos(a) * 520, Math.sin(a) * 760], [Math.cos(a) * 1100, Math.sin(a) * 1500]], 12, dying ? '#22213A' : '#B3202F', false) }
  const u = dying ? clamp((t - T_DIE) / .8) : clamp(t / 1.4), z = 1 + u * .16, sh = dying ? (t < T_DIE + .45 ? 16 : 0) : 13;
  c.scale(z, z); c.translate(Math.sin(t * 61) * sh, Math.cos(t * 47) * sh * .6); c.rotate(Math.sin(t * 8) * .035 - .04);
  rrect(-270, -480, 540, 1010, 70, '#17171F', null, 10); const dead = dying && t >= T_DIE + .45;
  rrect(-240, -450, 480, 950, 48, dead ? '#030305' : '#232844', null, 0); rrect(-80, -436, 160, 34, 17, '#050507', null, 0);
  if (!dead) {
    const on = Math.sin(t * 16) > -.3;
    rrect(-150, -240, 280, 150, 24, '#FFFFFF', null, 0); rrect(130, -200, 30, 70, 8, '#FFFFFF', null, 0); c.fillStyle = '#232844'; c.fillRect(-132, -222, 244, 114);
    if (on) { c.fillStyle = '#FF3B30'; c.fillRect(-132, -222, 24, 114) }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 190px Inter'; c.fillStyle = on ? '#FF3B30' : '#FF8A80'; c.fillText(dying && t >= T_DIE + .22 ? '0%' : '1%', 0, 80);
    c.font = '800 46px Inter'; c.fillStyle = '#FFFFFF'; c.fillText('CHARGE NOW', 0, 250);
  } else { c.strokeStyle = '#FFFFFF'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 54, t * 7, t * 7 + 4.4); c.stroke() }
  // fingers gripping the phone
  for (let i = 0; i < 4; i++) rrect(228, -40 + i * 112, 110, 86, 40, '#C9976A', null, 7);
  poly([[-262, 300], ['q', -150, 340, -150, 420], ['q', -170, 490, -262, 480], [-380, 480], [-380, 310]], '#C9976A', null, 7);
  c.restore();
}
function bubble(y, u, w, h, col, fn) { if (u <= 0) return; const k = back(u); c.save(); c.translate(110, y); c.scale(lerp(.6, 1, k), lerp(.6, 1, k)); c.globalAlpha = clamp(u * 2); rrect(0, 0, w, h, 30, col, null, 0); fn(); c.restore() }
function chatInsert(t) {
  const t0 = T_CHAT, u = t - t0, G = L[5][2];
  c.fillStyle = '#0B141A'; c.fillRect(0, 0, W, H);
  c.save(); const z = 1.02 + u * .035; c.translate(W / 2, 960); c.scale(z, z); c.translate(-W / 2, -895);
  for (let i = 0; i < 60; i++) fillEll((i * 197) % W, (i * 331 + u * 30) % H, 6, 6, '#15232B');
  c.fillStyle = '#1F2C34'; c.fillRect(-60, 390, 1200, 160); fillEll(150, 470, 56, 56, '#25D366');
  c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = '900 54px Inter'; c.fillStyle = '#FFFFFF'; c.fillText('Sharma Parivaar ♥', 240, 446); c.font = '800 34px Inter'; c.fillStyle = '#8FA3AE'; c.fillText(t > G + 1.45 ? 'Papa is typing...' : 'Papa, Mummy, Dadi, +44', 240, 506);
  const at = k => clamp((t - (G + k)) / .2);
  bubble(590, at(.12), 860, 108, '#C0392B', () => { c.fillStyle = '#FFFFFF'; c.font = '900 40px Inter'; c.fillText('Phone OFF: Search history shared', 40, 56) });
  const item = (y, k, txt) => bubble(y, at(k), 860, 112, '#202C33', () => { c.fillStyle = '#E9EDEF'; c.font = '800 44px Inter'; c.fillText(txt, 40, 58) });
  item(728, .42, '1. ladki se baat kaise karein');
  item(868, .72, '2. bina bataye bike EMI pe');
  bubble(1008, at(1.08), 860, 150, '#202C33', () => { c.fillStyle = '#E9EDEF'; c.font = '800 44px Inter'; c.fillText('3.', 40, 78); const cols = ['#5C6B73', '#8FA3AE', '#3B4A54', '#B6C4CC', '#6F818C']; for (let i = 0; i < 26; i++) for (let j = 0; j < 3; j++) { c.fillStyle = cols[(i * 7 + j * 3 + Math.floor(t * 6)) % 5]; c.fillRect(100 + i * 22, 36 + j * 26, 22, 26) } c.fillStyle = '#53BDEB'; c.font = '900 44px Inter'; c.fillText('.com', 690, 80) });
  bubble(1200, at(1.5), 220, 96, '#202C33', () => { for (let i = 0; i < 3; i++) fillEll(60 + i * 50, 50 - Math.max(0, Math.sin(t * 11 - i)) * 14, 14, 14, '#8FA3AE') });
  rrect(60, 1650, 820, 100, 50, '#202C33', null, 0); fillEll(962, 1700, 54, 54, '#00A884'); c.fillStyle = '#8FA3AE'; c.font = '800 38px Inter'; c.fillText('Message', 110, 1702);
  c.restore();
}
// ---------- camera ----------
const SHOTS = [
  [T_B1, 1.78, 335, 1055, 0, .09], [T_K1, 1.8, 780, 915, 0, .1], [T_TWO, 1.12, 535, 1015, -.03, .06],
  [T_K2, 2.15, 750, 885, .06, .13], [T_B2, 1.9, 325, 1040, -.05, .12], [T_SCREAM, 1.65, 345, 1020, .07, .1], [T_SCREAM + 1.75, 1.16, 545, 1000, -.03, .06],
  [T_PAPA, 1.85, 556, 1015, 0, .16], [T_FRZ, 2.4, 300, 975, .04, .08], [T_END, 1.1, 540, 1000, 0, .08]];
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, nx - s[0]));
  const z = s[1] * (1 + s[5] * (s[0] === T_PAPA ? sm(p) : p)), e = clamp((t - s[0]) / .17), blur = s[0] === T_PAPA ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(T_SCREAM, 1.5, 14); shake(T_B1, .6, 9); shake(L[3][1] + (L[3][2] - L[3][1]) * .47, .4, 10); shake(T_FRZ, .5, 11);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 5, cy: s[3] + sy + Math.cos(t * .7) * 4, rot: s[4] * (1 + p * .3), blur, t0: s[0] };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#3F7FD0'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); if (!(t >= T_PAPA && t < T_FRZ)) { bed(); shadowBlob(300, 1545, 230, 20, .2); shadowBlob(800, FLOOR + 24, 120, 18, .25); battery(t); blanket(t); kalu(t) }
    c.restore();
  }
  if (t >= T_SCREAM && t < T_SCREAM + 1.75) { c.save(); c.translate(W / 2, 850); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283 + Math.floor(t * 18) * .11; line([[Math.cos(a) * 600, Math.sin(a) * 780], [Math.cos(a) * 1100, Math.sin(a) * 1400]], 9, '#FFFFFF', false) } c.restore() }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t < T_B1) phoneInsert(t, false);
  else if (t >= T_DIE && t < T_SCREAM) phoneInsert(t, true);
  else if (t >= T_CHAT && t < T_PAPA) chatInsert(t);
  else scene(t);
  c.restore();
  for (const tp of [T_B1, T_SCREAM, T_CHAT, T_FRZ]) { const pf = clamp(1 - Math.abs(t - tp) / .09); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  // top setup box
  const rows = [[['Is duniya mein phone band =', '#111']], [['search history ', '#111'], ['FAMILY GROUP', '#D7261E'], [' mein', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 52px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-492, -95, 984, 190, 28); c.fill();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -38 + li * 76); x += ws[i] }) });
  c.restore();
  if (!(t >= T_CHAT && t < T_PAPA)) captions(groups, t, KEYS, 1580);
}
export const cues = [];
