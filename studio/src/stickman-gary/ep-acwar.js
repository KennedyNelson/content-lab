// 2026-12-10 Professor Kaalu RAGE-BAIT BANTER + science (English): the office AC war.
// Facts: PMV comfort model dates from the 1960s; its standard metabolic rate is based on an average (40 y, 70 kg) man and may overestimate female metabolic rate by up to 35%
// (Kingma & van Marken Lichtenbelt, Nature Climate Change 2015; Science News 2015, which also notes engineers dispute how much it matters).
// Berlin lab test, ~540 students: women did better on maths/word tasks as the room warmed; men's change small, not significant (Chang & Kajackaite, PLOS ONE 2019).
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const lerp = (a, b, u) => a + (b - a) * u;
const { pr, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .72 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[18], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[17], neck: 56 };
const NIS = { name: 'girl-plum', body: '#8E3B6B', tw: 52, torso: 222, legH: 300, r: 110, shoe: '#C4314B', skin: '#D9A06F', neck: 54 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .36, brow: .1, ...o });
const nF = (o = {}) => ({ hair: 'part', hairFill: '#1d1310', eye: 1.05, pupil: .36, brow: -.2, ear: false, ...o });
const P = (look, face, x, y, s, o = {}) => man({ ...look, x, y, s, face, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], point: [[-60, 100, -70, 195], [110, 30, 200, -60]], pointL: [[-110, 30, -200, -60], [60, 100, 70, 195]],
  up: [[-110, -20, -150, -170], [110, -20, 150, -170]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]], hug: [[-100, 90, 38, 62], [100, 90, -38, 74]],
  think: [[-60, 100, -70, 195], [90, 70, 24, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]], head: [[-90, -40, -52, -250], [90, -40, 52, -250]],
  remote: [[-60, 100, -70, 195], [110, 60, 150, -20]], remoteL: [[-110, 60, -150, -20], [60, 100, 70, 195]], reach: [[-130, 20, -230, 10], [60, 100, 70, 195]], face: [[-100, 40, -60, -110], [100, 40, 60, -110]], frozen: [[-130, 70, -190, 10], [130, 70, 190, 10]] };
