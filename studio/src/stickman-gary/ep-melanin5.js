// 2026-11-29 Melanin reel v4: STICKMAN-engine rigged 2D animation (real walk cycles, limb gestures), Kalu/Battery as stickmen. English captions.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, ease, oval as eoval, line as eline, shape as eshape, rect as erect, man, walk, drop } from './engine.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const LN = META.lines;
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const P = { ink: '#141414', yellow: '#ffd23a', red: '#d92b3a', white: '#fffaf0', cyan: '#4fd6ee', teal: '#3aa6a0', green: '#1f9a54' };
const LW = 10;
const stroke = (w = LW) => { c.lineWidth = w; c.strokeStyle = P.ink; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() };
const ell = (x, y, rx, ry, fill, lw = LW) => { c.beginPath(); c.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const rr = (x, y, w, h, r, fill, lw = LW) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const poly = (pts, fill, lw = LW) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const ln = (x1, y1, x2, y2, w = LW, col = P.ink) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke() };
function dots(col, x0, y0, x1, y1, step, maxR, dir = [.6, .8]) {
  c.fillStyle = col; const d0 = x0 * dir[0] + y0 * dir[1], d1 = x1 * dir[0] + y1 * dir[1];
  for (let y = y0, r = 0; y < y1 + step; y += step * .87, r++) for (let x = x0 + (r % 2 ? step / 2 : 0); x < x1 + step; x += step) { const k = clamp((x * dir[0] + y * dir[1] - d0) / (d1 - d0)); if (k < .05) continue; c.beginPath(); c.arc(x, y, maxR * k, 0, 7); c.fill() }
}
function burst(x, y, r1, r2, n, fill, rot = 0, lw = LW) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * Math.PI * 2, r = i % 2 ? r1 : r2; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) } c.closePath(); c.fillStyle = fill; c.fill(); if (lw) stroke(lw) }
function txtI(s, x, y, size, col = P.white, ink = P.ink, align = 'center') { c.save(); c.font = `900 ${size}px Inter`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = ink; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function sound(s, x, y, size, rot, t0, t, hold = 1.0, fill = P.yellow, col = P.red) {
  const u = t - t0; if (u < 0 || u > hold) return; const z = back(clamp(u / .14)) * (1 + .04 * Math.sin(u * 45)) * (1 - pr(u, hold - .15, hold));
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(z, z); const k = Math.max(1, s.length / 4.2); burst(0, 0, size * .55 * k, size * .9 * k, 11, fill, u * 2); txtI(s, 0, 0, size, col); c.restore();
}
const wordT = (w, d = 0, ln) => { const q = WD.find(x => (ln == null || x.line === ln) && x.w.replace(/[^\w]/g, '').toLowerCase() === w.toLowerCase()); return q ? q.s : d };

const L = LN.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
const FLOOR = 1300, KX = 330, BX = 760;
const hex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const mixc = (a, b, u) => { const A = hex(a), B = hex(b); return '#' + A.map((x, i) => Math.round(lerp(x, B[i], u)).toString(16).padStart(2, '0')).join('') };
// LOOK for this reel (owner rule: new hair / outfit / body every reel; Kalu stays dark brown, Battery keeps spectacles)
const KAL = { ...KALU_LOOKS[0], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[0], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .36, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .34, ...o });
const IDLE = [[-60, 110, -80, 200], [60, 110, 80, 200]];
const burnAmt = (t) => sm(pr(t, L[1].e + .2, L[2].s - .1));
const T0 = L[0].s, T1 = L[1].s, T2 = L[2].s, T3 = L[3].s, T4 = L[4].s, T5 = L[5].s;
const WALK0 = T5 - .1, SPEED = 190;
const walkX = (t) => Math.max(0, t - WALK0) * SPEED;
const CAM = [[0, 540, 960, 1], [T0 - .1, 540, 960, 1], [T0 + .25, 800, 820, 1.7], [L[0].e - .4, 800, 820, 1.85], [L[0].e + .05, 540, 960, 1], [T1 - .05, 540, 960, 1], [T1 + .3, 330, 820, 1.75], [L[1].e - .1, 330, 820, 1.85],
  [L[1].e + .3, 540, 960, 1], [T2 - .15, 540, 960, 1.05], [T2 + .15, 640, 900, 1.25], [L[2].e + .1, 640, 900, 1.2], [T3 - .3, 540, 150, .6], [L[3].e + .05, 540, 150, .6], [T4 + .25, 700, 900, 1.3], [T5 - .1, 700, 900, 1.3]];
