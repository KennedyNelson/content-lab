// 2026-12-25 Kalu reel "Jaan de dunga" (lane d friend chat, ironic ending). Flat 2D bright cartoon (toon + kp), living room.
// Battery vows "jaan bhi maang le"; Kalu asks the Netflix password; Battery panics about Continue Watching; Peppa-Pig-only history; Kalu's own screen shows the same.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [], SHOTS = [];
const KEYS = /^(jaan|password|netflix|continue|peppa|pig|season|daddy|kuch|hanske|bhai)/i;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
let T_JAAN, T_KUCH, T_PASS, T_NFX, T_CW, T_PEPPA, T_SAAT, T_TEEN, T_DADDY, T_PAT, E_;
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_JAAN = wt(0, /^jaan/i, .5); T_KUCH = wt(2, /^kuch/i, .1); T_PASS = wt(3, /^password/i, .5) - .1; T_NFX = wt(4, /^Netflix/i, .1);
  T_CW = wt(4, /^Continue/i, .3); T_PEPPA = L[5][1] + .1; T_SAAT = wt(5, /^Saat/i, .4); T_TEEN = wt(5, /^Teen/i, .6);
  T_DADDY = L[6][1] + .05; T_PAT = L[6][2] - .35; E_ = L[6][2];
  buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const blink = (t, ph) => ((t + ph) % 3.2) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const talk = (k, t, g = 1.7, w = .34) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .08, .95), wide: w });
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
const KALU = { skin: '#8A5530', hair: 'curly', hairCol: '#14100D', top: 'tee', topCol: '#7B4BC4', pant: '#2F3A4A', shoe: '#F4F1E8', stubble: true };
const BATT = { skin: '#C98A5E', hair: 'topknot', hairCol: '#1B1411', specs: 'clear', specCol: '#14100D', top: 'shirt', topCol: '#E9B949', pant: '#3F5A8A', shoe: '#E5484D' };
const S = .86, F = 1620, BX = 290, KX = 800, Y0 = F - 245 * S;
const HY = Y0 - 675 * S;
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' };
const hand = (x, flip, a, hop = 0, k = 'near') => { const d = flip ? -1 : 1, sx = k === 'near' ? -70 : 78, sy = k === 'near' ? -300 : -312; return [x + (sx + a.h[0]) * S * d, Y0 + (-hop - 205 + sy + a.h[1]) * S] };
const person = (look, o) => kpSeated({ ...look, s: S, stand: 1, straight: true, turn: .5, y: Y0, ...o });
function room(t) {
  c.fillStyle = '#CFE8E2'; c.fillRect(-1400, -900, 4200, 2600);
  for (let x = -1350; x < 2800; x += 180) for (let y = -760; y < 1350; y += 180) fillEll(x + ((y / 180) % 2 ? 90 : 0), y, 7, 7, 'rgba(70,140,130,.18)');
  // window with night sky
  rrect(-120, 120, 360, 460, 18, '#2A3A66', null, 9); line([[60, 120], [60, 580]], 8, '#F4F1E8', false); line([[-120, 350], [240, 350]], 8, '#F4F1E8', false); for (const [x, y] of [[-40, 220], [150, 260], [20, 450], [170, 480]]) fillEll(x, y, 7, 7, '#FFF3C4');
  // wall frames
  rrect(1060, 180, 250, 190, 12, '#FFD02B', null, 8); rrect(1090, 210, 190, 130, 8, '#F4F1E8', null, 5); rrect(760, 140, 220, 160, 12, '#FF8A1F', null, 8);
  // sofa
  rrect(380, 960, 920, 260, 60, '#B5483E', null, 8); rrect(340, 1060, 120, 330, 50, '#9C3B33', null, 8); rrect(1240, 1060, 120, 330, 50, '#9C3B33', null, 8); rrect(380, 1180, 920, 220, 30, '#C95448', null, 8); rrect(520, 1000, 190, 160, 30, '#FFD02B', null, 7);
  // floor
  c.fillStyle = '#E8B77A'; c.fillRect(-1400, 1420, 4200, 1400); line([[-1400, 1420], [2800, 1420]], 10, '#9A6844', false);
  for (let y = 1560; y < 2600; y += 150) line([[-1400, y], [2800, y]], 4, '#C89558', false);
  rrect(380, 1450, 700, 90, 20, '#FF6F91', null, 7);
  // plant
  rrect(1330, 1260, 90, 170, 12, '#C9922E', null, 7); for (const a of [-.6, -.2, .3, .7]) { c.save(); c.translate(1375, 1260); c.rotate(a); fillEll(0, -90, 34, 100, '#2E8B4E'); c.restore() }
}
function phone(x, y, rot, k = 1, screen = '#101018') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-44, -80, 88, 160, 14, '#1E1814', null, 5); rrect(-36, -68, 72, 128, 8, screen, null, 0); c.restore() }
const lineIdx = t => { let r = 0; for (let i = 0; i < L.length; i++) if (t >= L[i][1] - .03) r = i; return r };
function person_battery(t) {
  const li = lineIdx(t);
  const dark = t > T_PEPPA - .2;
  let f = { brow: .4, browUp: .8, look: [.8, 0], ...talk('b', t, 1.7, .5) }, near = { e: [40, 110], h: [-10, 20], hand: 'fist' }, far = { e: [30, 100], h: [-10, 40], hand: 'fist' }, tilt = 0, hop = 0, turn = .5, dx = 0, sweat = false, tears = false;
  if ((li === 0)) { const j = t > T_JAAN; f = { brow: -.2, browUp: 1.3, eye: 1.2, look: [.8, -.1], ...talk('b', t, 2.0, .6), tears: true }; near = { e: [60, 40], h: [30, -20], hand: 'fist' }; far = { e: [110, 50], h: [150, -60], hand: 'open' }; hop = j ? Math.abs(Math.sin(t * 12)) * 20 : 4; tilt = -.05; tears = true }
  else if ((li === 1)) { f = { brow: .4, browUp: .9, eye: 1.2, look: [.9, 0], mouth: 'smile', wide: .5 }; near = { e: [60, 40], h: [30, -20], hand: 'fist' }; tilt = .04 }
  else if ((li === 2)) { const k = t > T_KUCH; f = { brow: -.4, browUp: 1.5, eye: 1.35, pupil: .5, look: [.9, 0], ...talk('b', t, 2.1, .6), tears: true }; near = { e: [70, 30], h: [30, -30], hand: 'fist' }; far = { e: [100, 20], h: [140, -70], hand: 'fist' }; hop = Math.abs(Math.sin(t * 10)) * 20; dx = Math.sin(t * 25) * 3; tears = true }
  else if ((li === 3)) { const p = t > T_PASS; f = { brow: .6, browUp: 1.2, eye: 1.3, pupil: p ? .2 : .5, look: [.9, 0], mouth: p ? 'o' : 'smile', open: .6, wide: .4 }; near = { e: [60, 60], h: [20, -10], hand: 'fist' }; tilt = p ? -.06 : 0; dx = p ? Math.sin(t * 40) * 5 : 0; sweat = p }
  else if ((li === 4)) { const c2 = t > T_CW; f = { brow: .9, browUp: 1.9, eye: 1.5, pupil: .18, look: [.9, -.2], ...talk('b', t, 2.2, .7) }; near = { e: [70, 0], h: [160, -120], hand: 'open' }; far = { e: [-90, -10], h: [-120, -130], hand: 'open' }; dx = Math.sin(t * 44) * (c2 ? 11 : 7); hop = Math.abs(Math.sin(t * 15)) * 26; sweat = true; tears = true }
  else if ((li === 5)) { f = { brow: .8, browUp: 1.3, eye: 1.3, pupil: .2, look: [.9, .3], mouth: 'grit', wide: .4 }; near = { e: [40, 70], h: [20, 20], hand: 'fist' }; sweat = true; dx = Math.sin(t * 30) * 4; tilt = .07 }
  else { const u = t - T_DADDY; f = { brow: .9, browUp: 1.8, eye: 1.4, pupil: .35, look: [.9, .4], ...talk('b', t, 2.1, .62), tears: true }; near = { e: [60, 70], h: [10, -60], hand: 'fist' }; far = { e: [20, 120], h: [20, 40], hand: 'fist' }; tilt = clamp(u / 4) * .12; hop = u < 1 ? Math.abs(Math.sin(t * 12)) * 12 : 0; tears = true; if (t > L[6][2] - .8) f = { ...f, mouth: 'flat' } }
  if (!f.closed && blink(t, .8) && t > 3) f = { ...f, closed: 'flat' };
  person(BATT, { x: BX + dx, face: f, arms: { near, far }, headTilt: tilt, turn, hop });
  if (sweat) for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1, x = BX + [-120, 130, -90][i], y = HY - 100 + p * 170; poly([[x, y - 26], ['q', x + 20, y + 8, x, y - 20 + 34], ['q', x - 20, y + 8, x, y - 26]], '#BDE8FF', null, 5) }
}
function person_kalu(t) {
  const li = lineIdx(t);
  let f = { brow: .2, browUp: .6, look: [-.8, 0], mouth: 'smile', wide: .4 }, near = { e: [70, 80], h: [100, 10], hand: 'open' }, far = { e: [16, 150], h: [124, 266], hand: 'rest' }, tilt = 0, hop = 0, dx = 0, turn = .5, ph = false;
  if ((li === 0)) { f = { brow: .3, browUp: .8, eye: 1.2, look: [-.8, 0], mouth: 'smile', wide: .46 }; tilt = .04 }
  else if ((li === 1)) { f = { brow: .5, browUp: 1.7, eye: 1.45, pupil: .6, look: [-.9, -.1], ...talk('k', t, 1.9, .56), blush: true }; near = { e: [90, 30], h: [140, -60], hand: 'open' }; far = { e: [-90, 20], h: [-130, -70], hand: 'open' }; hop = Math.abs(Math.sin(t * 11)) * 16; tilt = -.05 }
  else if ((li === 2)) { f = { brow: .5, browUp: 1.3, eye: 1.3, look: [-.9, 0], mouth: 'smile', wide: .46, open: .1 }; near = { e: [90, 30], h: [140, -60], hand: 'open' }; tilt = .05 }
  else if ((li === 3)) { const p = t > T_PASS; f = p ? { brow: -.6, browUp: .3, lid: .35, look: [-.9, 0], ...talk('k', t, 1.5, .4), mouth: 'smirk' } : { brow: .4, browUp: .8, lid: .1, look: [-.9, 0], ...talk('k', t, 1.4, .3) }; near = { e: [80, 40], h: [240, 70], hand: 'open' }; ph = true; tilt = p ? -.08 : .03 }
  else if ((li === 4)) { f = { brow: -.7, browUp: .4, lid: .35, look: [-.9, 0], mouth: 'smirk', wide: .5 }; near = { e: [80, 40], h: [240, 70], hand: 'open' }; ph = true; turn = .45 }
  else if ((li === 5)) { const s = t > T_SAAT; f = { brow: .8, browUp: s ? 1.9 : 1.1, eye: s ? 1.5 : 1.25, pupil: s ? .15 : .4, look: [-.9, .2], ...talk('k', t, 1.8, s ? .6 : .3) }; near = { e: [60, 70], h: [240, 80], hand: 'open' }; ph = true; dx = s ? Math.sin(t * 36) * 6 : 0; tilt = .05 }
  else { const pat = t > T_PAT; f = { brow: .6, browUp: .6, lid: .3, look: pat ? [.1, .6] : [-.9, 0], mouth: pat ? 'o' : 'flat', open: .3, blush: true }; near = pat ? { e: [100, -10], h: [210, -140], hand: 'open' } : { e: [70, 80], h: [60, 10], hand: 'open' }; far = { e: [20, 140], h: [30, 250], hand: 'rest' }; ph = !pat; tilt = pat ? -.06 : .04 }
  if (!f.closed && blink(t, 1.7) && t > 2) f = { ...f, closed: 'flat' };
  person(KALU, { x: KX + dx, flip: true, face: f, arms: { near, far }, hop, headTilt: tilt, turn });
  if (ph) { const h = hand(KX + dx, true, near, hop); phone(h[0] - 10, h[1] - 40, -.1, 1, t > T_PEPPA - .5 && t < L[6][1] ? '#E5242B' : '#101018') }
}
// ---------- camera: [start, zoom, cx, cy, roll, push] ----------
function buildShots() {
  const hb = HY - 20, hk = HY - 20;
  SHOTS = [
    [0, 1.95, BX + 10, hb, -.04, .08],
    [T_JAAN - .05, 2.4, BX + 20, hb, .04, .1],
    [L[1][1] - .04, 2.3, KX - 10, hk, -.05, .1],
    [L[2][1] - .04, 2.3, BX + 20, hb, .05, .12],
    [L[3][1] - .04, 1.1, 560, 800, 0, .05],
    [L[3][1] + .5, 2.5, KX - 10, hk, -.06, .12],
    [T_PASS + .05, 3.0, KX - 20, hk + 10, .03, .1],
    [L[4][1] - .04, 2.5, BX + 20, hb, .06, .14],
    [T_CW - .08, 1.2, 540, 820, 0, .04],
    [L[5][1] - .04, 2.3, KX - 10, hk, -.04, .1],
    [T_SAAT - .05, 3.0, KX - 20, hk + 10, .04, .12],
    [L[6][1] - .04, 2.2, BX + 20, hb, .0, .12],
    [T_PAT - .2, 1.1, 560, 800, 0, .04],
    [E_ - .05, 3.1, KX - 20, hk + 20, -.03, .1]];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, Math.min(nx - s[0], 3.5)));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(T_JAAN, .5, 16); shake(T_KUCH, .5, 18); shake(T_PASS, .5, 14); shake(T_NFX, .7, 24); shake(T_SAAT, .5, 18); shake(T_DADDY, .5, 12);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 130 + Math.sin(t * 1.1) * 10, cy: s[3] + sy + Math.cos(t * .9) * 8, rot: s[4] * (1 + p * .4), blur };
}
function scene(t) {
  const cm = cam(t); c.fillStyle = '#CFE8E2'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    room(t); shadowBlob(BX, F + 8, 150, 24, .3); shadowBlob(KX, F + 8, 150, 24, .3);
    person_battery(t); person_kalu(t);
    c.restore();
  }
}
// ---------- motion graphics (screen space) ----------
function card(x, y, w, h, k, rot) { c.translate(x, y); c.rotate(rot); c.scale(k, k); rrect(-w / 2 + 12, -h / 2 + 12, w, h, 28, '#2B1D16', null, 0); rrect(-w / 2, -h / 2, w, h, 28, '#FFFDF2', null, 7) }
function heart(x, y, k, col) { c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-90, -30, -50, -90, 0, -40); c.bezierCurveTo(50, -90, 90, -30, 0, 30); c.fillStyle = col; c.fill(); c.lineWidth = 8; c.strokeStyle = '#2B1D16'; c.stroke(); c.restore() }
function tile(x, y, w, h, title, sub, col, prog, k = 1) { c.save(); c.translate(x, y); c.scale(k, k); rrect(-w / 2, -h / 2, w, h, 18, col, null, 6); txt(title, 0, -22, 38, '#FFFFFF'); txt(sub, 0, 24, 28, '#FFF3C4', 700); rrect(-w / 2 + 14, h / 2 - 30, w - 28, 12, 6, '#3A2A20', null, 0); rrect(-w / 2 + 14, h / 2 - 30, (w - 28) * prog, 12, 6, '#FFD02B', null, 0); c.restore() }
function graphics(t) {
  // l1: heart pulse on JAAN
  if (t >= T_JAAN - .1 && t < T_JAAN + 1.2) { const u = t - T_JAAN + .1; heart(540, 620, back(u / .25) * (1 + Math.sin(u * 14) * .06), '#E5242B') }
  // l4: lock + key pops at PASSWORD
  if (t >= T_PASS && t < T_PASS + 1.4) { const u = t - T_PASS; c.save(); card(540, 470, 420, 200, back(u / .2), -.04); rrect(-170, -50, 100, 80, 12, '#FFD02B', null, 7); c.beginPath(); c.arc(-120, -56, 34, Math.PI, 0); c.lineWidth = 14; c.strokeStyle = '#2B1D16'; c.stroke(); txt('****', 70, -10, 70, '#2B1D16'); c.restore() }
  // l5-l6-l7: continue watching board
  const b0 = L[4][2] - .55, b1 = E_ - 1.9;
  if (t >= b0 && t < b1) { const u = t - b0, k = back(u / .22) * .78; c.save(); card(540, 520, 940, 400, k, .0); txt('Continue Watching', 0, -150, 52, '#2B1D16'); const ts = [['Peppa Pig', 'S1-S7 (1st time)', '#E0568B', .92], ['Peppa Pig', 'S1-S7 (2nd time)', '#3B8EDB', .88], ['Peppa Pig', 'S1-S7 (3rd time)', '#13857C', .97]]; ts.forEach((tl, i) => { const a = clamp((u - .25 - i * .12) / .2); if (a > 0) tile(-310 + i * 310, 20, 290, 230, tl[0], tl[1], tl[2], tl[3], back(a)) }); c.restore();
    if (t > T_SAAT) { const v = t - T_SAAT; c.save(); c.translate(790, 735); c.rotate(-.1); const k2 = back(v / .18) * .8; c.scale(k2, k2); rrect(-120, -50, 240, 100, 20, '#E5242B', null, 7); txt('7 SEASONS', 0, 2, 44, '#FFFFFF'); c.restore() }
    if (t > T_TEEN) { const v = t - T_TEEN; c.save(); c.translate(290, 735); c.rotate(.08); const k2 = back(v / .18) * .8; c.scale(k2, k2); rrect(-130, -52, 260, 104, 20, '#13857C', null, 7); txt('3 TIMES', 0, 2, 48, '#FFFFFF'); c.restore() } }
  // last beat: Kalu's own screen
  if (t >= E_ - 1.55) { const u = t - (E_ - 1.55), k = back(u / .22); c.save(); card(540, 500, 760, 290, k * .85, -.03); txt('Kalu: Continue Watching', 0, -95, 40, '#2B1D16'); tile(0, 25, 500, 160, 'Peppa Pig', 'S8 E12 (ab bhi)', '#E0568B', .35, 1); c.restore() }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  scene(t); graphics(t);
  c.restore();
  for (const tp of [T_JAAN, T_KUCH, T_NFX, T_SAAT, E_ - 1.55]) { const pf = clamp(1 - Math.abs(t - tp) / .08); if (pf > 0) { c.save(); c.globalAlpha = pf * .4; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  // top setup line
  const rows = [[['Jab dost bole: ', '#111'], ['"jaan bhi maang le"', '#D7261E']]];
  c.save(); c.translate(W / 2, 250); c.font = '800 50px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-460, -70, 920, 140, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach(parts => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, 0); x += ws[i] }) });
  c.restore();
  if (t < L[6][2] + .3) captions(groups, t, KEYS, 1665);
}
export const cues = [];
