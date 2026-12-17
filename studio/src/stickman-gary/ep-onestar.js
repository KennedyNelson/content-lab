// 2026-12-17 Kalu reel "One star" (lane c: invented world, ironic ending). Flat 2D bright cartoon (toon + kp).
// World rule: before a rishta, the groom's star reviews are read out. Review-app cards are the motion graphics.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(ek|star|fake|owner|return|policy|mummy|aapne|jhooth|photo|ban|teesre|rishta|pakka)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_WHO, T_ENEMY, T_NINE, T_RET, T_YE, T_PHOTO, T_BAN, T_THIRD, T_PAKKA, T_AAJ, E;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_WHO = wt(0, /^Is$/i, .35) - .1; T_ENEMY = wt(1, /^Kisi/i, .5) - .1; T_NINE = wt(2, /Nau/i, .3); T_RET = wt(2, /^RETURN/i, .6); T_YE = wt(3, /^Ye$/i, .4) - .1;
  T_PHOTO = wt(4, /^sote/i, .65) - .1; T_BAN = wt(5, /^BAN/i, .5) - .05; T_THIRD = wt(5, /^Teesre/i, .7) - .08; T_PAKKA = wt(6, /^RISHTA/i, .25) - .08; T_AAJ = wt(6, /^Aaj/i, .55) - .1; E = L[6][2]; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .12) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const talk = (k, t, g = 1.6, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .08, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#6B3F22', hair: 'kaluBun', band: '#2E9E78', hairCol: '#14100D', top: 'shirt', topCol: '#F2B01E', pant: '#F4EBD6', shoe: '#8A4A2E', stubble: true };
const PAPA = { skin: '#A86B43', hair: 'kaluSq', hairCol: '#8F8A88', mustache: '#5E5654', specs: true, top: 'shirt', topCol: '#8E2F45', pant: '#3F4A66', shoe: '#3A2A20' };
const MUM = { skin: '#8A5530', hair: 'dadi', hairCol: '#1C1210', bindi: true, top: 'tee', topCol: '#13857C', pant: '#E5484D', shoe: '#C9A86A' };
const GIRL = { skin: '#C98A5E', hair: 'mane', hairCol: '#1C1210', hairHi: '#E86AA0', bindi: true, top: 'tee', topCol: '#E86AA0', pant: '#F4F1E8', shoe: '#8E4FC0' };
const S = .84, F = 1560, PX = 170, KX = 525, MX = 870, GX = 1250;
const KH = F - 245 * S - 675 * S, GH = F - 245 * S - 470 * S;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
const person = (look, o) => kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, y: F - 245 * S, ...o });
// ---------- rishta drawing room ----------
function room(t) {
  const g = c.createLinearGradient(0, -200, 0, 1420); g.addColorStop(0, '#F08A4B'); g.addColorStop(1, '#FFD08A'); c.fillStyle = g; c.fillRect(-1200, -900, 4200, 2500);
  for (let x = -1150; x < 3000; x += 190) for (let y = -760; y < 1350; y += 190) fillEll(x + ((y / 190) % 2 ? 95 : 0), y, 13, 13, 'rgba(255,255,255,.22)');
  // marigold toran swaying
  for (let x = -1100; x < 2900; x += 260) { const sw = Math.sin(t * 2 + x) * 6; line([[x, 300], ['q', x + 130, 420, x + 260, 300]], 7, '#2E7D4F'); for (let i = 0; i <= 5; i++) { const u = i / 5, px = x + u * 260, py = 300 + Math.sin(u * Math.PI) * 60; fillEll(px + sw * .5, py + 14, 25, 25, i % 2 ? '#FF8A1F' : '#FFD02B') } poly([[x - 16 + sw, 312], [x + 16 + sw, 312], [x + sw, 372]], '#2E9E78', null, 4) }
  // window + framed photo
  rrect(-70, 520, 330, 360, 18, '#8FD3F4', null, 9); line([[95, 520], [95, 880]], 9); line([[-70, 700], [260, 700]], 9); fillEll(190, 600, 40, 40, '#FFF6C0');
  rrect(560, 500, 300, 230, 12, '#7A4A36', null, 8); rrect(584, 524, 252, 182, 6, '#FFF3DC', null, 4); fillEll(710, 590, 40, 46, '#C98A5E'); rrect(662, 630, 96, 76, 26, '#8E2F45', null, 4);
  // floor + rug
  c.fillStyle = '#A9573F'; c.fillRect(-1200, 1420, 4200, 1600); line([[-1200, 1420], [3000, 1420]], 9, '#6E3527', false);
  for (let y = 1580; y < 2500; y += 180) line([[-1200, y], [3000, y]], 4, '#8C4530', false);
  fillEll(680, 1650, 800, 150, '#13857C'); fillEll(680, 1650, 690, 118, '#FFD02B'); fillEll(680, 1650, 520, 82, '#C8434E');
  // sofa for the girl
  rrect(GX - 200, 1040, 400, 330, 70, '#7B4FB0', null, 9); rrect(GX - 225, 1350, 450, 140, 46, '#643B96', null, 9); rrect(GX - 240, 1230, 90, 255, 42, '#8F62C4', null, 8); rrect(GX + 150, 1230, 90, 255, 42, '#8F62C4', null, 8);
}
function table() {   // sweets table in front
  rrect(330, 1500, 380, 40, 16, '#7A4A36', null, 7); rrect(370, 1540, 34, 120, 8, '#63392A', null, 5); rrect(636, 1540, 34, 120, 8, '#63392A', null, 5);
  fillEll(520, 1490, 130, 26, '#D7DCE4'); for (const [x, y] of [[460, 1470], [520, 1462], [580, 1470], [492, 1440], [550, 1440]]) { fillEll(x, y, 30, 26, '#1E1814'); fillEll(x, y, 25, 21, '#F59A23') }
}
// ---------- characters ----------
function phone(x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rrect(-34, -58, 68, 116, 14, '#1E1814', null, 0); rrect(-27, -50, 54, 98, 8, '#9FE3FF', null, 0); txt('★', 0, 0, 40, '#F5A50A'); c.restore() }
function papa(t) {
  let f = { brow: .1, browUp: .4, lid: .2, look: [.8, 0], mouth: 'flat' }, near = { e: [70, 110], h: [150, 30], hand: 'fist' }, far = LOW, tilt = 0, dx = 0, hop = 0, ph = true;
  if (inL(0, t)) { const who = t > T_WHO; f = { brow: who ? -.6 : .8, browUp: 1.8, eye: 1.45, pupil: .35, look: who ? [.9, 0] : [.2, .8], ...talk('p', t, 1.9, .56) }; dx = t < .8 ? Math.sin(t * 50) * 8 : 0; tilt = Math.sin(t * 12) * .05; if (who) far = { e: [-110, -20], h: [-140, -170], hand: 'open' } }
  else if (inL(1, t)) f = { brow: -.6, browUp: .7, lid: .4, look: [.9, 0], mouth: 'flat' };
  else if (inL(2, t)) { const r = t > T_RET; f = { brow: r ? .9 : .4, browUp: r ? 1.6 : 1, ...(r ? { eye: 1.3, pupil: .4 } : { lid: .3 }), look: [.3, .7], ...talk('p', t, 1.7, r ? .5 : .28) }; tilt = r ? -.08 : .05; if (t > T_NINE) far = { e: [-60, 70], h: [10, -20], hand: 'point' } }
  else if (t >= L[6][1]) { f = { brow: .6, browUp: 1.7, eye: 1.4, pupil: .25, look: [.9, 0], mouth: 'o', open: .8 }; ph = false; near = REST }
  else if (t >= L[3][1]) f = { brow: -.3, browUp: .6, lid: .45, look: [.9, 0], mouth: 'flat' };
  if (!f.closed && blink(t, .5) && t > 3) f = { ...f, closed: 'flat' };
  person(PAPA, { x: PX + dx, face: f, arms: { near, far }, headTilt: tilt, hop });
  if (ph) phone(PX + 92 * S + dx, F - 245 * S - 475 * S - hop * S + 6, .12);
}
function kalu(t) {
  let f = { brow: .5, browUp: .9, look: [.8, 0], mouth: 'smile', wide: .34 }, near = LOW, far = LOW, tilt = 0, hop = 0, dx = 0, flip = true, turn = .45, sweat = false;
  if (inL(0, t)) f = { brow: .8, browUp: 1.5, eye: 1.4, pupil: .3, look: [.9, 0], mouth: 'o', open: .5 };
  else if (inL(1, t)) { const en = t > T_ENEMY; f = { brow: .9, browUp: 1.6, eye: 1.4, pupil: .35, look: en ? [-.6, -.2] : [.9, 0], ...talk('k', t, 1.9, en ? .3 : .55) }; near = en ? { e: [100, 60], h: [60, -40], hand: 'open' } : { e: [110, 10], h: [200, -90], hand: 'open' }; far = en ? LOW : { e: [-135, -5], h: [-200, -110], hand: 'open' }; dx = Math.sin(t * 30) * 5; hop = en ? 0 : Math.abs(Math.sin(t * 13)) * 22; sweat = true }
  else if (inL(2, t)) { const r = t > T_RET; f = { brow: .8, browUp: r ? 1.7 : .8, eye: r ? 1.45 : 1.15, pupil: r ? .22 : .7, look: [.9, 0], mouth: r ? 'o' : 'grit', open: .6, wide: .36 }; sweat = true }
  else if (inL(3, t, .15)) { const ye = t > T_YE; flip = !ye; f = ye ? { brow: .9, browUp: 1.8, eye: 1.45, pupil: .3, look: [.9, 0], tears: true, ...talk('k', t, 1.9, .55) } : { brow: .9, browUp: .9, lid: .2, look: [.6, 0], ...talk('k', t, 1.4, .22) }; if (ye) { near = { e: [110, 0], h: [210, -70], hand: 'point' }; hop = Math.abs(Math.sin(t * 14)) * 24 } }
  else if (inL(4, t)) { flip = false; f = { brow: .9, browUp: 1.3, eye: 1.3, pupil: .4, look: [.9, 0], tears: t > T_PHOTO, mouth: 'grit', wide: .42 } }
  else if (inL(5, t)) { const b = t > T_BAN; flip = false; turn = -.5; f = b ? { brow: .8, browUp: 1.8, eye: 1.45, pupil: .2, look: [.9, 0], mouth: 'o', open: t > T_THIRD ? .9 : .5 } : { brow: .2, browUp: .9, eye: 1.15, pupil: 1.1, look: [.9, 0], mouth: 'smile', wide: .5 }; if (!b) f.blush = true; sweat = b }
  else if (t >= L[6][1] - .1) { const tag = t > T_PAKKA + .35; turn = .1; flip = false; f = { brow: .9, browUp: 1.8, eye: 1.45, pupil: tag ? .2 : .35, look: tag ? [0, t > E ? 0 : .7] : [.9, 0], mouth: t > E ? 'sad' : 'o', open: .8, tears: true, wide: .5 }; sweat = true; dx = t < E ? Math.sin(t * 40) * 5 : 0 }
  if (!f.closed && blink(t, 1.7) && t > 3 && t < E) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX + dx, flip, face: f, arms: { near, far }, hop, headTilt: tilt, turn });
  if (sweat) for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1, x = KX + [-135, 135, -100][i], y = KH - 90 + p * 170; poly([[x, y - 26], ['q', x + 20, y + 8, x, y + 14], ['q', x - 20, y + 8, x, y - 26]], '#BDE8FF', null, 5) }
  if (t > T_PAKKA + .35) {   // ribbon + parcel tag
    const u = t - T_PAKKA - .35, k = back(u / .22), sw = Math.sin(t * 5) * .09 * Math.max(.35, 1 - u / 3);
    line([[KX - 100, F - 560], ['q', KX, F - 470, KX + 100, F - 560]], 22, '#D7261E');
    c.save(); c.translate(KX, F - 515); c.rotate(sw); c.scale(k, k); line([[0, 0], [0, 45]], 6); rrect(-150, 40, 300, 140, 18, '#FFF3DC', null, 7); fillEll(0, 58, 9, 9, '#6E3527'); txt('SOLD', 0, 94, 58, '#D7261E'); txt('NO RETURNS', 0, 146, 34, '#1E1814'); c.restore();
  }
}
function mum(t) {
  let f = { brow: 0, browUp: .2, lid: .35, look: [.8, 0], mouth: 'smirk', wide: .42 }, near = LOW, far = LOW, tilt = 0, hop = 0, dx = 0, turn = .45;
  if (inL(0, t)) f = { brow: .2, browUp: .6, lid: .45, look: [.3, .8], mouth: 'smirk', wide: .4 };
  else if (inL(1, t)) f = { brow: .1, browUp: .5, lid: .5, look: [.9, -.6], mouth: 'smile', wide: .45 };
  else if (inL(3, t)) f = { brow: .1, browUp: .8, look: [.9, 0], mouth: 'smile', wide: .5 };
  else if (inL(4, t)) { const ph = t > T_PHOTO; f = { brow: .5, browUp: 1.5, ...(ph ? { closed: 'happy' } : { eye: 1.3, pupil: .5, look: [.9, 0] }), ...talk('m', t, 1.9, .54) }; near = { e: [90, 70], h: [150, -60], hand: 'open' }; far = ph ? { e: [-30, 100], h: [20, -20], hand: 'point' } : { e: [-70, 80], h: [30, -10], hand: 'open' }; tilt = Math.sin(t * 8) * .08; hop = ph ? Math.abs(Math.sin(t * 11)) * 18 : 0 }
  else if (inL(5, t)) { f = t > T_BAN ? { brow: .4, browUp: 1.4, eye: 1.3, pupil: .5, look: [-.9, 0], mouth: 'o', open: .5 } : { brow: .1, browUp: .6, look: [-.9, 0], mouth: 'smile', wide: .4 }; turn = -.45 }
  else if (t >= L[6][1] - .1) { f = { brow: .6, browUp: 1.8, closed: 'happy', ...(t < E ? talk('m', t, 2, .68) : { mouth: 'laugh', open: .8, wide: .5 }) }; near = { e: [120, 10], h: [200, -90], hand: 'open' }; far = { e: [-135, -5], h: [-215, -120], hand: 'open' }; hop = Math.abs(Math.sin(t * 12)) * (t < E ? 55 : 30); tilt = Math.sin(t * 10) * .07 }
  if (!f.closed && blink(t, 2.3) && t > 3) f = { ...f, closed: 'flat' };
  person(MUM, { x: MX + dx, flip: true, face: f, arms: { near, far }, headTilt: tilt, hop, turn });
}
function girl(t) {
  let f = { brow: 0, browUp: .3, lid: .35, look: [.8, 0], mouth: 'smile', wide: .34 }, near = { e: [60, 110], h: [100, 150], hand: 'rest' }, far = LOW, tilt = 0;
  if (inL(5, t, .3)) { const b = t > T_BAN, th = t > T_THIRD; f = { brow: th ? -.2 : .5, browUp: b ? 1 : .7, ...(b ? { lid: th ? .5 : .2, look: [.9, 0] } : { closed: 'happy' }), ...talk('s', t, 1.6, th ? .26 : .38) }; tilt = b ? (th ? .14 : -.07) : .1; if (b && !th) { near = { e: [50, 80], h: [10, -40], hand: 'open' } } }
  else if (t > L[6][1]) f = { brow: .1, browUp: .7, lid: .45, look: [.9, 0], mouth: 'smirk', wide: .5 };
  if (!f.closed && blink(t, 1.1)) f = { ...f, closed: 'flat' };
  kpSeated({ ...GIRL, s: S, x: GX, y: F - 245 * S, stand: 0, flip: true, turn: .45, face: f, arms: { near, far }, headTilt: tilt });
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
let SHOTS = [];
function buildShots() {
  SHOTS = [
    [0, 2.12, PX, KH + 30, -.05, .1],
    [T_WHO, 1.45, 345, KH + 140, .03, .08],
    [L[1][1] - .04, 2.28, KX - 10, KH + 60, .06, .1],
    [T_ENEMY, 1.38, 710, KH + 200, -.03, .09],
    [L[2][1] - .04, 1.45, 345, KH - 260, -.02, .07],
    [T_RET + 1.0, 2.3, KX - 10, KH + 30, .07, .16],
    [L[3][1] - .04, 2.3, KX - 10, KH + 60, -.06, .12],
    [T_YE, 1.45, 700, KH + 180, .04, .1],
    [L[4][1] - .05, 2.3, MX - 5, KH + 60, -.04, .12],
    [T_PHOTO, 1.35, MX - 120, KH - 250, .02, .06],
    [L[5][1] - .06, 2.0, GX - 20, GH + 30, .03, .08],
    [T_BAN, 1.55, GX - 20, GH + 110, -.05, .08],
    [T_THIRD, 2.5, GX - 15, GH + 20, .05, .14],
    [L[5][2] - .15, 2.2, KX + 10, KH + 40, -.07, .1],
    [L[6][1] - .04, 2.28, MX - 5, KH + 40, .06, .14],
    [T_PAKKA + .35, 1.1, 522, KH + 260, -.02, .07],
    [E + .05, 2.2, KX, KH + 110, .03, .12]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .5, 14); shake(T_ENEMY, .3, 8); shake(T_RET, .7, 14); shake(T_YE, .7, 18); shake(T_BAN, .7, 20); shake(T_PAKKA, .8, 22);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 130 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#F08A4B'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); shadowBlob(PX, F + 8, 130, 22, .25); shadowBlob(MX, F + 8, 130, 22, .25); girl(t); papa(t); mum(t); shadowBlob(KX, F + 8, 130, 22, .25); kalu(t); table();
    c.restore();
  }
}
// ---------- review-app graphics (screen space) ----------
const stars = (x, y, n, size) => { for (let i = 0; i < 5; i++) txt('★', x + (i - 2) * size * 1.02, y, size, i < n ? '#F5A50A' : '#C9C3B8') };
function card(x, y, w, h, k, rot) { c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-w / 2 + 14, -h / 2 + 14, w, h, 34, '#1B1E2E', null, 0); rrect(-w / 2, -h / 2, w, h, 34, '#FFF8EA', null, 7) }
function graphics(t) {
  if (t < L[0][2] + .02) {   // rating badge, readable on mute from frame 0
    c.save(); const k = 1 + Math.sin(t * 7) * .025; card(540, 452, 640, 160, k, -.025); txt('LADKA: KALU', 0, -40, 44, '#1B1E2E'); stars(-70, 32, 1, 66); txt('1.0', 225, 34, 66, '#D7261E'); c.restore();
  }
  if (t >= L[2][1] + .1 && t < T_RET + 1.0) {
    const u = t - L[2][1] - .1; c.save(); card(540, 690, 920, 500, back(u / .22) * (1 + u * .012), -.015);
    fillEll(-370, -165, 52, 52, '#13857C'); txt('?', -370, -162, 58, '#FFF8EA'); txt('VERIFIED OWNER', -290, -190, 44, '#1B1E2E', 900, 'left'); txt('1 review · 26 saal purana', -290, -138, 32, '#6E6A63', 800, 'left');
    stars(-260, -55, 1, 70);
    if (t > T_NINE - .05) txt('"Nau mahine pet mein rakha...', 0, 55, 52, '#1B1E2E');
    if (t > T_RET - .05) { const z = back((t - T_RET + .05) / .2); c.save(); c.translate(0, 160); c.scale(z, z); rrect(-420, -52, 840, 104, 20, '#D7261E', null, 6); txt('RETURN POLICY HI NAHI THI!"', 0, 3, 48, '#FFFFFF'); c.restore() }
    c.restore();
  }
  if (t >= T_PHOTO && t < L[5][1] - .06) {   // the uploaded photo
    const u = t - T_PHOTO; c.save(); card(540, 640, 560, 540, back(u / .22), .05);
    rrect(-240, -230, 480, 390, 16, '#9CC9F0', null, 6); c.save(); c.beginPath(); c.rect(-240, -230, 480, 390); c.clip(); rrect(-210, 20, 420, 170, 50, '#FFFFFF', null, 6); c.translate(0, -10); c.rotate(-.22); kpHead({ r: 128, ...KALU, turn: 0, face: { closed: 'flat', brow: .3, mouth: 'o', open: .9 } }); c.restore();
    const d = (t * .9) % 1; poly([[40, 60 + d * 40], ['q', 62, 96 + d * 40, 40, 104 + d * 40], ['q', 18, 96 + d * 40, 40, 60 + d * 40]], '#BDE8FF', null, 4);
    txt('Zzz', 150, -170 - Math.sin(t * 4) * 12, 60, '#1B1E2E'); txt('1 PHOTO · by owner', 0, 215, 42, '#1B1E2E'); c.restore();
  }
  if (t >= T_BAN && t < L[5][2] - .15) {
    const u = t - T_BAN, k = back(u / .18); c.save(); c.translate(540, 520); c.rotate(-.1); c.scale(k, k); rrect(-390, -105, 780, 210, 26, '#D7261E', null, 9); rrect(-368, -84, 736, 168, 18, '#D7261E', null, 0); txt('ACCOUNT BANNED', 0, -10, 72, '#FFFFFF'); txt(t > T_THIRD ? 'REASON: PATI No. 3' : 'RATING: N/A', 0, 56, 36, '#FFE3A0'); c.restore();
  }
  if (t > T_AAJ && t < L[6][2] + .0) { const u = t - T_AAJ, k = back(u / .2); c.save(); c.translate(540, 442); c.rotate(.05); c.scale(k, k); rrect(-350, -70, 700, 140, 24, '#13857C', null, 8); txt('RISHTA PAKKA ✔', 0, 4, 68, '#FFFFFF'); c.restore() }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t); graphics(t);
  c.restore();
  for (const tp of [T_RET, T_YE, T_BAN, T_PAKKA]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jis duniya mein ', '#111'], ['RISHTE', '#D7261E'], [' se pehle', '#111']], [['ladke ke ', '#111'], ['REVIEWS', '#D7261E'], [' padhe jaate hain', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 50px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-470, -90, 940, 180, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -34 + li * 70); x += ws[i] }) });
  c.restore();
  if (t < E + .1) captions(groups, t, KEYS, 1665);
}
export const cues = [];
