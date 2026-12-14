// 2026-12-14 Kalu reel "Ek rupaya" (lane d: friend chat, dark ironic). Flat 2D bright cartoon (toon + kp).
// The ex blocked Kalu everywhere except UPI; her husband has been reading every "miss you".
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(bhai|jagah|block|upi|bhool|paise|ek|miss|sau|tadap|pati|kal|wala|please|naukri)/i;
let T_BLOCK, T_UPI, T_MISS, T_GET, T_PATI, T_KAL, T_PLEASE, E, T_AUTO, T_TYPE, T_HUG;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_BLOCK = wt(0, /^block/, .5) - .12; T_UPI = wt(0, /^UPI/, .75) - .1; T_MISS = wt(2, /^MISS/, .8) - .1;
  T_GET = L[3][1] - .34; T_PATI = wt(4, /^PATI/, .7) - .12; T_KAL = wt(5, /^KAL/, .65) - .1; T_PLEASE = wt(6, /^PLEASE/, .7) - .1;
  E = L[7][2]; T_AUTO = E + .06; T_TYPE = E + .5; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#6B3F22', hair: 'curly', hairCol: '#14100D', top: 'tee', topCol: '#E5483D', pant: '#3E6FA8', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'tee', topCol: '#7DB83A', pant: '#4A4250', shoe: '#F2762E' };
