// 2026-11-29 Kalu reel "bill split": cafe table, Battery splits the bill with a calculator. Rigged engine + looks.js (new look every reel).
// Looks: Kalu = afro-yellow-tee, Battery = part-navy-shirt. Moving camera, calculator count-up, UPI ping card, bill slip.
import { bind as bindT, captions, groupWords, label } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval as eoval, line as eline, shape as eshape, rect as erect, text as etext, man } from './engine.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const FLOOR = 1300, KX = 300, BX = 790, SC = .95, TOP = 1040;
const KAL = { ...KALU_LOOKS[3], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[2], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .36, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .34, ...o });
const IDLE = [[-60, 110, -80, 200], [60, 110, 80, 200]];
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const wordT = (w, ln, d) => { const q = WD.find(x => x.line === ln && x.w.toLowerCase().replace(/[^a-z]/g, '') === w); return q ? q.s : d };
// ---- camera: [time, x, y, zoom]; push-ins and angle changes per line
const CAM = [[0, 540, 930, 1], [L[0].s - .15, 560, 930, 1.06], [L[0].s + .3, 800, 760, 1.5], [L[0].e, 800, 760, 1.62],
  [L[1].s - .1, 760, 800, 1.2], [L[1].s + .25, 310, 760, 1.55], [L[1].e + .1, 310, 760, 1.62],
  [L[2].s - .05, 640, 1000, 1.35], [L[2].s + 1.6, 660, 980, 1.55], [L[2].s + 2.4, 790, 780, 1.5], [L[2].e, 790, 780, 1.6],
  [L[3].s - .08, 330, 740, 1.7], [L[3].e + .1, 330, 740, 2.0],
  [L[4].s - .1, 540, 930, 1.1], [L[4].e, 560, 930, 1.18],
  [L[5].s - .05, 320, 760, 1.5], [L[5].e + .05, 320, 760, 1.62],
  [L[6].s - .05, 790, 780, 1.55], [L[6].e + .05, 790, 780, 1.66],
  [L[7].s - .1, 300, 790, 1.4], [L[7].e + .1, 300, 760, 1.7],
  [L[8].s - .05, 790, 780, 1.55], [L[8].e - .2, 790, 780, 1.7], [DUR - .1, 540, 930, 1.05]];
