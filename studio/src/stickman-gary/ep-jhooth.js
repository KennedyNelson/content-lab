// 2026-12-26 Kalu reel "Jhooth pe battery" (lane c invented world, ironic ending). Flat 2D bright cartoon (toon + kp), rooftop dusk.
// Rule of the world: every lie drains your phone battery. Battery (the friend) owes Kalu Rs 2000; the one true line keeps it steady, the habit-lie kills it.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [], SHOTS = [];
const KEYS = /^(battery|hazaar|kal|pakka|salary|kasam|dost|sachchi|paise|dunga|pachaas|upi)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_HAZ, T_KAL, T_SUB, T_PAC, T_SAL, T_KAS, T_DOST, T_SACH, T_DUNGA, E_;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_HAZ = wt(0, /^hazaar/i, .4); T_KAL = wt(1, /^kal/i, .1); T_SUB = wt(1, /^Subah/i, .6); T_PAC = wt(2, /^pachaas/i, .6);
  T_SAL = wt(3, /^Salary/i, .5); T_KAS = wt(3, /^Kasam/i, .4); T_DOST = wt(5, /^dost/i, .5); T_SACH = wt(5, /^Sachchi/i, .5);
  T_DUNGA = wt(6, /^dunga/i, .6); E_ = L[6][2];
  buildShots();
}
// ---- battery percentage story (the whole joke) ----
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x) };
function pct(t) {
  if (t < T_SUB) return 100;
  if (t < T_SAL - .2) return lerp(100, 50, sm((t - T_SUB) / .6));
  if (t < T_KAS + .5) return lerp(50, 8, sm((t - (T_SAL - .2)) / Math.max(.8, T_KAS + .5 - T_SAL + .2)));
  if (t < T_DUNGA - .1) return 8;
  return lerp(8, 0, sm((t - (T_DUNGA - .1)) / .5));
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const blink = (t, ph) => ((t + ph) % 3.2) < .11;
const talk = (k, t, g = 1.7, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .08, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#8A5530', hair: 'windswept', hairCol: '#14100D', top: 'shirt', topCol: '#E8A33B', pant: '#2F3A4A', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'tee', topCol: '#2FA39A', pant: '#5A4A8A', shoe: '#E5484D' };
const S = .86, F = 1620, BX = 290, KX = 800, Y0 = F - 245 * S;
const HY = Y0 - 675 * S;
const hand = (x, flip, a, hop = 0, k = 'near') => { const d = flip ? -1 : 1, sx = k === 'near' ? -70 : 78, sy = k === 'near' ? -300 : -312; return [x + (sx + a.h[0]) * S * d, Y0 + (-hop - 205 + sy + a.h[1]) * S] };
const person = (look, o) => kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, y: Y0, ...o });
function room(t) {
  // dusk sky
  const g = c.createLinearGradient(0, -900, 0, 1420); g.addColorStop(0, '#5B4B9A'); g.addColorStop(.55, '#F08A5D'); g.addColorStop(1, '#FFD08A'); c.fillStyle = g; c.fillRect(-1400, -900, 4200, 2400);
  fillEll(1000, 520, 150, 150, '#FFE9A8'); fillEll(1000, 520, 110, 110, '#FFF6D0');
  // skyline blocks
  for (const [x, y, w, h, col] of [[-300, 760, 240, 700, '#4A3B7A'], [-40, 640, 200, 820, '#5B4B9A'], [190, 820, 260, 640, '#4A3B7A'], [520, 700, 220, 760, '#6A5AA8'], [770, 840, 240, 620, '#4A3B7A'], [1050, 660, 260, 800, '#5B4B9A'], [1330, 780, 240, 680, '#4A3B7A']]) { rrect(x, y, w, h, 8, col, null, 0); for (let wy = y + 40; wy < y + h - 60; wy += 90) for (let wx = x + 28; wx < x + w - 40; wx += 64) { const on = ((wx * 7 + wy * 3) % 5) < 2; rrect(wx, wy, 26, 36, 4, on ? '#FFE08A' : 'rgba(30,20,60,.55)', null, 0) } }
  // water tank + antenna
  rrect(1090, 1000, 240, 200, 20, '#9AA3B5', null, 8); rrect(1130, 1200, 30, 220, 6, '#6E7688', null, 5); rrect(1260, 1200, 30, 220, 6, '#6E7688', null, 5);
  // parapet wall and floor
  rrect(-1400, 1330, 4200, 140, 0, '#C9B8A6', null, 8); for (let x = -1380; x < 2800; x += 200) line([[x, 1330], [x, 1470]], 5, '#8E7C69', false);
  c.fillStyle = '#B7A38C'; c.fillRect(-1400, 1470, 4200, 1400); line([[-1400, 1470], [2800, 1470]], 10, '#7A6A58', false);
  for (let y = 1620; y < 2600; y += 170) line([[-1400, y], [2800, y]], 4, '#9C8A74', false);
  // string lights
  line([[-200, 520], [300, 620], [800, 560], [1400, 640]], 5, '#2B1D16', true); for (const [x, y, col] of [[40, 575, '#FF5A7A'], [300, 618, '#FFD02B'], [560, 596, '#3DD6C6'], [820, 560, '#FF5A7A'], [1100, 604, '#FFD02B'], [1360, 640, '#3DD6C6']]) fillEll(x, y + 20, 14, 20, col)
}
function phone(x, y, rot, k = 1, screen = '#101018', p = 100) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-44, -80, 88, 160, 14, '#1E1814', null, 5); rrect(-36, -68, 72, 128, 8, screen, null, 0); if (screen !== '#000000') { const col = p > 50 ? '#3DDC84' : p > 20 ? '#FFC63D' : '#FF4D4D'; rrect(-22, -10, 44, 20, 4, '#FFFFFF', null, 0); rrect(-20, -8, Math.max(0, 40 * p / 100), 16, 3, col, null, 0) } c.restore() }
const lineIdx = t => { let r = 0; for (let i = 0; i < L.length; i++) if (t >= L[i][1] - .03) r = i; return r };
function person_battery(t) {
  const li = lineIdx(t), p = pct(t), screen = p <= .5 ? '#000000' : p < 30 ? '#2A0A0A' : '#101018';
  let f = { brow: .6, browUp: 1.2, eye: 1.25, pupil: .4, look: [.8, 0], mouth: 'smile', wide: .4 }, near = { e: [60, 60], h: [270, 70], hand: 'fist' }, far = { e: [30, 100], h: [-10, 40], hand: 'fist' }, tilt = 0, hop = 0, dx = 0, sweat = false, tears = false;
  if (li === 0) { f = { brow: .7, browUp: 1.6, eye: 1.4, pupil: .3, look: [.9, 0], mouth: 'o', open: .35, wide: .4 }; far = { e: [30, 120], h: [20, 60], hand: 'fist' }; dx = Math.sin(t * 30) * 3 }
  else if (li === 1) { const lie = t > T_SUB - .1; f = { brow: .1, browUp: .9, eye: 1.2, look: [.9, -.1], ...talk('b', t, 1.9, lie ? .62 : .5) }; near = { e: [40, 90], h: [260, 60], hand: 'fist' }; hop = lie ? Math.abs(Math.sin(t * 13)) * 22 : 4; tilt = lie ? -.07 : .04; sweat = t > T_SUB + .3 }
  else if (li === 2) { f = { brow: .8, browUp: 1.4, eye: 1.35, pupil: .25, look: [.9, .3], mouth: 'grit', wide: .4 }; near = { e: [60, 70], h: [250, 90], hand: 'fist' }; sweat = true; dx = Math.sin(t * 38) * 3 }
  else if (li === 3) { f = { brow: .9, browUp: 1.9, eye: 1.5, pupil: .18, look: [.9, -.2], ...talk('b', t, 2.2, .7) }; near = { e: [70, 0], h: [270, 20], hand: 'open' }; far = { e: [-90, -10], h: [-120, -130], hand: 'open' }; dx = Math.sin(t * 44) * (t > T_KAS - .3 ? 11 : 7); hop = Math.abs(Math.sin(t * 15)) * 26; sweat = true; tears = true }
  else if (li === 4) { f = { brow: .8, browUp: 1.1, eye: 1.3, pupil: .3, look: [.9, .3], mouth: 'flat' }; near = { e: [60, 70], h: [250, 90], hand: 'fist' }; sweat = true; dx = Math.sin(t * 30) * 2 }
  else if (li === 5) { f = { brow: .9, browUp: 1.9, eye: 1.45, pupil: .6, look: [.9, 0], ...talk('b', t, 2.0, .6), tears: true }; near = { e: [50, 80], h: [240, 60], hand: 'fist' }; far = { e: [20, 120], h: [20, 40], hand: 'fist' }; tears = true; tilt = .06; hop = t < T_DOST ? 0 : Math.abs(Math.sin(t * 9)) * 10 }
  else { const dead = p <= 1; f = dead ? { brow: .9, browUp: 1.7, eye: 1.5, pupil: .15, look: [.9, .3], mouth: 'o', open: .4 } : { brow: .5, browUp: 1.0, eye: 1.2, pupil: .4, look: [.9, .35], ...talk('b', t, 1.6, .4) }; near = { e: [60, 60], h: [270, 70], hand: 'fist' }; sweat = true; tilt = dead ? -.04 : .05; dx = dead ? Math.sin(t * 40) * 4 : 0 }
  if (!f.closed && blink(t, .8) && t > 3) f = { ...f, closed: 'flat' };
  person(BATT, { x: BX + dx, face: f, arms: { near, far }, headTilt: tilt, turn: .5, hop });
  const h = hand(BX + dx, false, near, hop); if (li === 6 || li === 1 || li === 0 || li === 2 || li === 3 || li === 4 || li === 5) phone(h[0] + 12, h[1] - 38, .12, 1, screen, p);
  if (sweat) for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1, x = BX + [-120, 130, -90][i], y = HY - 100 + q * 170; poly([[x, y - 26], ['q', x + 20, y + 8, x, y - 20 + 34], ['q', x - 20, y + 8, x, y - 26]], '#BDE8FF', null, 5) }
}
function person_kalu(t) {
  const li = lineIdx(t), tl = t > T_DUNGA;
  let f = { brow: .2, browUp: .6, look: [-.8, 0], mouth: 'smile', wide: .4 }, near = { e: [70, 80], h: [100, 10], hand: 'open' }, far = { e: [16, 150], h: [124, 266], hand: 'rest' }, tilt = 0, hop = 0, dx = 0, charger = false;
  if (li === 0) { const a = t > T_HAZ; f = { brow: -.9, browUp: .5, eye: 1.25, pupil: .5, look: [-.9, 0], ...talk('k', t, 2.1, .62) }; near = { e: [90, 30], h: [150, -70], hand: 'open' }; far = { e: [-80, 30], h: [-110, -40], hand: 'fist' }; hop = a ? Math.abs(Math.sin(t * 12)) * 14 : 0; tilt = -.04; dx = a ? Math.sin(t * 28) * 3 : 0 }
  else if (li === 1) { f = { brow: -.5, browUp: .5, eye: 1.1, look: [-.9, 0], mouth: 'flat' }; near = { e: [90, 30], h: [150, -60], hand: 'open' }; tilt = .03 }
  else if (li === 2) { f = { brow: -.4, browUp: .3, lid: .38, look: [-.9, .15], ...talk('k', t, 1.3, .36) }; near = { e: [70, 80], h: [100, 10], hand: 'open' }; tilt = -.05 }
  else if (li === 3) { f = { brow: -.5, browUp: .4, lid: .35, look: [-.9, 0], mouth: 'smirk', wide: .5 }; near = { e: [70, 80], h: [60, 30], hand: 'fist' }; tilt = .04 }
  else if (li === 4) { f = { brow: .5, browUp: 1.2, eye: 1.3, pupil: .6, look: [-.9, .05], ...talk('k', t, 1.7, .5), blush: true }; near = { e: [60, 90], h: [10, -40], hand: 'open' }; tilt = .06 }
  else if (li === 5) { f = { brow: .6, browUp: 1.5, eye: 1.4, pupil: .65, look: [-.9, 0], mouth: 'smile', wide: .55, blush: true }; near = { e: [60, 90], h: [10, -40], hand: 'open' }; tilt = .07 }
  else { f = { brow: -.8, browUp: .2, lid: .45, look: tl ? [-.9, 0] : [-.9, .1], mouth: tl ? 'smirk' : 'flat', wide: .5 }; near = { e: [70, 80], h: [140, 0], hand: 'open' }; charger = tl; tilt = tl ? -.08 : .02 }
  if (!f.closed && blink(t, 1.7) && t > 2) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX + dx, flip: true, face: f, arms: { near, far }, hop, headTilt: tilt, turn: .5 });
  if (charger) { const h = hand(KX + dx, true, near, hop); const k = clamp((t - T_DUNGA) / .3); c.save(); c.translate(h[0] - 30, h[1] - 30); c.rotate(-.25); c.scale(back(k), back(k)); rrect(-26, -30, 52, 60, 8, '#F4F1E8', null, 6); rrect(-8, -50, 8, 20, 2, '#2B1D16', null, 3); rrect(6, -50, 8, 20, 2, '#2B1D16', null, 3); line([[0, 30], ['q', -50, 90, 20, 130]], 7, '#2B1D16', false); c.restore() }
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
function buildShots() {
  const hb = HY - 20, hk = HY - 20;
  SHOTS = [
    [0, 2.2, KX - 10, hk, -.04, .1],
    [L[0][2] - .5, 1.15, 560, 800, 0, .05],
    [L[1][1] - .04, 2.3, BX + 20, hb, .05, .12],
    [T_SUB - .05, 2.8, BX + 20, hb + 10, -.04, .1],
    [L[2][1] - .04, 2.4, KX - 10, hk, .05, .1],
    [T_PAC - .1, 3.0, KX - 10, hk + 10, -.03, .08],
    [L[3][1] - .04, 2.5, BX + 20, hb, -.05, .14],
    [T_SAL - .1, 3.0, BX + 10, hb + 10, .06, .12],
    [L[4][1] - .04, 2.4, KX - 10, hk, -.04, .1],
    [L[4][1] + 1.7, 3.0, KX - 20, hk + 10, .03, .1],
    [L[5][1] - .04, 2.4, BX + 20, hb, .0, .12],
    [T_SACH - .1, 1.15, 560, 800, 0, .05],
    [L[6][1] - .04, 2.5, BX + 20, hb, .05, .1],
    [T_DUNGA - .2, 3.1, BX + 20, hb + 10, -.06, .1],
    [T_DUNGA + .55, 1.2, 560, 800, 0, .06],
    [E_ - .6, 2.6, KX - 20, hk + 20, -.03, .1]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(T_HAZ, .5, 16); shake(T_SUB, .5, 18); shake(T_PAC, .4, 10); shake(T_SAL, .6, 20); shake(T_KAS, .5, 22); shake(T_DUNGA, .8, 26);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 130 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#F08A5D'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); shadowBlob(BX, F + 8, 150, 24, .3); shadowBlob(KX, F + 8, 150, 24, .3);
    person_battery(t); person_kalu(t);
    c.restore();
  }
}
// ---------- motion graphics (screen space): one big battery HUD above the heads ----------
function hud(t) {
  const p = pct(t), u = clamp(t / .4), col = p > 50 ? '#3DDC84' : p > 20 ? '#FFC63D' : '#FF4D4D';
  const kick = [T_SUB, T_SAL, T_KAS, T_DUNGA].reduce((m, a) => Math.max(m, clamp(1 - (t - a) / .45) * (t >= a ? 1 : 0)), 0);
  const warn = p < 30 && p > .5 ? Math.abs(Math.sin(t * 9)) : 0;
  c.save(); c.translate(540, 425 - 20 * (1 - back(u))); const k = .52 * back(u) * (1 + kick * .08); c.scale(k, k); c.rotate(Math.sin(t * 50) * .03 * kick);
  rrect(-250 + 10, -110 + 10, 500, 220, 36, '#2B1D16', null, 0); rrect(-250, -110, 500, 220, 36, '#FFFDF2', null, 8);
  rrect(-206, -48, 340, 96, 16, '#E7E2D4', null, 6); rrect(-206, -48, Math.max(0, 340 * p / 100), 96, 16, col, null, 0); rrect(140, -22, 22, 44, 8, '#2B1D16', null, 0);
  txt(Math.round(p) + '%', 205, 0, 58, warn > .5 ? '#E5242B' : '#2B1D16');
  c.restore();
}
function stamps(t) {
  // LIE stamp on each lie, TRUE on the honest line
  const items = [[T_SUB + .45, 'JHOOTH!', '#E5242B', -.1, 700], [T_KAS + .55, 'JHOOTH!!', '#E5242B', .08, 780], [T_SACH + .1, 'SACH', '#13857C', -.06, 800], [T_DUNGA + .35, 'JHOOTH!!!', '#E5242B', .1, 740]];
  for (const [ts, s, col, rot, y] of items) { const u = t - ts; if (u >= 0 && u < 1.1) { c.save(); c.translate(790, 600); c.rotate(rot); const kk = back(u / .16) * .55 * (u > .85 ? 1 - (u - .85) / .25 : 1); c.scale(kk, kk); rrect(-190, -64, 380, 128, 22, '#FFFDF2', null, 10); txt(s, 0, 4, 76, col); c.restore() } }
  // dead-phone last beat
  if (t > T_DUNGA + .75) { const u = t - (T_DUNGA + .75), kk = back(u / .25); c.save(); c.translate(540, 520); c.scale(kk * .8, kk * .8); rrect(-160, -190, 320, 340, 30, '#1E1814', null, 8); rrect(-130, -160, 260, 280, 14, '#000', null, 0); txt(':(', 0, -30, 120, '#6B6B75'); txt('0%', 0, 70, 60, '#FF4D4D'); c.restore() }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t);
  if (t < T_DUNGA + .75) hud(t);
  stamps(t);
  c.restore();
  for (const tp of [T_HAZ, T_SUB, T_SAL, T_KAS, T_DUNGA]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jahan ', '#111'], ['HAR JHOOTH', '#D7261E'], [' pe ', '#111'], ['BATTERY', '#D7261E'], [' girti hai', '#111']]];
  c.save(); c.translate(W / 2, 250); c.font = '800 44px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-480, -70, 960, 140, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach(parts => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, 0); x += ws[i] }) });
  c.restore();
  if (t < L[6][2] + .3) captions(groups, t, KEYS, 1665);
}
export const cues = [];
