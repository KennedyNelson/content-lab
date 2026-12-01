// 2026-12-01 Professor Kaalu: "Cleopatra lived closer to the Moon landing than to the building of the Great Pyramid". Hindi voice, English captions.
// Facts (sources: Britannica / Wikipedia / World Atlas / History Collection): Great Pyramid of Giza built c. 2600-2560 BC (Khufu); Cleopatra VII born 69 BC, died 30 BC; Apollo 11 Moon landing 20 Jul 1969.
// Derived (approximate): 2560 BC -> 69 BC = ~2,490 years (~2,500); 30 BC -> 1969 AD = ~2,000 years.
// Looks: Kalu mohawk-orange-tank (KALU_LOOKS[0]), Battery afro-teal-hoodie (BATTERY_LOOKS[5], new). World: night museum Egypt gallery + cream explainer boards. Calm motion.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const T = L.map(l => l.s), E = L.map(l => l.e);
const wt = (w, line, from = 0) => { const k = WD.find(x => x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase()) && x.s >= from); return k ? k.s : T[line] };
const KAL = { ...KALU_LOOKS[0], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[5], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const CLEO = { hair: 'part', hairFill: '#15110f', body: '#D9A21B', tw: 50, torso: 225, legH: 300, r: 112, shoe: '#F4EFE3', skin: '#B9784A', neck: 60 };
const FLOOR = 1300;
function cam(cx, cy, z, sx = 0, sy = 0) { c.translate(W / 2 + sx, H / 2 + sy); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, rot, o = {}) { c.save(); c.translate(px, py); c.rotate(rot); man({ ...look, x: 0, y: 0, s: sc, face, ...o }); c.restore() }
const headPos = (look, px, py, sc) => [px, py - sc * (look.legH + look.torso - 18 + (look.neck || 60) + look.r * .72)];
function crown(look, px, py, sc) { // Cleopatra headdress (gold band + blue stripes) drawn over the head
  const [hx, hy] = headPos(look, px, py, sc), r = look.r * sc; c.save(); c.translate(hx, hy);
  shape([[-r * .98, -r * .1], [-r * 1.02, -r * .85], [-r * .5, -r * 1.2], [r * .5, -r * 1.2], [r * 1.02, -r * .85], [r * .98, -r * .1], [r * .62, -r * .55], [-r * .62, -r * .55]], '#2B4FA8', 6, INK, 1);
  for (let i = -3; i <= 3; i++) line([[i * r * .26, -r * 1.12], [i * r * .3, -r * .62]], 6, '#F5B63A', .4);
  shape([[-r * .72, -r * .62], [r * .72, -r * .62], [r * .7, -r * .78], [-r * .7, -r * .78]], '#F5B63A', 5, INK, .6);
  oval(0, -r * 1.3, r * .13, r * .16, '#E8553D', 4, INK, .6); c.restore() }
// ---------- museum set ----------
function glyphs(x0, y, n, t) { for (let i = 0; i < n; i++) { const x = x0 + i * 120, k = i % 4; c.save(); c.translate(x, y); const col = '#7A4B22';
  if (k === 0) { oval(0, 0, 26, 14, null, 5, col, .6); oval(0, 0, 6, 6, col, 0, col, 0) }
  else if (k === 1) { oval(0, -14, 12, 14, null, 5, col, .5); line([[0, 0], [0, 38]], 6, col, .4); line([[-20, 14], [20, 14]], 6, col, .4) }
  else if (k === 2) { shape([[-24, 16], [0, -22], [24, 16]], null, 5, col, .6) }
  else { for (let q = -1; q <= 1; q++) line([[-24, q * 12], [-8, q * 12 - 7], [8, q * 12 + 7], [24, q * 12]], 4, col, .3) }
  c.restore() } }
function museumBG(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2E3A5C'); g.addColorStop(.55, '#C9955A'); g.addColorStop(1, '#8A5E3A'); c.fillStyle = g; c.fillRect(-1500, -600, 4200, 3600);
  rect(-1500, 160, 4200, 150, '#E7C98E', 0, INK, 0); rect(-1500, 300, 4200, 14, '#7A4B22', 0, INK, 0); rect(-1500, 160, 4200, 14, '#7A4B22', 0, INK, 0); glyphs(-40, 235, 14, t);
  rect(-1500, 314, 4200, FLOOR - 314, '#D9B57E', 0, INK, 0); for (let i = 0; i < 12; i++) line([[-200 + i * 160, 314], [-200 + i * 160, FLOOR]], 3, 'rgba(122,75,34,.22)', .4);
  for (const lx of [300, 800]) { const gl = c.createRadialGradient(lx, 520, 20, lx, 520, 420); gl.addColorStop(0, 'rgba(255,236,170,.55)'); gl.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = gl; c.fillRect(lx - 450, 70, 900, 900); oval(lx, 330, 26, 16, '#FFE9A8', 5, INK, .6); line([[lx, 314], [lx, 330]], 5, INK, .3) }
  rect(-1500, FLOOR, 4200, 900, '#6B4426', 0, INK, 0); line([[-1500, FLOOR], [2700, FLOOR]], 9, INK, 1); for (let i = 0; i < 16; i++) line([[-300 + i * 150, FLOOR], [-300 + i * 150 - 90, FLOOR + 420]], 3, 'rgba(0,0,0,.2)', .5);
  // pyramid model on plinth (left) and Cleopatra bust on plinth (right)
  rect(60, FLOOR - 250, 240, 250, '#EFE7D6', 7, INK, 1.2); rect(48, FLOOR - 270, 264, 26, '#D8CDB3', 6, INK, .8);
  shape([[70, FLOOR - 270], [180, FLOOR - 560], [290, FLOOR - 270]], '#E1A93F', 7, INK, 1.4); shape([[180, FLOOR - 560], [290, FLOOR - 270], [230, FLOOR - 270]], '#C48A28', 0, INK, .6); line([[180, FLOOR - 560], [180, FLOOR - 275]], 5, 'rgba(0,0,0,.25)', .4);
  rect(780, FLOOR - 300, 240, 300, '#EFE7D6', 7, INK, 1.2); rect(768, FLOOR - 320, 264, 26, '#D8CDB3', 6, INK, .8);
  shape([[830, FLOOR - 320], [840, FLOOR - 430], [960, FLOOR - 430], [970, FLOOR - 320]], '#B9784A', 7, INK, 1); oval(900, FLOOR - 540, 74, 92, '#B9784A', 7, INK, 1.2);
  shape([[820, FLOOR - 470], [826, FLOOR - 650], [900, FLOOR - 690], [974, FLOOR - 650], [980, FLOOR - 470], [950, FLOOR - 520], [950, FLOOR - 600], [850, FLOOR - 600], [850, FLOOR - 520]], '#2B4FA8', 7, INK, 1.2);
  for (let i = -2; i <= 2; i++) line([[900 + i * 24, FLOOR - 680], [900 + i * 27, FLOOR - 600]], 5, '#F5B63A', .3); oval(870, FLOOR - 540, 8, 6, INK, 0); oval(930, FLOOR - 540, 8, 6, INK, 0); line([[880, FLOOR - 490], [920, FLOOR - 490]], 5, INK, .4);
  // rope stanchions
  for (const sx of [330, 760]) { line([[sx, FLOOR], [sx, FLOOR - 200]], 9, INK, .6); oval(sx, FLOOR - 210, 18, 18, '#F5B63A', 5, INK, .5) }
  line([[330, FLOOR - 190], [760, FLOOR - 150], [760, FLOOR - 150]], 6, '#9E2B25', .6)
}
const arms0 = [[-60, 110, -80, 200], [60, 110, 80, 200]];
function museumChars(t, kPose, bPose, kFace, bFace) {
  puppet(KAL, kF(kFace), 400, FLOOR + 10, .95, 0, kPose); puppet(BAT, bF(bFace), 640, FLOOR + 10, .95, 0, bPose) }
// ---------- scene A: hook ----------
function sceneHook(t) {
  const t1 = T[0], e1 = E[0], tk = talking('k', t), split = t1 + 2.4; c.save();
  if (t < split) { const k = sm(pr(t, 0, split)); cam(540, 960, lerp(.98, 1.06, k)) } else { const k = sm(pr(t, split, T[1])); cam(lerp(450, 470, k), 900, lerp(1.7, 1.8, k)) }
  museumBG(t);
  const point = pr(t, t1 + .9, t1 + 1.3) * (1 - pr(t, split - .3, split));
  const kArms = [[-60, 110, -80, 200], [100 + 30 * point, 60 - 90 * point, 150 + 120 * point, 120 - 240 * point]];
  const sm2 = t > e1 + .05;
  museumChars(t, { arms: kArms, lean: .03 * Math.sin(t * 3), tilt: .04 }, { arms: [[-50, 90, 60, 130], [50, 90, -60, 130]], lean: -.03 },
    { mouth: tk ? 'open' : (sm2 ? 'grin' : 'flat'), open: flap(t, tk), brow: sm2 ? .5 : 1, eye: sm2 ? .85 : 1.2, pupil: .3, look: [.9, -.1] },
    { mouth: 'flat', brow: -.35, eye: .9, pupil: .3, look: [-.8, 0] });
  c.restore();
}
// ---------- scene B: Battery shouts ----------
function sceneShout(t) {
  const u = t - T[1], tb = talking('b', t); c.save(); const sx = (Math.sin(u * 53)) * 3 * (u < .9 ? 1 : 0), push = sm(pr(t, T[1], E[1] + .2));
  cam(640, 880, lerp(1.7, 1.82, push), sx, 0); museumBG(t);
  const burst = u < .5 ? Math.abs(Math.sin(u * 9)) * 70 : 0;
  puppet(KAL, kF({ mouth: 'smile', brow: .3, eye: .95, look: [.9, 0] }), 400, FLOOR + 10, .95, 0, { arms: [[-60, 110, -80, 200], [60, 110, 80, 200]], tilt: .05 });
  puppet(BAT, bF({ mouth: 'scream', open: flap(t, tb), brow: 1, eye: 1.25, pupil: .2, look: [-.7, 0] }), 640, FLOOR + 10 - burst, .95, 0, { arms: [[-70, -20, -170 + Math.sin(u * 12) * 20, -170], [70, -20, 150 + Math.sin(u * 11) * 20, -190]], lean: -.05, tilt: Math.sin(u * 8) * .05 * (1 - pr(u, 1.2, 2.2)) });
  c.restore();
}
// ---------- scene D: realisation ----------
function sceneRealise(t) {
  const a = T[4] - .05, u = t - a, split = a + 1.9, tb = talking('b', t); c.save();
  if (t < split) { const k = sm(pr(t, a, split)); cam(640, 900, lerp(1.55, 1.7, k)); } else { const k = sm(pr(t, split, T[5])); cam(lerp(520, 540, k), 960, lerp(1.0, 1.06, k)) }
  museumBG(t);
  const lookX = u < 1.0 ? 0 : (u < 1.8 ? -.9 : (u < 2.7 ? .9 : .4)), lookY = u < .9 ? .6 : -.25;
  const wide = u > 1.9, chin = pr(u, .4, .9) * (1 - pr(u, 1.2, 1.5));
  puppet(KAL, kF({ mouth: wide ? 'grin' : 'smile', brow: .5, eye: .85, look: [.7, -.1] }), 400, FLOOR + 10, .95, 0, { arms: [[-60, 110, -80, 200], [60, 110, 80, 200]], tilt: wide ? Math.sin(t * 5) * .03 : 0 });
  puppet(BAT, bF({ mouth: tb ? 'open' : (u > 1.2 ? 'open' : 'flat'), open: tb ? flap(t, true) * .6 : .5, brow: u < .9 ? -.4 : .9, eye: u < .9 ? .8 : 1.25, pupil: .26, look: [lookX, lookY] }), 640, FLOOR + 10, .95, 0, { arms: chin > .02 ? [[-60, 110, -80, 200], [30, 20, -30 * 0 + 10, -240 * chin + 200 * (1 - chin) - 90]] : [[-60, 110, -80, 200], [60, 110, 80, 200]], lean: u < .9 ? .03 : -.04, tilt: u > 1.2 ? -.05 : .02 });
  c.restore();
}
// ---------- board helpers ----------
function pyramidIcon(x, y, s, u) { if (u <= 0) return; c.save(); c.translate(x, y); const z = lerp(.8, 1, X.outBack(u)); c.scale(z * s, z * s); c.globalAlpha = clamp(u * 2.5); shape([[-90, 0], [0, -150], [90, 0]], '#E1A93F', 7, INK, .8); shape([[0, -150], [90, 0], [30, 0]], '#C48A28', 0, INK, .4); c.restore() }
function moonIcon(x, y, s, u) { if (u <= 0) return; c.save(); c.translate(x, y); const z = lerp(.8, 1, X.outBack(u)); c.scale(z * s, z * s); c.globalAlpha = clamp(u * 2.5); oval(0, -70, 70, 70, '#D9D6CE', 7, INK, .8); oval(-22, -88, 14, 12, '#B9B5AB', 0, INK, 0); oval(24, -52, 18, 14, '#B9B5AB', 0, INK, 0); oval(10, -96, 9, 8, '#B9B5AB', 0, INK, 0); c.restore() }
const AX = { x0: 110, x1: 970, y: 1250 }; // timeline: 2560 BC -> 1969 AD
const px = (yr) => AX.x0 + (yr + 2560) / (2560 + 1969) * (AX.x1 - AX.x0); // yr negative = BC
function bracket(xa, xb, y, u, col, txt, big) {
  if (u <= 0) return; const xe = lerp(xa, xb, X.outCubic(u)); c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(xa, y); c.lineTo(xe, y); c.stroke(); c.beginPath(); c.moveTo(xa, y - 24); c.lineTo(xa, y + 24); c.moveTo(xe, y - 24); c.lineTo(xe, y + 24); c.stroke(); c.restore() }
function factsBoard(t) {
  const a = T[2] - .05, b2 = wt('Cleopatra', 2) - .35, b3 = T[3] - .05, endB = T[4] - .05; X.board(W, H, 'cream', t);
  X.tag('HISTORY', 56, 64, 'cream'); X.source('GIZA · CLEOPATRA · APOLLO 11', W, 95, 'cream'); X.progress(W, 170, t / DUR, 'cream');
  const cl = px(-69);
  // axis
  const au = X.outCubic(pr(t, a, a + .6)); c.save(); c.strokeStyle = X.PAL.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(AX.x0, AX.y); c.lineTo(lerp(AX.x0, AX.x1, au), AX.y); c.stroke(); c.restore();
  // beat headlines
  if (t < b2) X.headline(['*2560 BC*', 'GREAT PYRAMID'], W, 330, t, a + .05, 'cream', 118);
  else if (t < b3) X.headline(['CLEOPATRA', 'BORN *69 BC*'], W, 330, t, b2 + .02, 'cream', 118);
  else X.headline(['MOON LANDING', '*1969*'], W, 330, t, b3 + .02, 'cream', 118);
  // markers
  pyramidIcon(AX.x0, AX.y - 12, 1.1, pr(t, a + .25, a + .65));
  const cu = pr(t, wt('Cleopatra', 2) - .05, wt('Cleopatra', 2) + .4);
  if (cu > 0) { c.save(); c.globalAlpha = clamp(cu * 2.5); const z = lerp(.8, 1, X.outBack(cu)); c.translate(cl, AX.y - 10); c.scale(z, z); c.translate(-cl, -(AX.y - 10)); X.card(cl - 78, AX.y - 360, 156, 330, 'cream', { u: 1 }); puppet(CLEO, { hair: CLEO.hair, hairFill: CLEO.hairFill, mouth: 'smile', brow: .2, eye: 1, pupil: .32 }, cl, AX.y - 40, .3, 0, { arms: [[-40, 100, -50, 180], [40, 100, 50, 180]] }); crown(CLEO, cl, AX.y - 40, .3); c.restore() }
  moonIcon(AX.x1, AX.y - 12, 1.1, pr(t, wt('Moon', 3) - .05, wt('Moon', 3) + .4));
  // ticks for years
  X.label('2560 BC', AX.x0, AX.y + 58, 'cream', { size: 30, font: X.FONT.mono, align: 'center', color: X.PAL.mute });
  X.label('69 BC', cl, AX.y + 58, 'cream', { size: 30, font: X.FONT.mono, align: 'center', color: X.PAL.mute, a: cu });
  X.label('1969', AX.x1, AX.y + 58, 'cream', { size: 30, font: X.FONT.mono, align: 'center', color: X.PAL.mute, a: pr(t, wt('Moon', 3), wt('Moon', 3) + .3) });
  // brackets + wow numbers
  const w2 = wt('2,500', 2), w3 = wt('2,000', 3);
  const bu1 = pr(t, wt('Cleopatra', 2) + .1, w2 + .1); bracket(AX.x0 + 4, cl, AX.y + 150, bu1, t < b3 ? X.PAL.blue : 'rgba(27,30,46,.28)');
  const bu2 = pr(t, wt('Moon', 3) + .1, w3 + .2); bracket(cl, AX.x1 - 4, AX.y + 150, bu2, X.PAL.blue);
  if (t >= w2 - .1 && t < b3) { X.bigNumber(2500, 540, 700, 'cream', { u: pr(t, w2 - .1, w2 + .8), size: 250, suffix: '' }); X.label('YEARS LATER', 540, 860, 'cream', { size: 54, align: 'center', a: pr(t, w2 + .3, w2 + .6) }); X.label('~ APPROX.', 540, 920, 'cream', { size: 30, font: X.FONT.mono, align: 'center', color: X.PAL.mute, a: pr(t, w2 + .5, w2 + .8) }) }
  if (t >= w3 - .1) { X.bigNumber(2000, 540, 700, 'cream', { u: pr(t, w3 - .1, w3 + .8), size: 250 }); X.label('YEARS LATER', 540, 860, 'cream', { size: 54, align: 'center', a: pr(t, w3 + .3, w3 + .6) }); X.label('~ APPROX.', 540, 920, 'cream', { size: 30, font: X.FONT.mono, align: 'center', color: X.PAL.mute, a: pr(t, w3 + .5, w3 + .8) }) }
  if (t >= b3) { X.chip('~2,500 YEARS', lerp(AX.x0, cl, .5), AX.y + 232, { center: true, size: 34, fill: 'rgba(27,30,46,.55)' }) }
  if (t >= w3 + .9) { X.chip('~2,000 YEARS', lerp(cl, AX.x1, .5), AX.y + 232, { center: true, size: 34 }) }
}
// ---------- scene E: payoff ----------
function scenePayoff(t) {
  const a = T[5] - .15; X.board(W, H, 'cream', t); X.tag('HISTORY', 56, 64, 'cream'); X.source('GIZA · CLEOPATRA · APOLLO 11', W, 95, 'cream'); X.progress(W, 170, t / DUR, 'cream');
  X.headline(['*ANCIENT* HISTORY', 'FOR HER TOO'], W, 330, t, a + .05, 'cream', 118);
  c.save(); const k = sm(pr(t, a, DUR)); cam(540, 1100, lerp(1, 1.06, k), 0, 0);
  // desert ground, dunes, pyramid on the left, Cleopatra looking at it
  rect(-300, 1480, 1700, 800, '#E7CF99', 0, INK, 0); line([[-300, 1480], [1400, 1480]], 8, INK, .8);
    pyramidIcon(310, 1480, 3, pr(t, a + .2, a + .7));
  const cx = 740, cy = 1480, look = pr(t, a + .6, a + 1.1);
  puppet(CLEO, { hair: CLEO.hair, hairFill: CLEO.hairFill, mouth: 'open', open: .4, brow: .8, eye: 1.1, pupil: .3, look: [-.9, -.3] }, cx, cy, .8, 0, { arms: [[-60, 110, -80, 200], [70, 20, 40 + 20 * (1 - look), -170 * look - 40]], tilt: -.04 });
  crown(CLEO, cx, cy, .8); c.restore();
  const cu = pr(t, a + .9, a + 1.3); if (cu > 0) { c.save(); c.globalAlpha = cu; X.chip('~2,500 YEARS OLD', 310, 960, { center: true, size: 38 }); c.restore() }
}
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .05) sceneShout(t);
  else if (t < T[4] - .05) factsBoard(t);
  else if (t < T[5] - .15) sceneRealise(t);
  else scenePayoff(t);
  const ln = L.findIndex(l => t >= l.s - .05 && t <= l.e + .35);
  const keyFor = [/^cleopatra/i, /^$/, /^(2560|2,500)/i, /^2,000/i, /^$/, /^ancient/i][ln] || /^$/;
  X.caption(groups, t, keyFor, W, 1700, ln >= 0 ? L[ln].sp : null);
  c.restore();
}
export const cues = [];