// ---------- the girl: long hair behind the head, shawl in front ----------
function girl(t, x, y, s, face, o = {}) {
  const sh = o.shiver ? Math.sin(t * 38) * 3 : 0, hop = o.hop || 0, hy = y - hop + s * (-NIS.legH - NIS.torso + 18 - NIS.neck - NIS.r * .72), r = NIS.r * s;
  c.save(); c.translate(sh, 0);
  shape([[x - r * .95, hy - r * .7], [x, hy - r * 1.2], [x + r * .95, hy - r * .7], [x + r * 1.18, hy + r * .5], [x + r * 1.05, hy + r * 1.75], [x + r * .45, hy + r * 1.5], [x - r * .45, hy + r * 1.5], [x - r * 1.05, hy + r * 1.75], [x - r * 1.18, hy + r * .5]], '#1d1310', 7, INK, 2);
  P(NIS, face, x, y, s, { arms: o.arms || A.hug, tilt: o.tilt || 0, hop, lean: o.lean || 0 });
  if (!o.noShawl) { const sy = y - hop + s * (-NIS.legH - NIS.torso + 18);
    shape([[x - 66 * s, sy - 4 * s], [x - 96 * s, sy + 130 * s], [x - 30 * s, sy + 112 * s], [x, sy + 52 * s], [x + 30 * s, sy + 112 * s], [x + 96 * s, sy + 130 * s], [x + 66 * s, sy - 4 * s], [x, sy + 20 * s]], '#E8A33D', 7, INK, 2);
    for (const q of [-1, 1]) line([[x + q * 76 * s, sy + 52 * s], [x + q * 40 * s, sy + 96 * s]], 5, '#B5532E', 1) }
  c.restore();
}
function puff(x, y, t, flip = 1) { const v = (t * .9) % 1; c.save(); c.globalAlpha = (1 - v) * .85; oval(x + flip * v * 70, y - v * 20, 20 + v * 20, 14 + v * 12, '#EAF6FF', 4, '#8FC4E8', 1); c.restore() }
function remote(x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-34, -70, 68, 140, '#2A2F45', 7, INK, 0); rect(-22, -56, 44, 36, '#BFE9FF', 4, INK, 0); for (const [dx, dy] of [[-12, 4], [14, 4], [-12, 30], [14, 30]]) oval(dx, dy, 8, 8, '#F6EFDF', 3, INK, 0); oval(0, 56, 9, 9, PAL.coral, 3, INK, 0); c.restore() }
function handAt(look, x, y, s, arm, side) { const shY = -look.legH - look.torso + 18; return [x + s * arm[side][2], y + s * (shY + 6 + arm[side][3])] }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function thermo(x, y, s, deg, face) { c.save(); c.translate(x, y); c.scale(s, s); rect(-130, -100, 260, 200, '#F4F7FA', 8, INK, 0); rect(-105, -76, 210, 124, '#BFE9FF', 5, INK, 0); c.restore(); if (!face) txt(deg + '°', x, y - 14 * s, 110 * s, PAL.ink); for (const dx of [-50, 50]) oval(x + dx * s, y + 74 * s, 14 * s, 14 * s, '#8A93A6', 4, INK, 0) }
// ---------- world: open-plan office with a very enthusiastic AC ----------
const FLOOR = 1520;
function office(t, deg = 16, cold = 1) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#CFE3EC'); g.addColorStop(1, '#B7D0DB'); c.fillStyle = g; c.fillRect(-600, -500, 2300, FLOOR + 500);
  rect(-600, FLOOR, 2300, 800, '#56657A', 0, INK, 0); line([[-600, FLOOR], [1700, FLOOR]], 9, INK, 1); for (let i = -2; i < 8; i++) line([[i * 250, FLOOR], [i * 330 - 90, FLOOR + 600]], 4, 'rgba(0,0,0,.2)', 0);
  // window with city
  rect(40, 640, 330, 380, '#F7D9A8', 9, INK, 0); for (const [bx, bh] of [[60, 190], [135, 260], [215, 150], [285, 230]]) { rect(bx, 1020 - bh, 66, bh, '#8C7A9B', 5, INK, 0); for (let k = 0; k < 4; k++) rect(bx + 16, 1040 - bh + k * 36, 14, 16, '#FFE9A8', 0, INK, 0) } line([[205, 640], [205, 1020]], 8, INK, 0);
  // split AC + cold air (calm, ~90 px/s)
  rect(560, 705, 470, 150, '#F4F7FA', 9, INK, 0); rect(600, 805, 390, 24, '#8A93A6', 4, INK, 0); txt(deg + '°C', 910, 755, 56, PAL.blue); oval(610, 750, 10, 10, '#2FA37A', 3, INK, 0);
  if (cold > 0) for (let i = 0; i < 9; i++) { const v = (t * .35 + i * .113) % 1, x0 = 640 + (i % 5) * 80; c.save(); c.globalAlpha = Math.sin(v * Math.PI) * .75 * cold; line([[x0, 855 + v * 220], [x0 - 20, 885 + v * 220], [x0 + 6, 915 + v * 220], [x0 - 14, 945 + v * 220]], 8, '#FFFFFF', 1); c.restore() }
  // desks + monitors
  for (const dx of [-60, 820]) { rect(dx, FLOOR - 230, 340, 34, '#A9744F', 7, INK, 0); line([[dx + 30, FLOOR - 196], [dx + 30, FLOOR]], 14, INK, 1); line([[dx + 310, FLOOR - 196], [dx + 310, FLOOR]], 14, INK, 1); rect(dx + 80, FLOOR - 400, 190, 130, '#2A2F45', 7, INK, 0); rect(dx + 96, FLOOR - 386, 158, 100, '#7C95FF', 0, INK, 0); line([[dx + 175, FLOOR - 270], [dx + 175, FLOOR - 230]], 12, INK, 0) }
}
function header(t, mode, tagText, src) { X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 270, mode) }
function head(lines, t, t0, mode, size = 108, y = 370) { X.headline(lines, W, y, t, t0, mode, size) }
function presenter(t, arms, face, o = {}) { P(KAL, kF({ ...mouth('k', t, 'smile', 'scream'), ...face }), o.x || 215, 2085, .83, { arms, tilt: o.tilt || 0, hop: o.hop || 0, lean: o.lean || 0 }) }
function spot(x, y, r) { const g = c.createRadialGradient(x, y, 40, x, y, r); g.addColorStop(0, 'rgba(246,239,223,.95)'); g.addColorStop(.6, 'rgba(246,239,223,.6)'); g.addColorStop(1, 'rgba(246,239,223,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2) }
// ---------- scenes ----------
function sHook(t) { // line 1 (Battery)
  const cut = t >= 2.5; c.save(); if (cut) cam(340, 1005, 1.55 + (t - 2.5) * .035); else cam(540, 1060, 1.1 + t * .022);
  office(t, 16);
  const bx = 330, bArm = cut ? A.shrug : A.remote;
  P(BAT, bF({ ...mouth('b', t, 'smile'), brow: -.35, look: [.6, 0], eyes: cut && t > 3.05 ? 'closed' : undefined }), bx, FLOOR, .92, { arms: cut ? [[-100, 70, -160, -10], [110, 60, 150, -20]] : bArm, tilt: -.07, lean: -.03 });
  const h = handAt(BAT, bx, FLOOR, .92, A.remote, 1); remote(h[0], h[1] - 20, .8, .25);
  if (!cut) { girl(t, 780, FLOOR, .88, nF({ mouth: 'wobble', brow: .5, look: [-.8, 0] }), { shiver: true }); puff(690, 1040, t, -1) }
  c.restore();
  header(t, 'cream', 'OFFICE AC WAR', '');
  c.save(); c.fillStyle = 'rgba(246,239,223,.95)'; c.beginPath(); c.roundRect(56, 285, 968, 290, 34); c.fill(); c.restore();
  head(['COLD AT WORK?', 'JUST *DRAMATIC*?'], t, -.6, 'cream', 112, 372);
}
function sIce(t) { // line 2 (girl)
  const a = T[1], u = t - a; c.save(); cam(660, 990, 1.55 + u * .04); office(t, 16);
  const ice = t >= 5.95, arms = t < 5.25 ? A.up : A.frozen;
  girl(t, 720, FLOOR, .95, nF({ ...mouth('n', t, 'wobble', 'scream'), eye: 1.3, pupil: .2, brow: .6 }), { arms, shiver: true, noShawl: false, hop: Math.max(0, Math.sin(u * 11)) * 22 * (u < .28) });
  if (t >= 5.25) for (const side of [0, 1]) { const h = handAt(NIS, 720, FLOOR, .95, A.frozen, side); shape([[h[0] - 34, h[1] - 30], [h[0] + 4, h[1] - 54], [h[0] + 36, h[1] - 22], [h[0] + 26, h[1] + 30], [h[0] - 28, h[1] + 28]], 'rgba(173,226,255,.82)', 6, '#3B84B8', 1); shape([[h[0] - 6, h[1] + 28], [h[0] + 4, h[1] + 70], [h[0] + 14, h[1] + 28]], '#CDEBFF', 4, '#3B84B8', 1) }
  c.restore(); header(t, 'cream', 'OFFICE AC WAR', '');
  if (ice) txt('FINGERS: ICE', 540, 440, 118, PAL.blue, { stroke: PAL.cream, sw: 18 });
}
function sSixties(t) { // line 3 (Kalu)
  const a = T[2] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); header(t, 'cream', 'THE COMFORT FORMULA', 'NATURE CLIMATE CHANGE 2015');
  head(['WHO SET THE *RULE*?'], t, a + .05, 'cream', 104);
  // old thermostat dial + formula card
  const u = outBack(pr(t, a + .1, a + .6));
  if (u > 0) { c.save(); c.translate(540, 760); c.scale(u, u); oval(0, 0, 230, 230, '#D9A033', 10); oval(0, 0, 180, 180, '#F9F3E6', 7); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; line([[Math.cos(an) * 150, Math.sin(an) * 150], [Math.cos(an) * 172, Math.sin(an) * 172]], 7, INK, 0) } const an = -2.4 + pr(t, 7.9, 9.4) * 1.9; line([[0, 0], [Math.cos(an) * 130, Math.sin(an) * 130]], 14, PAL.coral, 0); oval(0, 0, 18, 18, INK, 0); c.restore() }
  if (t >= 7.2) X.label('OFFICE COMFORT MODEL', 540, 1040, 'cream', { size: 40, align: 'center', a: pr(t, 7.2, 7.6) });
  if (t >= 9.13) X.poster('1960s', 540, 1200, { u: pr(t, 9.13, 9.6), size: 190 });
  presenter(t, t < 7.5 ? A.head : t < 9.1 ? A.think : A.up, { brow: t < 7.5 ? .9 : .4, eye: t < 7.5 ? 1.2 : 1, look: [.7, -.4] }, { hop: t < 6.9 ? Math.sin(pr(t, 6.55, 6.9) * Math.PI) * 34 : 0 });
}
function uncle(x, y, s, t, o = {}) { // the "average man" of the formula
  c.save(); c.translate(x, y); c.scale(s, s); c.translate(-x, -y);
  P({ body: '#E7E2D3', tw: 74, torso: 230, legH: 270, r: 118, shoe: '#5A3A22', neck: 50, skin: '#E0AE80' }, { hair: 'buzz', hairFill: '#4a4a4a', mouth: o.mouth || 'smile', brow: 0, eye: .85 }, x, y, 1, { arms: o.arms || A.hips, tie: '#8E2B3A' });
  const hy = y - 270 - 230 + 18 - 50 - 118 * .72; shape([[x - 52, hy + 40], [x - 6, hy + 30], [x + 6, hy + 30], [x + 52, hy + 40], [x + 22, hy + 56], [x, hy + 44], [x - 22, hy + 56]], '#2b2b2b', 4, INK, 1);
  c.restore();
}
function sOneMan(t) { // line 4 (Kalu)
  const a = T[3] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); header(t, 'cream', 'ITS BODY-HEAT NUMBER', 'NATURE CLIMATE CHANGE 2015');
  head(t < 10.75 ? ['BODY HEAT OF *WHO*?'] : ['*ONE* AVERAGE MAN'], t, t < 10.75 ? a + .05 : 10.75, 'cream', 104);
  if (t < 10.75) txt('?', 640, 850, 440 * (1 + .03 * Math.sin(t * 5)), PAL.blue);
  else { const u = outBack(pr(t, 10.75, 11.15)); uncle(660, 1275, .94 * u, t, { arms: t > 12.1 ? A.up : A.hips }) }
  if (t >= 11.49) X.leader(580, 665, 440, 560, '40 YEARS OLD', 'cream', { u: pr(t, 11.49, 11.85), size: 42, side: 'left' });
  if (t >= 12.16) X.leader(725, 965, 800, 1150, '70 KG', 'cream', { u: pr(t, 12.16, 12.55), size: 46, side: 'right' });
  presenter(t, t < 10.75 ? A.shrug : t < 12.1 ? A.point : A.up, { brow: .6, look: [.8, -.4] }, {});
}
function sUncle(t) { // line 5 (girl)
  const a = T[4], u = t - a; c.save(); cam(540, 1030, 1.08 + u * .045); office(t, 16, .6);
  // portrait of the "uncle" on the wall thermostat
  const big = outBack(pr(t, 14.5, 14.9));
  rect(190, 760, 330, 380, '#F4F7FA', 9, INK, 0); rect(215, 785, 280, 290, '#BFE9FF', 5, INK, 0); c.save(); c.beginPath(); c.rect(215, 785, 280, 290); c.clip(); uncle(355, 1530, .92, t, { mouth: 'grin' }); c.restore(); txt('16°C', 355, 1108, 52, PAL.ink);
  girl(t, 790, FLOOR + 20, 1.0, nF({ ...mouth('n', t, 'open', 'scream'), eye: 1.35, pupil: .18, brow: .8, look: [-.9, -.2] }), { arms: t < 14.5 ? A.face : A.pointL, shiver: true, hop: big < .5 && t > 14.45 ? 18 : 0 });
  c.restore(); header(t, 'cream', 'OFFICE AC WAR', '');
  if (t >= 14.9) txt('SOME UNCLE?!', 540, 450, 132, PAL.coral, { stroke: PAL.cream, sw: 20 });
}
function sThirtyFive(t) { // line 6 (Kalu)
  const a = T[5] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .22); header(t, 'cream', 'ONE 2015 STUDY', 'NATURE CLIMATE CHANGE 2015');
  head(['IT MAY *OVERGUESS*'], t, a + .05, 'cream', 108);
  const b1 = outCubic(pr(t, 16.1, 16.9)), b2 = outCubic(pr(t, 17.2, 17.9) * 1);
  if (t >= 16.0) { X.label('HEAT THE FORMULA ASSUMES', 100, 540, 'cream', { size: 36, a: pr(t, 16.0, 16.3) }); X.bar(100, 580, 880, 66, b1, 'cream', { color: PAL.coral }) }
  if (t >= 17.1) { X.label('HEAT SHE MAY ACTUALLY MAKE', 100, 720, 'cream', { size: 36, a: pr(t, 17.1, 17.4) }); X.bar(100, 760, 880, 66, b2 / 1.35, 'cream', { color: PAL.blue }) }
  if (t >= 17.8) { X.label('UP TO', 540, 880, 'cream', { size: 54, align: 'center', a: pr(t, 17.8, 17.95) }); X.bigNumber(35, 540, 1060 + 15, 'cream', { u: pr(t, 17.85, 18.35), suffix: '%', size: 250 }); X.label('TOO HIGH', 540, 1215, 'cream', { size: 54, align: 'center', a: pr(t, 18.35, 18.6) }) }
  if (t >= 16.8) X.label('Engineers still debate how much this matters', 540, 1275, 'cream', { size: 36, align: 'center', a: pr(t, 16.8, 17.1) });
  presenter(t, t < 17.8 ? A.think : t < 19 ? A.up : A.shrug, { brow: .5, look: [.7, -.4] }, {});
}
function thermometer(x, y, h, f) { c.save(); rect(x - 34, y - h, 68, h, '#FFFFFF', 8, INK, 0); c.fillStyle = PAL.coral; c.fillRect(x - 20, y - 20 - (h - 50) * f, 40, (h - 50) * f + 30); oval(x, y + 34, 66, 66, PAL.coral, 8); c.restore() }
function sBerlin(t) { // line 7 (Kalu)
  const a = T[6] - .08; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); header(t, 'cream', 'BERLIN LAB TEST', 'PLOS ONE 2019');
  head(['*WARMER* ROOM...'], t, a + .05, 'cream', 112);
  X.label('about 540 students', 540, 480, 'cream', { size: 34, align: 'center', a: pr(t, 20.4, 20.8), color: PAL.mute });
  const w = outCubic(pr(t, 21.4, 22.5));
  thermometer(220, 1080, 450, .25 + .6 * w); X.label('ROOM TEMP', 220, 1195, 'cream', { size: 32, align: 'center' });
  // schematic: women's maths score climbs with temperature
  line([[430, 1100], [990, 1100]], 9, INK, 0); line([[430, 1100], [430, 600]], 9, INK, 0);
  for (let i = 0; i < 4; i++) { const u = outCubic(pr(t, 20.9 + i * .38, 21.35 + i * .38)), bh = (300 + i * 27) * u; if (bh > 4) rect(480 + i * 125, 1100 - bh, 90, bh, PAL.blue, 7, INK, 0) }
  X.label("WOMEN'S MATHS SCORE (SKETCH)", 700, 1160, 'cream', { size: 30, align: 'center', a: pr(t, 20.8, 21.2) });
  if (t >= 22.55) X.stamp('NOT DRAMATIC!', 720, 640, { u: pr(t, 22.55, 23.0), color: 'mint', size: 74, mode: 'cream' });
  presenter(t, t < 21.3 ? A.think : t < 22.5 ? A.point : A.up, { brow: .6, look: [.7, -.4] }, { hop: t > 22.5 && t < 22.85 ? Math.sin(pr(t, 22.5, 22.85) * Math.PI) * 30 : 0 });
}
function sMen(t) { // line 8 (Battery)
  const a = T[7], u = t - a, ask = t >= 25.7; c.save(); cam(ask ? 360 : 540, ask ? 1010 : 1070, ask ? 1.9 + (t - 25.7) * .04 : 1.13 + u * .03); office(t, 16, .5);
  P(BAT, bF({ ...mouth('b', t, 'wobble'), eye: ask ? 1.25 : .95, pupil: ask ? .18 : .34, brow: .55, look: ask ? [.8, .1] : [.2, .6] }), 350, FLOOR, .92, { arms: ask ? A.think : [[-60, 100, -70, 195], [90, 90, 60, 20]], tilt: ask ? .07 : -.03, nod: ask ? 0 : .12 });
  if (!ask) { const h = handAt(BAT, 350, FLOOR, .92, [[0, 0, 0, 0], [90, 90, 60, 20]], 1); remote(h[0], h[1] - 16, .8, -.1) }
  if (!ask) girl(t, 790, FLOOR, .88, nF({ mouth: 'smile', brow: -.4, look: [-.9, 0], eye: .8 }), { arms: A.hips });
  c.restore(); header(t, 'cream', 'OFFICE AC WAR', '');
}
function sPayoff(t) { // line 9 (girl)
  const a = T[8], give = outCubic(pr(t, 28.05, 28.55)), deg = Math.round(lerp(16, 24, pr(t, 28.65, 29.5)));
  if (t < 28.02) { X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); header(t, 'cream', 'AND THE MEN?', 'PLOS ONE 2019');
    head(['*BARELY* CHANGED'], t, a - .05, 'cream', 120);
    const base = 1080; line([[190, base], [900, base]], 9, INK, 0); for (let i = 0; i < 4; i++) { const u = outCubic(pr(t, a + i * .1, a + .35 + i * .1)), bh = (330 - i * 8) * u; if (bh > 4) rect(240 + i * 165, base - bh, 110, bh, '#8A93A6', 7, INK, 0) }
    X.label("MEN'S MATHS SCORE AS IT WARMED (SKETCH)", 540, 1140, 'cream', { size: 32, align: 'center' }); X.label('no clear change', 540, 1200, 'cream', { size: 40, align: 'center', color: PAL.mute });
    girl(t, 230, 2085, .9, nF({ ...mouth('n', t, 'smile'), eye: .8, brow: -.3, look: [.7, -.4] }), { arms: A.shrug });
    return }
  c.save(); cam(540, 1050, 1.18 + (t - 28.02) * .045); office(t, deg, 1 - pr(t, 28.65, 29.3));
  const gArm = [[-60, 100, -70, 195], [120, 40, 190, -20]];
  P(BAT, bF({ mouth: 'frown', eye: .9, brow: .5, look: [.8, .2] }), 800, FLOOR, .9, { arms: A.hug, nod: .15 * give });
  girl(t, 360, FLOOR, .94, nF({ ...mouth('n', t, 'smile'), brow: -.55, eye: .9, look: [.8, 0] }), { arms: gArm, noShawl: false });
  const hg = handAt(NIS, 360, FLOOR, .94, gArm, 1), start = [720, 1100];
  remote(lerp(start[0], hg[0], give), lerp(start[1], hg[1] - 26, give), .95, lerp(.4, -.2, give));
  c.restore(); header(t, 'cream', 'OFFICE AC WAR', '');
  c.save(); c.fillStyle = 'rgba(246,239,223,.96)'; c.beginPath(); c.roundRect(56, 320, 968, 200, 34); c.fill(); c.restore(); head(['REMOTE. *NOW.*'], t, 28.0, 'cream', 140, 420);
}
// ---------- captions (synced to the phrase times printed by asm.py) ----------
const CAP = [[.03, 1.38, 'Hmm... you might disagree?', ''], [1.4, 2.33, 'But feeling cold at work?', 'cold'], [2.36, 3.5, 'Oh, so DRAMATIC!', 'DRAMATIC!'],
  [4.05, 4.98, 'Dramatic?!', ''], [5.0, 5.93, 'My fingers are...', 'fingers'], [5.95, 6.5, 'ICE!', 'ICE!'],
  [6.54, 6.93, 'Bro?!', ''], [6.95, 8.12, 'That office comfort formula', 'formula'], [8.15, 9.1, 'is from WHEN?', ''], [9.13, 9.84, 'The SIXTIES!', 'SIXTIES!'],
  [9.86, 10.73, 'And its body heat number?', ''], [10.75, 11.46, 'ONE man!', 'ONE'], [11.49, 12.13, 'Forty years old,', ''], [12.16, 13.15, 'seventy kilos!', ''],
  [13.18, 13.84, 'Wait!', ''], [13.87, 14.82, 'This AC is set for...', ''], [14.84, 15.72, 'some UNCLE?!', 'UNCLE?!'],
  [15.76, 16.72, 'Meaning?', ''], [16.76, 17.82, 'It may think a woman makes', 'may'], [17.85, 18.6, 'up to 35 percent', '35'], [18.63, 19.03, 'more heat', 'heat'], [19.05, 19.72, 'than she really does!', ''],
  [19.76, 20.53, 'Plot twist...', ''], [20.56, 21.23, 'in a Berlin test,', 'Berlin'], [21.25, 21.87, 'warmer rooms?', 'warmer'], [21.9, 23.7, 'Women solved MORE maths!', 'MORE'],
  [23.8, 25.72, 'Okay, okay...', ''], [25.76, 26.65, 'and the men?', 'men?'],
  [26.79, 28.02, 'Barely changed.', 'Barely'], [28.06, 28.63, 'Remote.', 'Remote.'], [28.66, 29.95, 'Now.', '']].map(([s, e, txt, k]) => ({ s, e, txt, k }));
const SC = [sHook, sIce, sSixties, sOneMan, sUncle, sThirtyFive, sBerlin, sMen, sPayoff];
const ST = [0, T[1] - .08, T[2] - .06, T[3] - .06, T[4] - .06, T[5] - .06, T[6] - .06, T[7] - .1, T[8] - .08, DUR + 1];
const ONOFF = [0, 1, 4, 7];
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e && g.s >= ST[i] - .005);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, (i === 1 || (i === 0 && t >= 2.5)) ? 1590 : ONOFF.includes(i) || (i === 8 && t >= 28.0) ? 1680 : 1350);
  c.restore();
}
export const cues = [];
