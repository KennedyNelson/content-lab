// 2026-12-07 Professor Kaalu EVERYDAY MYSTERY (Hindi): fresh sweat has almost no smell; skin bacteria make it; one gene (ABCC11) sets earwax type and underarm smell.
// Sources: James et al., FEMS Microbiol Ecol 2013; Natsch & Emter, Phil Trans R Soc B 2020; University of York 2015/2020 (S. hominis, thioalcohols); Rodriguez et al., J Invest Dermatol 2013 + University of Bristol release.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const clamp = X.pr ? (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)) : null, lerp = (a, b, u) => a + (b - a) * u;
const { pr, sm, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => ENV[sp][Math.floor(t * 30)] || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .75 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[15], neck: 58, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[15], neck: 58 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, brow: .2, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], gripR: [[-60, 100, -70, 195], [120, -90, 110, -300]], gripL: [[-120, -90, -110, -300], [60, 100, 70, 195]],
  point: [[-60, 100, -70, 195], [110, 30, 200, -60]], up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]],
  nose: [[-60, 100, -70, 195], [80, 40, 8, -110]], clutch: [[-90, 30, -52, -140], [90, 30, 52, -140]], think: [[-60, 100, -70, 195], [90, 70, 24, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]] };
// ---------- props ----------
function stink(x, y, t, a = 1, n = 3, s = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const ox = x + (i - (n - 1) / 2) * 38 * s, rise = ((t * .6 + i * .31) % 1); c.globalAlpha = a * Math.sin(rise * Math.PI); const p = []; for (let k = 0; k < 7; k++) p.push([ox + Math.sin(k * 1.4 + t * 4 + i) * 13 * s, y - rise * 70 * s - k * 17 * s]); line(p, 9 * s, '#6E9A2E', 1) } c.restore() }
function droplet(x, y, s, col, mood, t) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -125); c.bezierCurveTo(30, -70, 82, -20, 82, 28); c.arc(0, 28, 82, 0, Math.PI); c.bezierCurveTo(-82, -20, -30, -70, 0, -125); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-38, -8, 13, 26, .5, 0, 7); c.fill(); c.restore(); X.faceOn(x, y + 22 * s, s * 1.15, mood, t) }
function bug(x, y, s, t, i, mood, hat = true) { const wob = Math.sin(t * 4 + i * 1.7) * 7 * s; c.save(); c.translate(x, y + wob); c.rotate(Math.sin(t * 3 + i) * .06); c.beginPath(); c.roundRect(-72 * s, -58 * s, 144 * s, 128 * s, 62 * s); c.fillStyle = ['#8FBF4A', '#A7C957', '#7BAE3E'][i % 3]; c.fill(); c.lineWidth = 7 * s; c.strokeStyle = INK; c.stroke();
  if (hat) { c.fillStyle = '#fff'; c.lineWidth = 6 * s; for (const [dx, dy, r] of [[-30, -82, 28], [30, -82, 28], [0, -102, 34]]) { c.beginPath(); c.arc(dx * s, dy * s, r * s, 0, 7); c.fill(); c.stroke() } c.beginPath(); c.rect(-40 * s, -76 * s, 80 * s, 26 * s); c.fill(); c.stroke() }
  c.restore(); X.faceOn(x, y + wob + 2 * s, s, mood, t + i) }
