// 2026-12-05 Professor Kaalu EVERYDAY MYSTERY: why gas smells (99% odourless, <1% sulfur from gut bacteria, holding it in is harmless: absorbed and exhaled).
// Sources: Colorado State VIVO (5 odourless gases >99%), Suarez/Levitt Gut 1998 (H2S, methanethiol, dimethyl sulfide), Hackensack Meridian Health (Dr Ligresti: unpassed gas absorbed and breathed out), Chemistry World, Medical News Today (~10-20 times/day), Livescience (0.5-1.5 L/day).
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, walk } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const T = L.map(l => l.s), E = L.map(l => l.e);
const KAL = { ...KALU_LOOKS[13], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[13], neck: 60 };
const BY1 = { hair: 'bun', hairFill: '#2A1D16', body: '#7A4FC9', tw: 56, torso: 225, legH: 295, r: 112, shoe: '#222', skin: '#D9A47A', neck: 60 };
const BY2 = { hair: 'buzz', hairFill: '#2A1D16', body: '#5C6B73', tw: 64, torso: 225, legH: 290, r: 118, shoe: '#222', skin: '#C98E63', neck: 60, tie: '#C93A3A' };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const yF = (L0, o = {}) => ({ hair: L0.hair, hairFill: L0.hairFill, eye: 1, pupil: .3, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function P(look, face, x, y, sc, o = {}) { man({ ...look, x, y, s: sc, face, ...o }) }
const CAPK = /^(everyone|nobody|listening|science|litre|ninety|bacteria|sulfide|empty|dangerous|breathed|fault)/i;
// ---------- lift ----------
const LF = 1560, SC = .75;
function liftBG(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#D9DEE5'); g.addColorStop(1, '#BFC6CF'); c.fillStyle = g; c.fillRect(-1200, -600, 3500, 3000);
  for (let i = -4; i < 9; i++) { rect(i * 270 - 60, 180, 6, LF - 180, '#A9B1BC', 0, INK, 0) }
  rect(-1200, 1040, 3500, 26, '#8A929C', 0, INK, 0);
  rect(-1200, 150, 3500, 70, '#F6EFDF', 0, INK, 0); rect(380, 250, 320, 110, '#14181F', 12, INK, 1.2);
  const fl = 7 + (Math.floor(t * .7) % 3); c.save(); c.font = `${84}px ${X.FONT.head}`; c.fillStyle = '#F5B63A'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(fl), 540, 308); c.restore();
  rect(-1200, LF, 3500, 700, '#5A5F66', 0, INK, 0); line([[-1200, LF], [2300, LF]], 8, INK, 1);
}
function liftScene(t, a, b, o = {}) {
  const u = pr(t, a, b), kk = talking('k', t), bb = talking('b', t), tt = t - a; c.save();
  cam(o.cx || 540, o.cy || 1100, lerp(o.z0 || 1, o.z1 || 1.1, sm(u))); liftBG(t);
  const exit1 = o.exit ? sm(pr(t, o.exit, o.exit + 1.6)) : 0, w1 = o.exit ? walk(t * 9, .7) : null;
  // bystanders
  const hold = o.hold ? 1 : 0;
  P(BY1, yF(BY1, { mouth: o.hold ? 'wobble' : 'flat', brow: -.4, look: [.8, 0], eye: .9 }), 120 - exit1 * 520, LF, SC, { tilt: -.04 - hold * .08, lean: -.03 * hold, arms: hold ? [[-60, 20, -30, -110], [50, 40, 70, 120]] : [[-60, 90, -40, 190], [60, 90, 40, 190]], ...(exit1 > 0 && exit1 < 1 ? { legs: w1.legs, hop: w1.hop } : {}) });
  P(BY2, yF(BY2, { mouth: o.hold ? 'frown' : 'flat', brow: -.2, look: [-.8, 0], eye: .9 }), 960 + exit1 * 520, LF, SC, { tilt: .04 + hold * .06, arms: hold ? [[60, 20, 30, -110], [-50, 40, -70, 120]] : [[-60, 90, -40, 190], [60, 90, 40, 190]], ...(exit1 > 0 && exit1 < 1 ? { legs: w1.legs, hop: w1.hop } : {}) });
  // Kalu + Battery
  const kface = o.kface ? o.kface(tt, kk) : { mouth: kk ? 'open' : 'smile', open: flap(t, kk), brow: .5, look: [.6, .1] };
  const bface = o.bface ? o.bface(tt, bb) : { mouth: bb ? 'scream' : 'wobble', open: flap(t, bb), brow: 1, eye: 1.2, pupil: .22, look: [.6, 0] };
  P(KAL, kF(kface), 380, LF, SC, { arms: o.kArms || [[-80, 80, -30, 170], [80, 70, 90, 150]], lean: Math.sin(t * 2) * .01 });
  P(BAT, bF(bface), 660, LF, SC, { arms: o.bArms ? o.bArms(tt) : [[-60, 40, -50, 130], [60, 40, 50, 130]], lean: -.03, tilt: o.btilt ? o.btilt(tt) : 0 });
  c.restore();
}
function sceneHook(t) {
  liftScene(t, 0, T[1] - .05, { z0: 1, z1: 1.08, cx: 540, cy: 1000, kface: (tt, k) => ({ mouth: k ? 'open' : 'smile', open: flap(t, k), brow: .6, eye: 1.1, look: [0, 0] }), bface: (tt, b) => ({ mouth: 'wobble', brow: .5, eye: 1.1, look: [.8, 0] }) });
  X.headline(['EVERYONE *DOES* IT'], W, 500, t, .4, 'cream', 120); X.headline(['NOBODY *TALKS*'], W, 640, t, 3.5, 'cream', 120);
}
function sceneLift2(t) {
  const a = T[1] - .05; liftScene(t, a, T[2] - .05, { z0: 1.2, z1: 1.3, cx: 620, cy: 1150, hold: false,
    bface: (tt, b) => ({ mouth: b ? 'scream' : 'wobble', open: flap(t, b), brow: 1, eye: 1.3, pupil: .2, look: [.7, 0] }),
    bArms: (tt) => tt < 2 ? [[-60, -20, -170 + Math.sin(tt * 14) * 18, -150], [60, -20, 120, -150 + Math.sin(tt * 13) * 20]] : [[-60, -10, -40, -130], [60, -10, 40, -130]],
    btilt: (tt) => Math.sin(tt * 9) * .05 * (1 - pr(tt, 1.4, 3)) });
}
function sceneLift3(t) { // line 6: bystanders flee, lift empties
  const a = T[5] - .05, b = T[6] - .05; liftScene(t, a, b, { z0: 1.1, z1: 1.2, cx: 540, cy: 1150, hold: true, exit: a + 1.7,
    kface: (tt) => ({ mouth: 'grin', brow: .3, eye: .8, look: [-.3, 0] }),
    bface: (tt, bb) => ({ mouth: bb ? 'scream' : 'open', open: flap(t, bb), brow: 1, eye: 1.3, pupil: .2, look: [-.8, 0] }),
    bArms: (tt) => [[-60, -10, -50, -140 + Math.sin(tt * 6) * 10], [60, -10, 50, -140 - Math.sin(tt * 6) * 10]] });
}
// ---------- board scenes ----------
function stage(t, tintName, tagTxt, src) {
  X.board(W, H, 'cream', t); X.tint(W, H, tintName, .2); X.tag(tagTxt, 56, 64, 'cream'); X.source(src, W, 95, 'cream'); X.progress(W, 170, t / DUR, 'cream');
  c.save(); c.fillStyle = 'rgba(27,30,46,.07)'; c.fillRect(0, 1190, W, 800); c.fillStyle = X.PAL.ink; c.fillRect(0, 1190, W, 6); c.restore();
}
function presenters(t, kf = {}, bf = {}, kArm, bArm) {
  const kk = talking('k', t), bb = talking('b', t), FY = 1740, S2 = .62;
  P(KAL, kF({ mouth: kk ? 'open' : 'smile', open: flap(t, kk), brow: .5, look: [.2, -.6], ...kf }), 280, FY, S2, { arms: kArm || [[-70, 70, -40, 160], [80, -30, 150, -170 + Math.sin(t * 3) * 8]], lean: Math.sin(t * 2) * .01 });
  P(BAT, bF({ mouth: bb ? 'scream' : 'smile', open: flap(t, bb), brow: .3, look: [-.4, -.6], ...bf }), 810, FY, S2, { arms: bArm || [[-60, 70, -50, 150], [60, 70, 50, 150]], lean: -.02 });
}
function sceneScience(t) {
  const a = T[2] - .05, b = E[2], mid = a + 2.7, wow = a + (b - a) * .72; stage(t, 'warm', 'SCIENCE', 'GUT 1998 · VIVO');
  if (t < mid) X.headline(['SCIENCE, NOT *SHAME*'], W, 330, t, a + .05, 'cream', 118); else X.headline(['*10-15* TIMES', 'A DAY'], W, 300, t, mid + .02, 'cream', 130);
  X.card(110, 520, 860, 600, 'cream', { u: X.pr(t, a, a + .35) });
  if (t < mid) { const fu = X.outBack(X.pr(t, a + .3, a + .8)); c.save(); c.translate(540, 830); c.scale(fu, fu); c.fillStyle = '#F2B38E'; c.beginPath(); c.arc(0, 0, 190, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = X.PAL.ink; c.stroke(); c.fillStyle = 'rgba(232,85,61,.45)'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 105, 40, 42, 26, 0, 0, 7); c.fill() } X.faceOn(0, -10, 2.4, t < a + 1.6 ? 'shock' : 'happy', t); c.restore(); X.chip('SHAME?', 540, 1070, { center: true, size: 38, fill: X.PAL.coral }) }
  if (t >= mid) {
    const n = Math.min(15, Math.floor((t - mid - .15) / .17)); for (let i = 0; i < 15; i++) { if (i >= n || t >= wow) continue; const gx = 200 + (i % 5) * 170, gy = 640 + Math.floor(i / 5) * 150, pop = X.outBack(pr(t, mid + .15 + i * .17, mid + .15 + i * .17 + .25)); c.save(); c.translate(gx, gy); c.scale(pop, pop); c.fillStyle = '#9BC9A8'; for (const [dx, dy, r] of [[-22, 6, 24], [4, -10, 30], [30, 8, 22]]) { c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill() } c.restore() }
    if (t < wow) X.chip(`${Math.max(0, n)} / DAY`, 540, 1050, { center: true, size: 40 });
  }
  if (t >= wow) { X.bigNumber(1, 540, 760, 'cream', { u: pr(t, wow, wow + .8), size: 300, suffix: ' L' }); X.label('OF GAS EVERY DAY', 540, 960, 'cream', { size: 46, align: 'center' }) }
  presenters(t);
}
function sceneNinety(t) {
  const a = T[3] - .05, b = E[3], wow = a + (b - a) * .55; stage(t, 'mint', 'PART #1', 'COLORADO STATE VIVO'); X.headline(['*99%*', 'NO SMELL AT ALL'], W, 300, t, a + .05, 'cream', 118);
  X.card(110, 540, 860, 590, 'cream', { u: X.pr(t, a, a + .35) });
  const cx = 560, cy = 840, r = 165, u = X.outCubic(pr(t, a + .3, a + 1.1)); c.save(); c.translate(cx, cy); c.fillStyle = '#7FCFAA'; c.beginPath(); c.arc(0, 0, r * u, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = X.PAL.ink; c.stroke();
  c.fillStyle = X.PAL.coral; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * u, -Math.PI / 2 - .12, -Math.PI / 2 + .12); c.closePath(); c.fill(); c.stroke(); c.restore();
  const gases = [['NITROGEN', -200, -90], ['HYDROGEN', -200, 100], ['CO2', 180, 10], ['METHANE', 180, 130]];
  gases.forEach(([nm, dx, dy, side], i) => { const lu = X.pr(t, a + 1.2 + i * .55, a + 1.2 + i * .55 + .6); X.leader(cx + (dx > 0 ? 100 : -100), cy + dy * .5, cx + dx, cy + dy, nm, 'cream', { u: lu, side: dx < 0 ? 'left' : undefined, size: 28 }) });
  X.bubble('99%', 820, 650, { u: X.pr(t, wow, wow + .5), color: 'amber', r: 90 });
  presenters(t, {}, { mouth: 'open', open: .5, brow: .8, eye: 1.1 });
}
function bug(x, y, s, t, i, mood) { const wob = Math.sin(t * 3 + i * 2) * 8; c.save(); c.translate(x, y + wob); c.fillStyle = '#7FCF7A'; c.beginPath(); c.ellipse(0, 0, 70 * s, 56 * s, Math.sin(t + i) * .1, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = X.PAL.ink; c.stroke(); X.faceOn(0, 6 * s, s * 1.15, mood, t + i); c.fillStyle = '#F5B63A'; c.beginPath(); c.ellipse(0, -52 * s, 52 * s, 26 * s, 0, Math.PI, 0); c.fill(); c.stroke(); c.restore() }
function sceneSmell(t) {
  const a = T[4] - .05, b = E[4], p2 = a + 3.6, wow = a + (b - a) * .8; stage(t, 'lavender', 'PART #2', 'SUAREZ · LEVITT · GUT 1998');
  if (t < p2) X.headline(['WHO MAKES', 'THE *SMELL*?'], W, 290, t, a + .05, 'cream', 124); else X.headline(['GUT *BACTERIA*', 'AT WORK'], W, 290, t, p2 + .02, 'cream', 110);
  X.card(110, 560, 860, 570, 'cream', { u: X.pr(t, a, a + .35) });
  if (t < p2) { const qu = X.outBack(X.pr(t, a + .6, a + 1.1)); c.save(); c.translate(540, 840); c.scale(qu, qu); c.font = `330px ${X.FONT.head}`; c.fillStyle = X.PAL.blue; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 0); c.restore() }
  if (t >= p2 - .2) {
    c.save(); c.strokeStyle = '#E9A98E'; c.lineWidth = 120; c.lineCap = 'round'; c.globalAlpha = .45; c.beginPath(); c.moveTo(170, 780); c.bezierCurveTo(400, 650, 600, 950, 900, 800); c.stroke(); c.restore();
    [[270, 760, 0], [480, 800, 1], [690, 840, 2], [850, 790, 3]].forEach(([x, y, i]) => { const u2 = X.pr(t, p2 + i * .25, p2 + i * .25 + .35); if (u2 > 0) { c.save(); c.globalAlpha = u2; bug(x, y, .72, t, i, i === 2 ? 'proud' : 'happy'); c.restore() } });
    X.leader(480, 735, 560, 620, 'GUT BACTERIA', 'cream', { u: X.pr(t, p2 + .6, p2 + 1.3), size: 28 });
    const eu = X.pr(t, p2 + 1.8, p2 + 2.4); if (eu > 0) { c.save(); c.translate(250, 1000); c.scale(X.outBack(eu), X.outBack(eu)); c.fillStyle = '#FFF4D6'; c.beginPath(); c.ellipse(0, 0, 40, 52, 0, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = X.PAL.ink; c.stroke(); c.strokeStyle = '#8DBA4A'; c.lineWidth = 6; for (let k = -1; k <= 1; k++) { c.beginPath(); for (let y = -90; y > -170; y -= 6) c.lineTo(k * 26 + Math.sin(y * .1 + t * 4) * 8, y); c.stroke() } c.restore(); X.label('H2S', 330, 1000, 'cream', { size: 44, font: X.FONT.mono, color: X.PAL.blue }); X.label('ROTTEN-EGG GAS', 330, 1052, 'cream', { size: 26, font: X.FONT.mono, color: X.PAL.mute }) }
  }
  X.bubble('<1%', 810, 1010, { u: X.pr(t, wow, wow + .5), color: 'amber', r: 96 });
  presenters(t, {}, { mouth: 'wobble', brow: .2, eye: 1.2, look: [.3, -.5] }, null, [[-60, 70, -50, 150], [40, -30, 30, -150]]);
}
function sceneHold(t) {
  const a = T[6] - .05, b = E[6], s1 = a + 2.2, wow = a + (b - a) * .64; stage(t, 'rose', 'PART #3', 'HACKENSACK MERIDIAN HEALTH');
  X.headline(['HOLD IT IN?', '*NO DANGER*'], W, 290, t, a + .05, 'cream', 124);
  X.card(110, 560, 860, 570, 'cream', { u: X.pr(t, a, a + .35) });
  const gut = X.outBack(X.pr(t, a + .3, a + .8)), lung = X.outBack(X.pr(t, s1, s1 + .5));
  c.save(); c.translate(260, 900); c.scale(gut, gut); c.fillStyle = '#F2B38E'; c.beginPath(); c.ellipse(0, 0, 130, 100, .2, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = X.PAL.ink; c.stroke(); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(155,201,168,.9)'; c.beginPath(); c.arc(-60 + rnd(i) * 120, -40 + rnd(i + 4) * 80 + Math.sin(t * 3 + i) * 6, 14 + rnd(i + 9) * 10, 0, 7); c.fill() } c.restore();
  X.label('GUT', 260, 1040, 'cream', { size: 32, align: 'center' });
  if (t >= s1) { c.save(); c.strokeStyle = X.PAL.coral; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(390, 880); c.bezierCurveTo(520, 760, 600, 760, 700, 840); c.stroke(); for (let i = 0; i < 5; i++) { const f = ((t * .5 + i / 5) % 1), x = lerp(390, 700, f), y = 880 - Math.sin(f * Math.PI) * 90 + (f > .5 ? 0 : 0); c.fillStyle = '#9BC9A8'; c.beginPath(); c.arc(x, y + 0, 11, 0, 7); c.fill() } c.restore(); X.label('BLOOD', 540, 700, 'cream', { size: 32, align: 'center', color: X.PAL.coral });
    c.save(); c.translate(820, 880); c.scale(lung, lung); c.fillStyle = '#F4A6B8'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 55, 0, 52, 90, sx * -.12, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = X.PAL.ink; c.stroke() } c.restore(); X.label('LUNGS', 820, 1040, 'cream', { size: 32, align: 'center' }) }
  const bu = X.pr(t, a + 4.0, a + 4.5); if (bu > 0) { for (let i = 0; i < 4; i++) { const f = (t * .8 + i / 4) % 1; c.save(); c.globalAlpha = (1 - f) * bu; c.fillStyle = '#9BC9A8'; c.beginPath(); c.arc(820 + Math.sin(f * 9 + i) * 24, 790 - f * 150, 12 + f * 8, 0, 7); c.fill(); c.restore() } X.chip('BREATHED OUT', 810, 650, { center: true, size: 28 }) }
  const du = X.pr(t, a + .6, a + 1.2); if (du > 0 && t < s1 + .4) X.chip('DANGEROUS?', 310, 650, { center: true, size: 34, fill: X.PAL.coral });
  X.stamp('NOPE!', 530, 665, { u: X.pr(t, a + 1.2, a + 1.7), color: 'mint', rot: -8, size: 64, mode: 'cream' });
  presenters(t, {}, { mouth: 'smile', brow: .6, eye: 1.1 });
}
function sceneCrew(t) {
  const a = T[7] - .05, b = E[7]; stage(t, 'warm', 'THE VERDICT', 'GUT BACTERIA · 100 TRILLION');
  X.headline(['IT IS *YOUR GUT CREW*'], W, 320, t, a + .05, 'cream', 104);
  X.card(110, 480, 860, 600, 'cream', { u: X.pr(t, a, a + .3) });
  for (let i = 0; i < 5; i++) { const u2 = X.pr(t, a + .3 + i * .12, a + .7 + i * .12); if (u2 > 0) { c.save(); c.globalAlpha = u2; bug(190 + i * 175, 800 + Math.sin(i * 2) * 60, .75, t, i, 'proud'); c.restore() } }
  X.label('WORKING HARD ALL DAY', 540, 1010, 'cream', { size: 44, align: 'center', a: pr(t, a + 1, a + 1.4) });
  X.stamp('NOT MY FAULT!', 760, 1130, { u: X.pr(t, a + 1.0, a + 1.5), color: 'coral', rot: -6, size: 58, mode: 'cream' });
  presenters(t, { mouth: talking('k', t) ? 'open' : 'grin' }, { mouth: 'grin', brow: .5, eye: .8, look: [0, 0] });
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .05) sceneLift2(t);
  else if (t < T[3] - .05) sceneScience(t);
  else if (t < T[4] - .05) sceneNinety(t);
  else if (t < T[5] - .05) sceneSmell(t);
  else if (t < T[6] - .05) sceneLift3(t);
  else if (t < T[7] - .05) sceneHold(t);
  else sceneCrew(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, CAPK, W, 1835, ln && ln.sp);
  c.restore();
}
export const cues = [];
