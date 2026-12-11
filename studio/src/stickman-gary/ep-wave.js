// 2026-12-11 Kalu reel "Wave" (lane a: embarrassing real-life scenario). Flat 2D bright cartoon (toon + kp).
// Kalu returns a wave that was meant for the man behind him, and is too awkward to ever correct anybody.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(mujhe|hi|papa|waah|damaad|canada|aap|papaji|land|pandit|phere|pagal|nahi|awkward)/i;
let T_MUJHE, T_HI, T_PEECHE, T_CAN, T_PAPAJI, T_ABHI, T_CARD, T_WED, T_PAN, T_AWK, E, T_REAL, T_WHO, T_BACK;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_MUJHE = wt(0, /^MUJHE/, .5) - .1; T_HI = wt(0, /^HI/, .75) - .1; T_PEECHE = wt(1, /^peeche/, .4) - .1; T_CAN = wt(2, /^Canada/, .5) - .1;
  T_PAPAJI = wt(3, /^PAPAJI/, .4) - .15; T_ABHI = wt(3, /^Abhi/, .6) - .1; T_CARD = L[3][2] + .02; T_WED = L[4][1] - .06; T_PAN = wt(4, /^Pandit/, .4) - .08; T_AWK = wt(6, /^AWKWARD/, .6) - .08;
  E = L[6][2]; T_REAL = E + .28; T_WHO = E + .94; T_BACK = E + 1.98; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#6B3F22', hair: 'pompadour', hairCol: '#14100D', top: 'shirt', topCol: '#7B4FD0', pant: '#E8D9B5', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'tee', topCol: '#F2762E', pant: '#2F3E55', shoe: '#2FA3A0' };