const PATI = { skin: '#A86B43', hair: 'kaluSq', hairCol: '#1A1210', mustache: '#1A1210', stubble: true, top: 'tee', topCol: '#F4F1E8', pant: '#6C7FB0', shoe: '#3A2A20' };
const WIFE = { skin: '#D69C72', hair: 'mane', hairCol: '#1C1210', hairHi: '#4A322A', top: 'tee', topCol: '#9B6BD0', pant: '#F4E3C1' };
const S = .84;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
// a big waving arm; side -1 = the arm on the character's back side, +1 = the front side
const waveArm = (t, side = -1, big = 1, sp = 13) => ({ e: [side * 112, -10], h: [side * (150 + Math.sin(t * sp) * 55 * big), -170 + Math.abs(Math.sin(t * sp)) * 18], hand: 'open' });
function person(look, o) { kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, ...o, y: o.floor - 245 * (o.s || S) }) }
const headPos = (x, floor, s = S) => [x, floor - 245 * s - (205 + 470) * s];
function hearts(t, x, y, n = 7) {
  for (let i = 0; i < n; i++) { const p = (t * .8 + i / n) % 1, hx = x + Math.sin(i * 2.3 + t * 2) * 90 + (i % 2 ? 80 : -80), hy = y - p * 330, s = 1 - p * .4;
    c.save(); c.translate(hx, hy); c.scale(s, s); c.globalAlpha = 1 - p * p; c.beginPath(); c.moveTo(0, 22); c.bezierCurveTo(-52, -14, -22, -52, 0, -22); c.bezierCurveTo(22, -52, 52, -14, 0, 22); c.fillStyle = '#FF3D6E'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#1E1814'; c.stroke(); c.restore() }
}
// comic halftone + burst backdrop
function burst(bg, ray, t, cy = 960) {
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, cy); c.rotate(t * .14); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); poly([[0, 0], [150, -1500], [-150, -1500]], ray, null, 0) } c.restore();
  c.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < H; y += 44) for (let x = (y / 44 % 2) * 22; x < W; x += 44) { const d = Math.hypot(x - W / 2, y - cy) / 1100; if (d > .35) { c.beginPath(); c.arc(x, y, Math.min(15, (d - .35) * 20), 0, 7); c.fill() } }
}
function bust(look, x, y, r, face, extra = {}) {
  poly([[x - r * 1.55, y + r * 3.4], ['q', x - r * 1.4, y + r * 1.15, x - r * .42, y + r * .98], [x + r * .42, y + r * .98], ['q', x + r * 1.4, y + r * 1.15, x + r * 1.55, y + r * 3.4]], look.topCol, null, 8);
  rrect(x - r * .29, y + r * .7, r * .58, r * .42, 18, look.skin, null, 6);
  c.save(); c.translate(x, y); kpHead({ ...look, r, turn: 0, face, ...extra }); c.restore();
}
// ---------- world A: evening terrace ----------
function terrace(t) {
  const g = c.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#5B6FD6'); g.addColorStop(.6, '#F28C6B'); g.addColorStop(1, '#FFD58A'); c.fillStyle = g; c.fillRect(-1400, -700, 4200, 2600);
  fillEll(860, 760, 120, 120, '#FFF0A0');
  for (let i = 0; i < 5; i++) { const x = ((i * 520 + t * 34) % 2700) - 900, y = 430 + (i % 3) * 120; fillEll(x, y, 120, 32, '#FFD9C8'); fillEll(x + 60, y - 20, 70, 38, '#FFD9C8') }
  for (let i = 0; i < 12; i++) { const x = -900 + i * 260, h = 250 + (i * 97) % 220; rrect(x, 1260 - h, 220, h, 6, i % 2 ? '#8A5E8E' : '#6E4F86', null, 5); for (let k = 0; k < 6; k++) { rrect(x + 30 + (k % 2) * 100, 1290 - h + Math.floor(k / 2) * 70, 55, 34, 4, (i + k) % 3 ? '#FFD97A' : '#4C3A66', null, 3) } }
  // water tank
  rrect(-160, 760, 270, 320, 40, '#2F3A45', null, 8); for (const y of [820, 900, 980]) line([[-160, y], [110, y]], 7, '#46576A', false); line([[-120, 1080], [-140, 1290]], 16, '#46576A', false); line([[70, 1080], [90, 1290]], 16, '#46576A', false);
  c.fillStyle = '#E8B48A'; c.fillRect(-1400, 1260, 4200, 190); rrect(-1400, 1240, 4200, 46, 0, '#B9745A', null, 6);
  for (let x = -1300; x < 2700; x += 190) rrect(x, 1310, 70, 110, 16, '#B9745A', null, 4);
  c.fillStyle = '#C86F52'; c.fillRect(-1400, 1450, 4200, 900); line([[-1400, 1450], [2800, 1450]], 7, '#7E3F30', false);
  for (let y = 1600; y < 2300; y += 150) line([[-1400, y], [2800, y]], 4, '#A8573F', false);
  for (let x = -1300; x < 2700; x += 240) line([[x, 1450], [x - 120, 2300]], 4, '#A8573F', false);
  // string lights
  for (let s = -1; s < 4; s++) { const x0 = s * 560 - 200; line([[x0, 420], [x0 + 280, 560], [x0 + 560, 420]], 5, '#3A2A35'); for (let k = 1; k < 7; k++) { const q = k / 7, x = x0 + q * 560, y = 420 + 4 * q * (1 - q) * 70; const on = Math.sin(t * 5 + k + s * 2) > -.4; fillEll(x, y + 20, 30, 30, on ? 'rgba(255,230,140,.35)' : 'rgba(255,230,140,.12)'); fillEll(x, y + 20, 13, 17, on ? '#FFF1A8' : '#E9B24A') } }
}
// a phone held up in front of the chest
function handPhone(x, y, rot = 0, glow = '#BDE8FF') { c.save(); c.translate(x, y); c.rotate(rot); rrect(-48, -82, 96, 164, 18, '#1E1814', null, 6); rrect(-38, -68, 76, 130, 8, glow, null, 0); c.restore() }
const KX = 350, BX = 790, KF = 1560, BF = 1575;
const HOLD = { e: [70, 130], h: [150, 40], hand: 'fist' };
function kalu(t, o = {}) {
  let f = { brow: .4, browUp: 1, look: [.8, 0], mouth: 'smile', wide: .46 }, near = HOLD, far = LOW, lean = 0, tilt = 0, hop = 0, turn = .45, phone = true;
  if (inL(0, t, 0)) {
    const up = t > T_BLOCK, win = t > T_UPI;
    f = { brow: win ? .6 : .9, browUp: win ? 1.7 : .7, eye: win ? 1.35 : 1.1, lid: up ? 0 : .3, look: [win ? .2 : .9, 0], ...talk('k', t, 1.6, win ? .56 : .34) };
    hop = win ? Math.abs(Math.sin(t * 13)) * 38 : Math.abs(Math.sin(t * 6)) * 8; far = win ? waveArm(t, 1, 1, 16) : LOW; lean = win ? 0 : .07; tilt = Math.sin(t * 7) * .05;
  } else if (inL(1, t, 0)) { f = { brow: .5, browUp: .9, closed: 'happy', mouth: 'smile', wide: .5 }; tilt = Math.sin(t * 6) * .07 }
  else if (inL(3, t, .1) || (t >= T_GET && t < L[3][1])) {
    f = { brow: .7, browUp: 1.8, eye: 1.45, pupil: .4, tears: 0, look: [.4, 0], ...talk('k', t, 1.7, .56) };
    hop = Math.abs(Math.sin(t * 14)) * 56; far = waveArm(t, 1, 1.1, 18); near = waveArm(t + .2, -1, 1, 18); turn = .1; tilt = Math.sin(t * 15) * .08; phone = false;
  } else if (t >= L[7][1] - .1) {
    const typed = t > T_TYPE;
    f = { brow: typed ? .2 : .7, browUp: typed ? .4 : 1.1, eye: typed ? 1 : 1.3, pupil: typed ? .8 : .4, lid: typed ? .45 : 0, look: [typed ? .1 : .9, typed ? .5 : 0], mouth: 'flat', tears: typed ? 1 : 0 };
    hop = typed ? 0 : Math.sin(t * 36) * 3; turn = .3;
  }
  if (!f.closed && blink(t, 1.9) && t > 4 && t < 26) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX, floor: KF, face: f, arms: { near, far }, lean, headTilt: tilt, hop, turn, ...o });
  if (phone) handPhone(KX + 100 * S, KF - 690 * S - hop * S, .08 + Math.sin(t * 3) * .03);
}
function batt(t) {
  let f = { brow: -.1, lid: .45, look: [.85, 0], mouth: 'flat' }, near = { e: [30, 120], h: [-40, 120], hand: 'fist' }, far = { e: [-30, 120], h: [30, 100], hand: 'fist' }, tilt = 0, turn = .5, hop = 0, lean = 0;
  if (inL(1, t)) {
    const u = lu(1, t), big = u < .3 || u > .55;
    f = { brow: big ? -.9 : -.2, browUp: 1.3, eye: 1.4, pupil: .45, look: [.9, 0], ...talk('b', t, 1.6, big ? .54 : .26) };
    near = { e: [110, -10], h: [230, -60], hand: 'point' }; far = { e: [-120, 0], h: [-150, -150], hand: 'open' }; hop = big ? Math.abs(Math.sin(t * 17)) * 24 : 0; lean = .1; tilt = Math.sin(t * 21) * .05;
  } else if (inL(3, t)) f = { brow: .8, browUp: 1.2, eye: 1.3, pupil: .4, look: [.9, 0], mouth: 'o', open: .4 };
  else if (inL(7, t, 0)) {
    f = { brow: .2, browUp: .7, lid: .55, look: [.9, 0], ...talk('b', t, 1.2, .3) }; tilt = -.09;
    near = { e: [70, 90], h: [170, 30], hand: 'open' };   // the consoling hand
  } else if (t >= E) { f = { brow: .5, browUp: 1, closed: 'happy', mouth: 'smile', wide: .55 }; const clap = Math.abs(Math.sin(t * 17)) * 55; near = { e: [90, 70], h: [70 + clap, 10], hand: 'open' }; far = { e: [-20, 100], h: [70 - clap, 20], hand: 'open' } }
  if (blink(t, .7) && t > 4 && t < 26) f = { ...f, closed: 'flat' };
  person(BATT, { x: BX, floor: BF, flip: true, face: f, arms: { near, far }, headTilt: tilt, turn, hop, lean });
}
// ---------- the four places she blocked him, and the one she forgot ----------
function blockPanel(t) {
  const items = [['CALL', T_BLOCK - .5], ['CHAT', T_BLOCK - .2], ['PHOTOS', T_BLOCK + .1], ['UPI', T_UPI]];
  c.save(); c.translate(540, 505);
  items.forEach(([n, at], i) => {
    const k = back((t - at) / .22); if (t < at) return; const win = n === 'UPI'; c.save(); c.translate((i - 1.5) * 245, win ? -Math.abs(Math.sin(t * 10)) * 18 : 0); c.scale(k * (win ? 1.14 : 1), k * (win ? 1.14 : 1));
    rrect(-108, -108, 216, 216, 40, win ? '#2FBF6B' : '#FFFFFF', null, 8); txt(n, 0, 52, n.length > 4 ? 38 : 50, win ? '#FFFFFF' : '#1E1814');
    if (win) line([[-45, -35], [-10, 0], [52, -66]], 24, '#FFFFFF', false); else { c.beginPath(); c.arc(0, -32, 46, 0, 7); c.lineWidth = 16; c.strokeStyle = '#E5243B'; c.stroke(); line([[-32, -64], [32, 0]], 16, '#E5243B', false) }
    c.restore();
  });
  c.restore();
}
// ---------- the payment history ----------
function history(t) {
  burst('#2A2F6B', '#353C85', t, 960);
  const u = lu(2, t), z = 1 + u * .07;
  c.save(); c.translate(540, 900); c.scale(z, z); c.rotate(-.025 + Math.sin(t * 2) * .008);
  rrect(-360, -520, 720, 920, 70, '#1E1814', null, 8); rrect(-336, -470, 672, 846, 30, '#F4F6FB', null, 0);
  rrect(-336, -470, 672, 130, 30, '#2FBF6B', null, 0); txt('PINKY (ex) 💔', 0, -405, 52, '#FFFFFF');
  const rows = [['KAL SE PEHLE', 0], ['', 0], ['', 0], ['', 0]];
  const night = Math.min(92, Math.floor(1 + u * 1.5 * 91));
  rows.forEach((r, i) => { const at = L[2][1] + .15 + i * .5; if (t < at) return; const k = back((t - at) / .25), y = -250 + i * 150; c.save(); c.translate(90, y); c.scale(k, k); rrect(-230, -60, 460, 122, 34, '#DCF4E4', null, 5); txt('₹1', -150, 2, 70, '#1E1814'); txt('miss you jaan 🥺', 55, 2, 34, '#1E1814', 800); c.restore() });
  rrect(-260, 302, 520, 66, 33, '#FFD93B', null, 5); txt('RAAT #' + night + '  •  roz 12 baje', 0, 336, 36, '#1E1814');
  c.restore();
  const f = t > T_MISS ? { brow: 1, browUp: 1.3, closed: 'happy', tears: 1, ...talk('k', t, 1.7, .56) } : { brow: .8, browUp: .9, lid: .25, look: [0, -.6], ...talk('k', t, 1.5, .34) };
  c.save(); c.translate(t > T_MISS ? Math.sin(t * 40) * 6 : 0, 0); bust(KALU, 810, 1495, 150, f); c.restore();
  if (t > T_MISS) hearts(t, 800, 1330, 7);
}
function received(t) {
  const u = t - T_GET; if (u < 0 || t > L[3][2]) return;
  const k = back(u / .25), y = lerp(520, 500, clamp(u));
  for (let i = 0; i < 46; i++) { const p = clamp(u * .55 - (i % 7) * .03), x = 540 + Math.cos(i * 2.4) * (90 + p * 900 * (.4 + (i % 5) / 8)), yy = 500 + Math.sin(i * 2.4) * p * 520 + p * p * 900; if (u < 2.4) { c.save(); c.translate(x, yy); c.rotate(t * 7 + i); rrect(-16, -8, 32, 16, 3, ['#FFD93B', '#FF5C8A', '#6FD3FF', '#8CF08C'][i % 4], null, 0); c.restore() }
  c.save(); c.translate(540, y); c.scale(k, k); c.rotate(Math.sin(t * 9) * .02);
  rrect(-420, -130, 840, 260, 44, '#FFFFFF', null, 9); fillEll(-290, 0, 82, 82, '#2FBF6B'); line([[-330, 4], [-298, 36], [-248, -34]], 20, '#FFFFFF', false);
  txt('+ ₹100', 80, -30, 120, '#1E1814'); txt('PINKY ne bheje', 80, 66, 46, '#2A8F55', 800); c.restore();
}
}
// ---------- world B: the husband's bedroom at 12 ----------
function bedroom(t) {
  const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#141A45'); g.addColorStop(1, '#2C3473'); c.fillStyle = g; c.fillRect(-1400, -700, 4200, 2900);
  rrect(-20, 430, 330, 380, 14, '#0C1030', null, 9); fillEll(210, 540, 60, 60, '#FFF3C4'); fillEll(236, 522, 52, 52, '#0C1030'); line([[145, 430], [145, 810]], 8); line([[-20, 620], [310, 620]], 8); for (let i = 0; i < 8; i++) fillEll(20 + (i * 71) % 260, 460 + (i * 47) % 130, 4 + Math.sin(t * 4 + i), 4, '#FFFFFF');
  rrect(720, 440, 260, 260, 10, '#3D4590', null, 8); txt('💍', 850, 540, 80, '#FFF'); txt('Mr & Mrs', 850, 645, 34, '#CFD4FF', 800);
  rrect(-260, 960, 1600, 560, 60, '#7A4A36', null, 9); for (let x = -200; x < 1300; x += 190) line([[x, 1000], [x, 1460]], 6, '#5E3728', false);
  c.fillStyle = '#1A1F4E'; c.fillRect(-1400, 1500, 4200, 900);
}
function blanket() {
  poly([[-240, 1415], ['q', 120, 1340, 420, 1425], ['q', 640, 1475, 830, 1370], ['q', 1010, 1300, 1340, 1380], [1340, 2300], [-240, 2300]], '#C84B72', null, 9);
  for (let x = -100; x < 1300; x += 230) for (let y = 1540; y < 2000; y += 180) fillEll(x + (y % 360 ? 90 : 0), y, 22, 22, '#E57B9B');
}
function wife(t) {
  rrect(690, 1200, 390, 170, 80, '#E8ECFF', null, 8);
  c.save(); c.translate(905, 1225); c.rotate(.95); kpHead({ ...WIFE, r: 118, turn: 0, face: { brow: .2, closed: 'flat', mouth: 'o', open: .12 + Math.abs(Math.sin(t * 2)) * .1 } });
  rrect(-92, -44, 184, 56, 28, '#2B2B52', null, 6); c.restore();
  for (let i = 0; i < 3; i++) { const p = (t * .5 + i / 3) % 1; c.globalAlpha = 1 - p; txt('z', 940 + p * 90, 1090 - p * 180, 40 + p * 50, '#CFD4FF'); c.globalAlpha = 1 }
}
const HX = 390, HY = 1010;
function husband(t) {
  let f = { brow: -.2, lid: .5, look: [.1, .3], mouth: 'flat' }, dx = 0, dy = 0, tilt = 0;
  if (inL(4, t)) {
    const u = lu(4, t), boom = t > T_PATI;
    f = { brow: boom ? -1 : -.3, browUp: boom ? 1.4 : .5, eye: boom ? 1.3 : 1, lid: boom ? 0 : .45, pupil: .55, look: [0, 0], ...talk('h', t, 1.6, boom ? .54 : u < .3 ? .46 : .22) };
  } else if (inL(5, t)) {
    const roar = t > T_KAL;
    f = { brow: roar ? -.4 : .7, browUp: roar ? 1.6 : .8, eye: roar ? 1.4 : 1, pupil: roar ? .35 : .7, tears: roar ? 1 : 0, look: [0, roar ? 0 : .4], ...talk('h', t, 1.7, roar ? .6 : .28) };
    if (roar) { dx = Math.sin(t * 47) * 12; dy = Math.cos(t * 39) * 8; tilt = Math.sin(t * 17) * .05 }
  } else if (inL(6, t, .4)) {
    const beg = t > T_PLEASE;
    f = { brow: 1, browUp: beg ? 1.5 : .8, eye: beg ? 1.4 : 1.1, pupil: beg ? 1.25 : .9, tears: 1, look: [0, beg ? -.3 : .4], ...talk('h', t, 1.5, beg ? .46 : .24) };
    tilt = .08 + Math.sin(t * 2.4) * .03; dy = Math.sin(t * 9) * (beg ? 7 : 2);
  }
  fillEll(HX, HY + 150, 330, 330, 'rgba(150,210,255,.16)');
  bust(PATI, HX + dx, HY + dy, 185, f, {});
  // phone under his chin, held with both thumbs
  c.save(); c.translate(HX + 10 + dx, 1335 + dy); c.rotate(tilt - .03); rrect(-105, -80, 210, 170, 24, '#1E1814', null, 7); rrect(-90, -66, 180, 130, 10, '#BDE8FF', null, 0); txt('miss you', 0, -12, 34, '#1E1814', 800); txt('₹1 × 92', 0, 32, 30, '#2A8F55'); fillEll(-112, 30, 40, 52, PATI.skin); fillEll(112, 30, 40, 52, PATI.skin); c.restore();
  if (t > T_PLEASE && t < L[7][1]) for (let i = 0; i < 8; i++) { const p = (t * 1.1 + i / 8) % 1, sx = i % 2 ? 1 : -1; const x = HX + sx * (90 + (i % 3) * 25) + sx * p * 90, y = HY + 20 + p * 330; poly([[x, y - 34], ['q', x + 30, y + 14, x, y + 20], ['q', x - 30, y + 14, x, y - 34]], '#BDE8FF', null, 5) }
}
function flood(t) {   // ninety nights of notes flying past him
  if (!inL(5, t) || t > T_KAL - .05) return;
  for (let i = 0; i < 12; i++) { const p = ((t - L[5][1]) * .5 + i / 12) % 1, side = i % 2 ? 1 : -1; const x = 540 + side * (420 + Math.sin(i * 3) * 50), y = 1500 - p * 1100; c.save(); c.translate(x, y); c.rotate(side * .12); c.globalAlpha = Math.min(1, (1 - p) * 2.4); rrect(-160, -45, 320, 90, 30, '#DCF4E4', null, 5); txt('₹1  miss you', 0, 3, 36, '#1E1814', 800); c.restore() }
}
function autopay(t) {
  if (t < T_AUTO) return; const k = back((t - T_AUTO) / .2);
  c.save(); c.translate(540, 520); c.rotate(-.05); c.scale(k, k); rrect(-430, -135, 860, 270, 36, '#FFD93B', null, 11); txt('AUTOPAY ON ✔', 0, -38, 92, '#1E1814'); txt('PINKY KA PATI  •  ₹100 / raat', 0, 66, 40, '#8A2B2B', 800); c.restore();
  if (t >= T_TYPE) { const full = 'miss you ji ❤', n = Math.min(full.length, Math.floor((t - T_TYPE) / .045) + 1); c.save(); c.translate(540, 1665); rrect(-340, -60, 680, 120, 60, '#FFFFFF', null, 8); txt([...full].slice(0, n).join(''), -40, 4, 52, '#1E1814', 800); fillEll(275, 0, 45, 45, '#2FBF6B'); poly([[260, -20], [296, 0], [260, 20]], '#FFFFFF', null, 0); c.restore() }
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
let SHOTS = [];
function buildShots() {
  const kh = headPos(KX, KF)[1], bh = headPos(BX, BF)[1];
  SHOTS = [
    [0, 1.7, KX - 5, kh + 110, -.04, .12],
    [T_BLOCK - .55, 1.12, 540, 920, .02, .06],
    [T_UPI, 1.62, KX - 15, kh - 70, .06, .14],
    [L[1][1] - .02, 1.9, BX - 20, bh + 60, -.05, .12],
    [lerp(L[1][1], L[1][2], .62), 1.1, 560, 1040, .03, .06],
    [T_GET, 1.0, 540, 960, 0, .06],
    [L[3][1] + 1.45, 1.66, KX - 5, kh - 30, .04, .14],
    [L[4][1] - .4, .98, 540, 1000, 0, .06],
    [T_PATI, 1.55, HX + 30, HY + 80, -.06, .1],
    [L[5][1] - .02, 1.08, 520, 1000, .02, .1],
    [T_KAL, 1.6, HX + 10, HY + 30, .07, .14],
    [L[6][1] - .04, 1.22, HX + 90, HY + 90, -.02, .22],
    [T_PLEASE, 1.75, HX, HY + 50, .03, .12],
    [L[7][1] - .1, 1.04, 560, 1010, -.02, .08],
    [L[7][1] + 1.35, 1.24, 575, kh + 190, .03, .06],
    [T_AUTO, 1.2, KX + 190, kh + 20, -.02, .04],
    [T_TYPE + .25, 1.85, KX + 5, kh + 10, 0, .14]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .4, 9); shake(T_UPI, .6, 14); shake(L[1][1], .5, 10); shake(T_GET, .7, 16); shake(T_PATI, .6, 16); shake(T_KAL, .9, 18); shake(T_AUTO, .45, 16);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 9, cy: s[3] + sy + Math.cos(t * .7) * 7, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t), night = t >= L[4][1] - .4 && t < L[7][1] - .1; c.fillStyle = night ? '#141A45' : '#F28C6B'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    if (night) { bedroom(t); wife(t); husband(t); blanket(); flood(t) }
    else { terrace(t); shadowBlob(KX, KF + 8, 130, 22, .25); kalu(t); shadowBlob(BX, BF + 8, 130, 22, .25); batt(t) }
    c.restore();
  }
  if (!night && t < L[1][1]) blockPanel(t);
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= L[2][1] - .02 && t < T_GET) history(t); else scene(t);
  received(t); autopay(t);
  c.restore();
  for (const tp of [T_UPI, L[2][1] - .02, T_GET, L[4][1] - .4, T_KAL, L[7][1] - .1, T_AUTO]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab EX har jagah ', '#111'], ['BLOCK', '#D7261E'], [' kare', '#111']], [['par ', '#111'], ['UPI', '#178A47'], [' pe bhool jaaye', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -92, 880, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < E) captions(groups, t, KEYS, t >= L[2][1] - .02 && t < T_GET ? 1760 : 1640);
}
export const cues = [];
