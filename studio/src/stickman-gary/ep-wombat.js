// Facts (sources opened 2027-01-02): PBS NOVA "Wombats poop in cubes. Scientists are figuring out how" https://www.pbs.org/wgbh/nova/article/wombats-poop-cubes (shaped in the final ~1.5 ft of the gut; two stretchy + two stiffer regions of the wall; cubes ~1 in x 1 in x 1.5 in; only known animals; stacking/communication is current thinking, no full consensus);
// Smithsonian Magazine 2021-02-08 https://www.smithsonianmag.com/smart-news/scientists-have-solved-mystery-how-wombats-poop-cubes-180976898/ (Soft Matter study, Yang & Hu Georgia Tech; "over 40,000 contractions"; "up to 100 cubes a day"; territory marking on rocks and logs).
// 2027-01-02 Professor Kaalu, CRAZY FACT (Hindi voice, English captions), character-free: personified wombat + cross-section diagram.
import { W, H, INK, bind, setBoil, oval, line, shape, rect } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start);
let RT = 0, c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, PAL, FONT, sm } = X;
const lerp = (a, b, u) => a + (b - a) * u;
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function header(t, mode, src, tagText) { X.progress(W, 150, t / DUR, mode); X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 270, mode) }
const hopAt = (t, a, h = 40) => t > a && t < a + .35 ? Math.sin(pr(t, a, a + .35) * Math.PI) * h : 0;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
// ---------- world: outback dusk ----------
const GROUND = 1500;
function outback(t) {
  const g = c.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#3B2A5E'); g.addColorStop(.55, '#C4567A'); g.addColorStop(1, '#F2A65A'); c.fillStyle = g; c.fillRect(-300, -300, 1700, GROUND + 300);
  c.save(); c.globalAlpha = .9; c.fillStyle = '#FFE2A8'; c.beginPath(); c.arc(800, 1040 - Math.min(t, 24) * 1.5, 120, 0, 7); c.fill(); c.restore();
  // far hills
  c.fillStyle = '#7B3F5E'; c.beginPath(); c.moveTo(-100, GROUND); c.lineTo(-100, 1270); c.quadraticCurveTo(200, 1150, 480, 1290); c.quadraticCurveTo(760, 1180, 1200, 1300); c.lineTo(1200, GROUND); c.fill();
  // ground
  c.fillStyle = '#9A5B3A'; c.fillRect(-300, GROUND, 1700, 700); line([[-300, GROUND], [1400, GROUND]], 8, INK, 1);
  // gum tree silhouettes
  c.fillStyle = '#2B1F3F'; [[110, 1010], [980, 1090]].forEach(([x, y]) => { c.fillRect(x - 10, y, 20, GROUND - y); c.beginPath(); c.arc(x, y, 70, 0, 7); c.arc(x + 45, y + 25, 50, 0, 7); c.arc(x - 45, y + 25, 50, 0, 7); c.fill() });
}
function cube(x, y, s, o = {}) { // isometric cartoon cube, (x,y) = centre
  const a = o.a == null ? 1 : o.a; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.globalAlpha = a; c.lineJoin = 'round'; c.lineWidth = Math.max(4, s * .08); c.strokeStyle = INK;
  const top = o.top || '#A2703F', left = o.left || '#7A5230', right = o.right || '#5E3D22', h = .87;
  const P = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px * s, py * s) : c.moveTo(px * s, py * s)); c.closePath(); c.fill(); c.stroke() };
  P([[0, -1], [h, -.5], [0, 0], [-h, -.5]], top); P([[-h, -.5], [0, 0], [0, 1], [-h, .5]], left); P([[0, 0], [h, -.5], [h, .5], [0, 1]], right); c.restore();
}
function wombat(x, y, s, mood, t, o = {}) { // x,y = feet centre on ground; s scale (1 = ~330 px wide)
  c.save(); c.translate(x + Math.sin(t * 1.7) * 6, y - (o.hop || 0)); c.scale(s * (o.flip || 1) * (1 + .012 * Math.sin(t * 5)), s * (1 + .03 * Math.sin(t * 5 + 1))); c.rotate((o.tilt || 0) + Math.sin(t * 2.1) * .015);
  c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = INK;
  // legs
  c.fillStyle = '#6E4E34'; [[-95, 0], [95, 0]].forEach(([lx]) => { c.beginPath(); c.roundRect(lx - 34, -70, 68, 72, 22); c.fill(); c.stroke() });
  // body
  c.fillStyle = '#8D6A47'; c.beginPath(); c.ellipse(0, -150, 190, 130, 0, 0, 7); c.fill(); c.stroke();
  // belly light
  c.fillStyle = 'rgba(255,230,190,.25)'; c.beginPath(); c.ellipse(0, -100, 130, 60, 0, 0, 7); c.fill();
  // ears
  c.fillStyle = '#6E4E34'; [[-110, -255], [110, -255]].forEach(([ex, ey]) => { c.beginPath(); c.arc(ex, ey, 34, 0, 7); c.fill(); c.stroke() });
  // snout
  c.fillStyle = '#C9A57E'; c.beginPath(); c.ellipse(0, -118, 86, 56, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.ellipse(0, -142, 30, 20, 0, 0, 7); c.fill();
  // face (eyes) high on the head
  X.faceOn(0, -205, 1.15, mood, t, { ink: INK });
  c.restore();
}
function cubePile(x, y, s, n, t0, t) { // stack of cubes built up over time, n cubes, base at y
  const pos = [[-1, 0], [1, 0], [0, -.55], [-1.9, .05], [1.95, .05], [-.95, -.55], [.95, -.55], [0, -1.1]];
  for (let i = 0; i < Math.min(n, pos.length); i++) { const u = pr(t, t0 + i * .22, t0 + i * .22 + .3); if (u <= 0) continue; const [px, py] = pos[i]; cube(x + px * s * .87 * 1.02, y + py * s * 1.0 - (1 - outCubic(u)) * 160, s, { a: Math.min(1, u * 3) }) }
}
// ---------- scenes ----------
function sHook(t) {
  c.save(); cam(540, 1000, 1 + .012 * t); outback(t); c.restore();
  header(t, 'dark', '', 'CRAZY FACT');
  const u = pr(t, 1.9, 2.5);
  X.headline(t < 2.0 ? ['NOBODY TALKS', 'ABOUT *THIS*'] : ['THIS ANIMAL', 'MAKES *CUBES*'], W, 420, t, t < 2.0 ? .05 : 2.0, 'dark', 118);
  wombat(540, GROUND + 140, 1.15, t < 2.0 ? 'shock' : 'proud', t, { hop: hopAt(t, 2.3, 40) });
  if (u > 0) cube(540, 1160 - (1 - outCubic(u)) * -0 + Math.sin(t * 2) * 6, 120 * outBack(u), { rot: Math.sin(t * 1.6) * .08 });
}
function sYes(t) {
  const u = t - T[1]; c.save(); cam(540, 1050, 1.05 + u * .012); outback(t); c.restore(); header(t, 'dark', '', 'CRAZY FACT');
  wombat(420, GROUND + 140, 1.2, t < T[1] + 1.4 ? 'shock' : 'proud', t, { hop: hopAt(t, T[1] + .2, 50) + hopAt(t, T[1] + 1.5, 35) });
  cubePile(860, GROUND - 20, 100, 6, T[1] + 1.7, t);
  X.bubble('WOMBAT', 200, 560, { u: pr(t, T[1] + .6, T[1] + 1.0), r: 120, color: 'blue' });
}
function superellipse(cx, cy, r, n, col, lw = 8) { c.save(); c.translate(cx, cy); c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * r, y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * r; i ? c.lineTo(x, y) : c.moveTo(x, y) } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); c.restore() }
function sGut(t) {
  const u = t - T[2]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .12); header(t, 'cream', 'PBS NOVA · SOFT MATTER 2021', 'HOW IT WORKS');
  X.headline(t < T[2] + 3.4 ? ['THE *LAST* 1.5 FEET', 'OF THE GUT'] : ['STIFF + STRETCHY', '= *CORNERS*'], W, 400, t, t < T[2] + 3.4 ? T[2] : T[2] + 3.4, 'cream', 92);
  const cx = 540, cy = 1040, R = 300; const sq = pr(t, T[2] + 1.6, T[2] + 4.6); const pulse = 1 + Math.sin(sq * Math.PI * 16) * .03 * (sq > 0 && sq < 1 ? 1 : 0);
  // wall arcs: top+bottom stretchy (mint), left+right stiff (blue)
  const ua = pr(t, T[2] + .3, T[2] + .9); c.save(); c.translate(cx, cy); c.scale(pulse, pulse); c.lineCap = 'round'; c.lineWidth = 34; c.globalAlpha = ua;
  [[-Math.PI * .75, -Math.PI * .25, PAL.mint], [Math.PI * .25, Math.PI * .75, PAL.mint], [-Math.PI * .25 + .06, Math.PI * .25 - .06, PAL.blue], [Math.PI * .75 + .06, Math.PI * 1.25 - .06, PAL.blue]].forEach(([a0, a1, col]) => { c.strokeStyle = col; c.beginPath(); c.arc(0, 0, R, a0 + .05, a1 - .05); c.stroke() }); c.restore();
  // interior morph round -> cube
  c.save(); c.globalAlpha = ua; superellipse(cx, cy, 225 * pulse, lerp(2, 8, sm(sq)), '#A2703F', 9); c.restore();
  X.leader(cx, cy - R, 880, 640, 'STRETCHY', 'cream', { u: pr(t, T[2] + 2.6, T[2] + 3.2), side: 'left', fill: PAL.mint });
  X.leader(cx - R, cy, 230, 700, 'STIFF', 'cream', { u: pr(t, T[2] + 2.9, T[2] + 3.5), fill: PAL.blue });
  X.bubble('1.5 FT', 900, 1400, { u: pr(t, T[2] + 1.3, T[2] + 1.7), r: 100, color: 'blue' });
  X.bigNumber(40000, 540, 1520, 'cream', { u: pr(t, T[2] + 3.7, T[2] + 4.5), size: 190, decimals: 0 });
  txt('SQUEEZES', 540, 1640, 44, PAL.ink, { w: 900, font: FONT.body, a: pr(t, T[2] + 4.0, T[2] + 4.5) });
}
function sTired(t) {
  const u = t - T[3]; c.save(); cam(540, 1050, 1.04 + u * .012); outback(t); c.restore(); header(t, 'dark', '', 'HOW IT WORKS');
  const m = t < T[3] + 1.3 ? 'shock' : t < T[3] + 2.5 ? 'sad' : 'proud';
  wombat(540, GROUND + 140, 1.25, m, t, { hop: hopAt(t, T[3] + .1, 50), tilt: m === 'sad' ? -.05 : 0 });
  X.bubble('40,000\u00d7', 800, 620, { u: pr(t, T[3] + .2, T[3] + .6), r: 125, color: 'amber' });
  X.stamp('NOPE!', 240, 720, { u: pr(t, T[3] + 2.6, T[3] + 3.0), color: 'coral', size: 90, mode: 'dark', rot: -9 });
}
function sWhy(t) {
  const u = t - T[4]; c.save(); cam(540, 1050, 1.03 + u * .012); outback(t); c.restore(); header(t, 'dark', 'SCIENTISTS\u2019 BEST GUESS', 'WHY?');
  X.headline(['CUBES *DON\u2019T* ROLL'], W, 420, t, T[4] + 1.0, 'dark', 120);
  // rock + slope
  c.fillStyle = '#8A7A86'; c.beginPath(); c.moveTo(120, GROUND); c.quadraticCurveTo(200, 1130, 520, 1120); c.quadraticCurveTo(820, 1150, 900, GROUND); c.closePath(); c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  // round ball slides off the rock left side and rolls away; cubes stay and stack
  const tr = pr(t, T[4] + 1.6, T[4] + 3.2), bx = lerp(430, -80, outCubic(tr)), by = lerp(1085, GROUND - 40, tr * tr);
  c.save(); c.translate(bx, by); c.rotate(-tr * 9); c.fillStyle = '#A2703F'; c.beginPath(); c.arc(0, 0, 55, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.moveTo(-30, -10); c.lineTo(30, 10); c.stroke(); c.restore();
  cubePile(620, 1135, 86, 5, T[4] + 1.9, t);
  X.stamp('GENIUS!', 800, 760, { u: pr(t, T[4] + 3.0, T[4] + 3.4), color: 'mint', size: 90, mode: 'dark', rot: 7 });
  wombat(230, GROUND + 140, .8, t < T[4] + 2.6 ? 'happy' : 'proud', t, { flip: -1, hop: hopAt(t, T[4] + 3.0, 30) });
}
function sPay(t) {
  X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .07); header(t, 'dark', 'SMITHSONIAN · PBS NOVA', 'THE RESULT');
  X.headline(['UP TO', '*100* A DAY'], W, 400, t, T[5], 'dark', 120);
  c.save(); c.translate(540, 930); const pz = 1 + .02 * Math.sin(t * 4) * pr(t, T[5] + 1.2, T[5] + 1.5); c.scale(pz, pz); X.bigNumber(100, 0, 0, 'dark', { u: pr(t, T[5] + .2, T[5] + 1.2), size: 230, decimals: 0 }); c.restore();
  c.save(); c.translate(0, Math.sin(t * 3) * 10); cubePile(540, 1330, 90, 8, T[5] + .6, t); c.restore();
  X.banner('ONLY KNOWN ANIMAL', 540, 1600 + Math.sin(t * 4) * 7, { u: pr(t, T[5] + 2.0, T[5] + 2.5), kind: 'blue', size: 84 });
}
// ---------- captions ----------
const PH = [
  [['Nobody talks about this...', ''], ['One animal', ''], ['makes CUBES!', 'CUBES!'], ['', '']],
  [['Yes!', 'Yes!'], ['I am a WOMBAT...', 'WOMBAT...'], ['every piece is a perfect CUBE!', 'CUBE!']],
  [['But how?', ''], ['The LAST 1.5 feet of the gut...', '1.5'], ['Stiff... stretchy...', ''], ['40,000 squeezes = corners!', '40,000']],
  [['40,000 TIMES?!', '40,000'], ['My back is gone...', ''], ['Still stylish!', 'stylish!']],
  [['But why?', 'why?'], ['Scientists guess...', ''], ['Cubes do NOT roll!', 'NOT'], ['Stack them on rocks... territory!', 'territory!']],
  [['Up to 100 a day...', '100'], ['And the ONLY known animal', 'ONLY'], ['making cubes: the wombat.', 'wombat.']]];
