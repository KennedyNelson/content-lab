// 2026-12-10 Kalu reel "Nominee" (lane b: dark/absurd premise). Flat 2D bright cartoon (toon + kp) with comic-thriller inserts.
// Battery is thrilled that Kalu rides without a helmet: he is the nominee on Kalu's life insurance. Kalu has plans of his own.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(helmet|shabaash|khush|double|tel|insurance|nominee|tu|iphone|chaubis|kisht|jaan|ghar|brake)/i;
let T_SHAB, T_KHUSH, T_PAK, T_PAPER, T_NOM, T_EMI, T_CHAU, T_L6, T_GHAR, T_BAS, T_BRAKE, E, T_CRASH, T_PHOTO;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_SHAB = wt(0, /^SHAB/, .65) - .08; T_KHUSH = wt(1, /^KHUSH/, .45) - .05; T_PAK = wt(2, /^Le/, .38) - .1; T_PAPER = L[3][1] + 1.2; T_NOM = wt(3, /^Nominee/, .7) - .1;
  T_EMI = L[4][1] - .05; T_CHAU = wt(4, /^CHAUBIS/, .55) - .1; T_L6 = L[5][1] - .3; T_GHAR = wt(5, /^ghar/, .4) - .15; T_BAS = wt(5, /^Bas/, .5) - .05; T_BRAKE = wt(5, /^BRAKE/, .75) - .08;
  E = L[5][2]; T_CRASH = E + .9; T_PHOTO = E + 1.22; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const KALU = { skin: '#6B3F22', hair: 'windswept', hairCol: '#14100D', top: 'tee', topCol: '#F2A81D', pant: '#2B4A7E', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'shirt', topCol: '#1F9D72', pant: '#3A3340', shoe: '#E5484D' };