function camAt(t) { for (let i = 0; i < CAM.length - 1; i++) { const a = CAM[i], b = CAM[i + 1]; if (t <= b[0]) { const u = sm((t - a[0]) / (b[0] - a[0] || 1)); return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u) } } } const q = CAM[CAM.length - 1]; return { x: q[1], y: q[2], z: q[3] } }
// ---- set
function cafe(t) {
  c.fillStyle = '#F2D7A8'; c.fillRect(-1500, -1500, 4200, FLOOR + 1500);
  c.fillStyle = '#D9A86C'; c.fillRect(-1500, 700, 4200, 30);               // wainscot
  c.fillStyle = '#C98C55'; c.fillRect(-1500, 730, 4200, FLOOR - 730);
  for (let x = -300; x < 1500; x += 140) eline([[x, 730], [x, FLOOR]], 4, 'rgba(90,50,20,.35)', 1);
  eshape([[-60, 320], [300, 320], [300, 640], [-60, 640]], '#9FD8EE', 9, INK, 1.4); eline([[120, 320], [120, 640]], 7, INK, 1); eline([[-60, 480], [300, 480]], 7, INK, 1);
  for (let i = 0; i < 3; i++) { const x = 20 + ((t * 18 + i * 120) % 280); eoval(x, 400 + (i % 2) * 90, 34, 18, 'rgba(255,255,255,.9)', 0) }
  for (const [x, col] of [[540, '#E2483B'], [880, '#2BA6A0'], [1160, '#F2C230']]) { eline([[x, -1500], [x, 360]], 5, INK, 1); eoval(x, 400, 70, 52, col, 8, INK, 1.4) }
  erect(520, 480, 440, 24, '#7A4B2A', 8); for (let i = 0; i < 5; i++) eoval(560 + i * 82, 458, 28, 22, i % 2 ? '#fff' : '#F2C230', 6, INK, 1);
  c.fillStyle = '#6E4A32'; c.fillRect(-1500, FLOOR - 10, 4200, 900); eline([[-1500, FLOOR - 10], [3000, FLOOR - 10]], 7, INK, 1);
}
function table() {
  erect(-40, TOP, 1260, 40, '#8B5A33', 9, INK, 1.4); erect(0, TOP + 40, 1180, 360, '#B5492F', 9, INK, 1.2);
  for (let x = 40; x < 1180; x += 90) eline([[x, TOP + 52], [x, TOP + 390]], 4, 'rgba(255,255,255,.18)', 1);
}
function cup(x, y, steam, t) { erect(x - 34, y - 52, 68, 52, '#fffaf0', 7, INK, 1); eoval(x + 40, y - 28, 16, 18, null, 6, INK, 1); if (steam) { c.save(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 2; i++) { const ph = (t * .8 + i * .5) % 1; c.beginPath(); c.moveTo(x - 10 + i * 24, y - 56); c.bezierCurveTo(x - 24 + i * 24, y - 80 - ph * 20, x + 4 + i * 24, y - 100 - ph * 20, x - 8 + i * 24, y - 124 - ph * 20); c.stroke() } c.restore() } }
function bill(t) { const u = back(pr(t, 0, .5)); c.save(); c.translate(560, TOP - 6); c.scale(u, u); erect(-70, -16, 140, 14, '#fff', 0); c.beginPath(); c.moveTo(-60, 0); c.lineTo(-48, -150); c.lineTo(52, -150); c.lineTo(62, 0); c.closePath(); c.fillStyle = '#FFFDF4'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); for (let i = 0; i < 5; i++) eline([[-30, -122 + i * 20], [i % 2 ? 20 : 34, -122 + i * 20]], 5, '#9b8f7a', 1); c.restore() }
function calc(t, a) {
  if (a <= 0) return; const sh = 1 + .25 * Math.max(0, Math.sin((t - (L[2].s + 1.8)) * 20)) * (t > L[2].s + 1.8 && t < L[2].s + 2.1 ? 1 : 0);
  c.save(); c.translate(660, TOP - 4); c.scale(a * sh, a * sh); eshape([[-92, 0], [-84, -250], [84, -250], [92, 0]], '#2E3A4E', 9, INK, 1.2);
  erect(-68, -226, 136, 54, '#C5E6B5', 6, INK, .8);
  const u = pr(t, L[2].s + .9, L[2].s + 3.0), val = t < L[2].s + .9 ? 0 : (u < 1 ? 14.5 + Math.floor(u * 24) + (u * 30 % 1) * .0 : 38.06), s = u < 1 ? String(Math.floor(lerp(0, 38, sm(u)))) + '.' + String(Math.floor(((t * 91) % 1) * 90 + 10)).slice(0, 2) : '38.06';
  etext(t < L[2].s + .9 ? '0.' : s, 56, -199, 38, '#1D2A18', { align: 'right', w: 900 });
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) eoval(-58 + q * 38, -140 + r * 42, 14, 12, q === 3 ? '#F28C28' : '#EDEDED', 4, INK, .8);
  c.restore();
}
function upi(t) {
  const s0 = wordT('upi', 4, L[4].e - .8) - .15, e0 = s0 + 1.8; if (t < s0 || t > e0) return;
  const z = back((t - s0) / .25) * (1 - pr(t, e0 - .2, e0)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(W / 2, 440); c.scale(z, z);
  c.beginPath(); c.roundRect(-410, -90, 820, 180, 40); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 24; c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.arc(-320, 0, 56, 0, 7); c.fillStyle = '#334FB4'; c.fill(); etext('Rs', -320, 4, 44, '#fff', { w: 900 });
  etext('Battery requests', -60, -26, 42, '#444', { w: 700, align: 'center' }); etext('38.06', -60, 34, 66, '#111', { w: 900 });
  const p = Math.sin((t - s0) * 14) > .2 ? 1 : 0; c.fillStyle = p ? '#E2483B' : '#F2A199'; c.beginPath(); c.arc(360, -50, 18, 0, 7); c.fill(); c.restore();
}
export function draw(t) {
  setBoil(Math.floor(t * 10)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const cm = camAt(t), sw = Math.sin(t * 2.3) * .012;
  c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
  cafe(t);
  const tk = talking('k', t), tb = talking('b', t), u3 = t - L[2].s;
  // Kalu: deadpan, small brow acting
  let kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk) * .6, brow: -.55, look: [.9, .1] }), ko = { arms: IDLE, lean: sw }, kt = 0;
  if (t >= L[3].s - .2 && t < L[3].e + .6) { kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk) * .7, brow: .9, eye: 1.2, pupil: .26, look: [.9, 0] }); ko = { arms: IDLE, lean: .06 }; kt = -.05 }
  if (t >= L[5].s - .1 && t < L[5].e + .3) { kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk) * .6, brow: -.7, look: [.95, 0] }); kt = Math.sin(t * 3) * .015 }
  if (t >= L[7].s - .1 && t < L[7].e + .2) { const dn = t > L[7].s && t < L[7].s + .5 ? 1 : 0; kfc = kF({ mouth: tk ? 'open' : 'flat', open: flap(t, tk) * .6, brow: -.8, look: [.9, dn * .4] }); kt = dn ? .06 : -.02; ko = { arms: [[-60, 110, -60, 150], [60, 20 + Math.sin(t * 5) * 6, 110, -40]], lean: .03 } }
  if (t >= L[8].s - .05) { kfc = kF({ mouth: 'flat', brow: -.9, look: [.9, .2], eye: .85 }); kt = .03 }
  // Battery: earnest accountant energy
  let bfc = bF({ mouth: tb ? 'open' : 'flat', open: flap(t, tb), brow: .1, look: [-.7, 0] }), bo = { arms: IDLE, lean: -sw }, bt = 0, calcA = 0;
  const cA = t > L[0].s + 1.7 ? back(pr(t, L[0].s + 1.7, L[0].s + 2.2)) : 0; calcA = cA;
  if (t < L[0].e + .3) { bfc = bF({ mouth: tb ? 'open' : 'flat', open: flap(t, tb), brow: -.2, look: [-.7, .2] }); bo = { arms: [[-60, 110, -80, 200], [70, 40 + Math.sin(t * 6) * 8, 140, 60]], lean: -.05, tilt: Math.sin(t * 5) * .03 } }
  if (t >= L[2].s - .02 && t < L[2].e + .2) { const tap = Math.sin(t * 13) * 14; bfc = bF({ mouth: tb ? 'open' : 'smile', open: flap(t, tb), brow: .5, look: [-.4, .5] }); bo = { arms: [[-60, 110, -80, 200], [-40, 60, -100 + tap * .6, 190 + Math.abs(tap)]], lean: -.1, tilt: .05 } }
  if (t >= L[4].s && t < L[4].e + .1) { bfc = bF({ mouth: tb ? 'open' : 'smile', open: flap(t, tb), brow: .6, look: [-.8, 0] }); bo = { arms: [[-60, 110, -80, 200], [70, 0, 160, -40 + Math.sin(t * 8) * 10]], lean: -.04, tilt: Math.sin(t * 4) * .04 } }
  if (t >= L[6].s - .05 && t < L[6].e + .2) { bfc = bF({ mouth: tb ? 'open' : 'smile', open: flap(t, tb), brow: .7, look: [-.8, 0] }); bo = { arms: [[-60, 110, -80, 200], [60, 20, 120, -70]], lean: -.05 } }
  if (t >= L[8].s - .05) { const lf = t > L[8].s && t < L[8].e + .3 ? Math.sin(t * 20) * .04 : 0; bfc = bF({ mouth: tb ? 'open' : 'grin', open: flap(t, tb), brow: .8, look: [-.8, .1] }); bo = { arms: [[-60, 110, -80, 200], [70, 0, 150, -20]], lean: -.06, tilt: lf, hop: Math.abs(lf) * 120 } }
  c.save(); c.globalAlpha = .16; c.fillStyle = '#000'; c.beginPath(); c.ellipse(KX, FLOOR + 6, 130, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(BX, FLOOR + 6, 130, 22, 0, 0, 7); c.fill(); c.restore();
  man({ ...KAL, x: KX, y: FLOOR, s: SC, flip: 1, ...ko, tilt: kt, face: kfc });
  man({ ...BAT, x: BX, y: FLOOR, s: SC, flip: -1, ...bo, tilt: bo.tilt || bt, face: bfc });
  table(); cup(260, TOP, 1, t); cup(930, TOP, 1, t); bill(t); calc(t, calcA);
  c.restore();
  upi(t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); label([['Har group mein ek dost', '#111']], W / 2, 150, 46); label([['jo bill split karta hai', '#D7261E']], W / 2, 240, 46); c.restore();
  captions(groups, t, /^(calculator|UPI|paise|service|tissue|record|Hamesha|chhah)/i, 1620);
  c.restore();
}
export const cues = [];