function onion(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -105); c.bezierCurveTo(20, -75, 90, -50, 90, 15); c.bezierCurveTo(90, 85, 40, 90, 0, 90); c.bezierCurveTo(-40, 90, -90, 85, -90, 15); c.bezierCurveTo(-90, -50, -20, -75, 0, -105); c.fillStyle = '#C98BB9'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.7)'; for (const d of [-55, 55]) { c.beginPath(); c.moveTo(0, -95); c.quadraticCurveTo(d * 1.4, -10, d * .6, 85); c.stroke() } c.restore(); X.faceOn(x, y + 10 * s, s * 1.2, 'proud', t) }
function ear(x, y, s, mood, t) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-70, 40); c.bezierCurveTo(-120, -150, 120, -180, 110, -20); c.bezierCurveTo(105, 55, 45, 55, 45, 110); c.bezierCurveTo(45, 175, -55, 170, -50, 105); c.bezierCurveTo(-48, 75, -62, 60, -70, 40); c.fillStyle = '#C9875A'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 7; c.beginPath(); c.arc(8, -42, 66, Math.PI * .95, Math.PI * 1.95); c.stroke(); c.restore(); X.faceOn(x + 12 * s, y, s * 1.15, mood, t) }
// skin cross-section with a coiled gland; droplet climbs the duct
function gland(y, t, a, col, deep) { const u = pr(t, a, a + .8); c.save(); rect(80, y, 920, 270, '#E9B48C', 0, INK, 0); rect(80, y, 920, 36, '#B97A52', 0, INK, 0); line([[80, y], [1000, y]], 8, INK, 1);
  const x = 330, p = []; for (let k = 0; k <= 60; k++) { const v = k / 60; if (v < .5) p.push([x + Math.sin(v * 22) * 9, y + v * 2 * 150]); else { const w = (v - .5) * 2; p.push([x + Math.sin(w * 20) * (30 + w * 40), y + 150 + w * 45 + Math.cos(w * 20) * 34]) } }
  line(p.slice(0, Math.max(2, Math.floor(p.length * u))), 22, deep, 1); c.restore() }
const sweatDrops = (y, t, a, col, big) => { for (let i = 0; i < 3; i++) { const v = (t * .55 + i / 3) % 1; if (t < a + .5) return; c.save(); c.globalAlpha = Math.sin(v * Math.PI); droplet(330 + Math.sin(i * 3) * 30, y - 20 - v * 90, big, col, 'happy', t); c.restore() } };
function fan(x, y, r, t) { c.save(); c.translate(x, y); line([[0, 0], [0, r + 80]], 12, INK, 1); oval(0, 0, r + 14, r + 14, 'rgba(255,255,255,.5)', 7); c.rotate(t * 7); for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); oval(0, -r * .55, r * .3, r * .5, '#334FB4', 5) } oval(0, 0, 18, 18, '#F6EFDF', 6); c.restore() }
// ---------- train compartment ----------
const FLOOR = 1500;
function trainBG(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F3D9A4'); g.addColorStop(1, '#E8C187'); c.fillStyle = g; c.fillRect(-600, -400, 2300, 2700);
  c.save(); c.beginPath(); for (let i = -1; i < 4; i++) c.roundRect(40 + i * 380, 900, 300, 300, 30); c.clip(); const sky = c.createLinearGradient(0, 900, 0, 1200); sky.addColorStop(0, '#8CCBF2'); sky.addColorStop(1, '#FCEBC0'); c.fillStyle = sky; c.fillRect(-600, 900, 2300, 300);
  for (let i = -3; i < 10; i++) { const x = i * 260 - ((t * 190) % 260), h = 90 + (Math.abs(Math.sin((i + Math.floor(t * 190 / 260)) * 12.9)) * 110); c.fillStyle = '#C98F76'; c.fillRect(x, 1200 - h, 150, h) } c.restore();
  for (let i = -1; i < 4; i++) { c.lineWidth = 16; c.strokeStyle = '#8A5A36'; c.beginPath(); c.roundRect(40 + i * 380, 900, 300, 300, 30); c.stroke(); line([[40 + i * 380, 1000], [340 + i * 380, 1000]], 8, '#8A5A36', 1) }
  rect(-600, 1260, 2300, 250, '#2E7D74', 8, INK, 1); rect(-600, FLOOR, 2300, 800, '#7A6A5A', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1);
  rect(-600, 788, 2300, 20, '#9AA3AD', 6, INK, .8);
  for (let i = -2; i < 8; i++) { const x = 90 + i * 215, sw = Math.sin(t * 2.2 + i) * 6; line([[x, 808], [x + sw, 860]], 10, '#5b4636', .8); oval(x + sw, 884, 24, 26, null, 11, '#5b4636', 1) }
}
const BY1 = { hair: 'bun', hairFill: '#2A1D16', body: '#7A4FC9', tw: 56, torso: 225, legH: 295, r: 108, shoe: '#222', skin: '#D9A47A', neck: 58 };
const BY2 = { hair: 'part', hairFill: '#555', body: '#5C6B73', tw: 64, torso: 225, legH: 290, r: 112, shoe: '#222', skin: '#C98E63', neck: 58 };
function bystanders(t, away) { const w = away ? sm(away) : 0;
  P(BY1, { hair: 'bun', hairFill: '#2A1D16', eye: .9, pupil: .3, mouth: w ? 'wobble' : 'flat', brow: -.4, look: [.8, 0] }, 180 - w * 25, FLOOR - 30, .66, { arms: w > .5 ? A.nose : A.gripL, lean: -.12 * w, tilt: -.1 * w });
  P(BY2, { hair: 'part', hairFill: '#555', eye: .9, pupil: .3, mouth: w ? 'frown' : 'flat', brow: -.3, look: [-.8, 0] }, 902 + w * 25, FLOOR - 30, .66, { arms: w > .5 ? [[-80, 40, -8, -110], [60, 100, 70, 195]] : A.gripR, lean: .12 * w, tilt: .1 * w }) }
