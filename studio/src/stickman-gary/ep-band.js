// 2026-12-13 Kalu reel "Band" (spicy lane, dark premise). Flat 2D bright cartoon (toon + kp).
// The family group gets Kalu's 2:14 AM fitness-band "workout"; the next notification is much worse.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated, kpHead } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [], SHOTS = [], E, T_HR, T_HAATH, T_DAAHINA, T_GYM, T_PING, T_PRIYA, T_BATT, T_PEHLI, T_CHASE;
const KEYS = /^(do|sattar|push|kasrat|daahina|gym|priya|battery|pehli)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  E = L[6][2]; T_HR = wt(0, /^Heart/, .55) - .08; T_HAATH = wt(2, /^Ghadi/, .2) - .08; T_DAAHINA = wt(2, /^DAAHINA/, .65) - .1; T_GYM = wt(3, /^GYM/, .6) - .1;
  T_PING = L[3][2] - .06; T_PRIYA = wt(4, /^Priya/, .3) - .1; T_BATT = wt(4, /^BATTERY/, .65) - .1; T_PEHLI = wt(6, /^PEHLI/, .45) - .1; T_CHASE = E + .22; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const INK = '#1E1814';
const KALU = { skin: '#6B3F22', hair: 'curly', hairCol: '#14100D', top: 'tee', topCol: '#E8553E', pant: '#27364F', shoe: '#F4F1E8', stubble: true, shorts: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'tee', topCol: '#38A7C9', pant: '#3A2F4A', shoe: '#F2C14E' };
const PAPA = { skin: '#B97B52', hair: 'kaluSq', hairCol: '#B9B4AE', browCol: '#6E6963', mustache: '#D8D3CC', specs: true, top: 'shirt', topCol: '#F6EFDD', pant: '#6E5A8A', shoe: '#8A4B2A' };
const S = .84, PX = 130, KX = 570, BX = 1010, F = 1560;
const HY = F - 920 * S;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
function person(look, o) { const s = o.s || S; kpSeated({ ...look, s, stand: 1, straight: true, turn: .5, ...o, y: o.floor - 245 * s }) }
// world position of a hand, for props held or worn
const handAt = (x, floor, flip, arm, hop = 0, near = true) => { const sh = near ? [-70, -300] : [78, -312], k = flip ? -1 : 1; return [x + k * S * (sh[0] + arm.h[0]), floor - 245 * S + S * (sh[1] + arm.h[1] - 205 - hop)] };
const wristAt = (x, floor, flip, arm, hop = 0) => handAt(x, floor, flip, { h: [lerp(arm.e[0], arm.h[0], .8), lerp(arm.e[1], arm.h[1], .8)] }, hop, true);
function watch(x, y, lit, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rrect(-26, -34, 52, 68, 16, '#15161A', null, 5); rrect(-18, -26, 36, 52, 9, lit ? '#FF3D5A' : '#2A3550', null, 0); if (lit) { heart(0, -2, .28, '#FFFFFF', 0) } c.restore() }
function phone(x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rrect(-58, -104, 116, 208, 20, '#17181C', null, 6); rrect(-46, -88, 92, 176, 8, '#DCF8E8', null, 0); for (let i = 0; i < 3; i++) rrect(-38, -74 + i * 46, 76, 34, 8, '#FFFFFF', null, 3); c.restore() }
function heart(x, y, s, col, lw = 6) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 40); c.bezierCurveTo(-80, -18, -34, -76, 0, -32); c.bezierCurveTo(34, -76, 80, -18, 0, 40); c.fillStyle = col; c.fill(); if (lw) { c.lineWidth = lw / s; c.strokeStyle = INK; c.stroke() } c.restore() }
// ---------- living room, morning ----------
function room(t) {
  const g = c.createLinearGradient(0, -100, 0, 1400); g.addColorStop(0, '#FFC9A0'); g.addColorStop(1, '#FFE6C4'); c.fillStyle = g; c.fillRect(-1600, -900, 4800, 2400);
  for (let x = -1500; x < 3000; x += 190) line([[x, -900], [x, 1330]], 5, '#FFD9B0', false);
  // window
  rrect(640, 300, 520, 500, 20, '#8FD3F4', null, 10); fillEll(1020, 420, 70, 70, '#FFE66B'); for (let i = 0; i < 3; i++) { const x = 700 + ((t * 36 + i * 210) % 420); fillEll(x, 500 + i * 80, 55, 22, '#FFFFFF') } line([[900, 300], [900, 800]], 12, '#B5723F', false); line([[640, 550], [1160, 550]], 12, '#B5723F', false);
  poly([[610, 270], [720, 270], ['q', 700, 600, 640, 830], [590, 830]], '#D9534F', null, 7); poly([[1190, 270], [1080, 270], ['q', 1100, 600, 1160, 830], [1210, 830]], '#D9534F', null, 7);
  // family photo + wall clock showing the morning
  rrect(-220, 420, 330, 250, 16, '#8A5A3A', null, 8); rrect(-195, 445, 280, 200, 6, '#CFE8D8', null, 4); for (const [x, y, r] of [[-130, 540, 40], [-55, 520, 48], [25, 560, 36]]) { fillEll(x, y, r, r, '#B97B52'); fillEll(x, y - r * .7, r * .9, r * .45, '#2A1B14') }
  fillEll(370, 430, 92, 92, INK); fillEll(370, 430, 80, 80, '#FFFFFF'); line([[370, 430], [370, 375]], 9, INK, false); line([[370, 430], [398, 462]], 12, INK, false);
  // ceiling fan
  c.save(); c.translate(420, 170); line([[0, -300], [0, 0]], 16, '#6B5A4A', false); for (let i = 0; i < 3; i++) { const a = t * 9 + i * 2.094; c.save(); c.scale(1, .28); c.rotate(a); rrect(30, -36, 300, 72, 36, '#C9925E', null, 5); c.restore() } fillEll(0, 0, 46, 30, '#8A5A3A'); c.restore();
  // sofa
  rrect(-420, 1010, 1900, 420, 60, '#3E8E7E', null, 8); for (let x = -370; x < 1400; x += 360) rrect(x, 1060, 330, 250, 40, '#4FA895', null, 6);
  rrect(-470, 1180, 180, 320, 60, '#2F7264', null, 8); rrect(1400, 1180, 180, 320, 60, '#2F7264', null, 8);
  c.fillStyle = '#C97B4A'; c.fillRect(-1600, 1440, 4800, 900); line([[-1600, 1440], [3200, 1440]], 6, '#8A4E2E', false);
  for (let x = -1500; x < 3200; x += 240) line([[x, 1440], [x - 220, 2100]], 4, '#A85F36', false);
  fillEll(560, 1640, 760, 110, '#B8404A'); fillEll(560, 1640, 560, 74, '#E2A94B');
}
function chai(x, y, t) { rrect(x - 34, y - 70, 68, 74, 12, '#FFFFFF', null, 6); fillEll(x, y - 66, 26, 9, '#B9773F'); for (let i = 0; i < 2; i++) { const p = (t * .7 + i * .5) % 1; c.save(); c.globalAlpha = 1 - p; line([[x - 8 + i * 16, y - 84 - p * 60], [x + 8 + i * 16, y - 104 - p * 60], [x - 6 + i * 16, y - 126 - p * 60]], 6, '#FFFFFF') ; c.restore() } }
// ---------- characters ----------
function papa(t) {
  let f = { brow: -.7, browUp: 1, eye: 1.25, look: [-.2, .7], mouth: 'flat' }, near = { e: [70, 90], h: [185, 55], hand: 'fist' }, far = LOW, hop = 0, lean = 0, tilt = 0;
  if (inL(0, t, 0)) { const hr = t > T_HR; f = { brow: hr ? -1 : .7, browUp: 1.6, eye: 1.4, pupil: .4, look: hr ? [.9, 0] : [-.1, .7], ...talk('p', t, 1.6, .5) }; hop = Math.abs(Math.sin(t * 14)) * 14; far = { e: [110, -40], h: [200, -110], hand: 'open' }; lean = .05 }
  else if (inL(1, t)) f = { brow: -.8, browUp: .4, lid: .35, look: [.9, 0], mouth: 'flat' };
  else if (inL(2, t)) { const k = t > T_DAAHINA; f = { brow: k ? -.3 : .1, browUp: k ? 1.3 : .3, lid: .5, look: [k ? .9 : -.1, k ? 0 : .7], ...talk('p', t, 1.3, .28) }; tilt = k ? .08 : 0 }
  else if (inL(4, t)) { const sh = t > T_BATT; f = { brow: sh ? 1 : .2, browUp: sh ? 1.7 : .5, eye: sh ? 1.4 : 1, pupil: sh ? .35 : 1, look: sh ? [.9, 0] : [-.1, .7], ...talk('p', t, 1.5, sh ? .52 : .3) }; hop = sh ? Math.abs(Math.sin(t * 13)) * 16 : 0 }
  else if (t > L[4][2]) f = { brow: .8, browUp: 1.2, eye: 1.3, pupil: .45, look: [.9, 0], mouth: 'o', open: .35 };
  person(PAPA, { x: PX, floor: F - 20, face: f, arms: { near, far }, hop, lean, headTilt: tilt });
  const h = handAt(PX, F - 20, false, near, hop); phone(h[0] + 22, h[1] - 40, .12);
}
function kalu(t) {
  let f = { brow: .5, browUp: .5, look: [-.5, 0], mouth: 'smile' }, near = { e: [30, 120], h: [110, 130], hand: 'fist' }, far = LOW, hop = 0, tilt = 0, lean = 0, turn = -.35;
  if (inL(0, t, 0)) { const hr = t > T_HR; f = { brow: 1, browUp: hr ? 1.6 : .8, eye: hr ? 1.35 : 1, pupil: .35, look: [-1, 0], mouth: hr ? 'o' : 'flat', open: .5 } }
  else if (inL(1, t)) { f = { brow: 1, browUp: 1.4, eye: 1.35, pupil: .35, look: [-.9, 0], ...talk('k', t, 1.7, .5) }; near = { e: [-90, 20], h: [-120 + Math.sin(t * 17) * 24, -60], hand: 'open' }; far = { e: [100, 20], h: [135 - Math.sin(t * 17) * 24, -60], hand: 'open' }; hop = Math.abs(Math.sin(t * 15)) * 18; tilt = Math.sin(t * 21) * .05 }
  else if (inL(2, t)) { const k = t > T_DAAHINA; f = { brow: 1, browUp: .8, eye: k ? 1.3 : 1, pupil: .35, look: k ? [-.2, .9] : [-1, 0], mouth: 'grit' }; if (k) near = { e: [-40, 110], h: [-20, 250], hand: 'open' } }
  else if (inL(3, t)) f = { brow: .9, browUp: .5, lid: .3, look: [.8, 0], mouth: 'sad' };
  else if (inL(4, t)) { const sh = t > T_PRIYA; f = { brow: .9, browUp: sh ? 1.6 : .7, eye: sh ? 1.4 : 1, pupil: sh ? .3 : 1, look: t > T_BATT ? [1, 0] : [-1, 0], mouth: sh ? 'o' : 'flat', open: .55 }; turn = t > T_BATT ? .5 : -.35 }
  person(KALU, { x: KX, floor: F, face: f, arms: { near, far }, hop, headTilt: tilt, lean, turn });
  const h = wristAt(KX, F, false, near, hop); watch(h[0], h[1], inL(1, t) || inL(2, t), .72);
}
function batt(t) {
  let f = { brow: .2, lid: .35, look: [-.8, 0], mouth: 'smile', wide: .36 }, near = { e: [30, 120], h: [90, 110], hand: 'fist' }, far = LOW, hop = 0, tilt = 0, lean = 0;
  if (inL(3, t)) { const k = t > T_GYM; f = { brow: .5, browUp: 1.4, closed: Math.sin(t * 8) > .4 ? 'happy' : undefined, look: [.9, 0], ...talk('b', t, 1.6, .52) }; near = { e: [110, -10], h: [240, -40 + Math.sin(t * 13) * 26], hand: 'point' }; hop = Math.abs(Math.sin(t * 12)) * 24; lean = k ? .1 : .03; tilt = Math.sin(t * 9) * .08 }
  else if (inL(4, t)) { const sh = t > T_PRIYA; f = sh ? { brow: 1, browUp: 1.3, eye: 1.35, pupil: .3, look: [Math.sin(t * 3) > 0 ? .3 : -.9, .3], mouth: 'grit' } : { brow: .3, browUp: .8, look: [.9, 0], mouth: 'smile', wide: .5 } }
  else if (inL(1, t) || inL(2, t)) f = { brow: .3, browUp: 1, look: [.9, 0], mouth: 'smirk' };
  if (inL(6, t, .4)) {
    const proud = lu(6, t) > .26;
    f = proud ? { brow: .5, browUp: 1.5, closed: Math.sin(t * 6) > .55 ? 'happy' : undefined, look: [.9, 0], ...talk('b', t, 1.6, .5) } : { brow: .9, browUp: .5, lid: .35, look: [.8, .1], ...talk('b', t, 1.3, .24) };
    near = proud ? { e: [60, 40], h: [185, 30], hand: 'open' } : { e: [20, 110], h: [-30, 40], hand: 'open' }; far = proud ? { e: [-100, -20], h: [-150, -140], hand: 'open' } : LOW; hop = proud ? Math.abs(Math.sin(t * 11)) * 16 : 0; tilt = proud ? Math.sin(t * 8) * .06 : -.08;
  }
  person(BATT, { x: BX, floor: F + 10, flip: true, face: f, arms: { near, far }, hop, headTilt: tilt, lean });
  const h = handAt(BX, F + 10, true, near, hop); if (!inL(3, t) && !inL(6, t, 3)) chai(h[0], h[1] + 20, t);
}
// ---------- overlays ----------
function badge(x, y, col) { rrect(x - 52, y - 52, 104, 104, 30, col, null, 6); watch(x, y, false, .95); heart(x, y - 1, .3, '#FF5C73', 0) }
function notif(t, t0, t1, y, who, l1, l2, col) {
  if (t < t0 || t > t1) return; const k = back((t - t0) / .26), wig = Math.max(0, 1 - (t - t0) / .5) * Math.sin(t * 60) * 18;
  c.save(); c.translate(W / 2 + wig, y); c.scale(lerp(.6, 1, k), lerp(.6, 1, k));
  rrect(-480, -150, 960, 300, 44, '#FFFFFF', null, 9); rrect(-480, -150, 26, 300, 12, col, null, 0); badge(-372, -62, col);
  txt(who, -296, -92, 38, '#6B6560', 800, 'left'); txt(l1, -296, -34, 56, INK, 900, 'left'); txt(l2, -438, 80, 56, col, 900, 'left');
  c.restore();
}
function handsCard(t) {
  if (t < T_HAATH || t > L[2][2] + .06) return; const k = back((t - T_HAATH) / .25), u = sm((t - T_DAAHINA) / 1.0);
  c.save(); c.translate(W / 2, 620); c.scale(k, k); rrect(-470, -190, 940, 380, 40, '#FFFFFF', null, 9); txt('HAATH MOVEMENT · 2:14 AM', 0, -135, 44, '#6B6560', 800);
  const bar = (y, name, v, val, col) => { txt(name, -430, y, 46, INK, 900, 'left'); rrect(-170, y - 34, 460, 68, 34, '#EDE6DA', null, 5); if (v > 0) rrect(-170, y - 34, Math.max(68, 460 * v), 68, 34, col, null, 5); txt(val, 430, y, 56, col, 900, 'right') };
  bar(-40, 'BAAYAN', 0, '0', '#8A8078'); bar(80, 'DAAHINA', u, String(Math.round(u * 412)), '#E5243B'); c.restore();
}
function hrGraph(t, y) {
  if (t < L[6][1] + .9 || t > E + .2) return; const k = back((t - L[6][1] - .9) / .25), u = sm((t - L[6][1] - .9) / (T_PEHLI - L[6][1] - .9 + .9));
  c.save(); c.translate(W / 2, y); c.scale(k, k); rrect(-470, -170, 940, 340, 40, '#17181C', null, 9); txt('PRIYA · HEART RATE', -430, -112, 40, '#BDB7B0', 800, 'left');
  const P = []; for (let i = 0; i <= 60 * u; i++) { const x = -430 + i * 12, rise = Math.pow(i / 60, 2.2) * 130, beat = i % 8 === 3 ? -55 : i % 8 === 4 ? 40 : 0; P.push([x, 110 - rise + beat * (.4 + i / 90)]) }
  if (P.length > 1) line(P, 12, '#FF3D5A', false); const n = Math.round(72 + u * 98); txt(String(n), 410, -100, 88, n > 150 ? '#FF3D5A' : '#FFFFFF', 900, 'right'); heart(180, -102, .55 + Math.abs(Math.sin(t * 9)) * .15, '#FF3D5A', 0); c.restore();
}
function burst(bg, ray, t, cy = 960) {
  c.fillStyle = bg; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, cy); c.rotate(t * .14); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); poly([[0, 0], [150, -1500], [-150, -1500]], ray, null, 0) } c.restore();
  c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < H; y += 44) for (let x = (y / 44 % 2) * 22; x < W; x += 44) { const d = Math.hypot(x - W / 2, y - cy) / 1100; if (d > .35) { c.beginPath(); c.arc(x, y, Math.min(15, (d - .35) * 20), 0, 7); c.fill() } }
}
function bust(look, x, y, r, face, extra = {}) {
  poly([[x - r * 1.55, y + r * 3.4], ['q', x - r * 1.4, y + r * 1.15, x - r * .42, y + r * .98], [x + r * .42, y + r * .98], ['q', x + r * 1.4, y + r * 1.15, x + r * 1.55, y + r * 3.4]], look.topCol, null, 8);
  rrect(x - r * .29, y + r * .7, r * .58, r * .42, 18, look.skin, null, 6); c.save(); c.translate(x, y); kpHead({ ...look, r, turn: 0, face, ...extra }); c.restore();
}
// Kalu alone with his broken heart
function heartbreak(t) {
  burst('#1B2147', '#262E5E', t * .4, 1100);
  const u = lu(5, t), shout = u < .32, z = 1 + u * .2, sh = shout ? Math.sin(t * 60) * 12 : 0;
  const f = shout ? { brow: -.8, browUp: 1.5, eye: 1.4, pupil: .3, look: [0, 0], ...talk('k', t, 1.7, .56) } : { brow: 1, browUp: .7, eye: 1.15, pupil: .8, tears: 1, look: [.2, .4], ...talk('k', t, 1.5, .26) };
  c.save(); c.translate(540 + sh, 1090); c.scale(z, z); bust(KALU, 0, 0, 250, f, { stubble: true });
  for (const sx of [-1, 1]) { const p = (t * .9 + (sx > 0 ? .5 : 0)) % 1; const x = sx * 150, y = 30 + p * 300; if (u > .32) poly([[x, y - 34], ['q', x + 34, y + 16, x, y + 24], ['q', x - 34, y + 16, x, y - 34]], '#BDE8FF', null, 5) } c.restore();
  const br = sm((u - .25) / .3) * 60; c.save(); c.translate(540, 520); for (const sx of [-1, 1]) { c.save(); c.translate(sx * br, br * .5); c.rotate(sx * br * .004); c.beginPath(); c.rect(sx < 0 ? -200 : 0, -200, 200, 400); c.clip(); heart(0, 20, 2.3, '#E5243B', 9); c.restore() } c.restore();
}
function dust(x, y, t) { for (let i = 0; i < 7; i++) { const p = (t * 2.6 + i / 7) % 1; fillEll(x - p * 150 + (i % 2) * 30, y - (i % 3) * 30 - p * 40, 62 * (1 - p * .6), 46 * (1 - p * .6), '#F6E3C8') } }
function chappal(x, y, r) { c.save(); c.translate(x, y); c.rotate(r); rrect(-34, -85, 68, 170, 34, '#2F6FD6', null, 6); line([[-30, -20], [0, -55], [30, -20]], 12, '#F4F1E8', false); c.restore() }
function runLegs(x, floor, t, shoe) {
  for (let i = 0; i < 9; i++) { const a = i * .698 + t * 4; fillEll(x + Math.cos(a) * 105, floor - 55 + Math.sin(a) * 62, 68, 56, '#F6E3C8') }
  fillEll(x, floor - 55, 130, 80, '#F6E3C8');
  for (let i = 0; i < 3; i++) { const a = t * 17 + i * 2.094; c.save(); c.translate(x + Math.cos(a) * 92, floor - 55 + Math.sin(a) * 64); c.rotate(a + 1.6); rrect(-42, -20, 84, 40, 20, shoe, null, 6); c.restore() }
}
function chase(t) {
  const u = t - T_CHASE, bx = 600 + u * 232, kx = 150 + u * 255, hop = Math.abs(Math.sin(t * 15)) * 46;
  shadowBlob(bx, F + 16, 120, 20, .22); shadowBlob(kx, F + 6, 130, 22, .25);
  dust(bx - 80, F + 10, t);
  person(BATT, { x: bx, floor: F + 10, face: { brow: 1, browUp: 1.5, eye: 1.4, pupil: .3, look: [-1, 0], mouth: 'o', open: .9 }, arms: { near: { e: [-130, -20], h: [-205, -110], hand: 'open' }, far: { e: [130, -30], h: [200, -120], hand: 'open' } }, hop: Math.abs(Math.sin(t * 15 + 1.6)) * 46, lean: .17, turn: -.5 });
  runLegs(bx - 12, F + 10, t + .2, BATT.shoe);
  dust(kx - 80, F, t + .3);
  const arm = { e: [-130, -30], h: [-185 + Math.sin(t * 20) * 30, -185], hand: 'fist' };
  person(KALU, { x: kx, floor: F, face: { brow: -1, browUp: 1, eye: 1.25, pupil: .4, look: [1, 0], mouth: 'talk', open: .5 + Math.abs(Math.sin(t * 18)) * .45, wide: .5 }, arms: { near: arm, far: { e: [110, 20], h: [200, 0], hand: 'open' } }, hop, lean: .2, turn: .55 });
  runLegs(kx - 12, F, t, KALU.shoe);
  const h = handAt(kx, F, false, arm, hop), wr = wristAt(kx, F, false, arm, hop); watch(wr[0], wr[1], true, .72); chappal(h[0] + 10, h[1] - 60, Math.sin(t * 20) * .6 - .3);
  for (let i = 0; i < 6; i++) { const y = 900 + i * 110, x = kx - 330 - ((t * 900 + i * 170) % 260); line([[x, y], [x + 150, y]], 10, '#FFFFFF', false) }
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
function at(t0, hx, hy, z, sy, roll, push) { return [t0, z, hx, hy - (sy - 960) / z, roll, push] }
function buildShots() {
  SHOTS = [
    at(0, PX + 25, HY, 1.75, 1090, -.04, .09),
    at(T_HR, PX + 190, HY, 1.25, 1060, .04, .1),
    at(L[1][1] - .04, KX - 10, HY, 2.0, 930, .05, .14),
    at(L[2][1] - .04, PX + 35, HY, 1.8, 1180, -.04, .06),
    at(T_DAAHINA + .55, (PX + KX) / 2 + 30, HY, 1.3, 1180, .03, .08),
    at(L[3][1] - .04, BX - 25, HY, 1.8, 930, -.06, .14),
    at(T_GYM, (KX + BX) / 2, HY, 1.45, 980, .05, .1),
    at(T_PING, PX + 40, HY, 1.55, 1220, .0, .06),
    at(T_PRIYA + .7, KX, HY, 2.05, 1220, -.05, .08),
    at(T_BATT, (PX + BX) / 2, HY, .9, 1180, 0, .07),
    at(L[6][1] - .04, BX - 20, HY, 1.85, 1200, .05, .08),
    at(T_PEHLI, BX - 40, HY, 2.35, 1200, -.05, .1),
    [T_CHASE, 1.05, 370, 1060, -.03, .03]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .5, 12); shake(T_HR, .5, 12); shake(T_GYM, .5, 9); shake(T_PING, .4, 9); shake(T_BATT, .7, 16); shake(T_PEHLI, .7, 13); shake(T_CHASE, 2, 7);
  const dir = i % 2 ? 1 : -1; let cx = s[2]; if (t >= T_CHASE) cx += (t - T_CHASE) * 230;
  return { z, cx: cx + sx + dir * blur * 150 + Math.sin(t * .9) * 8, cy: s[3] + sy + Math.cos(t * .7) * 6, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#FFD9B0'; c.fillRect(0, 0, W, H);
  for (const gi of cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0]) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t);
    if (t < T_CHASE) { shadowBlob(PX, F - 14, 125, 20, .22); papa(t); shadowBlob(KX, F + 8, 130, 22, .25); kalu(t); shadowBlob(BX, F + 16, 130, 22, .25); batt(t) }
    else chase(t);
    c.restore();
  }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= L[5][1] - .1 && t < L[6][1] - .04) heartbreak(t); else scene(t);
  notif(t, -.2, L[1][1] - .04, 590, 'SHARMA PARIVAAR  ·  Kalu ka Band', 'WORKOUT COMPLETE!', '2:14 AM   ·   170 BPM', '#E5243B');
  handsCard(t);
  notif(t, T_PING - .3, L[4][1] + 1.0, 600, 'SHARMA PARIVAAR', 'Ek aur workout...', '2:14 AM', '#E5243B');
  notif(t, L[4][1] + 1.0, L[5][1] - .1, 600, 'SHARMA PARIVAAR  ·  Priya ka Band', 'PARTNER WORKOUT', 'with BATTERY  ·  2:14 AM', '#C2185B');
  hrGraph(t, 610);
  if (t > E + .5) { const k = back((t - E - .5) / .25); c.save(); c.translate(W / 2, 1600); c.scale(k, k); rrect(-440, -120, 880, 240, 60, '#17181C', null, 9); badge(-330, 0, '#2FBF71'); txt('OUTDOOR RUN', -230, -36, 72, '#7CF2A8', 900, 'left'); txt('started...', -230, 50, 54, '#FFFFFF', 800, 'left'); c.restore() }
  c.restore();
  for (const tp of [T_HR, T_PING, T_BATT, L[6][1] - .04, T_CHASE]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab ', '#111'], ['SMARTWATCH', '#D7261E'], [' family ko', '#111']], [['raat ka SACH bata de', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -92, 880, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < E) captions(groups, t, KEYS, 1600);
}
export const cues = [];