const GIRL = { skin: '#D69C72', hair: 'mane', hairCol: '#1C1210', hairHi: '#4A322A', bindi: true, top: 'tee', topCol: '#E8467C', pant: '#F4E3C1', shoe: '#B5551F' };
const PAPA = { skin: '#B97B52', hair: 'kaluSq', hairCol: '#B9B4AE', browCol: '#6E6963', mustache: '#D8D3CC', specs: true, top: 'shirt', topCol: '#F6EFDD', pant: '#7A5C48', shoe: '#3A2A20' };
const REAL = { skin: '#8E5A36', hair: 'kalu', hairCol: '#17100C', top: 'shirt', suit: true, tie: '#D7261E', topCol: '#1F4E8C', pant: '#1B2A44', shoe: '#1E1814' };
const S = .84;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
// a big waving arm; side -1 = the arm on the character's back side, +1 = the front side
const waveArm = (t, side = -1, big = 1, sp = 13) => ({ e: [side * 112, -10], h: [side * (150 + Math.sin(t * sp) * 55 * big), -170 + Math.abs(Math.sin(t * sp)) * 18], hand: 'open' });
function person(look, o) { kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, ...o, y: o.floor - 245 * (o.s || S) }) }
const headPos = (x, floor, s = S) => [x, floor - 245 * s - (205 + 470) * s];
// ---------- world A: sunny colony park ----------
function world(t) {
  const g = c.createLinearGradient(0, -200, 0, 1250); g.addColorStop(0, '#6EC6F0'); g.addColorStop(1, '#E4F6E0'); c.fillStyle = g; c.fillRect(-1400, -700, 4200, 2400);
  fillEll(200, 470, 85, 85, '#FFF0A0');
  for (let i = 0; i < 6; i++) { const x = ((i * 460 + t * 30) % 2700) - 900, y = 370 + (i % 3) * 110; fillEll(x, y, 110, 34, '#FFFFFF'); fillEll(x + 55, y - 22, 66, 40, '#FFFFFF') }
  const B = [[-760, 700, 330, '#F2C14E'], [-400, 760, 280, '#E9835F'], [-90, 690, 300, '#9AD0C2'], [240, 770, 300, '#C98BC4'], [570, 680, 320, '#F2A07B'], [920, 750, 290, '#8FB8E8'], [1240, 690, 340, '#F2C14E'], [1610, 750, 300, '#9AD0C2']];
  for (const [x, y, w, col] of B) { rrect(x, y, w, 620, 8, col, null, 6); rrect(x - 8, y - 22, w + 16, 28, 6, '#8A4B3A', null, 5); for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const wx = x + 36 + k * (w / 2 - 8), wy = y + 50 + r * 150; rrect(wx, wy, w / 2 - 64, 84, 6, '#FDF3D8', null, 4); line([[wx + (w / 2 - 64) / 2, wy], [wx + (w / 2 - 64) / 2, wy + 84]], 4) } }
  c.fillStyle = '#7CC36A'; c.fillRect(-1400, 1250, 4200, 220);
  for (let x = -1300; x < 2600; x += 150) { fillEll(x, 1255, 90, 60, '#5DAA55'); fillEll(x + 50, 1275, 60, 42, '#6BBB5E') }
  for (const x of [-620, 120, 1010, 1700]) { rrect(x - 26, 980, 52, 330, 14, '#8A5A3A', null, 6); const sw = Math.sin(t * 1.6 + x) * 7; for (const [dx, dy, r] of [[-90, 0, 100], [80, 10, 105], [0, -80, 120]]) fillEll(x + dx + sw, 940 + dy, r, r * .85, '#3F9A4E') }
  c.fillStyle = '#E4C7A0'; c.fillRect(-1400, 1430, 4200, 900); line([[-1400, 1430], [2800, 1430]], 6, '#9A7A58', false);
  for (let x = -1300; x < 2700; x += 210) line([[x, 1430], [x - 190, 2000]], 4, '#C9A87E', false);
}
// ---------- world B: wedding mandap ----------
function mandap(t) {
  const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#7E1236'); g.addColorStop(1, '#C23A4E'); c.fillStyle = g; c.fillRect(-1400, -700, 4200, 2900);
  for (let x = -900; x < 2200; x += 230) { poly([[x, 300], ['q', x + 115, 520, x + 230, 300], [x + 230, 240], [x, 240]], '#E9A23B', null, 5); line([[x + 115, 400], [x + 115, 1300]], 3, '#A32346', false) }
  for (const x of [-250, 1330]) { rrect(x - 55, 260, 110, 1230, 20, '#F2C14E', null, 8); for (let y = 330; y < 1450; y += 120) rrect(x - 68, y, 136, 36, 14, '#C9761B', null, 5) }
  for (let k = 0; k < 9; k++) { const x = -160 + k * 175, n = 6 + (k % 3) * 2; for (let i = 0; i < n; i++) fillEll(x + Math.sin(t * 2 + k + i * .4) * (2 + i * 1.5), 300 + i * 46, 24, 24, (i + k) % 2 ? '#F7941D' : '#FFCB2E') }
  for (let i = 0; i < 70; i++) { const x = ((i * 197) % 2200) - 560, y = 1100 + ((i * 61) % 90); fillEll(x, y, 5, 5, (Math.sin(t * 5 + i) > 0) ? '#FFF3B0' : '#E8B04A') }
  c.fillStyle = '#B5551F'; c.fillRect(-1400, 1460, 4200, 800); rrect(-1400, 1450, 4200, 40, 0, '#E9A23B', null, 5);
  for (let x = -1300; x < 2700; x += 260) fillEll(x, 1700, 90, 34, '#C9702F');
}
function havan(t, x, y) {
  poly([[x - 130, y], [x + 130, y], [x + 90, y + 90], [x - 90, y + 90]], '#8A4B2A', null, 8);
  for (const [dx, h, col] of [[-55, 130, '#F7561D'], [45, 150, '#F7561D'], [0, 190, '#FF8A1E'], [-10, 110, '#FFD93B']]) { const f = Math.sin(t * 17 + dx) * 14; poly([[x + dx - 48, y + 4], ['q', x + dx - 50, y - h * .5, x + dx + f, y - h - f], ['q', x + dx + 55, y - h * .45, x + dx + 48, y + 4]], col, null, 5) }
}
function petals(t) { for (let i = 0; i < 34; i++) { const p = ((t * .22 + i * .137) % 1), x = ((i * 233) % 1300) - 110 + Math.sin(t * 2 + i) * 30, y = 330 + p * 1450; fillEll(x, y, 17, 11, ['#FFCB2E', '#FF6F91', '#F7941D'][i % 3], t * 3 + i) } }
// ---------- characters, park ----------
const KX = 430, BX = 800, PX = -30, GX = 1330, KF = 1560, BF = 1580, PF = 1520, GF = 1490, GS = .74;
function kaluPark(t) {
  let f = { brow: .5, browUp: 1, look: [.9, 0], mouth: 'smile', wide: .46 }, near = REST, far = LOW, lean = 0, tilt = 0, hop = 0, turn = .5;
  if (t < L[1][1] - .04) {
    const big = t > T_HI;
    f = { brow: .5, browUp: big ? 1.6 : 1, eye: big ? 1.3 : 1.15, closed: big && Math.sin(t * 7) > .2 ? 'happy' : undefined, look: [.9, 0], ...talk('k', t, 1.5, big ? .52 : .38) };
    near = waveArm(t, -1, big ? 1.2 : .8, big ? 17 : 11); far = big ? waveArm(t + .12, 1, 1, 17) : (t > T_MUJHE ? { e: [-20, 60], h: [30, -10], hand: 'point' } : LOW);
    hop = Math.abs(Math.sin(t * (big ? 13 : 8))) * (big ? 36 : 12); tilt = Math.sin(t * 8) * .05; lean = big ? .07 : 0;
  } else if (inL(1, t)) {
    const hit = t > T_PEECHE;   // the grin freezes, then the eyes slide back over the shoulder
    f = { brow: hit ? .9 : .5, browUp: .8, eye: hit ? 1.3 : 1, pupil: hit ? .4 : 1, look: [hit ? -1 : .9, 0], mouth: hit ? 'grit' : 'smile', wide: .36 };
    near = { e: [-112, -10], h: [-150, -170], hand: 'open' }; turn = hit ? -.45 : .5;
  } else if (inL(2, t) || t < L[3][1] - .04) { f = { brow: 1, browUp: 1.2, eye: 1.35, pupil: .35, look: [-1, 0], mouth: 'o', open: .5 }; near = { e: [-80, 40], h: [-110, -60], hand: 'open' }; turn = -.55; hop = Math.sin(t * 40) * 2 }
  if (!f.closed && blink(t, 1.9) && t > 3 && t < 11) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX, floor: KF, face: f, arms: { near, far }, lean, headTilt: tilt, hop, turn });
}
function battPark(t) {
  let f = { brow: -.1, lid: .5, look: [.8, 0], mouth: 'flat' }, near = { e: [30, 120], h: [-40, 120], hand: 'fist' }, far = { e: [-30, 120], h: [30, 100], hand: 'fist' }, tilt = 0, turn = .5, hop = 0;
  if (inL(1, t)) {
    const pt = t > T_PEECHE;
    f = { brow: pt ? -.2 : .1, lid: .52, look: [.85, pt ? -.1 : .2], ...talk('b', t, 1.3, .26) }; tilt = pt ? .09 : -.07;
    if (pt) near = { e: [110, -10], h: [250, -60], hand: 'point' };
  } else if (inL(2, t)) f = { brow: .6, browUp: 1, look: [.8, 0], mouth: 'o', open: .25 };
  if (blink(t, .7) && t > 3 && t < 11) f = { ...f, closed: 'flat' };
  person(BATT, { x: BX, floor: BF, flip: true, face: f, arms: { near, far }, headTilt: tilt, turn, hop });
}
function girlPark(t) {
  const caught = t > T_PEECHE + .5;
  person(GIRL, { x: GX, floor: GF, s: GS, flip: true, face: { brow: .5, browUp: .9, closed: Math.sin(t * 3) > .1 ? 'happy' : undefined, look: [.8, 0], mouth: 'laugh', open: .55, wide: .34, blush: 1 }, arms: { near: waveArm(t, -1, caught ? .6 : 1, 9), far: LOW }, hop: Math.abs(Math.sin(t * 7)) * 14, headTilt: .06 });
}
function papaPark(t, x = PX) {
  let f = { brow: .4, browUp: .8, closed: 'happy', mouth: 'smile', wide: .5 }, near = waveArm(t, -1, .8, 9), far = LOW, hop = 0, tilt = 0, lean = 0;
  if (inL(2, t)) {
    const soft = t > T_CAN && t < T_CAN + .9;
    f = { brow: .6, browUp: soft ? .6 : 1.6, eye: soft ? 1 : 1.35, closed: soft ? 'happy' : undefined, look: [.9, 0], ...talk('p', t, 1.5, soft ? .3 : .5) };
    near = { e: [-110, -30], h: [-120 + Math.sin(t * 14) * 18, -190], hand: 'open' }; far = { e: [120, 20], h: [200, -40], hand: 'open' }; hop = soft ? 0 : Math.abs(Math.sin(t * 12)) * 26; lean = .07;
  } else if (t >= L[3][1] - .04) { f = { brow: .4, browUp: 1, look: [.9, 0], mouth: 'smile', wide: .55 }; near = { e: [110, 80], h: [230, 30], hand: 'open' }; far = REST }
  person(PAPA, { x, floor: PF, face: f, arms: { near, far }, hop, headTilt: tilt, lean });
}
// dashed path of the girl's wave: it sails over Kalu and lands on Papa
function waveArc(t) {
  const u = sm((t - T_PEECHE) / .55); if (u <= 0) return;
  const A = [GX - 110, 840], B = [KX, 270], C = [PX + 40, 580], q = k => [(1 - k) * (1 - k) * A[0] + 2 * (1 - k) * k * B[0] + k * k * C[0], (1 - k) * (1 - k) * A[1] + 2 * (1 - k) * k * B[1] + k * k * C[1]];
  const P = []; for (let i = 0; i <= 40 * u; i++) P.push(q(i / 40));
  c.save(); c.lineCap = 'round'; c.setLineDash([34, 28]); c.lineDashOffset = -t * 220;
  for (const [lw, col] of [[34, '#1E1814'], [18, '#FFD93B']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke() }
  c.restore();
  const e = P[P.length - 1], b = P[Math.max(0, P.length - 3)];
  c.save(); c.translate(e[0], e[1]); c.rotate(Math.atan2(e[1] - b[1], e[0] - b[0])); poly([[-10, -52], [74, 0], [-10, 52]], '#FFD93B', null, 9); c.restore();
  if (u > .55) { const k = back((u - .55) / .45), h = headPos(KX, KF); c.save(); c.translate(h[0] + 10, 480); c.scale(k, k); fillEll(0, 0, 74, 74, '#FFFFFF'); line([[-40, -40], [40, 40]], 26, '#E5243B', false); line([[40, -40], [-40, 40]], 26, '#E5243B', false); c.restore() }
}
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
// the only photo Papa has ever seen of the groom: a few huge pixels
function photoCard(t) {
  const k = back((t - T_CAN) / .26); if (t < T_CAN || t > L[2][2]) return;
  c.save(); c.translate(785, 1265); c.scale(k, k); c.rotate(.07 + Math.sin(t * 5) * .02);
  rrect(-190, -220, 380, 470, 18, '#FFFFFF', null, 8);
  const P = ['bbhhhhbb', 'bhhhhhhb', 'bhsssshb', 'bsesseSb', 'bssssSSb', 'bssmmsSb', 'bbssSSbb', 'bttsSttb', 'tttttttt'], col = { b: '#9FD3EC', h: '#17100C', s: '#8E5A36', S: '#744628', e: '#1E1814', m: '#5A1717', t: '#1F4E8C' };
  P.forEach((row, j) => [...row].forEach((ch, i) => { c.fillStyle = col[ch]; c.fillRect(-160 + i * 40, -190 + j * 40, 41, 41) }));
  txt('ladka.jpg  (2 KB)', 0, 212, 34, '#1E1814', 800);
  c.restore();
}
// ---------- Kalu trapped: close-up with a meter ----------
function trapped(t) {
  burst('#126E82', '#1788A0', t, 1010);
  const sm1 = t >= T_PAPAJI && t < T_ABHI, dying = t >= T_ABHI;
  const z = 1 + lu(3, t) * .16 + (sm1 ? .1 : 0), sh = sm1 ? 0 : Math.sin(t * 38) * 5;
  const f = sm1 ? { brow: .5, browUp: 1.4, closed: 'happy', ...talk('k', t, 1.6, .54) } : { brow: 1, browUp: dying ? .5 : 1.3, eye: dying ? 1 : 1.35, pupil: dying ? .7 : .35, tears: dying ? 1 : 0, look: [dying ? .2 : Math.sin(t * 15), dying ? .5 : 0], ...talk('k', t, 1.5, dying ? .24 : .3) };
  c.save(); c.translate(540 + sh, 1060); c.scale(z, z); bust(KALU, 0, 0, 262, f);
  for (let i = 0; i < 6; i++) { const p = (t * 1.2 + i / 6) % 1, sx = i % 2 ? 1 : -1; const x = sx * (260 + (i % 3) * 30), y = -220 + p * 380; poly([[x, y - 30], ['q', x + 30, y + 14, x, y + 20], ['q', x - 30, y + 14, x, y - 30]], '#BDE8FF', null, 5) }
  c.restore();
  const v = clamp((t - L[3][1]) / (T_ABHI - L[3][1]));
  c.save(); c.translate(140, 450); rrect(0, 0, 800, 92, 46, '#FFFFFF', null, 8); const fw = 776 * (.12 + v * .88); rrect(12, 12, fw, 68, 34, v > .8 ? '#E5243B' : v > .5 ? '#F7941D' : '#F6C21C', null, 0); txt('AWKWARD METER', 400, 48, 46, '#1E1814'); c.restore();
}
// ---------- time card ----------
function card(t) {
  burst('#F2A81D', '#FFC847', t, 960);
  const u = t - T_CARD, n = Math.min(3, 1 + Math.floor(u / .26)), k = back(u / .22);
  c.save(); c.translate(540, 940); c.scale(k * (1 + u * .1), k * (1 + u * .1)); c.rotate(-.04);
  rrect(-340, -360, 680, 720, 40, '#FFFFFF', null, 12); rrect(-340, -360, 680, 170, 40, '#E5243B', null, 12);
  for (const x of [-180, 180]) rrect(x - 24, -420, 48, 120, 24, '#3A3F46', null, 8);
  txt(String(n), 0, 20, 330, '#1E1814'); txt('DIN BAAD', 0, 270, 96, '#E5243B');
  const flip = (u % .26) / .26; if (n < 3 && flip < .6) { c.globalAlpha = 1 - flip / .6; c.save(); c.translate(flip * 500, -flip * 380); c.rotate(flip); rrect(-300, -170, 600, 480, 26, '#FFF8E4', null, 8); c.restore() }
  c.restore();
}
// ---------- characters, wedding ----------
const WPX = 40, WGX = 330, WKX = 640, WBX = 990, WF = 1560;
function kaluWed(t) {
  let f = { brow: .6, browUp: .6, look: [-.8, 0], mouth: 'grit', wide: .36 }, near = REST, far = LOW, tilt = 0, hop = 0, turn = -.35, flip = false;
  if (t >= T_PAN && inL(4, t)) { f = { brow: 1, browUp: 1.3, eye: 1.4, pupil: .3, look: [-1, 0], mouth: 'o', open: .45 }; hop = Math.sin(t * 40) * 2 }
  else if (inL(5, t)) { f = { brow: .7, browUp: .4, lid: .3, look: [.9, 0], mouth: 'smile', wide: .34 }; turn = .35; near = { e: [40, 130], h: [90, 160], hand: 'rest' } }
  else if (inL(6, t, .5) || t < T_REAL) {
    const done = t > L[6][2], awk = t > T_AWK;
    f = { brow: .6, browUp: awk ? 1.1 : .7, lid: awk ? .1 : .3, look: [done ? 0 : .5, 0], ...(done ? { mouth: 'smile', wide: .5 } : talk('k', t, 1.2, awk ? .4 : .28)) };
    turn = .15; tilt = awk ? .1 : -.04; near = awk ? { e: [-90, 80], h: [-90, -10], hand: 'open' } : REST;
  } else if (t < T_BACK) { f = { brow: .9, browUp: 1.2, eye: 1.4, pupil: .3, look: [1, 0], mouth: 'o', open: .4 }; turn = .6 }
  else { f = { brow: .4, browUp: 1.2, closed: Math.sin(t * 5) > -.3 ? 'happy' : undefined, look: [.9, 0], mouth: 'laugh', open: .6, wide: .5 }; turn = .35; near = waveArm(t, -1, 1.1, 14); tilt = .1; hop = Math.abs(Math.sin(t * 8)) * 18 }
  person(KALU, { x: WKX, floor: WF, flip, face: f, arms: { near, far }, headTilt: tilt, hop, turn, pagdi: '#E5243B', sehra: true, sway: t * 5, topCol: '#F6E7C1', pant: '#B3261E' });
  const hx = WKX, hy = WF - 545;   // marigold garland
  for (let i = 0; i <= 14; i++) { const q = i / 14, x = hx - 80 + q * 165, y = hy - hop * S + Math.sin(q * Math.PI) * 190; fillEll(x, y, 24, 24, i % 2 ? '#F7941D' : '#FFCB2E'); fillEll(x, y, 9, 9, i % 2 ? '#FFCB2E' : '#E5484D') }
}
function brideWed(t) {
  const stunned = t >= T_REAL + .2;
  const hb = headPos(WGX, WF); c.save(); c.translate(hb[0] + 5, hb[1]); poly([[-150, 210], ['q', -170, -170, 6, -168], ['q', 180, -166, 162, 210], [90, 250], [-80, 250]], '#E5243B', null, 7); line([[-138, 196], [-80, 232], [88, 232], [150, 196]], 9, '#F6C21C'); c.restore();
  person(GIRL, { x: WGX, floor: WF, face: stunned ? { brow: 1, browUp: 1.4, eye: 1.4, pupil: .35, look: [1, 0], mouth: 'o', open: .4, blush: 1 } : { brow: .4, closed: 'happy', mouth: 'smile', wide: .4, blush: 1 }, arms: { near: { e: [40, 110], h: [120, 100], hand: 'rest' }, far: LOW }, topCol: '#C8102E', pant: '#C8102E', dupatta: true });
  const h = headPos(WGX, WF); c.save(); c.translate(h[0] + 5, h[1]); poly([[-112, -52], ['q', -100, -150, 8, -148], ['q', 120, -146, 128, -44], [100, -78], ['q', 8, -122, -90, -80]], '#E5243B', null, 6); line([[-96, -70], [8, -108], [102, -66]], 7, '#F6C21C'); fillEll(10, -92, 12, 16, '#F6C21C'); c.restore();
}
function papaWed(t) {
  let f = { brow: .4, browUp: .8, closed: 'happy', mouth: 'smile', wide: .5 }, near = { e: [50, 90], h: [130, 40], hand: 'open' }, far = LOW, hop = 0, turn = .5, flip = false, x = WPX;
  if (inL(4, t)) {
    const roar = t > T_PAN;
    f = { brow: .5, browUp: roar ? 1.6 : .8, eye: roar ? 1.3 : 1, closed: roar ? undefined : 'happy', look: [.9, 0], ...talk('p', t, 1.6, roar ? .54 : .34) };
    near = roar ? { e: [100, -40], h: [190 + Math.sin(t * 16) * 20, -160], hand: 'point' } : { e: [60, 60], h: [170, 20], hand: 'open' }; far = roar ? { e: [-100, -30], h: [-140, -170], hand: 'open' } : LOW; hop = roar ? Math.abs(Math.sin(t * 13)) * 22 : 0;
  } else if (inL(5, t)) f = { brow: .4, closed: 'happy', mouth: 'smile', wide: .5 };
  if (t >= T_WHO && t < T_BACK) { f = { brow: -.9, browUp: 1, eye: 1.3, pupil: .5, look: [1, 0], mouth: 'talk', open: .25 + Math.abs(Math.sin(t * 17)) * .65, wide: .46 }; near = { e: [110, -20], h: [230, -70], hand: 'point' }; hop = Math.abs(Math.sin(t * 15)) * 14 }
  person(PAPA, { x, floor: WF, flip, face: f, arms: { near, far }, hop, turn, pagdi: '#E8467C' });
}
function battWed(t) {
  let f = { brow: .8, browUp: .8, look: [.9, 0], mouth: 'grit', wide: .34 }, near = LOW, far = LOW, lean = 0, hop = 0, tilt = 0;
  if (inL(5, t)) {
    const u = lu(5, t), hiss = u > .3 && u < .55;
    f = { brow: hiss ? -.6 : -1, browUp: hiss ? .2 : 1, eye: hiss ? 1 : 1.35, lid: hiss ? .35 : 0, pupil: .45, look: [.9, 0], ...talk('b', t, 1.6, hiss ? .26 : .52) };
    near = hiss ? { e: [-30, 40], h: [60, -80], hand: 'open' } : { e: [90, 10], h: [210, -50], hand: 'open' }; far = hiss ? LOW : { e: [-90, -30], h: [-130, -150], hand: 'open' };
    lean = .12; hop = hiss ? 0 : Math.abs(Math.sin(t * 17)) * 18; tilt = Math.sin(t * 19) * .05;
  } else if (inL(6, t, 1)) f = { brow: .9, browUp: 1.2, eye: 1.2, tears: 1, look: [.9, 0], mouth: 'sad' };
  person(BATT, { x: WBX, floor: WF + 20, flip: true, face: f, arms: { near, far }, lean, hop, headTilt: tilt, topCol: '#1F9D72' });
}
// the real groom walks in with his luggage, waving
function suitcase(x, y) {
  line([[x - 40, y - 190], [x - 40, y - 270], [x + 40, y - 270], [x + 40, y - 190]], 16, '#3A3F46', false);
  rrect(x - 115, y - 200, 230, 200, 28, '#2FA3A0', null, 8); for (const dx of [-60, 60]) line([[x + dx, y - 190], [x + dx, y - 10]], 9, '#1F7A78', false);
  rrect(x - 100, y - 140, 200, 70, 10, '#FFFFFF', null, 6); txt('CANADA ✈', x, y - 104, 34, '#D7261E');
  for (const dx of [-80, 80]) fillEll(x + dx, y + 8, 20, 20, '#1E1814');
}
const RX = 1010;
function realGroom(t) {
  if (t < T_REAL) return;
  const u = back((t - T_REAL) / .3), x = RX + (1 - u) * 520, frozen = t > T_BACK + .35;
  person(REAL, { x, floor: WF + 40, flip: true, face: frozen ? { brow: .9, browUp: .6, eye: 1.35, pupil: .3, look: [.9, 0], mouth: 'flat' } : { brow: .5, browUp: 1, closed: t < T_WHO ? 'happy' : undefined, look: [.9, 0], mouth: 'smile', wide: .52 }, arms: { near: frozen ? { e: [-112, -10], h: [-150, -170], hand: 'open' } : waveArm(t, -1, 1, 12), far: LOW } });
  suitcase(x - 205, WF + 55);
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
let SHOTS = [];
function buildShots() {
  const kh = headPos(KX, KF)[1], bh = headPos(BX, BF)[1], ph = headPos(PX, PF)[1], gh = headPos(GX, GF, GS)[1], wh = headPos(WKX, WF)[1];
  SHOTS = [
    [0, 1.62, KX - 5, kh + 120, -.04, .1],
    [wt(0, /^Usne/, .35) - .08, 1.75, KX + 10, kh + 80, .05, .12],
    [T_MUJHE, 2.2, GX - 40, gh + 50, -.05, .14],
    [T_HI, 1.5, KX - 20, kh + 70, -.06, .16],
    [L[1][1] - .04, 2.1, BX - 20, bh + 60, .04, .1],
    [T_PEECHE, .66, 650, 880, 0, .05],
    [L[2][1] - .04, 2.0, PX + 10, ph + 70, -.06, .14],
    [T_CAN, 1.35, 120, ph + 90, .03, .08],
    [T_WED, .9, 505, 1010, -.02, .08],
    [T_PAN, 1.85, WPX + 40, wh + 60, .07, .16],
    [L[5][1] - .04, 1.62, (WKX + WBX) / 2 - 10, wh + 90, -.05, .12],
    [L[6][1] - .14, 1.8, WKX + 10, wh + 70, 0, .22],
    [T_AWK, 2.45, WKX + 15, wh + 30, .03, .1],
    [T_REAL, 1.4, RX - 130, wh + 235, -.05, .05],
    [T_WHO, 2.2, WPX + 40, wh + 40, .05, .1],
    [T_BACK, 1.24, (WKX + RX) / 2 - 45, wh + 215, 0, .1]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .4, 9); shake(T_HI, .6, 13); shake(L[2][1], .6, 13); shake(T_PAN, .7, 15); shake(L[5][1], .8, 10); shake(T_REAL, .4, 14); shake(T_WHO, .5, 10);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 8, cy: s[3] + sy + Math.cos(t * .7) * 6, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t), wed = t >= T_WED; c.fillStyle = wed ? '#7E1236' : '#6EC6F0'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    if (!wed) {
      world(t);
      shadowBlob(PX, PF + 6, 125, 20, .22); papaPark(t);
      shadowBlob(GX, GF + 6, 110, 18, .22); girlPark(t);
      shadowBlob(KX, KF + 8, 130, 22, .25); kaluPark(t);
      shadowBlob(BX, BF + 8, 130, 22, .25); battPark(t);
      if (t < L[1][1]) { hearts(t, KX, 700, 6); if (t > T_MUJHE && t < T_HI) hearts(t + .4, GX, 760, 8) }
      if (inL(1, t)) waveArc(t);
    } else {
      mandap(t);
      papaWed(t); brideWed(t); kaluWed(t);
      if (t < T_REAL) battWed(t); else realGroom(t);
      havan(t, 330, 1640);
    }
    c.restore();
  }
  if (wed) petals(t);
  if (t < wt(0, /^Usne/, .35) - .08) {   // inset: who he thinks is waving at him
    const k = back((t + .12) / .3); c.save(); c.translate(850, 600); c.scale(k, k);
    c.save(); c.beginPath(); c.arc(0, 0, 190, 0, 7); c.clip(); c.fillStyle = '#FFD6E4'; c.fillRect(-200, -200, 400, 400);
    bust(GIRL, -20, 20, 105, { brow: .5, browUp: .9, closed: Math.sin(t * 7) > .5 ? 'happy' : undefined, look: [-.7, .2], mouth: 'laugh', open: .5, wide: .36, blush: 1 });
    c.save(); c.translate(128, 20); c.rotate(Math.sin(t * 12) * .35); rrect(-22, -10, 44, 190, 20, GIRL.skin, null, 6); fillEll(0, -22, 40, 46, GIRL.skin); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.beginPath(); c.ellipse(0, -22, 40, 46, 0, 0, 7); c.stroke(); c.restore();
    c.restore(); c.lineWidth = 16; c.strokeStyle = '#FFFFFF'; c.beginPath(); c.arc(0, 0, 190, 0, 7); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.beginPath(); c.arc(0, 0, 200, 0, 7); c.stroke();
    c.restore(); hearts(t, 850, 520, 4);
  }
  if (!wed) photoCard(t);
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= T_CARD && t < T_WED) card(t);
  else if (t >= L[3][1] - .04 && t < T_CARD) trapped(t);
  else scene(t);
  c.restore();
  for (const tp of [T_HI, L[2][1] - .04, T_WED, T_REAL]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab galti se ', '#111'], ['KISI AUR', '#D7261E'], [' ke', '#111']], [['WAVE ka jawab de do', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -92, 880, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < E) captions(groups, t, KEYS, 1600);
}
export const cues = [];