function camAt(t) { if (t >= T5 - .1) { const fx = (KX + walkX(t) + 600 * sm(pr(t, T5 - .1, T5 + 1.3)) + 600 + walkX(t)) / 2 + 30; const u = sm(pr(t, T5 - .1, T5 + .6)); return { x: lerp(700, fx, u), y: lerp(900, 930, u), z: lerp(1.3, 1.0, sm(pr(t, T5 - .1, T5 + .8))), v: 0 } }
  for (let i = 0; i < CAM.length - 1; i++) { const a = CAM[i], b = CAM[i + 1]; if (t <= b[0]) { const u = sm((t - a[0]) / (b[0] - a[0] || 1)); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u), v: 0 } } } return { x: 700, y: 900, z: 1.3, v: 0 } }
const shake = (t) => t > T2 ? 14 * Math.exp(-(t - T2) * 7) : 0;
function sunPos(t) { const a = L[1].e + .1, b = T2 - .1; if (t < a) return [880, 430 + Math.sin(t * 2) * 8]; if (t > b) return [880, 400 + Math.sin(t * 2) * 8]; const u = (t - a) / (b - a); if (u < .3) return [lerp(880, 1500, u / .3), 430]; const v2 = (u - .3) / .7; return [lerp(-500, 880, sm(v2)), lerp(430, 400, v2) - 250 * Math.sin(Math.PI * v2)] }
function palm(x, s, hot) { eline([[x, FLOOR - 260], [x + 30 * s, FLOOR - 520 * s - 260]], 22, '#7a5230', 2); for (let i = 0; i < 6; i++) { const a = -2.9 + i * .62; const tx = x + 30 * s, ty = FLOOR - 520 * s - 260; eshape([[tx, ty], [tx + Math.cos(a) * 190 * s, ty + Math.sin(a) * 120 * s - 40], [tx + Math.cos(a + .25) * 130 * s, ty + Math.sin(a + .25) * 60 * s + 10]], mixc('#3FA65A', '#8aa83e', hot), 6, INK, 2) } }
function cloud(x, y, s) { for (const [a, b, r] of [[0, 0, 70], [80, -20, 90], [170, 10, 70], [90, 30, 80]]) eoval(x + a * s, y + b * s, r * s, r * .7 * s, '#fff', 5, INK, 1.4) }
function beach(t) {
  const hot = sm(pr(t, L[1].e + .2, T2 - .1)); const SKY = mixc('#8FD3F4', '#FFB46A', hot), SEA = mixc('#2FA8D8', '#4C9FB0', hot), SAND = mixc('#F2D9A0', '#E9B26A', hot);
  c.fillStyle = SKY; c.fillRect(-3000, -1500, 7000, FLOOR + 1500); c.fillStyle = SEA; c.fillRect(-3000, FLOOR - 560, 7000, 320); eline([[-3000, FLOOR - 560], [4000, FLOOR - 560]], 6, INK, 1);
  for (let i = 0; i < 14; i++) { const x = -1500 + i * 360 + ((t * 40) % 360), y = FLOOR - 500 + (i % 3) * 80; eline([[x, y], [x + 60, y - 14], [x + 120, y]], 6, '#ffffff', 2) }
  c.fillStyle = SAND; c.fillRect(-3000, FLOOR - 240, 7000, 2600); eline([[-3000, FLOOR - 240], [4000, FLOOR - 240]], 6, INK, 1);
  for (let i = 0; i < 3; i++) cloud(((i * 620 + t * (22 + i * 8)) % 2200) - 600, 300 + (i % 2) * 150, .9 - i * .12);
  const [sx, sy] = sunPos(t); eoval(sx, sy, 72, 72, '#FFD84A', 7, INK, 2); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t * .8; eline([[sx + Math.cos(a) * 88, sy + Math.sin(a) * 88], [sx + Math.cos(a) * 130, sy + Math.sin(a) * 130]], 6, INK, 2) }
  if (hot > .4) { eline([[sx - 38, sy - 30], [sx - 8, sy - 20]], 7, INK, 1); eline([[sx + 38, sy - 30], [sx + 8, sy - 20]], 7, INK, 1) }
  for (let k = -3; k <= 5; k++) palm(k * 760 + 980, k % 2 ? 1 : .85, hot);
}
function bag(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(-90, -250, 180, 250, 34, '#E2483B', 10); rr(-70, -150, 140, 90, 20, '#C13529', 8); eline([[-50, -250], [-50, -300], [50, -300], [50, -250]], 12, INK, 1); ell(0, -105, 14, 14, '#F2C230', 5); c.restore() }
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
function steam(x, y, t, a) { c.save(); c.globalAlpha = .65 * a; c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const px = x - 90 + i * 60, ph = (t * .9 + i * .27) % 1; c.beginPath(); c.moveTo(px, y - ph * 120); c.bezierCurveTo(px + 20, y - 40 - ph * 120, px - 20, y - 80 - ph * 120, px, y - 120 - ph * 120); c.stroke() } c.restore() }
function sweat(x, y, t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i * .33) % 1; drop(x + (i - 1) * 80, y + ph * 90, .9, '#6FB7E8') } c.restore() }
function dust(x, t, dir) { for (let i = 0; i < 5; i++) { const u = ((t * 3 + i * .2) % 1); c.save(); c.globalAlpha = .5 * (1 - u); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - dir * (u * 70 + i * 14), FLOOR - 10 - u * 40, 10 + u * 22, 0, 7); c.fill(); c.restore() } }

