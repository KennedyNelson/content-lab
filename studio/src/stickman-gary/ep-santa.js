// 2026-12-22 Kalu reel "Secret Santa swap" (lane a: embarrassing real-life scenario, spicy roast). Flat 2D bright cartoon (toon + kp), office party.
// Priya reads the roast note aloud; labels swapped; Battery reads the love letter aloud; Kalu: "sardi hai na"; she sprays him.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [], SHOTS = [];
const KEYS = /^(badbu|paseene|kalu|battery|label|razai|chocolate|teen|nahaane|sardi|priya|letter)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_BAD, T_KALU, T_BATT, T_LABEL, T_RAZAI, T_JAANTA, T_TEEN, T_NAHA, T_SARDI, T_SPRAY, E;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_BAD = wt(0, /^badbu/i, .3); T_KALU = wt(0, /^KALU/i, .9) - .05; T_BATT = wt(1, /^Battery/i, .2); T_LABEL = wt(1, /^Label/i, .5);
  T_RAZAI = wt(2, /^razai/i, .5) - .2; T_JAANTA = wt(2, /^jaanta/i, .5) - .6; T_TEEN = wt(3, /^Teen/i, .5); T_NAHA = wt(3, /^nahaane/i, .5) - .05;
  T_SARDI = wt(4, /^sardi/i, .7) - .05; E = L[4][2]; T_SPRAY = E + .28;
  buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const blink = (t, ph) => ((t + ph) % 3.2) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const talk = (k, t, g = 1.7, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .08, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#8A5530', hair: 'pompadour', hairCol: '#14100D', top: 'tee', topCol: '#3E8F5E', pant: '#3A3340', shoe: '#F4F1E8', stubble: true };
const PRIYA = { skin: '#D69C72', hair: 'mane', hairCol: '#1C1210', hairHi: '#4A322A', bindi: true, top: 'tee', topCol: '#D7261E', pant: '#F4E3C1', shoe: '#B5551F' };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'shirt', topCol: '#E9B949', pant: '#3F5A8A', shoe: '#E5484D' };
const S = .86, F = 1620, PX = 250, KX = 640, BX = 1010, Y0 = F - 245 * S;
const HY = Y0 - 675 * S;   // head centre y when standing
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
const hand = (x, flip, a, hop = 0, k = 'near') => { const d = flip ? -1 : 1, sx = k === 'near' ? -70 : 78, sy = k === 'near' ? -300 : -312; return [x + (sx + a.h[0]) * S * d, Y0 + (-hop - 205 + sy + a.h[1]) * S] };
const person = (look, o) => kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, y: Y0, ...o });
function santaHat(x, flip, hop, tilt) { const d = flip ? -1 : 1; c.save(); c.translate(x + 6 * S * d, HY - hop * S - 118 * S); c.rotate(tilt + .08 * d); c.scale(S * 1.0, S * 1.0); poly([[-112, 8], ['q', -80, -150, 40, -170], ['q', 130, -150, 112, 8]], '#E5242B', null, 6); poly([[-124, 0], [124, 0], [118, 36], [-118, 36]], '#FFFFFF', null, 6); fillEll(52 * d, -178, 26, 26, '#FFFFFF'); c.restore() }
// ---------- party room ----------
function room(t) {
  c.fillStyle = '#F6E3C3'; c.fillRect(-1400, -900, 4200, 2600);
  for (let x = -1350; x < 2800; x += 180) for (let y = -760; y < 1350; y += 180) fillEll(x + ((y / 180) % 2 ? 90 : 0), y, 7, 7, 'rgba(210,150,100,.25)');
  c.fillStyle = '#C9473F'; c.fillRect(-1400, 1150, 4200, 480); line([[-1400, 1150], [2800, 1150]], 10, '#7A2A25', false);
  for (let x = -1300; x < 2800; x += 220) line([[x, 1160], [x, 1620]], 5, '#B03B35', false);
  // garland across the top with blinking bulbs
  for (const y0 of [60, 190]) { const pts = []; for (let x = -200; x <= 1400; x += 40) pts.push([x, y0 + Math.sin(x * .012 + y0) * 44]); line(pts, 14, '#2E8B4E', false); pts.forEach((p, i) => { if (i % 2 === 0) fillEll(p[0], p[1] + 22, 11, 14, ['#FFD02B', '#E5242B', '#3FA7FF', '#FF8A1F'][(i / 2 + Math.floor(t * 3 + y0)) % 4 | 0]) }) }
  rrect(180, 280, 700, 120, 24, '#2E8B4E', null, 8); txt('SECRET SANTA 2026', 530, 342, 66, '#FFF3C4');
  // tree right
  c.save(); c.translate(1230, 1630); poly([[-26, 0], [-26, -120], [26, -120], [26, 0]], '#7A4B2A', null, 6); for (const [w, h, y] of [[260, 250, -110], [210, 230, -290], [150, 210, -450]]) poly([[-w, y], [0, y - h], [w, y]], '#2E8B4E', null, 7); fillEll(0, -690, 26, 26, '#FFD02B'); for (let i = 0; i < 7; i++) fillEll(Math.cos(i * 2.3) * (150 - i * 14), -150 - i * 76, 12, 12, ['#E5242B', '#FFD02B', '#3FA7FF'][i % 3]); c.restore();
  // gift table left
  rrect(-260, 1190, 330, 180, 14, '#8A5A3A', null, 8); line([[-230, 1370], [-230, 1620]], 12, '#6B4529', false); line([[40, 1370], [40, 1620]], 12, '#6B4529', false);
  rrect(-220, 1090, 100, 100, 10, '#3FA7FF', null, 7); rrect(-90, 1060, 110, 130, 10, '#FFD02B', null, 7); line([[-170, 1090], [-170, 1190]], 10, '#E5242B'); line([[-35, 1060], [-35, 1190]], 10, '#E5242B');
  c.fillStyle = '#9A6844'; c.fillRect(-1400, 1620, 4200, 1000); line([[-1400, 1620], [2800, 1620]], 10, '#5E3A22', false);
  for (let y = 1740; y < 2600; y += 160) line([[-1400, y], [2800, y]], 4, '#82583A', false);
}
// ---------- props ----------
function note(x, y, rot, k = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-70, -92, 140, 184, 10, '#FFFDF2', null, 6); for (let i = 0; i < 5; i++) line([[-46, -58 + i * 30], [46 - (i % 2) * 22, -58 + i * 30]], 5, '#8E94A6'); c.restore() }
function deo(x, y, rot, k = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-26, -90, 52, 140, 14, '#3FA7FF', null, 6); rrect(-20, -122, 40, 36, 8, '#E9ECF2', null, 5); rrect(-26, -20, 52, 40, 0, '#FFFFFF', null, 0); txt('DEO', 0, 0, 20, '#E5242B'); c.restore() }
function candy(x, y, k = 1) { c.save(); c.translate(x, y); c.scale(k, k); fillEll(0, 0, 36, 36, '#C9922E'); line([[-36, 0], [-62, -18]], 8, '#C9922E', false); line([[-36, 0], [-62, 18]], 8, '#C9922E', false); line([[36, 0], [62, -18]], 8, '#C9922E', false); line([[36, 0], [62, 18]], 8, '#C9922E', false); c.restore() }
function letter(x, y, rot, k = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-72, -96, 144, 192, 10, '#FFD6E2', null, 6); for (let i = 0; i < 4; i++) line([[-46, -40 + i * 28], [46 - (i % 2) * 18, -40 + i * 28]], 5, '#C9567A'); fillEll(0, -66, 16, 16, '#E5242B'); c.restore() }
function spray(t) {
  const u = t - T_SPRAY; if (u < 0 || u > 1.6) return;
  const [sx, sy] = [PX + 250, HY + 190]; const to = [KX - 60, HY + 40];
  for (let i = 0; i < 26; i++) { const p = clamp((u * 2.2 - i * .03) / 1.2); if (p <= 0) continue; const x = lerp(sx, to[0], p) + Math.sin(i * 7 + t * 20) * 30 * p, y = lerp(sy, to[1], p) + Math.cos(i * 5) * 34 * p, r = 16 + p * 46 + (i % 4) * 5; c.save(); c.globalAlpha = (1 - p * .55) * .8; fillEll(x, y, r, r * .8, i % 2 ? '#E8F4FF' : '#BFE3FF'); c.restore() }
  if (u > .5) for (let i = 0; i < 14; i++) { const a = i * 1.9 + t * 2, r = 70 + (i % 5) * 26 + u * 40; c.save(); c.globalAlpha = .55; fillEll(KX + Math.cos(a) * r, HY + 40 + Math.sin(a) * r * .7, 38, 30, '#E1F1FF'); c.restore() }
}
// ---------- characters ----------
function priya(t) {
  let f = { brow: .3, browUp: .5, lid: .25, look: [.2, .8], ...talk('p', t, 1.4, .3) }, near = { e: [20, 130], h: [30, 60], hand: 'fist' }, far = { e: [30, 120], h: [80, 60], hand: 'fist' }, tilt = 0, hop = 0, turn = .35, dx = 0;
  if (inL(0, t)) { const k = t > T_KALU; if (k) { f = { brow: -1, browUp: 1.5, eye: 1.4, pupil: .4, look: [.9, 0], ...talk('p', t, 2.1, .62) }; hop = Math.abs(Math.sin(t * 15)) * 16; far = { e: [90, 20], h: [190, -20], hand: 'point' }; turn = .55; dx = Math.sin(t * 40) * 3 } else if (t > T_BAD) { f = { brow: .6, browUp: 1.1, eye: 1.2, look: [.2, .8], ...talk('p', t, 1.6, .4) }; tilt = -.05 } }
  else if (inL(1, t)) { f = { brow: -.8, browUp: .6, lid: .3, look: [.9, 0], mouth: 'flat' }; near = { e: [20, 110], h: [80, 70], hand: 'fist' }; turn = .55 }
  else if (inL(2, t)) { const r = t > T_RAZAI; f = { brow: r ? .5 : .1, browUp: r ? 1.2 : .7, eye: r ? 1.35 : 1.2, pupil: .55, look: [-.1, .1], mouth: r ? 'o' : 'flat', open: .3 }; near = { e: [20, 110], h: [70, 80], hand: 'fist' }; turn = .1; tilt = r ? .06 : 0 }
  else if (inL(3, t, .15)) { const n = t > T_NAHA; f = n ? { brow: -1, browUp: 1.4, eye: 1.4, pupil: .35, look: [.9, 0], ...talk('p', t, 2.1, .6) } : { brow: -.3, browUp: .4, lid: .5, look: [.9, 0], ...talk('p', t, 1.2, .26) }; if (n) { far = { e: [100, 10], h: [200, -50], hand: 'point' }; hop = Math.abs(Math.sin(t * 13)) * 22 } turn = .55 }
  else if (t < E + .1) { f = { brow: -.5, browUp: .3, lid: .5, look: [.9, 0], mouth: 'smirk', wide: .5 }; turn = .55; near = { e: [20, 110], h: [80, 70], hand: 'fist' } }
  else { const u = t - T_SPRAY; far = { e: [110, 0], h: [230, -30], hand: 'fist' }; f = { brow: -.9, browUp: .3, lid: .35, look: [.9, 0], mouth: 'smirk', wide: .6 }; turn = .55; near = { e: [20, 110], h: [80, 70], hand: 'fist' } }
  if (!f.closed && blink(t, .6) && t > 3) f = { ...f, closed: 'flat' };
  person(PRIYA, { x: PX + dx, face: f, arms: { near, far }, headTilt: tilt, hop, turn });
  const nHand = hand(PX + dx, false, near, hop), fHand = hand(PX + dx, false, far, hop, 'far');
  if (t < T_BATT + .8) note(nHand[0] + 6, nHand[1] - 50, -.05 + (t > T_KALU ? Math.sin(t * 30) * .03 : 0), 1);
  deo(fHand[0] + 4, fHand[1] - 30 + (t > T_SPRAY ? 0 : 0), t > T_SPRAY ? 1.2 : .1, 1);
}
function kalu(t) {
  let f = { brow: .8, browUp: 1.5, eye: 1.4, pupil: .3, look: [-.9, -.2], mouth: 'grit', wide: .4 }, near = { e: [80, 80], h: [110, -20], hand: 'open' }, far = LOW, tilt = 0, hop = 0, dx = 0, sweat = true, turn = .5;
  if (inL(0, t)) { const k = t > T_KALU; dx = Math.sin(t * (k ? 44 : 20)) * (k ? 9 : 3); hop = k ? 22 : 0; if (k) f = { ...f, browUp: 1.9, eye: 1.5, pupil: .18, mouth: 'o', open: .8 } }
  else if (inL(1, t)) { f = { brow: .9, browUp: 1.7, eye: 1.45, pupil: .3, look: [-.9, -.2], tears: true, ...talk('k', t, 2, .56) }; near = { e: [110, 0], h: [210, -80], hand: 'open' }; far = { e: [-130, -10], h: [-190, -120], hand: 'open' }; dx = Math.sin(t * 34) * 7; hop = Math.abs(Math.sin(t * 13)) * 24 }
  else if (inL(2, t)) { const j = t > T_JAANTA; f = j ? { brow: .9, browUp: 1.9, eye: 1.5, pupil: .18, look: [-.9, -.2], mouth: 'o', open: .9, tears: true } : { brow: .7, browUp: 1.3, closed: 'flat', mouth: 'grit', wide: .4 }; near = { e: [60, 40], h: [30, -150], hand: 'fist' }; far = { e: [20, 40], h: [-20, -150], hand: 'fist' }; tilt = j ? .1 : -.12; dx = j ? Math.sin(t * 40) * 6 : 0; turn = j ? .5 : -.1 }
  else if (inL(3, t, .15)) { f = { brow: .8, browUp: 1.2, eye: 1.3, pupil: .3, look: [-.9, -.2], mouth: 'grit', wide: .34 }; if (t > T_NAHA) { f = { ...f, browUp: 1.9, pupil: .18, mouth: 'o', open: .8 }; dx = Math.sin(t * 42) * 7 } near = { e: [60, 70], h: [40, 0], hand: 'fist' } }
  else if (t < E + .15) { sweat = false; f = { brow: .6, browUp: .7, lid: .3, look: [-.4, .6], ...talk('k', t, 1.6, .24), blush: true }; near = { e: [60, 90], h: [30, 60], hand: 'fist' }; tilt = .08 }
  else { sweat = false; f = { brow: .9, browUp: 1.2, closed: 'flat', mouth: 'o', open: .6, blush: true }; const u = t - T_SPRAY; dx = u > 0 ? Math.sin(t * 38) * 7 : 0; hop = u > 0 ? Math.abs(Math.sin(t * 17)) * 14 : 0; near = { e: [80, 40], h: [90, -110], hand: 'open' }; tilt = u > 0 ? -.1 : 0 }
  if (!f.closed && blink(t, 1.7) && t > 2) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX + dx, flip: true, face: f, arms: { near, far }, hop, headTilt: tilt, turn });
  santaHat(KX + dx, true, hop, tilt);
  if (sweat) for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1, x = KX + [-130, 140, -100][i], y = HY - 100 + p * 170; poly([[x, y - 26], ['q', x + 20, y + 8, x, y + 14], ['q', x - 20, y + 8, x, y - 26]], '#BDE8FF', null, 5) }
}
function battery(t) {
  const chew = Math.sin(t * 16) > 0;
  let f = { brow: .3, browUp: .5, look: [-.8, .1], mouth: 'smile', wide: .4, open: chew ? .3 : .08 }, near = { e: [30, 120], h: [-20, 100], hand: 'fist' }, far = { e: [30, 100], h: [-10, 40], hand: 'fist' }, tilt = 0, hop = 0, turn = .45;
  if (inL(2, t)) { const r = t > T_RAZAI; f = { brow: .5, browUp: 1, eye: 1.15, look: [0, .6], ...talk('b', t, 1.5, r ? .3 : .46) }; near = { e: [30, 90], h: [30, 30], hand: 'open' }; tilt = r ? -.08 : .05; hop = Math.abs(Math.sin(t * 7)) * (t > T_JAANTA ? 14 : 5); if (t > T_JAANTA) { f = { ...f, browUp: 1.3, look: [-.9, -.2] }; far = { e: [20, 60], h: [-60, -50], hand: 'point' } } }
  else if (t > L[2][2]) { f = { brow: .5, browUp: 1, eye: 1.1, look: [-.8, -.1], mouth: 'smile', wide: .4, open: chew ? .35 : .08 }; tilt = .06 }
  if (!f.closed && blink(t, .8) && t > 3) f = { ...f, closed: 'flat' };
  person(BATT, { x: BX, flip: true, face: f, arms: { near, far }, headTilt: tilt, turn, hop });
  santaHat(BX, true, hop, tilt);
  const nh = hand(BX, true, near, hop), fh = hand(BX, true, far, hop, 'far');
  if (t > T_BATT - 2 && t < L[2][1] + 2.7) { /* letter appears when he reads it */ }
  if (t >= L[2][1] + .6) letter(nh[0] + 10, nh[1] - 30, -.1, .9);
  candy(fh[0] + 6, fh[1] + 10, .8);
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
function buildShots() {
  const hy = HY - 24;
  SHOTS = [
    [0, 1.9, PX + 40, hy, -.04, .08],
    [T_KALU - .05, 2.5, PX + 40, hy, .05, .12],
    [L[1][1] - .04, 2.3, KX - 10, hy, -.05, .1],
    [T_LABEL, 1.15, 640, 1000, .02, .06],
    [L[2][1] - .04, 2.05, BX - 10, hy, .04, .12],
    [T_RAZAI - .1, 2.35, BX - 20, hy + 20, -.04, .1],
    [T_JAANTA - .1, 1.05, 630, 1020, 0, .05],
    [T_JAANTA + .45, 2.5, KX - 10, hy, .07, .14],
    [L[3][1] - .04, 2.0, PX + 40, hy, -.04, .1],
    [T_NAHA - .06, 2.6, PX + 60, hy, .05, .1],
    [L[4][1] - .04, 2.4, KX - 10, hy + 10, .04, .12],
    [E, 1.12, 620, 1010, 0, .03],
    [T_SPRAY + .15, 1.7, 420, hy + 60, .02, .1]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(T_KALU, .7, 22); shake(L[1][1], .5, 12); shake(T_JAANTA + .45, .5, 14); shake(T_NAHA, .6, 20); shake(T_SPRAY, .8, 14);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 130 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#F6E3C3'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); shadowBlob(PX, F + 8, 150, 24, .3); shadowBlob(KX, F + 8, 150, 24, .3); shadowBlob(BX, F + 8, 150, 24, .3);
    battery(t); kalu(t); priya(t); spray(t);
    c.restore();
  }
}
// ---------- motion graphics (screen space) ----------
function card(x, y, w, h, k, rot) { c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-w / 2 + 12, -h / 2 + 12, w, h, 28, '#2B1D16', null, 0); rrect(-w / 2, -h / 2, w, h, 28, '#FFFDF2', null, 7) }
function stamp(s, x, y, size, col, u, w) { const k = back(u / .18); c.save(); c.translate(x, y); c.rotate(-.1); c.scale(k, k); rrect(-w / 2, -size * .85, w, size * 1.7, 20, col, null, 8); txt(s, 0, 4, size, '#FFFFFF'); c.restore() }
function graphics(t) {
  if (t < T_KALU + .35) { c.save(); card(540, 560, 800, 250, 1 + Math.sin(t * 8) * .015, -.02); txt('"Dost... tere paseene ki BADBU se', 0, -70, 40, '#1E1814'); txt('meri aankhon mein paani aata hai...', 0, -20, 40, '#1E1814'); txt('PLEASE ye laga ke aaya kar."', 0, 30, 40, '#1E1814'); txt('- Tera Santa', 190, 88, 34, '#D7261E'); c.restore() }
  if (t >= T_BATT - .1 && t < L[2][1] - .04) { const u = t - T_BATT + .1; c.save(); card(540, 590, 760, 300, back(u / .2), .03); txt('TAG MIX-UP', 0, -112, 46, '#D7261E'); const sw = clamp((u - .25) / .5), a = lerp(-190, 190, sw), b = -a; for (const [x, nm, col] of [[a, 'PRIYA', '#FFD6E2'], [b, 'BATTERY', '#D6EAFF']]) { rrect(x - 90, -40, 180, 150, 14, col, null, 6); txt(nm, x, 20, 34, '#1E1814') } txt('<->', 0, 36, 60, '#1E1814'); c.restore() }
  if (t >= T_RAZAI && t < T_RAZAI + 1.9) { const u = t - T_RAZAI; c.save(); card(330, 500, 520, 240, back(u / .2), -.06); txt('Priya, tum meri zindagi ki', 0, -50, 36, '#1E1814'); txt('RAZAI ho', 0, 14, 76, '#D7261E'); txt('- tera chhupa deewana', 120, 86, 28, '#C9567A'); c.restore() }
  if (t >= T_TEEN - .1 && t < L[3][2] + .5) { const u = t - T_TEEN + .1; c.save(); card(540, 560, 760, 260, back(u / .2), .02); txt('CHHUP-CHHUP KE DEKHA', 0, -78, 40, '#1E1814'); txt(Math.round(lerp(0, 1095, clamp(u / .9))).toLocaleString('en-IN') + ' din', 0, -18, 70, '#D7261E'); txt('NAHAYA: ' + (t > T_NAHA ? '0 din' : '?'), 0, 66, t > T_NAHA ? 66 : 50, '#13857C'); c.restore() }
  if (t >= T_SPRAY + .5) stamp('GIFT DELIVERED', 540, 520, 70, '#13857C', t - T_SPRAY - .5, 800);
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t); graphics(t);
  c.restore();
  for (const tp of [T_KALU, T_JAANTA + .45, T_NAHA, T_SPRAY]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const rows = [[['Jab ', '#111'], ['SECRET SANTA', '#D7261E'], [' mein', '#111']], [['GIFT ', '#111'], ['SWAP', '#D7261E'], [' ho jaaye', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 50px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -90, 880, 180, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -34 + li * 70); x += ws[i] }) });
  c.restore();
  if (t < L[4][2] + .3) captions(groups, t, KEYS, 1665);
}
export const cues = [];
