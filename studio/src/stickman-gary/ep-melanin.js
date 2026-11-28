// 2026-11-28 Professor Kaalu "Kaun jalta hai? (melanin)": rage-bait hook (Battery mocks Kalu's colour), karma (Battery sunburns), then the knowledge (melanin = natural sunscreen) and the lesson.
// Cricket ground, Kalu (right, fedora + shades, canon) and Battery (left, specs). Words/env/meta come from episodes/2026-11-28-melanin/data.
import { W, H, bind, ctx, lerp, clamp, mix, label, captions, groupWords, finish, poly, ell, fillEll, fillPoly, line, rrect, layer, blurred, shadowBlob } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
import { KALU_CHILL, BATTERY } from '../toon/kalu.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const TL = META.lines;                               // [sp,start,end] per line (0 b hook,1 k,2 n,3 b scream,4 k pivot,5 n fact,6 k jab,7 b sorry,8 k sunscreen,9 n lesson)
let c, groups = [], WORDS = [];
const KEYS = /(मेलेनिन|यूवी|टमाटर|कालू|सनस्क्रीन|धूप|जल|ताकत|रंग|सोख)/;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w); WORDS = w }
const env = (k, t) => { const a = ENV[k]; return a ? (a[Math.min(a.length - 1, Math.max(0, Math.floor(t * 30)))] || 0) : 0 };
const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
const seg = (t, a, b) => sm((t - a) / (b - a));
const nz = (t, k) => Math.sin(t * 17.3 + k) * .5 + Math.sin(t * 9.1 + k * 2) * .5;
const speaking = (sp, t) => TL.some(([s, a, b]) => s === sp && t >= a - .05 && t <= b);
const wordT = (txt, line) => { const w = WORDS.find(x => x.line === line && x.w.includes(txt)); return w ? w.s : TL[line][1] };
const S = .92, HY = 1090, LIFT = 205, LEN = 146, FLOOR = HY + 252, SH = { near: [-70, -300], far: [78, -312] };
const BX = 300, KX = 790, HYS = HY - LIFT * S;
const KAL = { ...KALU_CHILL, hat: true, sun: true, hair: 'kaluSq', hairCol: '#1B1411', top: 'tee', topCol: '#C8402F', pant: '#2B3A57', shorts: false, shoe: '#EDEDE8' };
const BAT0 = { ...BATTERY, suit: false, top: 'tee', topCol: '#F2EBD8', pant: '#E7DFC9', shoe: '#EDEDE8', specs: 'clear', specCol: '#1A1A1E' };
function ik(X, flip, hy, side, tx, ty) {
  const lx = flip ? (X - tx) / S : (tx - X) / S, ly = (ty - hy) / S, s0 = SH[side];
  let rx = lx - s0[0], ry = ly - s0[1]; const d0 = Math.hypot(rx, ry) || 1, mx = 2 * LEN * .985; if (d0 > mx) { rx *= mx / d0; ry *= mx / d0 }
  const d = Math.hypot(rx, ry), hh = Math.sqrt(Math.max(0, LEN * LEN - d * d / 4)); let px = -ry / d, py = rx / d; if (py < 0) { px = -px; py = -py }
  return { e: [rx / 2 + px * hh, ry / 2 + py * hh], h: [rx, ry] };
}
const reach = (X, flip, side, lx, ly, hand = 'rest') => ({ ...ik(X, flip, HYS, side, X + (flip ? -1 : 1) * S * lx, HYS + S * ly), hand });
const handWorld = (X, flip, a, side) => [X + (flip ? -1 : 1) * S * (SH[side][0] + a.h[0]), HYS + S * (SH[side][1] + a.h[1])];
// ---------- set ----------
function groundLayer() {
  return layer('ground', 1080, 1920, () => {
    const g = ctx();
    const sky = g.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#6CC4F0'); sky.addColorStop(1, '#D9F1FB'); g.fillStyle = sky; g.fillRect(0, 0, 1080, 1000);
    g.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, s] of [[170, 250, 1], [560, 160, .8], [900, 390, .9]]) { for (const [dx, dy, r] of [[0, 0, 60], [55, 10, 48], [-55, 14, 44], [20, -26, 40]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill() } }
    // tree line + stands
    g.fillStyle = '#3F7F3A'; for (let x = -40; x < 1140; x += 110) { g.beginPath(); g.arc(x, 900, 95 + (x * 7 % 40), 0, 7); g.fill() }
    g.fillStyle = '#2F6A2E'; for (let x = 30; x < 1140; x += 150) { g.beginPath(); g.arc(x, 940, 80 + (x * 3 % 30), 0, 7); g.fill() }
    // grass, mowed stripes
    g.fillStyle = '#5DAA45'; g.fillRect(0, 930, 1080, 990);
    for (let i = 0; i < 12; i++) { g.fillStyle = i & 1 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.05)'; g.fillRect(0, 930 + i * 85, 1080, 85) }
    // boundary rope + pitch strip
    g.strokeStyle = '#F3F3EE'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 960); g.lineTo(1080, 960); g.stroke();
    g.fillStyle = '#D6B27A'; g.beginPath(); g.moveTo(330, 1330); g.lineTo(750, 1330); g.lineTo(900, 1920); g.lineTo(180, 1920); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.beginPath(); g.moveTo(300, 1500); g.lineTo(780, 1500); g.stroke();
    // stumps
    for (const x of [96, 120, 144]) { g.fillStyle = '#E9D3A1'; g.fillRect(x, 1105, 11, 150); g.strokeStyle = '#6B4A22'; g.lineWidth = 3; g.strokeRect(x, 1105, 11, 150) }
    g.fillStyle = '#C9A25E'; g.fillRect(100, 1098, 24, 8); g.fillRect(128, 1098, 24, 8);
  });
}
function sun(t) {
  const arc = seg(t, TL[2][1] - .3, TL[2][1] + .8);                      // the sun races across the sky after "do ghante baad"
  const x = lerp(870, 230, arc), y = lerp(250, 300, arc) - Math.sin(arc * Math.PI) * 120, r = lerp(95, 135, seg(t, TL[2][1], TL[3][1])), hot = seg(t, TL[2][1], TL[3][1]);
  c.save(); const gl = c.createRadialGradient(x, y, r * .4, x, y, r * 3.4); gl.addColorStop(0, `rgba(255,236,140,${.55 + .25 * hot})`); gl.addColorStop(1, 'rgba(255,236,140,0)'); c.fillStyle = gl; c.fillRect(0, 0, 1080, 1000);
  c.translate(x, y); c.rotate(t * .4); c.strokeStyle = '#FFC93B'; c.lineWidth = 14; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r1 = r * 1.2, r2 = r * (1.55 + .12 * Math.sin(t * 6 + i)); c.beginPath(); c.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); c.stroke() }
  c.restore(); fillEll(x, y, r, r, hot > .5 ? '#FFB020' : '#FFD84A'); c.save(); c.strokeStyle = '#E58F12'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore();
  return [x, y];
}
// ---------- characters ----------
const BURN0 = TL[2][1] + .1, BURN1 = TL[3][1] + .5;
const burn = (t) => seg(t, BURN0, BURN1);
function battery(t) {
  const sp = speaking('b', t), bn = burn(t), hop = t >= TL[3][1] - .1 && t < TL[3][2] + .4 ? Math.abs(Math.sin((t - TL[3][1]) * 9)) * 26 : 0;
  let f = { brow: -.15, look: [.9, 0], mouth: 'smirk', wide: .3 };
  if (t < TL[0][1] + .01) f = { ...f };
  if (sp) f = { brow: -.2, look: [.9, 0], mouth: 'talk', open: clamp(env('b', t) * .95, .2, .8), wide: .3 + .1 * bn, wideNow: nz(t * 1.7, 5) * .25 };
  if (t >= TL[0][2] - .6 && t < TL[0][2] + .1) f = { ...f, mouth: 'laugh', open: .8 + .2 * Math.sin(t * 25) };    // chuckle at the end of the hook
  if (t >= TL[1][1] && t < TL[1][2] + .2 && !sp) f = { brow: .1, look: [.9, .1], mouth: 'smirk', wide: .3 };
  if (t >= TL[2][1] - .2 && t < TL[3][1] - .1) f = { brow: .35, look: [.9, .15], mouth: 'flat', wide: .3, lid: .3, tears: false };
  if (t >= TL[3][1] - .1 && t < TL[3][2] + .6) f = { brow: .9, look: [.9, -.1], mouth: sp ? 'talk' : 'o', open: sp ? clamp(env('b', t) * 1.1, .4, 1) : .9, wide: .5, wideNow: nz(t * 3, 2) * .3, tears: true, pupil: .8 };
  if (t >= TL[3][2] + .6 && t < TL[7][1] - .1) f = { brow: .7, look: [.9, .2], mouth: 'sad', wide: .3, tears: bn > .5 };
  if (t >= TL[7][1] - .1) f = { brow: .55, look: [.9, .15], mouth: sp ? 'talk' : 'sad', open: clamp(env('b', t) * .8, .15, .6), wide: .3, wideNow: nz(t * 1.7, 5) * .2, tears: false };
  if (t >= TL[8][1] + .3) f = { brow: -.1, look: [.9, 0], mouth: 'smile', wide: .3 };
  let near = reach(BX, false, 'near', -60, -70, 'rest'), far = reach(BX, false, 'far', 60, -80, 'rest');
  const waving = t >= TL[3][1] - .1 && t < TL[3][2] + .5;
  if (t >= TL[0][1] && t < TL[0][2] + .2) { near = reach(BX, false, 'near', 150 + Math.sin(t * 6) * 12, -250, 'point'); far = reach(BX, false, 'far', 30, -110, 'fist') }   // points at Kalu
  if (t >= TL[1][1] && t < TL[2][1] - .3) { near = reach(BX, false, 'near', 40, -160, 'fist'); far = reach(BX, false, 'far', 60, -150, 'fist') }
  if (waving) { near = reach(BX, false, 'near', -110 + Math.sin(t * 14) * 25, -330, 'open'); far = reach(BX, false, 'far', -40 + Math.cos(t * 14) * 25, -190, 'open') }   // flails, hands on the burnt back
  if (t >= TL[3][2] + .5 && t < TL[7][1] - .2) { near = reach(BX, false, 'near', -80, -190, 'fist'); far = reach(BX, false, 'far', 20, -120, 'rest') }
  if (t >= TL[8][1] + .5) { near = reach(BX, false, 'near', 110, -270, 'open'); far = reach(BX, false, 'far', 50, -110, 'rest') }
  const skin = mix(BATTERY.skin, '#D9442B', bn);
  return { face: f, arms: { near, far }, skin, hop, lean: waving ? -.05 + Math.sin(t * 9) * .02 : .01, tilt: waving ? Math.sin(t * 10) * .06 : t >= TL[3][2] + .5 && t < TL[8][1] ? .07 : .0, bn };
}
function kalu(t) {
  const sp = speaking('k', t);
  let f = { brow: -.15, look: [.9, 0], mouth: 'flat', wide: .3 };
  if (sp) f = { brow: t >= TL[4][1] ? -.3 : -.1, look: [.9, 0], mouth: 'talk', open: clamp(env('k', t) * .6, .1, .38), wide: .16, wideNow: nz(t * 1.2, 1) * .08 };
  if (t >= TL[0][1] && t < TL[0][2] - .3) f = { ...f, brow: -.45 };                                   // unimpressed by the bait
  if (t >= TL[3][1] && t < TL[7][1] - .1 && !sp) f = { brow: .15, browUp: .5, look: [.9, 0], mouth: 'smirk', wide: .3 };
  let near = reach(KX, true, 'near', -60, -70, 'rest'), far = reach(KX, true, 'far', 60, -80, 'rest');
  if (t >= TL[1][1] - .1 && t < TL[1][2]) { near = reach(KX, true, 'near', 130, -280 + Math.sin(t * 5) * 8, 'point') }
  if (t >= TL[4][1] - .1 && t < TL[4][2]) { near = reach(KX, true, 'near', 90, -290, 'open'); far = reach(KX, true, 'far', 40, -140, 'fist') }
  if (t >= TL[6][1] - .1 && t < TL[6][2] + .2) { near = reach(KX, true, 'near', 150, -300 + Math.sin(t * 7) * 6, 'point'); far = reach(KX, true, 'far', 40, -130, 'fist') }
  if (t >= TL[8][1] - .2 && t < TL[8][2] + .3) { near = reach(KX, true, 'near', 150, -250, 'fist') }
  return { face: f, arms: { near, far }, tilt: Math.sin(t * 1.4) * .01 };
}
function bottle(x, y, s, rot) {
  const g = ctx(); g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rrect(-34, -70, 68, 120, 14, '#FFFFFF', null, 4); rrect(-18, -100, 36, 36, 8, '#F2A93B', null, 4); rrect(-34, -20, 68, 44, 4, '#2FA0D8', null, 0);
  g.fillStyle = '#fff'; g.font = '900 24px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SPF', 0, -4); g.fillText('50', 0, 14); g.restore();
}
function tomato(x, y, s, a) {
  const g = ctx(); g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); fillEll(0, 0, 54, 48, '#E23B2C'); g.strokeStyle = '#7A1A12'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 54, 48, 0, 0, 7); g.stroke();
  fillPoly([[-24, -40], [-8, -30], [0, -52], [8, -30], [26, -40], [14, -22], [-14, -22]], '#2F8F3A'); g.restore();
}
// ---------- knowledge panel ----------
function sunIcon(x, y, r, a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.strokeStyle = '#FFB020'; c.lineWidth = r * .16; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283; c.beginPath(); c.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); c.lineTo(Math.cos(an) * r * 1.75, Math.sin(an) * r * 1.75); c.stroke() } fillEll(0, 0, r, r, '#FFD84A'); c.restore() }
function txt(s, x, y, size, col = '#2A1A10', o = {}) { c.save(); c.font = `${o.w || 900} ${size}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.lineWidth = o.sw || size * .2; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function panel(t) {
  const a0 = TL[5][1] - .25, a1 = TL[5][2] + .15, u = seg(t, a0, a0 + .45) * (1 - seg(t, a1 - .3, a1)); if (u <= 0) return;
  const tt = t - TL[5][1];
  c.save(); c.globalAlpha = u; c.translate(W / 2, 800); c.scale(.86 + .14 * u, .86 + .14 * u); c.translate(-W / 2, -800);
  rrect(50, 150, 980, 1340, 44, '#FFF6E2', null, 8);
  txt('मेलेनिन = कुदरती सनस्क्रीन', W / 2, 250, 66, '#2A1A10', { w: 900 });
  c.fillStyle = '#FFC93B'; c.fillRect(190, 300, 700, 12);
  // two skin cross-sections
  const blocks = [[110, 'हल्की त्वचा', '#F2C9A0', false], [570, 'गहरी त्वचा', '#8A5536', true]];
  for (const [x0, name, col, dark] of blocks) {
    const w = 400; txt(name, x0 + w / 2, 395, 50, '#2A1A10');
    rrect(x0, 760, w, 70, 12, mix(col, '#000000', .06), null, 5);
    rrect(x0, 830, w, 300, 12, mix(col, '#B04040', .35), null, 5);
    if (dark) for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) fillEll(x0 + 42 + i * 39 + (j ? 18 : 0), 778 + j * 30, 11, 8, '#3A1F12');
    // rays
    for (let i = 0; i < 4; i++) {
      const rx = x0 + 60 + i * 93, ph = ((tt * .9 + i * .23) % 1), top = 470, stop = dark ? 770 : 1080;
      const y = lerp(top, stop, ph); c.strokeStyle = '#FFB020'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(rx, Math.max(top, y - 90)); c.lineTo(rx, y); c.stroke();
      c.fillStyle = '#FFB020'; c.beginPath(); c.moveTo(rx - 16, y - 6); c.lineTo(rx + 16, y - 6); c.lineTo(rx, y + 22); c.closePath(); c.fill();
      if (dark && ph > .93) { c.strokeStyle = '#FFE066'; c.lineWidth = 5; for (let k = 0; k < 5; k++) { const an = -Math.PI + k * Math.PI / 4; c.beginPath(); c.moveTo(rx + Math.cos(an) * 14, 770 + Math.sin(an) * 14); c.lineTo(rx + Math.cos(an) * 32, 770 + Math.sin(an) * 32); c.stroke() } }
      if (!dark && ph > .85) { txt('✕', rx, 1010, 46, '#D92B2B', { w: 900 }) }
    }
    txt(dark ? 'UV रुका ✔' : 'UV अंदर!', x0 + w / 2, 1190, 54, dark ? '#1F7A3A' : '#C0302B');
  }
  sunIcon(540, 470, 46); txt('यूवी किरणें', 700, 468, 40, '#B36B00');
  // evolution bar (appears with "तेज़ धूप वाले इलाकों में")
  const b = seg(t, TL[5][1] + 5.6, TL[5][1] + 6.4);
  if (b > 0) { c.save(); c.globalAlpha = b; rrect(90, 1260, 900, 200, 30, '#FFE9B8', null, 5);
    const cols = ['#4A2A1A', '#6B3F26', '#8A5536', '#B07A52', '#D8A67D', '#F2C9A0']; cols.forEach((col, i) => { rrect(120 + i * 140, 1330, 130, 60, 14, col, null, 4); sunIcon(185 + i * 140, 1300, 22 - i * 2.2) });
    txt('ज़्यादा धूप → गहरी त्वचा', W / 2, 1425, 40, '#2A1A10'); c.restore() }
  c.restore();
}
// ---------- camera ----------
function camera(t) {
  const K = [[0, 1.05, 540, 960], [TL[0][1] + .05, 1.55, 400, 880], [TL[0][2] - .2, 1.05, 540, 960], [TL[1][1] + .1, 1.55, 760, 880], [TL[2][1] - .3, 1.0, 540, 960], [TL[3][1] - .1, 1.75, 330, 900], [TL[4][1] - .1, 1.7, 770, 880], [TL[5][2], 1.0, 540, 960],
    [TL[6][1] - .1, 1.6, 760, 880], [TL[7][1] - .1, 1.6, 330, 900], [TL[8][1] - .1, 1.15, 540, 960], [TL[9][1] - .2, 1.0, 540, 960]];
  let i = 0; while (i + 1 < K.length && t >= K[i + 1][0]) i++;
  const k = K[i], n = K[i + 1], u = n ? seg(t, Math.max(k[0], n[0] - .4), n[0]) : 0, tgt = n ? [lerp(k[1], n[1], u), lerp(k[2], n[2], u), lerp(k[3], n[3], u)] : [k[1], k[2], k[3]];
  const drift = 1 + (t - k[0]) * .008; return { z: tgt[0] * drift, cx: tgt[1], cy: tgt[2] };
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const cm = camera(t);
  c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.cx, -cm.cy);
  c.drawImage(groundLayer(), 0, 0); const [sx, sy] = sun(t);
  const bs = battery(t), ks = kalu(t);
  shadowBlob(BX - 10, FLOOR + 8, 190, 24, .25); shadowBlob(KX - 10, FLOOR + 8, 190, 24, .25);
  kpSeated({ ...BAT0, skin: bs.skin, x: BX, y: HY - bs.hop, s: S, flip: false, stand: 1, face: bs.face, arms: bs.arms, headTilt: bs.tilt, lean: bs.lean, turn: .55 });
  kpSeated({ ...KAL, x: KX, y: HY, s: S, flip: true, stand: 1, face: ks.face, arms: ks.arms, headTilt: ks.tilt, turn: .55 });
  // heat on Battery: steam + sweat + tomato pop
  if (bs.bn > .3 && t < TL[9][1]) { c.save(); c.globalAlpha = .5 * bs.bn; c.strokeStyle = '#FFFFFF'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = BX - 90 + i * 56, ph = (t * .9 + i * .27) % 1; c.beginPath(); c.moveTo(x, HYS - 250 - ph * 120); c.bezierCurveTo(x + 18, HYS - 280 - ph * 120, x - 18, HYS - 310 - ph * 120, x, HYS - 340 - ph * 120); c.stroke() } c.restore() }
  { const tw = wordT('टमाटर', 3); const u = seg(t, tw, tw + .25) * (1 - seg(t, tw + 1.1, tw + 1.4)); if (u > 0) tomato(BX + 40, HYS - 650 - u * 30, .9 + .3 * u, u) }
  if (t >= TL[8][1] + .9 && t < TL[9][1] + .3) { const u = seg(t, TL[8][1] + .9, TL[8][1] + 1.3); bottle(lerp(KX - 160, BX + 210, u), HYS - 330 - Math.sin(u * 3.14) * 90, 1.0, lerp(.6, -.2, u)) }
  c.restore();
  // warm heat tint after the time jump
  { const h = seg(t, TL[2][1], TL[3][1]) * (1 - seg(t, TL[5][1] - .3, TL[5][1])) + seg(t, TL[5][2], TL[6][1]) * .0; if (h > 0) { c.save(); c.globalAlpha = .13 * h; c.fillStyle = '#FF9A2B'; c.fillRect(0, 0, W, H); c.restore() } }
  // "दो घंटे बाद" title card
  { const u = seg(t, TL[2][1] - .2, TL[2][1] + .15) * (1 - seg(t, TL[2][2] + .25, TL[2][2] + .65)); if (u > 0) { c.save(); c.globalAlpha = u; rrect(190, 520, 700, 160, 36, '#2A1A10', null, 0); txt('2 घंटे बाद...', W / 2, 600, 82, '#FFD93B'); c.restore() } }
  panel(t);
  // lesson text (last line)
  { const u = seg(t, TL[9][1], TL[9][1] + .35); if (u > 0) { c.save(); c.globalAlpha = u; rrect(70, 40, 940, 250, 40, 'rgba(42,26,16,.88)', null, 0); txt('रंग का मज़ाक मत उड़ाओ', W / 2, 105, 62, '#FFFFFF'); txt('वो ताकत हो सकती है', W / 2, 178, 62, '#FFD93B'); txt('+ सनस्क्रीन सबको चाहिए', W / 2, 248, 44, '#BFE8FF'); c.restore() } }
  if (t < TL[0][2]) { const u = seg(t, 0, .2) * (1 - seg(t, TL[0][2] - .2, TL[0][2])); if (u > 0) { c.save(); c.globalAlpha = u; txt('कौन जलता है?', W / 2, 150, 84, '#FFFFFF', { stroke: '#2A1A10', sw: 18 }); c.restore() } }
  captions(groups, t, KEYS, 1720); finish(t);
}
export const cues = [];