export function draw(t) {
  setBoil(Math.floor(t * 10)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const cm = camAt(t), sh = shake(t), burn = burnAmt(t), dx = Math.sin(t * 71) * sh, dy = Math.cos(t * 93) * sh;
  c.save(); c.translate(W / 2 + dx, H / 2 + dy); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  beach(t);
  const tk = talking('k', t), tb = talking('b', t);
  const bsk = mixc('#E8B98F', '#E04632', burn);
  let kx = KX, bx = BX, ky = FLOOR, by = FLOOR, ko = { arms: IDLE }, bo = { arms: IDLE }, kflip = 1, bflip = -1, hop = 0, bagX = 545, bagY = FLOOR, bagS = 1, bagR = 0, carry = 0;
  const sw = Math.sin(t * 3) * .015, SC = .95;
  let kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk) }), bfc = bF({ mouth: tb ? 'open' : 'flat', open: flap(t, tb) });
  if (t < T0) { const u = sm(clamp(t / (T0 - .05))); kx = lerp(-200, KX, u); bx = lerp(1300, BX, u); ko = { ...walk(t * 9, .9) }; bo = { ...walk(t * 9 + 1.3, .9) }; kfc = kF({ mouth: 'smile', look: [.7, 0] }); bfc = bF({ mouth: 'smile', look: [-.7, 0] }) }
  if (t >= T0 && t < T1) { const u = t - T0; bo = { arms: [[-60, 110, -80, 200], [70, 20 + Math.sin(u * 9) * 14, 190 + Math.sin(u * 9) * 10, -30 + Math.sin(u * 12) * 12]], lean: -.06, tilt: Math.sin(u * 5) * .06 }; bfc = bF({ mouth: tb ? 'open' : 'grin', open: flap(t, tb), brow: .6, look: [-.8, 0] }); kfc = kF({ mouth: 'flat', brow: -.6, look: [.9, .1] }); ko = { arms: [[-60, 110, -70, 200], [60, 110, 50, 190]], lean: .02 } }
  if (t >= T1 && t < L[1].e + .6) { const u = t - T1; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .5, look: [.5, -.4] }); ko = { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: .02, tilt: Math.sin(u * 4) * .04 }; bfc = bF({ mouth: 'wobble', brow: .5, look: [-.4, -.5] }); bo = { arms: [[-60, 110, -50, 180], [60, 110, 60, 180]] } }
  if (t >= L[1].e + .6 && t < T2) { ko = { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: sw }; bo = { arms: [[-80, 70, -40, 160], [80, 70, 40, 160]], lean: -sw }; kfc = kF({ mouth: 'flat', brow: -.2, look: [.4, -.6], eye: .8 }); bfc = bF({ mouth: 'wobble', brow: .6, look: [-.4, -.6], eye: .8 }) }
  if (t >= T2 - .05 && t < T3) { const u = t - T2; if (u < 2.3) { const ph = u * 11; bx = BX + 190 * Math.sin(u * 3.0); hop = Math.abs(Math.sin(ph / 2)) * 150; bo = { ...walk(ph, .7), arms: [[60, -60 - Math.sin(ph) * 30, 90, -230 + Math.sin(ph) * 40], [-60, -60 + Math.sin(ph) * 30, -90, -230 - Math.sin(ph) * 40]], tilt: Math.sin(ph) * .12 }; bflip = Math.cos(u * 3.0) > 0 ? -1 : 1 }
    bfc = bF({ mouth: 'scream', open: flap(t, tb), brow: .9, eye: 1.25, pupil: .2 }); kfc = kF({ mouth: 'smile', brow: .2, look: [.9, 0] }); ko = { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: .03 + Math.sin(u * 6) * .02 } }
  if (t >= T3 - .3 && t < T4) { ko = { arms: [[-60, 110, -30, 190], [60, 70 + Math.sin(t * 6) * 8, 110, 0 + Math.sin(t * 5) * 10]], lean: sw }; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .4, look: [-.5, -.4] }); bo = { arms: [[-60, 60, -110, -10], [60, 110, 80, 200]], tilt: Math.sin(t * 7) * .04, lean: .04 }; bfc = bF({ mouth: 'wobble', brow: .8, eye: 1.2, pupil: .22 }) }
  if (t >= T4 - .05 && t < T5) { const u = t - T4; const mv = sm(clamp(u / .6)); const lift = sm(pr(t, T4 + .9, L[4].e + .2)); bx = lerp(BX, 600, mv); bo = { ...(mv < 1 ? walk(u * 10, .6) : { arms: [[-60, 110, -80, 200], [60, 110, 80, 200]] }), lean: -.12 * lift - .1 * Math.sin(Math.PI * mv), tilt: .1 * lift }; if (mv >= 1) bo.arms = [[-70, 120, -50, 230 - 60 * lift], [70, 120, 50, 230 - 60 * lift]];
    ko = { arms: [[-60, 110, -80, 200], [70, 0, 150, -20 + Math.sin(u * 8) * 10]], lean: .04 }; kfc = kF({ mouth: tk ? 'open' : 'grin', open: flap(t, tk), brow: .5, look: [.8, 0] }); bfc = bF({ mouth: 'frown', brow: 1, eye: 1.1, pupil: .24, look: [-.2, .6] });
    carry = lift > .02 ? 1 : 0; bagX = lerp(545, bx + 95, lift); bagY = lerp(FLOOR, FLOOR - 330, lift); bagS = lerp(1, 1.05, lift); bagR = lift * .15 }
  if (t >= T5 - .05) { const wx = walkX(t), ph = t * 7; kx = KX + wx + 600 * sm(pr(t, T5 - .1, T5 + 1.3)); bx = 600 + wx; kflip = 1; bflip = 1; const kw = walk(ph, .9), bw = walk(ph + 1.6, .55);
    ko = { ...kw }; if (talking('k', t)) { ko.arms = [kw.arms[0], [60, 20 + Math.sin(t * 9) * 12, 120, -80 + Math.sin(t * 11) * 14]] }
    bo = { ...bw, lean: -.2, tilt: .12, arms: [[-60, 110, -30, 220], [60, 110, 30, 220]] }; kfc = kF({ mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .5, look: [.4, 0] }); bfc = bF({ mouth: tb ? 'open' : 'wobble', open: flap(t, tb), brow: 1, eye: 1.15, pupil: .22, look: [.4, .4] });
    carry = 1; bagX = bx - 70; bagY = FLOOR - 300 - Math.abs(Math.sin(ph / 2)) * 14; bagS = 1.05; bagR = -.15 }
  if (t < T0 || t >= T5) { dust(kx, t, kflip); dust(bx, t, bflip) }
  c.save(); c.globalAlpha = .18; c.fillStyle = '#000'; c.beginPath(); c.ellipse(kx, FLOOR + 6, 130, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(bx, FLOOR + 6, 130 * (1 - hop / 400), 22, 0, 0, 7); c.fill(); c.restore();
  bag(bagX, bagY, bagS, bagR);
  man({ ...KAL, x: kx, y: ky, s: SC, flip: kflip, ...ko, face: kfc });
  man({ ...BAT, skin: bsk, x: bx, y: by, s: SC, flip: bflip, ...bo, hop: (bo.hop || 0) + hop, face: bfc });
  if (burn > .3) { steam(bx, FLOOR - 640 * SC - hop, t, burn * (t < T3 ? .9 : .5)); sweat(bx + 150 * (bflip < 0 ? 1 : -1), FLOOR - 640 * SC - hop, t, burn) }
  c.restore();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); panelK(t); c.restore();
  captions(groups, t, /(melanin|tomato|burns?|bag|sun|four|cream|bet)/i, 1650);
  c.restore();
}
export const cues = [];
// ---------- knowledge diagram (screen space) ----------
function panelK(t) {
  const s0 = L[3].s - .25, e0 = L[3].e + .15; if (t < s0 || t > e0) return; const ts = t - s0;
  const z = back(ts / .3) * (1 - pr(t, e0 - .2, e0)); if (z <= .01) return;
  const x0 = 50, y0 = 70, w = 980, h = 940; c.save(); c.translate(W / 2, y0 + h / 2); c.scale(z, z); c.translate(-W / 2, -(y0 + h / 2));
  rr(x0, y0, w, h, 28, P.white, 12); c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, 28); c.clip(); dots('rgba(80,150,200,.2)', x0, y0, x0 + w, y0 + h, 30, 9, [.2, 1]); c.fillStyle = P.teal; c.fillRect(x0, y0, w, 120); c.restore(); stroke(12);
  txtI('MELANIN = SUN SHIELD', W / 2, y0 + 62, 70, P.white);
  const cols = [{ cx: 290, name: 'LIGHT SKIN', n: 3, tag: 'SPF 3', tagC: P.red, skin: '#f0c391', deep: '#d9a06a' }, { cx: 790, name: 'DARK SKIN', n: 11, tag: 'SPF 13', tagC: P.green, skin: '#a8683a', deep: '#7a4a28' }];
  cols.forEach((C, ci) => {
    txtI(C.name, C.cx, y0 + 175, 54, P.white);
    const sy = y0 + 520, sh = 270, sx = C.cx - 200, sw = 400, stopY = ci ? sy + 8 : sy + 200;
    // sun mini + rays
    const sun = (x, y) => { c.save(); c.translate(x, y); c.rotate(ts * 1.2); burst(0, 0, 36, 54, 10, P.yellow, 0, 6); c.restore(); ell(x, y, 32, 32, '#ffe25a', 6) }; sun(C.cx, y0 + 250);
    c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 14); c.clip(); c.fillStyle = C.skin; c.fillRect(sx, sy, sw, sh); c.fillStyle = C.deep; c.fillRect(sx, sy + 190, sw, 90);
    const glow = ci ? 0 : clamp(Math.sin(ts * 5)) * clamp((ts - 2) / .5); if (glow > 0) { c.fillStyle = `rgba(255,40,40,${.5 * glow})`; c.fillRect(sx, sy + 150, sw, 130) } c.restore(); rr(sx, sy, sw, sh, 14, null, 10);
    const show = clamp((ts - .6) / 1.0); for (let i = 0; i < C.n; i++) { if (i / C.n > show) continue; const col = i % (ci ? 6 : 3), row = Math.floor(i / (ci ? 6 : 3)); const mx = sx + 40 + col * (ci ? 64 : 140) + (row % 2) * 24, my = sy + 34 + row * 50 + (ci ? 0 : 56); const pop = 1 + .25 * Math.max(0, Math.sin((ts - 1.2 - i * .05) * 14)) * (ts > 1.2 && ts < 1.6 ? 1 : 0); ell(mx, my, 17 * pop, 13 * pop, '#3a1f10', 4) }
    const rs = clamp((ts - 1.3) / .4); if (rs > 0) for (let i = 0; i < 4; i++) { const rx = sx + 50 + i * 100, ph = (ts * .95 + i * .25) % 1, ry0 = y0 + 300, yy = ry0 + ph * (stopY - ry0);
      ln(rx, ry0 - 10, rx, yy - 30, 7, '#ffb800'); poly([[rx - 17, yy - 40], [rx + 17, yy - 40], [rx, yy]], P.yellow, 5);
      if (ci && ph > .93) { c.save(); burst(rx, stopY, 20, 40, 7, '#fff', ts * 8, 5); c.restore() } }
    const tg = clamp((ts - 2.6) / .25); if (tg > 0) { c.save(); c.translate(C.cx, sy + sh + 70); c.scale(back(tg), back(tg)); rr(-190, -40, 380, 80, 16, P.white, 8); txtI(C.tag, 0, 2, 44, C.tagC, P.ink); c.restore() }
  });
  c.restore();
}