const FLOOR = 1560, KX = 300, BX = 770, S = .84, Y = FLOOR - 245 * S, HEADY = 787;
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
// position of a hand in world space (near arm)
const handAt = (x, flip, h, hop = 0) => [x + S * (-70 + h[0]) * (flip ? -1 : 1), Y - (205 + hop) * S + (-300 + h[1]) * S];
// ---------- world: evening street outside the chawl ----------
function world(t) {
  const g = c.createLinearGradient(0, -200, 0, 1200); g.addColorStop(0, '#5BB7E8'); g.addColorStop(1, '#FFD59A'); c.fillStyle = g; c.fillRect(-900, -700, 3000, 2400);
  fillEll(880, 520, 90, 90, '#FFF0A0');
  for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * 26) % 1800) - 300, y = 380 + (i % 2) * 140; fillEll(x, y, 110, 34, '#FFFFFF'); fillEll(x + 60, y - 22, 66, 40, '#FFFFFF') }
  // buildings
  const B = [[-120, 640, 300, '#E9835F'], [180, 720, 250, '#7FC7B0'], [430, 600, 270, '#F2C14E'], [700, 700, 240, '#C98BC4'], [940, 620, 300, '#6FA8DC']];
  for (const [x, y, w, col] of B) { rrect(x, y, w, 900, 8, col, null, 6); rrect(x - 8, y - 24, w + 16, 30, 6, '#8A4B3A', null, 5); for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { const wx = x + 34 + k * (w / 2 - 10), wy = y + 50 + r * 150; rrect(wx, wy, w / 2 - 60, 84, 6, '#FDF3D8', null, 4); line([[wx + (w / 2 - 60) / 2, wy], [wx + (w / 2 - 60) / 2, wy + 84]], 4) } }
  // clothes line
  line([[-100, 950], [200, 985], [520, 950]], 4); for (const [x, y, col] of [[40, 975, '#E5484D'], [150, 982, '#FFFFFF'], [300, 975, '#3E7CB1']]) poly([[x - 30, y], [x + 30, y], [x + 24, y + 80], [x - 24, y + 80]], col, null, 4);
  // road
  c.fillStyle = '#C9B8A0'; c.fillRect(-900, 1370, 3000, 130); line([[-900, 1370], [2100, 1370]], 6, '#7A6A58', false);
  c.fillStyle = '#6E6670'; c.fillRect(-900, 1500, 3000, 900); for (let x = -800; x < 2000; x += 260) rrect(x, 1760, 140, 28, 8, '#F4E9C8', null, 0);
}
function wheel(x, y, r, spin) { fillEll(x, y, r, r, '#1E1814'); fillEll(x, y, r * .55, r * .55, '#C9CDD3'); for (let i = 0; i < 3; i++) { const a = spin + i * 2.094; line([[x - Math.cos(a) * r * .5, y - Math.sin(a) * r * .5], [x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5]], 7, '#6A6F78', false) } fillEll(x, y, r * .14, r * .14, '#1E1814') }
// pink scooty, faces screen-right; origin = ground under the middle
function scooty(x, y, s, spin = 0, tilt = 0) {
  c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s);
  wheel(-150, -62, 62, spin); wheel(160, -62, 62, spin);
  poly([[-230, -90], ['q', -240, -230, -110, -232], [10, -222], [40, -120], [90, -112], [112, -250], [150, -256], [196, -120], ['q', 160, -150, 96, -64], [-70, -64], ['q', -150, -170, -230, -90]], '#FF5D8F', null, 7);
  rrect(-196, -262, 200, 40, 18, '#2A2430', null, 6);
  line([[130, -250], [104, -350]], 20, '#3A3F46', false); line([[60, -356], [150, -356]], 18, '#2A2430', false); fillEll(150, -334, 26, 26, '#FFF0A0'); line([[96, -356], [60, -326]], 8, '#C9CDD3', false);
  c.restore();
}
// ---------- characters ----------
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
function kalu(t, x = KX) {
  let f = { brow: .1, look: [.85, 0], mouth: 'flat' }, near = REST, far = LOW, lean = 0, tilt = 0, hop = 0, turn = .5;
  if (t < L[1][1] - .05) { f = { brow: .5, browUp: .7, eye: t > T_SHAB ? 1.2 : 1, look: [.85, 0], mouth: t > T_SHAB ? 'o' : 'smirk', open: .3 }; near = { e: [30, 130], h: [96, 190], hand: 'fist' }; tilt = t > T_SHAB ? -.08 : .02 }
  else if (inL(1, t)) { const snap = lu(1, t) > .66; f = { brow: snap ? -.9 : -.4, lid: snap ? 0 : .42, eye: snap ? 1.25 : 1, look: [.9, 0], ...talk('k', t, 1.4, snap ? .46 : .24) }; near = snap ? { e: [90, 40], h: [220, 20], hand: 'point' } : { e: [-80, 20], h: [-130, -90], hand: 'open' }; lean = snap ? .14 : -.04; tilt = snap ? .04 : -.12; hop = snap ? Math.abs(Math.sin(t * 17)) * 10 : 0 }
  else if (inL(2, t) || t < L[3][1] - .05) { const u = lu(2, t); f = { brow: u > .7 ? .7 : -.2, lid: u > .7 ? 0 : .35, eye: u > .7 ? 1.3 : 1, pupil: u > .7 ? .4 : 1, look: [.9, u > .45 ? .35 : 0], mouth: u > .7 ? 'o' : 'flat', open: .3 } }
  else if (inL(3, t)) { f = { brow: -1, browUp: 1, eye: 1.4, pupil: .35, look: [.85, 0], ...talk('k', t, 1.5, .5) }; near = { e: [80, 60], h: [200, -10], hand: 'fist' }; far = { e: [100, 20], h: [150, -90], hand: 'open' }; hop = Math.abs(Math.sin(t * 16)) * 12; lean = .1 }
  else if (t < T_L6) { f = { brow: .2, lid: .45, look: [.85, 0], mouth: 'flat' } }
  else if (inL(5, t, 3)) {
    const u = lu(5, t);
    if (t < T_GHAR) { f = { brow: .5, browUp: 1.2, closed: u < .2 ? 'happy' : undefined, look: [.85, 0], ...talk('k', t, 1.4, .42) }; near = { e: [90, 20], h: [200, -60], hand: 'open' }; far = { e: [110, 30], h: [180, -30], hand: 'open' }; tilt = .1; hop = u < .15 ? Math.abs(Math.sin(t * 14)) * 22 : 0 }
    else if (t < T_BAS) { f = { brow: .4, browUp: .6, closed: 'happy', ...talk('k', t, 1.2, .3) }; near = { e: [90, 60], h: [190, -40 + Math.sin(t * 10) * 30], hand: 'open' } }
    else { const done = t > L[5][2]; f = { brow: -.5, lid: .5, look: [0, 0], ...(done ? { mouth: 'smirk', wide: .42 } : talk('k', t, 1.05, .26)) }; near = REST; tilt = -.05; turn = .15 }
  }
  if (!f.closed && blink(t, 1.9) && t > 3 && t < T_L6) f = { ...f, closed: 'flat' };
  kpSeated({ ...KALU, x, y: Y, s: S, face: f, arms: { near, far }, lean, headTilt: tilt, hop, stand: 1, straight: true, turn });
}
function battery(t, x = BX) {
  let f = { brow: .3, look: [.85, 0], mouth: 'smile' }, near = { e: [20, 140], h: [90, 230], hand: 'rest' }, far = LOW, lean = 0, tilt = 0, hop = 0, plate = null;
  if (t < L[1][1] - .05) {
    const big = t > T_SHAB;
    f = { brow: .5, browUp: big ? 1.5 : 1, eye: big ? 1.35 : 1.2, closed: big && Math.sin(t * 8) > .4 ? 'happy' : undefined, look: [.9, 0], ...talk('b', t, 1.5, big ? .52 : .4) };
    near = big ? { e: [60, -20], h: [150 + Math.sin(t * 20) * 14, -140], hand: 'fist' } : { e: [90, 40], h: [220, -20], hand: 'open' }; far = big ? { e: [100, 0], h: [140, -150], hand: 'fist' } : { e: [90, 70], h: [160, 40], hand: 'open' };
    hop = Math.abs(Math.sin(t * (big ? 13 : 8))) * (big ? 40 : 12); lean = .08; tilt = Math.sin(t * 9) * .06;
  }
  else if (inL(1, t)) { f = { brow: .5, browUp: .5, look: [.7, lu(1, t) > .5 ? .5 : 0], mouth: 'grit', wide: .3 }; hop = Math.sin(t * 45) * 2; near = { e: [-20, 140], h: [20, 190], hand: 'fist' } }
  else if (inL(2, t) || t < L[3][1] - .05) {
    const u = lu(2, t);
    if (t < T_PAK) { f = { brow: .9, browUp: .9, look: [.85, 0], ...talk('b', t, 1.4, .48) }; near = { e: [-60, 90], h: [-20, 40], hand: 'open' }; lean = -.04; hop = Math.abs(Math.sin(t * 12)) * 10 }
    else {
      const evil = u > .72; f = { brow: evil ? -.8 : .5, lid: evil ? .45 : 0, closed: !evil && u < .55 ? 'happy' : undefined, look: [evil ? -.2 : .85, 0], ...talk('b', t, 1.25, evil ? .22 : .34) };
      const reach = sm((t - T_PAK) / .3); near = { e: [70, 90], h: [lerp(60, 235, reach), lerp(180, 40, reach)], hand: 'open' }; plate = near.h; tilt = evil ? -.1 : .12; lean = .06;
    }
  }
  else if (inL(3, t)) { f = { brow: 1, browUp: 1.2, eye: 1.4, pupil: .3, look: [.9, 0], mouth: 'grit', wide: .34 }; hop = Math.sin(t * 50) * 3; near = { e: [-80, 30], h: [-110, -100], hand: 'open' }; far = { e: [100, 30], h: [130, -100], hand: 'open' }; lean = -.1 }
  else if (t < T_L6) { f = { brow: 1, browUp: 1, tears: 1, eye: 1.15, look: [.8, 0], ...talk('b', t, 1.6, .54) }; near = { e: [-80, -20], h: [-120 + Math.sin(t * 22) * 20, -150], hand: 'open' }; far = { e: [100, -10], h: [130 - Math.sin(t * 22) * 20, -150], hand: 'open' }; hop = Math.abs(Math.sin(t * 15)) * 18; tilt = Math.sin(t * 13) * .08 }
  else { const hug = t > L[5][1] + .5; f = { brow: .8, browUp: 1, tears: hug ? 0 : 1, closed: hug ? 'happy' : undefined, look: [.85, 0], mouth: hug ? 'smile' : 'o', open: .3, wide: .5 }; near = { e: [-50, 90], h: [-10, 20], hand: 'open' } }
  if (!f.closed && blink(t, .4) && t > 3 && t < T_EMI) f = { ...f, closed: 'flat' };
  kpSeated({ ...BATT, x, y: Y, s: S, flip: true, face: f, arms: { near, far }, lean, headTilt: tilt, hop, stand: 1, straight: true, turn: .5 });
  if (plate) { const p = handAt(x, true, plate, hop); pakode(p[0] - 14, p[1] - 12, 1, t) }
}
function pakode(x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  fillEll(0, 12, 110, 30, '#C9CDD3'); fillEll(0, 6, 92, 22, '#EEF1F4');
  for (const [px, py, r] of [[-50, -6, 30], [0, -12, 34], [48, -4, 28], [-22, -42, 28], [28, -40, 26], [4, -66, 22]]) { fillEll(px, py, r, r * .8, '#C9761B'); fillEll(px - r * .25, py - r * .25, r * .4, r * .25, '#F0A93C'); line([[px - r * .6, py + r * .2], [px, py + r * .55], [px + r * .5, py + r * .3]], 4, '#8A4A0C') }
  for (let i = 0; i < 3; i++) { const p = (t * 1.3 + i / 3) % 1; fillEll(-70 + i * 66, 30 + p * 110, 9, 13, '#F2C01E') }
  c.restore();
}
// no-helmet icon + rupee coins that burst from Battery
function noHelmet(x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 7) * .06);
  fillEll(0, 0, 96, 96, '#FFFFFF');
  poly([[-58, 24], ['q', -62, -58, 6, -58], ['q', 62, -56, 60, 8], [20, 8], [14, 28]], '#3E7CB1', null, 6); rrect(8, -22, 52, 26, 10, '#BDE3F7', null, 4);
  c.lineWidth = 18; c.strokeStyle = '#E5243B'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.stroke(); line([[-62, -62], [62, 62]], 18, '#E5243B', false);
  c.restore();
}
function coins(t, from, x, y) {
  const u = t - from; if (u < 0 || u > 1.4) return;
  for (let i = 0; i < 14; i++) { const a = -2.8 + i * .19, v = 380 + (i % 4) * 90; const px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 520 * u * u; c.save(); c.translate(px, py); c.scale(Math.abs(Math.cos(u * 9 + i)) * .8 + .2, 1); fillEll(0, 0, 36, 36, '#F6C21C'); c.lineWidth = 5; c.strokeStyle = '#1E1814'; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.stroke(); txt('₹', 0, 3, 44, '#8A5A00'); c.restore() }
}
// comic halftone + burst backdrop
function burst(bg, ray, t, cy = 960) {
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, cy); c.rotate(t * .12); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); poly([[0, 0], [150, -1500], [-150, -1500]], ray, null, 0) } c.restore();
  c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < H; y += 44) for (let x = (y / 44 % 2) * 22; x < W; x += 44) { const d = Math.hypot(x - W / 2, y - cy) / 1100; if (d > .35) { c.beginPath(); c.arc(x, y, Math.min(15, (d - .35) * 20), 0, 7); c.fill() } }
}
// ---------- insert: the insurance paper ----------
function paper(t) {
  burst('#7A1030', '#99163C', t);
  const u = back((t - T_PAPER) / .25), z = 1 + clamp((t - T_PAPER) / 2.6) * .12;
  c.save(); c.translate(W / 2 + Math.sin(t * 40) * 4, 960); c.scale(u * z * .94, u * z * .94); c.rotate(-.045 + Math.sin(t * 3) * .008);
  rrect(-420, -520, 840, 1000, 18, '#FFF8E4', null, 10); rrect(-420, -520, 840, 170, 18, '#1D4E89', null, 10);
  txt('LIFE INSURANCE', 0, -436, 70, '#FFFFFF');
  txt('Policy holder', -360, -280, 40, '#6A6258', 800, 'left'); txt('KALU', -360, -214, 76, '#1E1814', 900, 'left');
  line([[-360, -150], [360, -150]], 4, '#C9BFA8', false);
  txt('Agar Kalu mar gaya, toh milenge', -360, -86, 40, '#6A6258', 800, 'left'); txt('₹50,00,000', -360, 4, 118, '#178A4C', 900, 'left');
  line([[-360, 90], [360, 90]], 4, '#C9BFA8', false);
  txt('NOMINEE', -360, 160, 48, '#6A6258', 800, 'left');
  const k = clamp((t - T_NOM) / .3); txt(k > 0 ? 'BATTERY ♥' : '', 0, 284, 118, '#D7261E');
  if (k > 0) { c.beginPath(); c.ellipse(0, 280, 392, 108, -.03, -2.4, -2.4 + clamp((t - T_NOM - .12) / .4) * 6.7); c.lineWidth = 16; c.strokeStyle = '#D7261E'; c.stroke() }
  txt('signature: (nakli) Kalu', -360, 430, 40, '#6A6258', 800, 'left');
  c.restore();
  // Kalu's thumb holding the sheet
  c.save(); c.translate(150, 1520); c.rotate(.5); rrect(-60, -60, 120, 320, 60, KALU.skin, null, 8); rrect(-34, -40, 68, 80, 30, '#B98368', null, 4); c.restore();
}
// ---------- insert: Battery's breakdown with the EMI counter ----------
function breakdown(t) {
  burst('#4B2C83', '#5E3AA0', t, 1060);
  const z = 1 + lu(4, t) * .14, sh = Math.sin(t * 33) * 7;
  c.save(); c.translate(W / 2 + sh, 1090); c.scale(z, z); c.rotate(Math.sin(t * 9) * .03);
  poly([[-330, 600], ['q', -300, 220, -90, 180], [90, 180], ['q', 300, 220, 330, 600]], BATT.topCol, null, 8); rrect(-62, 120, 124, 90, 20, BATT.skin, null, 6);
  c.save(); c.translate(0, -60); kpHead({ ...BATT, r: 215, turn: 0, face: { brow: 1, browUp: 1.4, eye: 1.15, tears: 1, look: [0, 0], ...talk('b', t, 1.7, .56) } }); c.restore();
  for (const side of [-1, 1]) for (let i = 0; i < 7; i++) { const p = (t * 1.8 + i / 7) % 1; fillEll(side * (120 + p * 190), -80 + p * p * 380, 16, 26, '#8FD3FF', side * -.5) }
  c.restore();
  const a = t - T_CHAU; if (a < 0) return;
  const k = back(a / .26), n = Math.round(clamp(a / .8) * 24);
  c.save(); c.translate(W / 2, 560); c.scale(k, k);
  rrect(-430, -150, 860, 300, 30, '#FFFFFF', null, 8);
  rrect(-390, -110, 130, 220, 24, '#1E1814', null, 0); rrect(-374, -88, 98, 176, 8, '#6EC6E6', null, 0); fillEll(-348, -66, 9, 9, '#1E1814'); fillEll(-348, -40, 9, 9, '#1E1814');
  txt(String(n), -130, -30, 130, '#D7261E'); txt('EMI BAAKI', -130, 78, 46, '#1E1814');
  for (let i = 0; i < 24; i++) rrect(40 + (i % 6) * 62, -108 + Math.floor(i / 6) * 56, 48, 42, 8, i < n ? '#D7261E' : '#E8E4DC', null, 3);
  c.restore();
}
// ---------- Kalu's reveal: cut brake levers ----------
function lever(x, y, rot, t, ph) {
  c.save(); c.translate(x, y); c.rotate(rot + Math.sin(t * 5 + ph) * .06);
  rrect(-34, -20, 68, 82, 18, '#2A2430', null, 7); line([[0, 20], [120, -6], [200, -44]], 30, '#1E1814'); line([[0, 20], [120, -6], [200, -44]], 18, '#D5DAE0');
  const sw = Math.sin(t * 6 + ph) * 40; line([[0, 60], [-20, 180], [30 + sw, 300]], 18, '#1E1814'); line([[30 + sw, 300], [10 + sw * 1.4, 344]], 6, '#C9CDD3', false); line([[30 + sw, 300], [48 + sw * 1.4, 340]], 6, '#C9CDD3', false); line([[30 + sw, 300], [30 + sw * 1.4, 356]], 6, '#C9CDD3', false);
  c.restore();
}
function reveal(t) {
  burst('#0F4C5C', '#136074', t, 900);
  const a = t - T_BRAKE, z = 1 + clamp((t - T_BAS) / 2.4) * .14 + (a > 0 && a < .18 ? .06 : 0);
  c.save(); c.translate(W / 2, 880); c.scale(z, z);
  poly([[-340, 760], ['q', -300, 270, -90, 225], [90, 225], ['q', 300, 270, 340, 760]], KALU.topCol, null, 8); rrect(-62, 140, 124, 100, 20, KALU.skin, null, 6);
  const done = t > E, f = { brow: -.7, lid: .48, look: [0, 0], ...(done ? { mouth: 'smirk', wide: .46 } : talk('k', t, 1.1, .28)) };
  kpHead({ ...KALU, r: 215, turn: 0, face: f });
  c.restore();
  if (a > 0) { const k = back(a / .28); c.save(); c.translate(0, (1 - k) * 700); lever(190, 1190, -.35, t, 0); lever(890, 1190, -2.75, t, 2); for (const x of [185, 895]) { fillEll(x, 1250, 74, 66, KALU.skin); line([[x - 40, 1222], [x, 1210], [x + 40, 1222]], 5, '#3A2012') } c.restore() }
}
// ---------- Battery rides off, then finds out ----------
function rider(x, y, s, t, scared) {
  c.save(); c.translate(x, y); c.scale(s, s);
  kpSeated({ ...BATT, x: -90, y: -255, s: .74, face: scared ? { brow: 1, browUp: 1.5, eye: 1.6, pupil: .2, look: [0, 0], mouth: 'laugh', open: .95, wide: .4, tears: 1 } : { brow: .4, closed: 'happy', mouth: 'smile', wide: .46 }, arms: { near: { e: [80, 80], h: [220, 50], hand: 'fist' }, far: { e: [60, 70], h: [180, 40], hand: 'fist' } }, turn: scared ? .1 : .5, lean: scared ? -.18 : .06 });
  scooty(0, 0, 1, t * 26);
  c.restore();
}
function rideAway(t) {
  world(t);
  const u = clamp((t - T_GHAR) / (T_BAS - T_GHAR));
  c.save(); shadowBlob(KX - 90, FLOOR + 8, 130, 22, .25); kalu(t, KX - 90); c.restore();
  const x = lerp(520, 1330, u * u), y = FLOOR + 30 + Math.sin(t * 24) * 5;
  for (let i = 0; i < 7; i++) { const d = (t * 3 + i / 7) % 1; if (u > .1) fillEll(x - 270 - d * 220, y - 50 - d * 90 + (i % 3) * 18, 26 + d * 50, 22 + d * 38, `rgba(230,215,190,${.85 * (1 - d)})`) }
  rider(x, y, 1, t, false);
}
function panic(t) {
  const sh = Math.sin(t * 70) * 12;
  c.save(); world(t); c.restore();
  c.fillStyle = 'rgba(255,120,40,.35)'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const y = (i * 149) % 1900, x = 1200 - ((t * 3400 + i * 317) % 1500); line([[x, y], [x + 260, y]], 10, '#FFFFFF', false) }
  rider(540 + sh, 1500 + Math.cos(t * 55) * 14, 1.35, t, true);
}
function crash(t) {
  burst('#F2A81D', '#FFC847', t, 1000);
  const a = (t - T_CRASH) / (T_PHOTO - T_CRASH);
  c.save(); c.translate(W / 2, 1000); c.scale(.55 + back(a * 1.6) * .6, .55 + back(a * 1.6) * .6);
  const P = []; for (let i = 0; i < 24; i++) { const g = i / 24 * 6.283, q = i % 2 ? 270 : 450; P.push([Math.cos(g) * q, Math.sin(g) * q]) } poly(P, '#FFFFFF', null, 12);
  wheel(-60 - a * 260, -40 - a * 330, 110, t * 30);
  c.save(); c.translate(120 + a * 250, 80 - a * 260); c.rotate(t * 14); for (const sx of [-1, 1]) { c.lineWidth = 16; c.strokeStyle = '#14100D'; c.beginPath(); c.roundRect(sx * 60 - 50, -34, 100, 68, 16); c.stroke() } line([[-12, -8], [12, -8]], 12, '#14100D', false); c.restore();
  c.save(); c.translate(-90 + a * 40, 140 + a * 220); c.rotate(-t * 11); rrect(-70, -30, 140, 60, 28, BATT.shoe, null, 7); c.restore();
  c.restore();
}
// ---------- last beat: garlanded photo, and Kalu with a policy of his own ----------
function photo(t) {
  const u = t - T_PHOTO, p = clamp(u / (DUR - T_PHOTO));
  c.fillStyle = '#E8D3AE'; c.fillRect(0, 0, W, H); c.fillStyle = '#DEC499'; for (let x = 0; x < W; x += 140) c.fillRect(x, 0, 50, H);
  c.save(); c.translate(W / 2, 960); const z = 1 + p * .09; c.scale(z, z); c.translate(-W / 2, -960);
  // frame
  const fk = back(u / .28);
  c.save(); c.translate(640, 800); c.scale(fk, fk); c.rotate(.02);
  rrect(-270, -330, 540, 660, 16, '#6B3E26', null, 10); rrect(-232, -292, 464, 584, 6, '#A9DDF3', null, 6);
  c.save(); c.beginPath(); c.rect(-232, -292, 464, 584); c.clip(); poly([[-210, 320], ['q', -190, 130, -60, 110], [60, 110], ['q', 190, 130, 210, 320]], BATT.topCol, null, 7); c.translate(0, -10); kpHead({ ...BATT, r: 138, turn: 0, face: { brow: .4, browUp: .8, look: [0, 0], mouth: 'laugh', open: .45, wide: .44 } }); c.restore();
  // marigold garland
  for (let i = 0; i <= 20; i++) { const q = i / 20, gx = -262 + q * 524, gy = -300 + Math.sin(q * Math.PI) * 600 * 1; fillEll(gx, gy, 32, 32, i % 2 ? '#F7941D' : '#FFCB2E'); fillEll(gx, gy, 12, 12, i % 2 ? '#FFB347' : '#F7941D') }
  c.restore();
  // shelf, diya and agarbatti smoke
  rrect(330, 1170, 640, 40, 8, '#8A5A3A', null, 7);
  poly([[800, 1120], [900, 1120], ['q', 850, 1200, 800, 1120]], '#B5551F', null, 6); fillEll(850, 1086 + Math.sin(t * 20) * 4, 18, 34 + Math.sin(t * 17) * 5, '#FFD93B'); fillEll(850, 1096, 9, 18, '#F7561D');
  for (const dx of [420, 450]) { line([[dx, 1170], [dx + 6, 1050]], 6, '#7A4A2A', false); fillEll(dx + 6, 1048, 7, 7, '#F7561D'); c.beginPath(); for (let i = 0; i < 24; i++) { const yy = 1040 - i * 16, xx = dx + 6 + Math.sin(t * 3 - i * .42 + dx) * (4 + i * 1.6); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy) } c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; c.stroke() }
  c.restore();
  // Kalu slides up with HIS policy
  const k = back((u - .55) / .35);
  if (u > .55) {
    c.save(); c.translate(0, (1 - k) * 900);
    poly([[10, 1920], ['q', 40, 1560, 190, 1520], [330, 1520], ['q', 480, 1560, 500, 1920]], KALU.topCol, null, 8);
    c.save(); c.translate(255, 1360); kpHead({ ...KALU, r: 150, turn: .2, face: u > 1.25 ? { brow: .2, browUp: 1.2, look: [0, 0], mouth: 'smirk', wide: .5 } : { brow: -.4, lid: .45, look: [.8, -.5], mouth: 'flat' } }); c.restore();
    c.save(); c.translate(700, 1560); c.rotate(.07); rrect(-290, -190, 580, 380, 18, '#FFF8E4', null, 9); rrect(-290, -190, 580, 90, 18, '#1D4E89', null, 9); txt('LIFE INSURANCE', 0, -144, 44, '#FFFFFF'); txt('Policy holder: BATTERY', 0, -52, 36, '#1E1814', 800); txt('NOMINEE', 0, 24, 42, '#6A6258', 800); txt('KALU', 0, 112, 104, '#D7261E'); c.restore();
    fillEll(430, 1650, 56, 50, KALU.skin);
    c.restore();
  }
}
// ---------- camera: [start, zoom, cx, cy, roll, push, only] ----------
let SHOTS = [];
function buildShots() {
  SHOTS = [
    [0, 1.9, 755, 850, -.05, .12, 'b'], [L[0][1] + 1.35, 1.12, 535, 900, .03, .08, ''], [T_SHAB, 2.1, 765, 830, .07, .12, 'b'],
    [L[1][1] - .05, 2.1, 330, 850, -.03, .12, 'k'], [T_KHUSH, 2.7, 320, 805, .05, .12, 'k'],
    [L[2][1] - .05, 1.8, 745, 875, .03, .08, 'b'], [T_PAK, 1.3, 540, 925, -.04, .1, ''], [wt(2, /^DOUBLE/, .75) - .05, 2.2, 720, 850, .06, .14, 'b'],
    [L[3][1] - .06, 1.9, 340, 855, .07, .14, 'k'],
    [T_L6, 1.14, 535, 910, 0, .08, ''], [L[5][1] + .75, 1.75, 350, 860, -.04, .08, 'k']];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .45, 10); shake(T_SHAB, .6, 14); shake(L[3][1], .7, 13); shake(L[5][1], .5, 8);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 8, cy: s[3] + sy + Math.cos(t * .7) * 6, rot: s[4] * (1 + p * .4), blur, only: s[6] };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#5BB7E8'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    world(t);
    if (cm.only === '') scooty(930, 1500, .82);
    if (cm.only === '' || cm.only === 'k') { shadowBlob(KX, FLOOR + 8, 130, 22, .25); kalu(t) }
    if (cm.only === '' || cm.only === 'b') { shadowBlob(BX, FLOOR + 8, 130, 22, .25); battery(t) }
    if (t < L[1][1]) { coins(t, T_SHAB, BX, HEADY); const k = back((t - .15) / .3); if (cm.only === '' && t > .15 && t < T_SHAB) noHelmet(KX, 560, k * .9, t) }
    c.restore();
  }
  if (t < L[0][1] + 1.35) { const k = back((t - .05) / .3); noHelmet(190, 560, k, t) }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= T_PHOTO) photo(t);
  else if (t >= T_CRASH) crash(t);
  else if (t >= E) panic(t);
  else if (t >= T_BAS) reveal(t);
  else if (t >= T_GHAR) rideAway(t);
  else if (t >= T_EMI && t < T_L6) breakdown(t);
  else if (t >= T_PAPER && t < T_EMI) paper(t);
  else scene(t);
  c.restore();
  for (const tp of [T_SHAB, T_PAPER, T_EMI, T_BRAKE, T_PHOTO]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const hit = t < T_CRASH ? clamp(1 - (T_CRASH - t) / .07) : clamp(1 - (t - T_CRASH) / .16); if (hit > 0) { c.save(); c.globalAlpha = hit; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() }
  const rows = [[['Jab best friend achanak', '#111']], [['ZYADA KHUSH', '#D7261E'], [' hone lage', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -92, 880, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < E) captions(groups, t, KEYS, 1600);
}
export const cues = [];