const CAP = [];
PH.forEach((ph0, li) => { const ph = ph0.filter(p => p[0]); const s0 = L[li].start, e0 = L[li].end, tot = ph.reduce((a, p) => a + p[0].length + 6, 0); const gaps = []; (L[li].ph || []).forEach((p, i, a) => { if (i > 0) gaps.push((a[i - 1][1] + p[0]) / 2) });
  const bnd = [s0]; let acc = 0; ph.forEach((p, i) => { acc += (p[0].length + 6) / tot * (e0 - s0); if (i < ph.length - 1) { let b = s0 + acc; let best = null, bd = .4; gaps.forEach(g => { if (Math.abs(g - b) < bd && g > bnd[bnd.length - 1] + .25) { bd = Math.abs(g - b); best = g } }); bnd.push(best == null ? b : best) } }); bnd.push(e0);
  ph.forEach(([tx, k], i) => CAP.push({ s: bnd[i], e: bnd[i + 1], txt: tx, k })) });
const SC = [sHook, sYes, sGut, sTired, sWhy, sPay];
const ST = [0, T[1] - .05, T[2] - .05, T[3] - .05, T[4] - .05, T[5] - .05, DUR + 1];
const CY = [1700, 1700, 1800, 1700, 1700, 1780];
export function draw(rt) {
  RT = rt; const t = rt; setBoil(Math.floor(rt * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  SC[i](t);
  const g = CAP.find(g => t >= g.s - .03 && t < g.e);
  if (g) X.caption([g], t, { test: (p) => g.k.split(' ').includes(p) }, W, CY[i]);
  c.restore();
}
export const cues = [];