function duo(t, k = {}, b = {}) {
  if (!k.hide) P(KAL, kF({ ...mouth('k', t, 'smile'), ...k.face }), k.x || 380, FLOOR, .78, { arms: k.arms || A.gripL, lean: (k.lean || 0) + Math.sin(t * 2) * .006, tilt: k.tilt || 0, hop: k.hop || 0 });
  P(BAT, bF({ ...mouth('b', t, 'flat', 'scream'), ...b.face }), b.x || 710, FLOOR, .78, { arms: b.arms || A.gripR, lean: b.lean || 0, tilt: b.tilt || 0, hop: b.hop || 0 });
}
function header(t, mode, tagText, src) { X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 217, mode) }
function head(lines, t, t0, mode, size = 108, y = 340) { X.headline(lines, W, y, t, t0, mode, size) }
// presenter in the bottom third of explainer boards
function presenter(t, who, arms, face, o = {}) { const k = who === 'k'; P(k ? KAL : BAT, (k ? kF : bF)({ ...mouth(who, t, 'smile', 'scream'), ...face }), o.x || 215, 2085, .98, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
// ---------- scenes ----------
function sHook(t) { // 0 .. T1
  c.save(); const cut = t >= 2.55; cam(cut ? 535 : 540, cut ? 1050 : 1060, cut ? 1.5 + (t - 2.55) * .035 : 1.17 + t * .022); trainBG(t); if (!cut) bystanders(t, 0);
  duo(t, { face: { brow: cut ? .8 : -.2, look: [.7, 0], eye: cut ? 1.15 : 1 }, arms: cut ? [[-120, -90, -110, -300], [110, 20, 150, -150]] : A.gripL, tilt: cut ? .02 : -.07, hop: cut ? Math.max(0, Math.sin((t - 2.92) * 9)) * 18 * (t > 2.92 && t < 3.3) : 0 },
    { face: { brow: -.3, look: [-.8, 0], eye: cut ? 1.2 : .95, mouth: cut ? 'open' : 'flat', open: .5 }, tilt: .03 });
  stink(822, 1180, t, .95, 3, .7); c.restore();
  header(t, 'cream', 'EVERYDAY MYSTERY', 'YORK · BRISTOL');
  c.save(); c.fillStyle = 'rgba(246,239,223,.93)'; c.beginPath(); c.roundRect(56, 262, 968, 330, 34); c.fill(); c.restore();
  head(['FRESH SWEAT HAS', '*NO SMELL?!*'], t, -.6, 'cream', 118, 358);
}
function sShock(t) { // T1 .. T2
  const a = T[1] - .06, two = t >= 6.9; c.save();
  if (!two) cam(710, 1080, 1.55 + (t - a) * .03); else cam(540, 1090, 1.17 + (t - 6.9) * .02);
  trainBG(t); if (two) bystanders(t, pr(t, 6.9, 7.5));
  duo(t, { face: { eyes: undefined, brow: .1, look: [.6, 0], mouth: 'smile' }, arms: two ? A.shrug : A.gripL, hide: !two },
    { face: { brow: -.9, eye: 1.3, pupil: .2, look: [-.6, 0] }, arms: two ? A.up : A.nose, lean: -.05, hop: Math.max(0, Math.sin((t - T[1]) * 10)) * 22 * (t < T[1] + .32) });
  for (const [x, y] of [[262, 1180], [585, 1185], [825, 1180], [90, 1190]]) if (two || x === 825) stink(x, y, t + x, .85, 3, .7); c.restore();
  header(t, 'cream');
}
function sGland1(t) { // T2 .. T3
  const a = T[2] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .2); header(t, 'cream', 'PART 1: COOLING GLANDS', '');
  head(['TWO KINDS OF', '*SWEAT GLANDS*'], t, a + .05, 'cream');
  const one = t < 10.4;
  if (one) { const u = pr(t, 8.8, 9.3); droplet(330, 760, 1.15 * outBack(u), '#9CD3F5', 'happy', t); droplet(750, 760, 1.15 * outBack(pr(t, 9.2, 9.7)), '#EFD9A0', 'proud', t); X.label('NO. 1', 330, 960, 'cream', { size: 52, align: 'center', a: u }); X.label('NO. 2', 750, 960, 'cream', { size: 52, align: 'center', a: pr(t, 9.2, 9.7) }) }
  else {
    gland(850, t, 10.45, '#9CD3F5', '#4C86C6'); sweatDrops(850, t, 10.45, '#9CD3F5', .42);
    if (t >= 11.15) X.leader(375, 800, 430, 610, 'WATER + SALT', 'cream', { u: pr(t, 11.15, 11.8), size: 38 });
    if (t >= 12.1) { fan(875, 710, 80, t); X.label('ALL OVER YOU', 875, 575, 'cream', { size: 36, align: 'center', a: pr(t, 12.1, 12.5) }) }
    if (t >= 13.3) X.banner('ALMOST NO SMELL', 590, 1055, { u: pr(t, 13.3, 13.7), kind: 'green', size: 68 });
  }
  presenter(t, 'k', t < 10.4 ? A.up : t < 12.1 ? A.point : A.hips, { brow: .5, look: [.6, -.5] }, { hop: t < 8.7 ? Math.sin(pr(t, a, 8.7) * Math.PI) * 30 : 0 });
}
function sGland2(t) { // T3 .. T4
  const a = T[3] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .24); header(t, 'cream', 'PART 2: UNDERARM GLANDS', '');
  head(['THE *HIDDEN* ONE'], t, a + .05, 'cream');
  const zoom = t >= 17.05;
  if (!zoom) { gland(850, t, a + .2, '#EFD9A0', '#B9862F'); sweatDrops(850, t, a + .2, '#EFD9A0', .42); droplet(730, 690, 1.1 * outBack(pr(t, a + .3, a + .8)), '#EFD9A0', t > 16.4 ? 'shock' : 'happy', t); if (t >= 15.25) X.leader(330, 850, 330, 600, 'ARMPITS & A FEW SPOTS', 'cream', { u: pr(t, 15.25, 15.9), size: 36 }) }
  else { droplet(560, 760, 1.9 + (t - 17.05) * .03, '#EFD9A0', t >= 19.6 ? 'proud' : 'happy', t); X.leader(690, 700, 790, 540, 'THICKER', 'cream', { u: pr(t, 17.1, 17.7), size: 42 }); if (t >= 18.4) X.banner('ALSO NO SMELL!', 560, 1080, { u: pr(t, 18.4, 18.8), kind: 'green', size: 74 }) }
  presenter(t, 'k', t < 15.2 ? A.think : t < 17 ? [[-60, 100, -70, 195], [80, 40, 40, -100]] : t < 19.6 ? A.point : A.up, { brow: t < 17 ? -.3 : .7, look: [.7, -.5] }, { tilt: t > 15.2 && t < 17 ? .08 : 0 });
}
function sChefs(t) { // T4 .. T5
  const a = T[4] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); header(t, 'cream', 'PART 3: THE CULPRITS', 'UNIV. OF YORK');
  if (t < 21.74) { head(['SO WHO MAKES', '*THE STINK?*'], t, a + .02, 'cream', 118); const u = outBack(pr(t, a + .2, a + .8)); X.label('?', 560, 800, 'cream', { size: 420 * u, align: 'center', color: PAL.blue, font: FONT.head, weight: 400 }) }
  else {
    head(['SKIN *BACTERIA!*'], t, 21.76, 'cream', 128);
    if (t < 26.4) {
      const cook = t >= 24.0;
      for (let i = 0; i < 3; i++) { const u = outBack(pr(t, 21.8 + i * .18, 22.3 + i * .18)); if (u > 0) bug(240 + i * 300, cook ? 660 : 760, 1.2 * u, t, i, cook ? 'proud' : 'happy') }
      if (cook) { const pu = outBack(pr(t, 24.0, 24.5)); c.save(); c.translate(540, 960); c.scale(pu, pu); rect(-190, -60, 380, 170, '#5C6B73', 8, INK, 1); oval(0, -62, 195, 38, '#EFD9A0', 8); line([[-230, -20], [-190, -20]], 18); line([[190, -20], [230, -20]], 18); c.restore(); if (t >= 24.8) stink(540, 900, t, 1, 5, 1.5); if (t >= 24.8) X.chip('SULFUR SMELLS', 540, 1105, { center: true, size: 48, mode: 'cream' }) }
      else X.label('TINY CHEFS ON YOUR SKIN', 540, 990, 'cream', { size: 46, align: 'center', a: pr(t, 22.6, 23) });
    } else { onion(560, 780, 1.9 * outBack(pr(t, 26.4, 26.8)), t); stink(560, 580, t, 1, 4, 1.3); X.stamp('GUILTY!', 790, 1040, { u: pr(t, 26.55, 27.05), color: 'coral', size: 80, mode: 'cream' }) }
  }
  presenter(t, 'k', t < 21.7 ? A.shrug : t < 24 ? A.point : t < 26.4 ? A.hips : A.nose, { brow: t < 21.7 ? -.6 : .6, look: [.6, -.5] }, { hop: t >= 21.76 && t < 22.1 ? Math.sin(pr(t, 21.76, 22.1) * Math.PI) * 34 : 0 });
}
function sKitchen(t) { // T5 .. T6
  const a = T[5] - .06, two = t >= 29.9; c.save(); if (!two) cam(660, 980, 1.3 + (t - a) * .025); else cam(710, 1110, 1.62 + (t - 29.9) * .03);
  trainBG(t); if (!two) bystanders(t, 1);
  duo(t, { face: { mouth: 'smile', look: [.8, 0], brow: .5 }, arms: A.hips, hide: two }, { face: { brow: -1, eye: two ? .95 : 1.3, pupil: .2, look: two ? [0, .5] : [0, -.8] }, arms: two ? A.think : A.clutch, tilt: two ? .09 : -.04 });
  c.restore();
  if (!two) { const u = outBack(pr(t, 28.1, 28.6)); header(t, 'cream'); if (u > 0) { c.save(); c.translate(560, 480); c.scale(u, u); oval(0, 0, 320, 210, '#FFFBF1', 9); oval(80, 250, 36, 30, '#FFFBF1', 8); bug(-110, 30, .95, t, 0, 'happy'); bug(130, 40, .8, t, 1, 'proud'); stink(20, 90, t, .9, 3); c.restore() } }
  else header(t, 'cream');
}
function dna(cx, y0, h, t, u) { for (let i = 0; i < 22 * u; i++) { const y = y0 + i * h / 22, ph = i * .55 + t * 1.2, x1 = Math.sin(ph) * 120, x2 = -x1; c.strokeStyle = i === 10 || i === 11 ? PAL.amber : 'rgba(246,239,223,.35)'; c.lineWidth = i === 10 || i === 11 ? 16 : 8; c.beginPath(); c.moveTo(cx + x1, y); c.lineTo(cx + x2, y); c.stroke(); for (const [x, col] of [[x1, '#8FA3F0'], [x2, PAL.cream]]) { c.fillStyle = col; c.beginPath(); c.arc(cx + x, y, 17, 0, 7); c.fill() } } }
function sGene(t) { // T6 .. T7
  const a = T[6] - .08; X.board(W, H, 'dark', t); header(t, 'dark', 'THE TWIST', 'GENE: ABCC11');
  if (t < 32.35) { head(['THE REAL', '*SHOCK*'], t, a + .02, 'dark', 150, 380); dna(540, 700, 720, t, pr(t, a + .1, a + 1)) }
  else {
    head(['*ONE* GENE'], t, 32.4, 'dark', 190, 400); dna(540, 560, 450, t, 1);
    if (t >= 32.98) { const u = pr(t, 32.98, 33.5); line([[480, 1030], [lerp(480, 270, u), lerp(1030, 1160, u)]], 10, PAL.cream, 1); if (u > .5) { stink(270, 1290, t, 1, 3, 1.2); X.label('ARMPIT SMELL', 270, 1350, 'dark', { size: 48, align: 'center' }) } }
    if (t >= 33.8) { const u = pr(t, 33.8, 34.3); line([[600, 1030], [lerp(600, 810, u), lerp(1030, 1140, u)]], 10, PAL.cream, 1); ear(805, 1260, .78 * outBack(u), t >= 34.9 ? 'shock' : 'happy', t); X.label('EARWAX TYPE', 810, 1440, 'dark', { size: 48, align: 'center', a: u }) }
  }
}
function sDry(t) { // T7 .. T8
  const a = T[7] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .22); header(t, 'cream', 'CHECK YOURS', 'J INVEST DERMATOL 2013');
  head(['EARWAX *DRY*', 'AND FLAKY?'], t, a + .02, 'cream');
  const res = t >= 38.65;
  ear(res ? 330 : 560, res ? 800 : 790, res ? 1.05 : 1.55 + (t - a) * .02, res ? 'proud' : t >= 37.6 ? 'shock' : 'happy', t);
  if (!res) for (let i = 0; i < 9; i++) { const v = pr(t, a + .5 + i * .08, a + .9 + i * .08); if (v > 0) { c.save(); c.globalAlpha = v; shape([[790 + (i % 3) * 56, 720 + Math.floor(i / 3) * 60], [822 + (i % 3) * 56, 732 + Math.floor(i / 3) * 60], [804 + (i % 3) * 56, 752 + Math.floor(i / 3) * 60]], '#D9B45A', 4, INK, 1); c.restore() } }
  if (t >= 37.6 && !res) X.chip('THEN VERY LIKELY...', 540, 1085, { center: true, size: 54, mode: 'cream' });
  if (res) { X.label('VERY LIKELY', 740, 720, 'cream', { size: 44, align: 'center' }); X.poster('NO', 740, 830, { u: pr(t, 38.7, 39.2), size: 150 }); X.poster('SMELL', 740, 980, { u: pr(t, 38.85, 39.35), size: 140 }) }
  presenter(t, 'k', t < 37.6 ? A.think : res ? A.up : A.point, { brow: res ? .8 : -.2, look: [.7, -.4] }, { hop: res && t < 39.1 ? Math.sin(pr(t, 38.7, 39.1) * Math.PI) * 36 : 0 });
}
function sStudy(t) { // T8 .. T9
  const a = T[8] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .2); header(t, 'cream', 'THE FUNNY PART', 'UNIV. OF BRISTOL 2013');
  if (t < 42.65) { head(['A *UK* STUDY'], t, a + .02, 'cream', 128); const shown = Math.floor(pr(t, a + .2, 42.3) * 100); for (let i = 0; i < shown; i++) { const x = 225 + (i % 10) * 70, y = 470 + Math.floor(i / 10) * 54; oval(x, y, 21, 21, i === 44 || i === 45 ? PAL.mint : 'rgba(27,30,46,.28)', 0, INK, 1) } X.label('ONLY ABOUT 2 IN 100 WOMEN', 540, 1040, 'cream', { size: 40, align: 'center', a: pr(t, 41.5, 41.9) }); X.label('HAD THIS "NO SMELL" TYPE', 540, 1092, 'cream', { size: 40, align: 'center', a: pr(t, 41.7, 42.1) }) }
  else {
    head(['OF *THOSE* WOMEN...'], t, 42.68, 'cream', 104);
    if (t >= 42.8) { X.bigNumber(78, 540, 660, 'cream', { u: pr(t, 42.8, 43.7), suffix: '%', size: 300 }) }
    if (t >= 44.6) { X.label('STILL USED DEODORANT', 540, 880, 'cream', { size: 56, align: 'center', a: pr(t, 44.6, 45) }); const u = outBack(pr(t, 44.8, 45.3)); c.save(); c.translate(660, 1060); c.rotate(-.12); c.scale(u, u); rect(-60, -100, 120, 210, '#334FB4', 8, INK, 1); rect(-40, -145, 80, 48, '#F6EFDF', 8, INK, 1); c.restore(); if (u > .6) { for (let i = 0; i < 14; i++) { const v = (t * 1.1 + i * .137) % 1; oval(610 - v * 210, 980 + (i % 5 - 2) * 28 * v, 7, 7, 'rgba(51,79,180,.45)', 0, INK, 0) } } X.label('"JUST IN CASE?"', 860, 1040, 'cream', { size: 36, align: 'center', a: pr(t, 45.4, 45.8) }) }
  }
  presenter(t, 'k', t < 42.65 ? A.point : t < 44.6 ? A.up : A.shrug, { brow: t < 44.6 ? .4 : -.5, look: [.7, -.5] }, { tilt: t >= 44.6 ? .07 : 0 });
}
function sFeast(t) { // T9 .. T10
  const a = T[9] - .06, st = t >= 48.5; c.save();
  if (!st) cam(700, 1090, 1.55 + (t - a) * .025); else cam(540, 1060, 1.17 + (t - 48.5) * .02);
  trainBG(t); if (st) bystanders(t, 1);
  duo(t, { face: { mouth: 'flat', brow: -.1, look: [.8, 0], eye: .8 }, arms: A.hips, hide: !st }, { face: { brow: -1, eye: 1.35, pupil: .18, look: st ? [0, 0] : [-.5, .2] }, arms: st ? A.up : A.think, lean: st ? 0 : -.05, hop: t < T[9] + .35 ? Math.max(0, Math.sin((t - T[9]) * 10)) * 24 : 0 });
  if (st) { for (let i = 0; i < 4; i++) { const u = outBack(pr(t, 48.9 + i * .15, 49.3 + i * .15)); if (u > 0) bug([565, 868, 540, 900][i], [1070, 1070, 880, 880][i], .5 * u, t, i, 'happy') } stink(598, 1185, t, 1, 3, .75); stink(822, 1185, t + .4, 1, 3, .75) }
  c.restore(); header(t, 'cream');
}
function sTenants(t) { // T10 .. end
  const a = T[10] - .12; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .18); header(t, 'cream', 'THE REAL ANSWER', '');
  head(['BLAME THE', '*TENANTS*'], t, a + .02, 'cream', 128);
  if (t < 52.65) { droplet(540, 820, 1.7, '#9CD3F5', 'sad', t); X.stamp('NOT MY FAULT!', 600, 1060, { u: pr(t, 51.4, 51.9), color: 'blue', size: 74, mode: 'cream' }) }
  else {
    const u = outBack(pr(t, 52.7, 53.2)); c.save(); c.translate(600, 830); c.scale(u, u); shape([[-330, -80], [0, -270], [330, -80]], '#E8553D', 9, INK, 1); rect(-280, -80, 560, 300, '#F9E3BD', 9, INK, 1); c.restore();
    if (u > .7) { bug(440, 850, .95, t, 0, 'happy'); bug(610, 880, .8, t, 1, 'proud'); bug(765, 850, .9, t, 2, 'happy'); stink(250, 800, t, 1, 2, 1.4); stink(950, 800, t + .3, 1, 2, 1.4) }
    X.label('RENT: ZERO. FOOD: YOUR SWEAT.', 600, 1100, 'cream', { size: 38, align: 'center', a: pr(t, 53.8, 54.1) });
  }
  presenter(t, 'k', t < 52.65 ? A.shrug : A.point, { brow: .6, look: [.7, -.5] }, {});
}
// ---------- captions (hand-synced to asm.py phrase times) ----------
const CAP = [[.04, 1.25, 'You might disagree...'], [1.3, 2.6, 'but fresh sweat...'], [2.6, 4.45, 'has NO smell!', 'NO'],
  [4.8, 5.95, 'WHAT?! No smell?'], [6.0, 6.3, 'Then what is'], [6.32, 6.94, 'the whole coach'], [6.96, 8.15, 'reeking of?!', 'reeking'],
  [8.2, 8.75, 'Really!'], [8.8, 10.35, 'Two kinds of sweat glands.', 'Two'], [10.4, 11.1, 'Number one:'], [11.15, 12.08, 'water and salt,'], [12.1, 13.25, "your body's cooling fan!", 'fan!'], [13.3, 14.0, 'Almost no smell.'],
  [14.05, 15.2, 'And number two?'], [15.25, 16.38, 'In spots like armpits,', 'armpits,'], [16.42, 17.05, 'hiding away...'], [17.1, 18.35, 'thicker sweat.', 'thicker'], [18.38, 19.65, 'And fresh out, that too'], [19.68, 20.18, 'has NO smell!', 'NO'],
  [20.24, 21.2, 'So who makes'], [21.22, 21.72, 'the stink?!'], [21.76, 22.5, 'BACTERIA!', 'BACTERIA!'], [22.54, 23.98, 'Tiny chefs on your skin...', 'chefs'], [24.01, 24.75, 'They break the sweat down'], [24.79, 26.38, 'and cook sulfur smells,', 'sulfur'], [26.42, 27.15, 'like onions!', 'onions!'],
  [27.2, 28.1, 'Wait, wait, wait...'], [28.13, 29.9, 'A kitchen in my armpit?!', 'kitchen'], [29.95, 31.2, 'And I had no idea...'],
  [31.34, 32.35, 'Now the real shock!', 'shock!'], [32.39, 32.95, 'ONE gene', 'ONE'], [32.98, 33.78, 'decides armpit smell...'], [33.81, 34.95, 'and your EARWAX?!', 'EARWAX?!'], [34.98, 35.65, 'That too!'],
  [35.7, 36.75, 'Is your earwax dry', 'dry'], [36.81, 37.6, 'and flaky?'], [37.66, 38.65, 'Then very likely...'], [38.69, 40.42, 'your armpits make NO smell!', 'NO'],
  [40.48, 41.45, 'And the funny part:'], [41.49, 42.62, 'in a UK study,'], [42.68, 42.98, 'of such women,'], [43.0, 44.55, '78 percent', '78'], [44.6, 46.32, 'still used deodorant!', 'deodorant!'],
  [46.37, 46.8, 'Huh?!'], [46.81, 48.5, 'But my wax is wet and sticky!', 'wet'], [48.9, 50.15, 'So my armpit has'], [50.18, 50.95, 'a full FEAST?!', 'FEAST?!'],
  [51.01, 52.65, "So don't blame the sweat!"], [52.68, 53.0, 'The stink belongs'], [53.01, 53.84, "to your armpit's"], [53.86, 55.3, 'TENANTS.', 'TENANTS.']].map(([s, e, txt, k]) => ({ s, e, txt, k: k || '' }));
const SC = [sHook, sShock, sGland1, sGland2, sChefs, sKitchen, sGene, sDry, sStudy, sFeast, sTenants];
const TRAIN = [0, 1, 5, 9];
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < SC.length; k++) if (t >= T[k] - (k === 10 ? .12 : .08)) i = k;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, TRAIN.includes(i) ? 1715 : i === 6 ? 1600 : 1215);
  c.restore();
}
export const cues = [];
