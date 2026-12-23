// 2026-12-23 FunWithKen (YouTube, English): "Why You Get Sick When Your Holiday Starts" (leisure sickness / let-down effect).
// Kalu (rigged engine, NEW look KALU_LOOKS[25]) on his last workday and first holiday evening; NEW character Cortisol (amber teardrop gym coach)
// and his buddy Adrenaline (red bolt). Facts: Vingerhoets et al. 2002 (1,893 Dutch adults, ~3% report it), stress hormones give a short-term
// immune boost and dull pain, then drop (The Conversation / ScienceAlert 2026); evidence thin, recall-based (Pursuit, U. Melbourne).
import { KALU_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, walk } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json(), ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start), EN = META.lines.map(l => l.end);
let c, WORDS = [];
const lerp = (a, b, u) => a + (b - a) * u, { pr, sm, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const norm = s => s.toLowerCase().replace(/[^a-z0-9%]/g, '');
const wt = (w, line, nth = 0) => { const k = WORDS.filter(x => x.line === line && norm(x.w) === norm(w))[nth]; if (!k) throw new Error('word ' + w + ' ' + line); return k.s };
{ const P = CanvasRenderingContext2D.prototype, e0 = P.ellipse, a0 = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e0.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r) }; P.arc = function (x, y, rr, ...r) { return a0.call(this, x, y, Math.max(0, rr), ...r) } }
export function init(cx, words) { c = cx; bind(c); X.bindExplain(c); WORDS = words || [] }
function cam(cx, cy, z, rot = 0) { c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 14; c.strokeStyle = o.stroke; c.strokeText(s, 0, 0) } c.fillStyle = col; c.fillText(s, 0, 0); c.restore() }
const R = (x, y, w, h, f, lw = 0, r = 0) => { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fillStyle = f; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke() } };
const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore() };
const bump = (t, t0, d = .3) => Math.sin(pr(t, t0, t0 + d) * Math.PI);

// ---------- Kalu (new look: bun, petrol office shirt, mustard tie) ----------
const KAL = { ...KALU_LOOKS[25], skin: '#6b3f22', neck: 62 };
const mK = (t, idle = 'flat') => env('k', t) > .12 ? { mouth: env('k', t) > .62 ? 'scream' : 'open', open: .3 + .7 * env('k', t) } : { mouth: idle };
const A = { down: [[-60, 110, -80, 200], [60, 110, 80, 200]], up: [[-120, -10, -175, -170], [120, -10, 175, -170]], type: [[-70, 120, -20, 190], [70, 120, 20, 190]], throat: [[-60, 110, -80, 200], [70, 60, 10, -30]], shrug: [[-110, 70, -180, 0], [110, 70, 180, 0]], fold: [[-80, 100, 30, 120], [80, 100, -30, 130]], flex: [[-120, 0, -100, -120], [120, 0, 100, -120]], head: [[-100, -20, -70, -190], [100, -20, 70, -190]], point: [[-60, 110, -80, 200], [100, 30, 190, -40]] };
const SIT = { legH: 226, legs: [[-112, -205, -92, 0], [112, -205, 92, 0]] };
const LIE = null;
function headAt(x, y, s, o = {}) { const legH = o.legH || KAL.legH, tH = KAL.torso, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [x + shX * s * (o.flip ? -1 : 1), y - (o.hop || 0) + (shY - KAL.neck - KAL.r * .72) * s, shY] }
function kalu(face, x, y, s, o = {}) {
  man({ ...KAL, ...o, x, y, s, tie: o.noTie ? null : '#E0A526', face: { hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .1, ...face } });
  const [hx, hy, shY] = headAt(x, y, s, o), r = KAL.r * s;
  if (o.scarf) { const nx = x + (o.lean || 0) * KAL.torso * s, ny = y - (o.hop || 0) + (shY - 6) * s; c.save(); R(nx - 74 * s, ny - 34 * s, 148 * s, 50 * s, '#C93A3A', 6, 24 * s); R(nx + 24 * s, ny + 4 * s, 40 * s, 110 * s, '#C93A3A', 6, 12 * s); for (let k = 0; k < 3; k++) line([[nx + 28 * s, ny + (30 + k * 26) * s], [nx + 60 * s, ny + (30 + k * 26) * s]], 4, '#F4EFE3', 0); c.restore() }
  if (o.nose) oval(hx + r * .03, hy + r * .17, r * .15, r * .11, '#D9534F', 5, INK, .4);
  if (o.band) { R(hx - r * .9, hy - r * .78, r * 1.8, r * .26, '#E8553D', 6, r * .1); line([[hx - r * .7, hy - r * .66], [hx + r * .7, hy - r * .66]], 3, '#FFFBF1', 0) }
  if (o.whistle) { const nx = x + (o.lean || 0) * KAL.torso * s, ny = y - (o.hop || 0) + shY * s; line([[nx - 40 * s, ny], [nx, ny + 120 * s], [nx + 40 * s, ny]], 4, '#334FB4', 0); R(nx - 26 * s, ny + 112 * s, 52 * s, 30 * s, '#C9CED8', 5, 10 * s) }
}

// ---------- Cortisol: amber teardrop gym coach ----------
function cort(x, y, s, t, o = {}) {
  const v = o.voice === 0 ? 0 : env('c', t), sq = o.squash || 0, br = Math.sin(t * 3) * .015;
  c.save(); c.translate(x, y - (o.hop || 0)); c.scale(s * (o.flip ? -1 : 1) * (1 + sq * .12), s * (1 - sq * .12 + br)); c.rotate(o.rot || 0);
  const run = o.run ? Math.sin(t * 20) : 0;
  for (const q of [-1, 1]) { line([[q * 40, -60], [q * 46 + q * run * 20, -8]], 12, INK, .8); oval(q * 52 + q * run * 20, -6, 34, 15, '#FFFBF1', 6, INK, .5); line([[q * 52 + q * run * 20 - 18, -10], [q * 52 + q * run * 20 + 18, -10]], 5, PAL.coral, 0) }
  const AR = { hips: [[150, -170, 96, -120], [150, -170, 96, -120]], flex: [[170, -230, 150, -330], [170, -230, 150, -330]], point: [[150, -170, 96, -120], [170, -230, 260, -260]], up: [[160, -260, 170, -360], [160, -260, 170, -360]], slump: [[130, -130, 130, -60], [130, -130, 130, -60]], hold: [[200, -160, 290, -120], [200, -160, 290, -120]], whistle: [[150, -170, 96, -120], [120, -170, 36, -200]], thumb: [[150, -170, 96, -120], [170, -210, 200, -300]], card: [[150, -170, 96, -120], [160, -200, 210, -250]] }[o.arms || 'hips'];
  const arm = (a, q) => { line([[q * 100, -200], [q * a[0], a[1]], [q * a[2], a[3]]], 13, INK, .8); oval(q * a[2], a[3], 20, 20, '#F5A623', 6, INK, .5) };
  arm(AR[0], -1);
  // body
  c.beginPath(); c.moveTo(0, -400); c.bezierCurveTo(50, -320, 128, -270, 128, -175); c.arc(0, -175, 128, 0, Math.PI); c.bezierCurveTo(-128, -270, -50, -320, 0, -400); c.closePath();
  const g = c.createLinearGradient(-120, -400, 120, -40); g.addColorStop(0, '#FFD36B'); g.addColorStop(1, '#E8901C'); c.fillStyle = g; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  c.save(); c.globalAlpha = .45; oval(-56, -250, 18, 42, '#FFF3C4', 0, INK, 0, .4); c.restore();
  // shorts
  c.save(); c.beginPath(); c.arc(0, -175, 124, .15, Math.PI - .15); c.closePath(); c.clip(); R(-130, -110, 260, 120, '#334FB4'); line([[-130, -104], [130, -104]], 6, '#FFFBF1', 0); c.restore();
  // sweatband
  if (o.band !== false) { R(-74, -318, 148, 30, '#E8553D', 6, 12); line([[-60, -303], [60, -303]], 3, '#FFFBF1', 0) }
  // face
  const ey = -240, lk = o.look || [0, 0], E = o.eye || 1, bl = (t % 3.3) > 3.18;
  for (const q of [-1, 1]) { if (o.closed) { line([[q * 34 - 20, ey], [q * 34, ey + 10], [q * 34 + 20, ey]], 7, INK, .4); continue } oval(q * 34, ey, 28 * E, (bl ? 4 : 32) * E, '#FFFFFF', 6, INK, .6); if (!bl) oval(q * 34 + lk[0] * 10, ey + lk[1] * 11, 11, 12, INK, 0); if (o.lid) { c.save(); c.beginPath(); c.ellipse(q * 34, ey, 28 * E, 32 * E, 0, 0, 7); c.clip(); R(q * 34 - 32, ey - 36, 64, 36 * o.lid * 2 * .5 + 4, '#F2B13C'); line([[q * 34 - 30, ey - 34 + 36 * o.lid], [q * 34 + 30, ey - 34 + 36 * o.lid]], 5, INK, 0); c.restore() } }
  const b = o.brow == null ? .2 : o.brow; for (const q of [-1, 1]) line([[q * 34 - 22, ey - 46 + q * b * 12], [q * 34 + 22, ey - 46 - q * b * 12]], 9, INK, .4);
  const my = -172; if (v > .12) { oval(0, my, 22 + v * 10, 8 + v * 24, '#3a0d10', 6, INK, .6); oval(0, my + 8 + v * 10, 13, 4 + v * 6, '#D9534F', 0) } else if (o.mouth === 'smile') line([[-28, my - 6], [-10, my + 8], [10, my + 8], [28, my - 6]], 7, INK, .4); else if (o.mouth === 'yawn') oval(0, my + 4, 20, 26, '#3a0d10', 6, INK, .6); else line([[-22, my + 2], [22, my + 2]], 7, INK, .4);
  // whistle on a lanyard
  if (o.whistleOn !== false) { line([[-56, -150], [0, -112], [56, -150]], 4, '#334FB4', 0); R(-14, -118, 40, 22, '#C9CED8', 5, 8) }
  if (o.sweat) for (let i = 0; i < 2; i++) { const u = (t * .9 + i * .5) % 1; c.save(); c.globalAlpha = 1 - u; shape([[100 + i * 30, -300 + u * 70], [110 + i * 30, -278 + u * 70], [100 + i * 30, -266 + u * 70], [90 + i * 30, -278 + u * 70]], '#8ED8F0', 4, INK, .3); c.restore() }
  arm(AR[1], 1);
  if (o.arms === 'card') { c.save(); c.translate(220, -300); c.rotate(.12); R(-70, -46, 140, 92, '#FFFBF1', 6, 8); txt('OUT', 0, -14, 38, PAL.coral); txt('6:00 PM', 0, 22, 26, INK, { font: FONT.body, w: 800 }); c.restore() }
  c.restore();
}
// Adrenaline: red bolt buddy, jittery (amplitude <= 3 px)
function adren(x, y, s, t, o = {}) {
  const j = Math.sin(t * 37) * 2.5; c.save(); c.translate(x + j, y); c.scale(s, s);
  for (const q of [-1, 1]) { line([[q * 26, -40], [q * 30, 0]], 10, INK, .6); oval(q * 36, 2, 24, 11, '#FFFBF1', 5, INK, .4) }
  shape([[-40, -340], [70, -340], [10, -220], [80, -220], [-50, -40], [-5, -180], [-75, -180]], '#E8553D', 8, INK, .6);
  X.faceOn(0, -250, .62, o.mood || 'shock', t, { ink: INK }); c.restore();
}

// ---------- worlds ----------
const FL = 1500;
function office(t, o = {}) {
  const g = c.createLinearGradient(0, -300, 0, FL); g.addColorStop(0, '#2E6B63'); g.addColorStop(1, '#3E8A7E'); c.fillStyle = g; c.fillRect(-900, -900, 3000, FL + 900);
  // big window: night city + garland
  R(80, 300, 920, 620, '#1B2A44', 10, 10); c.save(); c.beginPath(); c.rect(92, 312, 896, 596); c.clip(); const sk = c.createLinearGradient(0, 312, 0, 908); sk.addColorStop(0, '#14213D'); sk.addColorStop(1, '#3A3F7A'); c.fillStyle = sk; c.fillRect(92, 312, 896, 596);
  for (let i = 0; i < 9; i++) { const bx = 92 + i * 104, bh = 220 + ((i * 73) % 190); R(bx, 908 - bh, 92, bh, '#22284F'); for (let k = 0; k < 12; k++) { const wx = bx + 12 + (k % 3) * 26, wy = 908 - bh + 20 + Math.floor(k / 3) * 44; if (wy < 900 && ((i * 7 + k * 3) % 5) > 1) R(wx, wy, 14, 20, (i + k) % 4 ? '#FFD98A' : '#8ED8F0') } }
  oval(820, 400, 40, 40, '#F6EFDF', 0); c.restore();
  for (let i = 0; i < 12; i++) { const gx = 110 + i * 78, gy = 330 + Math.sin(i / 11 * Math.PI) * 60; oval(gx, gy, 14, 16, ['#E8553D', '#F5B63A', '#2FA37A', '#8FA3F0'][i % 4], 4, INK, .3); c.save(); c.globalAlpha = .25 + .2 * Math.sin(t * 2 + i); oval(gx, gy, 28, 30, ['#E8553D', '#F5B63A', '#2FA37A', '#8FA3F0'][i % 4], 0); c.restore() }
  line(Array.from({ length: 13 }, (_, i) => [100 + i * 78, 318 + Math.sin(i / 12 * Math.PI) * 60]), 5, '#1E4B2F', 1);
  // wall clock + calendar
  const ck = o.clock == null ? 0 : o.clock; oval(170, 1060, 70, 70, '#FFFBF1', 8, INK, .5); line([[170, 1060], [170 + Math.sin(ck) * 50, 1060 - Math.cos(ck) * 50]], 7, INK, 0); line([[170, 1060], [170 - 34, 1060 + 6]], 9, INK, 0);
  R(820, 980, 180, 200, '#FFFBF1', 7, 10); R(820, 980, 180, 54, PAL.coral, 7, 10); txt('DEC', 910, 1008, 38, PAL.cream); txt('23', 910, 1100, 100, INK); if (o.circle) { c.save(); c.lineWidth = 8; c.strokeStyle = PAL.coral; c.beginPath(); c.ellipse(910, 1100, 74 * o.circle, 58 * o.circle, -.1, 0, 7); c.stroke(); c.restore(); txt('LAST DAY!', 910, 1220, 34, PAL.cream, { stroke: INK, sw: 8 }) }
  R(-900, FL, 3000, 900, '#5D4A3A'); line([[-900, FL], [2100, FL]], 8, INK, 0);
  // plant
  shape([[930, FL], [910, 1380], [1030, 1380], [1010, FL]], '#E0A526', 7, INK, .5); for (let k = 0; k < 6; k++) { const a = -2.6 + k * .4 + Math.sin(t + k) * .03; shape([[970, 1384], [970 + Math.cos(a) * 140, 1384 + Math.sin(a) * 150], [980, 1384]], '#2FA37A', 5, INK, .6) }
}
function desk(t, o = {}) { // front panel hides Kalu's legs; laptop
  R(160, 1190, 760, 34, '#C98B4E', 7, 6); R(200, 1222, 680, FL - 1222 + 6, '#A86E3A', 7, 0); line([[540, 1240], [540, FL]], 5, 'rgba(0,0,0,.25)', 0);
  // laptop (back faces us) + mug
  shape([[190, 1192], [170, 1040], [430, 1040], [410, 1192]], '#C9CED8', 7, INK, .4); oval(300, 1110, 22, 22, '#FFFBF1', 0);
  if (o.screen) { c.save(); c.translate(o.sx || 0, 0); R(700, 1000, 240, 170, '#1B2033', 6, 10); txt('OUT OF', 820, 1056, 40, PAL.mint); txt('OFFICE', 820, 1110, 48, PAL.mint); c.restore() }
  R(740, 1120, 74, 72, '#FFFBF1', 6, 10); oval(818, 1150, 18, 22, 'rgba(0,0,0,0)', 7, INK, .3); for (let k = 0; k < 2; k++) { const yy = 1100 - ((t * 40 + k * 20) % 40); line([[764 + k * 24, yy], [772 + k * 24, yy - 16]], 5, 'rgba(255,255,255,.7)', 0) }
}
function home(t, o = {}) {
  const g = c.createLinearGradient(0, -300, 0, FL); g.addColorStop(0, '#6A3D72'); g.addColorStop(1, '#8A4E86'); c.fillStyle = g; c.fillRect(-900, -900, 3000, FL + 900);
  for (let x = -900; x < 2100; x += 150) { c.save(); c.globalAlpha = .08; R(x, -900, 60, FL + 900, '#FFFFFF'); c.restore() }
  // window at dusk + fairy lights
  R(120, 380, 400, 460, '#F6EFDF', 10, 8); const s = c.createLinearGradient(0, 390, 0, 830); s.addColorStop(0, '#3A3F7A'); s.addColorStop(1, '#F08A5D'); R(136, 396, 368, 428, s); line([[320, 396], [320, 824]], 8, '#F6EFDF', 0); line([[136, 610], [504, 610]], 8, '#F6EFDF', 0);
  for (let i = 0; i < 14; i++) { const fx = -40 + i * 85, fy = 290 + Math.sin(i * .9) * 26; c.save(); c.globalAlpha = .35 + .3 * Math.sin(t * 1.6 + i * 1.3); oval(fx, fy, 22, 22, '#FFE08A', 0); c.restore(); oval(fx, fy, 8, 10, '#FFE08A', 3, INK, .2) }
  line(Array.from({ length: 15 }, (_, i) => [-40 + i * 85, 280 + Math.sin(i * .9) * 26]), 3, '#2B1B30', .6);
  // lamp glow
  c.save(); const lg = c.createRadialGradient(900, 760, 20, 900, 760, 420); lg.addColorStop(0, 'rgba(255,214,140,.55)'); lg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = lg; c.fillRect(400, 300, 1100, 1000); c.restore();
  line([[900, 800], [900, FL - 10]], 8, INK, 0); shape([[820, 800], [980, 800], [940, 680], [860, 680]], '#F5B63A', 7, INK, .4); R(850, FL - 20, 100, 20, INK);
  R(-900, FL, 3000, 900, '#3B2A44'); R(-900, FL, 3000, 14, '#2A1D30'); line([[-900, FL], [2100, FL]], 8, INK, 0);
  // rug
  oval(540, FL + 140, 520, 70, '#E8553D', 0); oval(540, FL + 140, 440, 52, '#F5B63A', 0);
  if (!o.noSofa) sofa();
}
function sofa(front = false) { // sits between x 120..960, seat at y 1300
  if (!front) { R(100, 1020, 880, 320, '#E0A526', 8, 60); for (const x of [150, 540]) R(x, 1060, 380, 220, '#EFB93A', 6, 40) }
  else { R(70, 1270, 940, 200, '#D69A1F', 8, 40); R(30, 1160, 140, 330, '#E0A526', 8, 50); R(910, 1160, 140, 330, '#E0A526', 8, 50); line([[200, FL], [210, FL - 30]], 14, INK, 0); line([[880, FL], [870, FL - 30]], 14, INK, 0) }
}
function blanket(x, y, w, h, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); R(-w / 2, -h / 2, w, h, '#2FA37A', 7, 30); for (let i = 1; i < 5; i++) line([[-w / 2 + i * w / 5, -h / 2 + 8], [-w / 2 + i * w / 5, h / 2 - 8]], 6, '#8FD6B8', 0); c.restore() }
function tissues(x, y) { R(x - 60, y - 50, 120, 70, '#8FA3F0', 6, 8); shape([[x - 20, y - 50], [x, y - 110], [x + 26, y - 52]], '#FFFFFF', 5, INK, .5) }
function scrim(a, y = 700) { const g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, `rgba(8,12,24,${a})`); g.addColorStop(.65, `rgba(8,12,24,${a * .7})`); g.addColorStop(1, 'rgba(8,12,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y) }
function head(lines, t, t0, mode, size = 116, y = 380) { X.headline(lines, W, y, t, t0, mode, size) }
function hdr(t, mode, tagT, src) { X.progress(W, 150, t / DUR, mode); X.tag(tagT, 56, 186, mode); if (src) X.source(src, W, 280, mode) }

// ---------- scenes ----------
function s1(t) { // hook: office, last day
  const sick = wt('SICK!', 0), waits = wt('WAITS...', 0), hol = wt('holiday...', 0), z = 1.12 + t * .045 + outCubic(pr(t, sick, sick + .25)) * .12;
  c.save(); cam(560, lerp(1060, 1000, pr(t, 0, 5)), z); office(t, { clock: -.1 + pr(t, sick - .2, sick) * .1, circle: outBack(pr(t, hol, hol + .4)) });
  const k = Math.sin(t * 22) > 0; kalu({ mouth: t > sick ? 'wobble' : 'flat', eye: t > sick ? 1.2 : .95, pupil: t > sick ? .22 : .34, brow: t > sick ? -.6 : .35, look: t > sick ? [0, 0] : [-.7, .4] }, 600, FL, .9, { ...SIT, arms: t > sick ? A.throat : [[-70, 120, -20 + (k ? 8 : -8), 190], [70, 120, 20 + (k ? -8 : 8), 190]] });
  desk(t); cort(462, 1192, .44, t, { voice: 0, arms: 'flex', brow: .5, sweat: true, look: [-.8, .2] }); c.restore();
  scrim(.85, 760);
  txt('YOUR BODY WAITS', 540, 250, 118, PAL.cream, { stroke: '#0B1020', sw: 20 });
  txt('FOR YOUR HOLIDAY...', 540, 380, 104, PAL.cream, { stroke: '#0B1020', sw: 18 });
  const u = outBack(pr(t, sick - .05, sick + .3)); if (u > 0) at(540, 525, u, () => txt('...TO GET SICK', 0, 0, 140, PAL.amber, { stroke: '#0B1020', sw: 24 }));
  if (t > waits && t < sick) { const a = pr(t, waits, waits + .3); c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) oval(430 + i * 110, 530, 14, 14, PAL.cream, 0); c.restore() }
}
function s2(t) { // YESSS! ... wait, scratchy
  const yes = wt('YESSS!', 1), ten = wt('Ten', 1), wait = wt('Wait.', 1), scr = wt('scratchy?', 1);
  const pin = outCubic(pr(t, wait - .05, wait + .25));
  const hop = t < wait ? Math.abs(Math.sin((t - yes) * 7)) * 30 * (t > yes ? 1 : 0) : 0;
  c.save(); cam(560, lerp(1000, 900, pin), lerp(1.05, 1.7, pin) + (t - T[1]) * .02); office(t, { clock: .05, circle: 1 });
  kalu({ ...(t < wait ? mK(t, 'grin') : mK(t, 'wobble')), eye: t > wait ? 1.15 : 1.05, pupil: t > wait ? .24 : .34, brow: t > wait ? -.7 : -.2, eyes: t > yes && t < yes + .5 ? 'closed' : undefined, look: t > scr ? [0, .4] : [0, 0] }, 560, FL - 60, .9, { arms: t < wait ? A.up : A.throat, hop, tilt: t > wait ? .06 : 0 });
  if (t > wait) { const [hx, hy] = headAt(560, FL - 60, .9, {}); const a = pr(t, wait + .2, wait + .5); c.save(); c.globalAlpha = a; for (let k = 0; k < 3; k++) { const yy = hy + 210 + k * 22, ph = t * 9 + k; line([[hx - 60, yy], [hx - 40, yy - 10 + Math.sin(ph) * 3], [hx - 20, yy + 6], [hx, yy - 10], [hx + 20, yy + 6], [hx + 40, yy - 10 + Math.sin(ph) * 3], [hx + 60, yy]], 6, PAL.coral, .4) } c.restore() }
  desk(t, { screen: true, sx: 0 }); c.restore();
  if (t < wait) { scrim(.6, 600); const u = outBack(pr(t, ten, ten + .35)); if (u > 0) at(540, 380, u, () => { txt('10 DAYS OFF!', 0, 0, 150, PAL.amber, { stroke: '#0B1020', sw: 24 }) }) }
}
function dotGrid(t, t0, hits, hitT, cx, cy, gap = 64, meIdx = -1, meT = 99) {
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), q = i % 10, u = Math.max(.01, outBack(pr(t, t0 + (r + q) * .02, t0 + (r + q) * .02 + .3))); if (pr(t, t0 + (r + q) * .02, 9e9) <= 0) continue; const hit = hits.includes(i) && t > hitT + hits.indexOf(i) * .12, x = cx + (q - 4.5) * gap, y = cy + (r - 4.5) * gap;
    const me = i === meIdx && t > meT; c.save(); c.globalAlpha = hit ? 1 : .32; oval(x, y, (hit ? 24 : 18) * u * (me ? 1.4 : 1), (hit ? 24 : 18) * u * (me ? 1.4 : 1), hit ? PAL.amber : PAL.cream, 0); c.restore() }
}
function s3(t) { // it has a name + survey
  const a = T[2], nm = wt('NAME!', 2), lz = wt('Leisure', 2), one = wt('One', 2), alm = wt('Almost', 2), ab = wt('about', 2), th = wt('three', 2);
  X.board(W, H, 'dark', t); hdr(t, 'dark', 'IT HAS A NAME', t > one ? 'VINGERHOETS ET AL. 2002' : null);
  if (t < one - .05) { const u = pr(t, lz - .1, lz + .4); head(['THIS HAS', 'A *NAME*'], t, a + .1, 'dark', 120, 420); if (u > 0) { X.poster('LEISURE', 540, 900, { u, size: 230 }); X.poster('SICKNESS', 540, 1130, { u: pr(t, lz + .2, lz + .6), size: 230 }) }
    const s0 = outBack(pr(t, lz + .3, lz + .7)); if (s0 > 0) at(540, 1440, s0, () => { R(-150, -30, 300, 60, 'rgba(0,0,0,0)'); X.label('(SICK ON YOUR DAYS OFF)', 0, 0, 'dark', { size: 40, align: 'center', color: PAL.muteDark }) }); return }
  if (t < ab - .05) { head(['ONE *DUTCH* SURVEY'], t, one, 'dark', 112, 400); X.bigNumber(1893, 540, 900, 'dark', { u: pr(t, one, alm + .8), size: 260 }); X.label('ADULTS ASKED', 540, 1090, 'dark', { size: 52, align: 'center', a: pr(t, one + .3, one + .6) });
    // tiny tulip/windmill mark
    X.label('THE NETHERLANDS', 540, 1180, 'dark', { size: 40, align: 'center', color: PAL.blueSoft, a: pr(t, one + .2, one + .5) }); return }
  head([`*${t > th ? 3 : '?'}* IN 100`, 'SAY IT HAPPENS TO THEM'], t, ab, 'dark', 108, 380);
  dotGrid(t, ab - .05, [23, 56, 71], th, 540, 1000, 66);
}
function s4(t) { // three in a hundred, why me
  const why = wt('Why', 3), me = wt('ME?!', 3), z = 1.12 + (t - T[3]) * .03 + outCubic(pr(t, why, why + .3)) * .2;
  c.save(); cam(540, lerp(980, 900, pr(t, why, why + .3)), z, t > me ? Math.sin((t - me) * 18) * .006 * (1 - pr(t, me, me + .6)) : 0); home(t);
  kalu({ ...mK(t, 'scream'), eye: 1.25, pupil: .2, brow: t > why ? .8 : -.5, look: [0, -.1] }, 540, FL - 40, .86, { arms: t > why ? A.up : A.shrug, hop: bump(t, me, .35) * 40 + bump(t, T[3] + .1, .3) * 20, scarf: true, nose: true });
  sofa(true); blanket(360, 1330, 320, 150, -.2); tissues(860, 1270); c.restore();
  scrim(.6, 560); const u = outBack(pr(t, T[3] + .1, T[3] + .4)); if (u > 0) at(540, 300, u, () => txt('3 IN 100?!', 0, 0, 160, PAL.amber, { stroke: '#0B1020', sw: 24 }));
}
function s5(t) { // Cortisol clocks out
  const cl = wt('clocked', 4), thr = wt('Three', 4), run = wt('RUNNING!', 4), up = outBack(pr(t, T[4] - .2, T[4] + .3));
  c.save(); cam(lerp(640, 700, pr(t, T[4], EN[4])), 1010, 1.25 + (t - T[4]) * .025); home(t);
  kalu({ mouth: 'open', open: .4, eye: 1.2, pupil: .22, brow: -.5, look: [1, -.2] }, 400, FL - 40, .86, { arms: A.down, scarf: true, nose: true, lean: -.05 });
  sofa(true); blanket(300, 1330, 320, 150, -.2);
  c.save(); c.beginPath(); c.rect(500, -400, 1600, 1680); c.clip(); cort(830, 1180 + (1 - up) * 440, .95, t, { arms: t > run - .1 ? 'flex' : t > cl - .1 && t < thr ? 'card' : 'slump', lid: t < run - .1 ? .55 : 0, brow: t > run - .1 ? .6 : -.3, sweat: t < run, hop: bump(t, run, .3) * 30, look: [-.8, 0] }); c.restore();
  if (t > thr - .05 && t < run) { const u = outBack(pr(t, thr - .05, thr + .25)); at(1010, 640, u, () => { R(-120, -80, 240, 160, '#FFFBF1', 7, 20); ['SEP', 'OCT', 'NOV'].forEach((m, i) => { const k = pr(t, thr + i * .25, thr + i * .25 + .2); c.save(); c.globalAlpha = i === Math.min(2, Math.floor((t - thr) / .25)) ? 1 : 0; txt(m, 0, -20, 62, PAL.coral); txt('DEADLINES', 0, 36, 32, INK, { font: FONT.body, w: 800 }); c.restore() }) }) }
  c.restore();
}
function s6(t) { // meet cortisol (board)
  const a = T[5], ad = wt('adrenaline?', 5), sh = wt('stress', 5), inn = wt('In', 5), bo = wt('BOOST', 5), du = wt('dull', 5);
  X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .22); hdr(t, 'cream', 'MEET THE HORMONES', t > inn ? 'THE CONVERSATION 2026' : null);
  if (t < inn - .05) { head(t < sh ? ['MEET *CORTISOL*'] : ['YOUR *STRESS* HORMONES'], t, t < sh ? a + .05 : sh, 'cream', 112, 400);
    const u = outBack(pr(t, a, a + .35)); at(380, 1420, u, () => cort(0, 0, 1.35, t, { arms: t < ad ? 'whistle' : 'hips', brow: .3, mouth: 'smile', look: [.6, 0], voice: 0 }));
    const u2 = outBack(pr(t, ad - .1, ad + .3)); if (u2 > 0) at(790, 1420, u2, () => adren(0, 0, 1.3, t, { mood: 'happy' }));
    X.leader(380, 900, 250, 700, 'CORTISOL', 'cream', { u: pr(t, a + .3, a + .8), side: 'left' }); X.leader(800, 980, 860, 700, 'ADRENALINE', 'cream', { u: pr(t, ad, ad + .5) }); return }
  head(['IN *SHORT* BURSTS'], t, inn, 'cream', 112, 400);
  // shield + immune bar
  const u = outBack(pr(t, inn, inn + .35)); if (u > 0) at(250, 880, u, () => { shape([[0, -120], [100, -80], [90, 40], [0, 120], [-90, 40], [-100, -80]], PAL.blue, 8, INK, .5); txt('+', 0, 0, 120, PAL.cream) });
  X.label('IMMUNE BOOST', 380, 830, 'cream', { size: 50, font: FONT.head, weight: 400, a: pr(t, inn + .2, inn + .5) }); X.label('(SOME PARTS)', 380, 885, 'cream', { size: 34, color: PAL.mute, a: pr(t, inn + .3, inn + .6) });
  X.bar(380, 925, 560, 46, .25 + .65 * outCubic(pr(t, bo - .1, bo + .7)), 'cream', { color: PAL.mint });
  // pain bolt dimmed
  const u2 = outBack(pr(t, du - .3, du + .1)); if (u2 > 0) { at(250, 1200, u2, () => { c.save(); c.globalAlpha = lerp(1, .3, pr(t, du, du + .5)); shape([[-30, -110], [50, -110], [10, -20], [60, -20], [-40, 120], [-10, 10], [-60, 10]], PAL.coral, 8, INK, .5); c.restore() }); X.label('PAIN', 380, 1165, 'cream', { size: 50, font: FONT.head, weight: 400 }); X.label('TURNED DOWN', 380, 1225, 'cream', { size: 40, color: PAL.blue, a: pr(t, du, du + .4) }) }
  X.bar(380, 1265, 560, 46, lerp(.85, .25, outCubic(pr(t, du, du + .7))), 'cream', { color: PAL.coral });
}
const SL = ['HEADACHE', 'SORE THROAT', 'ACHES', 'SNIFFLES'];
function mixer(t, lv, glow, mode = 'dark') { // 4 alarm sliders, lv[i] 0..1
  R(110, 640, 860, 640, '#1A2036', 0, 30); c.lineWidth = 5; c.strokeStyle = 'rgba(246,239,223,.25)'; c.beginPath(); c.roundRect(110, 640, 860, 640, 30); c.stroke();
  for (let i = 0; i < 4; i++) { const x = 230 + i * 207, top = 820, bot = 1180, y = lerp(bot, top, lv[i]);
    const on = glow[i]; c.save(); c.globalAlpha = .3 + .7 * on; if (on > .05) { c.save(); c.globalAlpha = on * (.35 + .15 * Math.sin(t * 6 + i)); oval(x, 730, 64, 64, PAL.coral, 0); c.restore() } oval(x, 730, 34, 34, on > .05 ? PAL.coral : '#3a4160', 5, INK, .3); c.restore();
    R(x - 9, top, 18, bot - top, '#0B0F1E', 0, 9); R(x - 9, y, 18, bot - y, lerp(0, 1, lv[i]) > .02 ? PAL.coral : '#3a4160', 0, 9); R(x - 46, y - 24, 92, 48, PAL.cream, 5, 10); line([[x - 30, y], [x + 30, y]], 5, INK, 0);
    X.label(SL[i], x, 1235, 'dark', { size: 28, align: 'center', weight: 800 }) }
}
function s7(t) { // MUTED x2, holding it together
  const a = T[6], m1 = wt('MUTED!', 6), m2 = wt('MUTED!', 6, 1), ho = wt('holding', 6);
  X.board(W, H, 'dark', t); hdr(t, 'dark', 'THE ALARM DESK'); head(t < ho ? ['ALARMS: *OFF*'] : ['HOLDING IT *TOGETHER*'], t, t < ho ? a : ho, 'dark', 112, 420);
  const lv = [lerp(.55, 0, outCubic(pr(t, m1 - .08, m1 + .1))), lerp(.6, 0, outCubic(pr(t, m2 - .08, m2 + .1))), lerp(.5, 0, outCubic(pr(t, ho, ho + .3))) + (t > ho ? Math.sin(t * 9) * .03 : 0), lerp(.45, 0, outCubic(pr(t, ho + .2, ho + .5))) + (t > ho ? Math.sin(t * 8 + 1) * .03 : 0)].map(v => Math.max(0, v));
  mixer(t, lv, lv.map(v => v > .05 ? .6 : 0));
  cort(540, 1560, .78, t, { arms: t > ho ? 'hold' : t > m1 - .2 ? 'point' : 'hips', brow: .8, sweat: t > ho, squash: t > ho ? .15 + Math.sin(t * 9) * .04 : 0, hop: bump(t, m1, .25) * 20 + bump(t, m2, .25) * 20, look: t < m2 ? [-.7, -.5] : [0, 0] });
  if (t > m2) X.stamp('MUTED!', 800, 600, { u: pr(t, m2, m2 + .5), color: 'coral', rot: -8, size: 64, mode: 'dark' });
}
function s8(t) { // stress stops, hormones drop, alarms LOUD
  const st = wt('stops.', 7), dr = wt('drop.', 7), ev = wt('everything', 7), ld = wt('LOUD!', 7);
  X.board(W, H, 'dark', t); hdr(t, 'dark', 'HOLIDAY MODE');
  head(t < dr - .1 ? ['STRESS *STOPS*...'] : t < ld ? ['HORMONES *DROP*...'] : ['EVERYTHING GETS *LOUD*'], t, t < dr - .1 ? T[7] + .1 : t < ld ? dr - .1 : ld, 'dark', 110, 400 - (t > ld ? 0 : 0));
  const creep = pr(t, ev, ld), slam = outBack(pr(t, ld - .05, ld + .2));
  const lv = [0, 1, 2, 3].map(i => t < ld ? creep * (.25 + i * .05) : lerp(.35, .95 - i * .04, slam));
  mixer(t, lv, lv.map((v, i) => t > ld ? 1 : v > .1 ? .4 : 0));
  // cortisol leaves: yawns then walks off right
  const go = sm(pr(t, st, dr + .6)), cx = lerp(420, -200, go);
  if (cx > -180) cort(cx, 1560, .78, t, { voice: 0, arms: go > 0 ? 'slump' : 'hips', mouth: t > st - .4 && t < st + .3 ? 'yawn' : 'flat', closed: t > st - .4 && t < st + .3, lid: .5, whistleOn: go < .05, band: go < .05, run: go > 0 && go < 1, flip: true, look: [1, 0] });
  // stress hormone gauge
  X.gauge(800, 1470, 110, lerp(.9, .1, outCubic(pr(t, dr - .2, dr + .5))), 'dark', { u: pr(t, T[7], T[7] + .3), left: 'LOW', right: 'HIGH' });
  X.label('STRESS HORMONES', 800, 1340, 'dark', { size: 28, align: 'center', weight: 800, a: pr(t, T[7], T[7] + .3) });
  if (t > ld) X.banner('ALARMS ON', 540, 560, { u: pr(t, ld, ld + .35), kind: 'red', size: 100 });
}
function s9(t) { // relax ... the BILL
  const rl = wt('relax...', 8), bl = wt('BILL?!', 8), flop = outCubic(pr(t, T[8] - .1, rl)), dn = outCubic(pr(t, bl - .55, bl - .05));
  c.save(); cam(540, 1050, 1.15 + (t - T[8]) * .03); home(t);
  kalu({ ...mK(t, t < bl ? 'smile' : 'scream'), eyes: t > rl - .2 && t < bl - .4 ? 'closed' : undefined, eye: t > bl ? 1.3 : 1, pupil: t > bl ? .18 : .34, brow: t > bl ? -.7 : -.2, look: t > bl ? [0, .3] : [0, 0] }, lerp(540, 380, dn), FL - 40 + flop * 60 - bump(t, bl, .3) * 40, .86, { arms: t > bl ? A.head : A.shrug, scarf: true, nose: true, tilt: t < bl ? -.12 * flop : 0 });
  sofa(true); blanket(540, 1360, 520, 170, .04); c.restore();
  if (dn > 0) { const y = lerp(-900, 300, dn); c.save(); c.translate(790, y); c.rotate(.05); c.scale(.68, .68); R(-260, 0, 520, 900, '#FFFBF1', 7, 6); for (let k = 0; k < 9; k++) { const zx = -260 + k * 65; shape([[zx, 900], [zx + 32, 930], [zx + 65, 900]], '#FFFBF1', 0) }
    txt('HOLIDAY BILL', 0, 80, 80, INK); line([[-220, 140], [220, 140]], 4, 'rgba(27,30,46,.4)', 0);
    [['HEADACHE', '1'], ['SORE THROAT', '1'], ['ACHES', '1'], ['SNIFFLES', '37']].forEach(([n, q], i) => { X.label(n, -220, 220 + i * 90, 'cream', { size: 44, weight: 800 }); X.label('x' + q, 220, 220 + i * 90, 'cream', { size: 44, weight: 800, align: 'right' }) });
    line([[-220, 600], [220, 600]], 4, 'rgba(27,30,46,.4)', 0); X.label('TOTAL', -220, 680, 'cream', { size: 50, font: FONT.head, weight: 400 }); X.label('YOUR HOLIDAY', 220, 680, 'cream', { size: 50, font: FONT.head, weight: 400, align: 'right', color: PAL.coral }); c.restore() }
}
function s10(t) { // honest caveat
  const a = T[9], pf = wt('proof', 9), bu = wt('Busy', 9), hol = wt('holiday', 9);
  X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); hdr(t, 'cream', 'HONEST TRUTH', 'SCIENCEALERT / U. MELBOURNE');
  head(['THE PROOF IS *THIN*'], t, a + .05, 'cream', 116, 400);
  X.checkRows([{ text: 'Small survey, from memory', kind: 'warn' }], 90, 620, 900, t, pf, 'cream');
  X.checkRows([{ text: 'Off work, you notice more', kind: 'info' }], 90, 760, 900, t, bu, 'cream');
  X.checkRows([{ text: 'Travel + parties = germs', kind: 'bad' }], 90, 900, 900, t, hol, 'cream');
  // germs with faces drift in
  for (let i = 0; i < 5; i++) { const u = outBack(pr(t, hol + .15 + i * .1, hol + .45 + i * .1)); if (u <= 0) continue; const x = 200 + i * 170, y = 1240 + Math.sin(t * 2 + i) * 12; at(x, y, u, () => { oval(0, 0, 58, 50, ['#8FD6B8', '#B9A6F0', '#F2A7B5'][i % 3], 6, INK, .8); for (let k = 0; k < 6; k++) { const an = k * 1.047 + t * .6; line([[Math.cos(an) * 56, Math.sin(an) * 48], [Math.cos(an) * 76, Math.sin(an) * 66]], 6, INK, 0) } X.faceOn(0, 0, .55, 'happy', t + i) }) }
}
const ICON = {
  sleep: t => { c.beginPath(); c.arc(0, 0, 90, .6, 5.7); c.arc(34, -14, 74, 5.2, 1.1, true); c.closePath(); c.fillStyle = PAL.amber; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); txt('z', 70, -80 - Math.sin(t * 3) * 6, 56, PAL.blue) },
  walk: t => { shape([[-80, 20], [-70, -50], [-10, -60], [10, -10], [80, 10], [86, 50], [-80, 50]], PAL.coral, 8, INK, .5); line([[-80, 40], [86, 40]], 6, '#FFFBF1', 0); for (let k = 0; k < 3; k++) line([[-40 + k * 20, -40], [-30 + k * 20, -20]], 5, '#FFFBF1', 0) },
  wash: t => { R(-80, -40, 160, 100, '#8ED8F0', 8, 30); for (let k = 0; k < 5; k++) { const v = (t * .7 + k / 5) % 1; c.save(); c.globalAlpha = 1 - v; oval(-60 + k * 30, -60 - v * 90, 16 + k % 2 * 8, 16 + k % 2 * 8, 'rgba(255,255,255,.85)', 4, INK, .3); c.restore() } }
};
function s11(t) { // coach advice
  const a = T[10], dc = wt("Don't", 10), sl = wt('Slow', 10), sp = wt('Sleep!', 10), wk = wt('Walk!', 10), wa = wt('WASH.', 10);
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .3); hdr(t, 'cream', "COACH'S ADVICE", 'U. MELBOURNE / SCIENCEALERT');
  head(t < sp ? ["DON'T *CRASH-LAND*"] : ['THEN: *BASICS*'], t, t < sp ? dc : sp, 'cream', 116, 400);
  if (t < sp - .05) { // runway + plane gliding in gently (draw-on path)
    const y0 = 1060; line([[120, y0 + 160], [960, y0 + 160]], 10, INK, 0); for (let k = 0; k < 6; k++) R(160 + k * 140, y0 + 150, 70, 8, '#FFFBF1');
    const p = sm(pr(t, dc + .2, sp - .15)), px = lerp(170, 820, p), py = lerp(y0 - 260, y0 + 120, Math.min(1, p * 1.15)), ang = lerp(.32, 0, pr(p, .55, .95));
    const pts = []; for (let u = 0; u <= p; u += .02) pts.push([lerp(170, 820, u), lerp(y0 - 260, y0 + 120, Math.min(1, u * 1.15))]); if (pts.length > 1) { c.save(); c.setLineDash([18, 16]); line(pts, 6, PAL.blue, 0); c.restore() }
    at(px, py, 1, () => { c.rotate(ang); shape([[-90, -14], [70, -16], [100, 0], [70, 16], [-90, 14]], '#FFFBF1', 7, INK, .4); shape([[-10, 0], [-50, 70], [-24, 70], [30, 0]], PAL.blue, 6, INK, .4); shape([[-80, -10], [-104, -50], [-86, -50], [-56, -10]], PAL.blue, 6, INK, .4) });
    if (t > sl) X.label('Slow down a few days early', 540, 680, 'cream', { size: 50, align: 'center', weight: 800, color: PAL.blue, a: pr(t, sl, sl + .3) });
  } else {
    [['sleep', sp, 'SLEEP'], ['walk', wk, 'WALK'], ['wash', wa, 'WASH HANDS']].forEach(([k, t0, lab], i) => { const u = outBack(pr(t, t0, t0 + .3)); if (u <= 0) return; const x = 200 + i * 340, y = 860; at(x, y, u * (i === 2 && t > wa ? 1.12 : 1), () => ICON[k](t)); X.label(lab, x, y + 150, 'cream', { size: 44, align: 'center', font: FONT.head, weight: 400, color: PAL.blue }) });
  }
  cort(t < sp ? 170 : 540, 1560, t < sp ? .72 : .8, t, { arms: t < dc ? 'whistle' : t > wa ? 'point' : 'hips', brow: .4, look: t < sp ? [.8, -.4] : [0, -.6], hop: bump(t, wa, .3) * 24 });
}
function s12(t) { // payoff: training to do nothing
  const fi = wt('Fine!', 11), st = wt('Starting', 11), tr = wt('TRAINING!', 11), to = wt('To', 11), no = wt('nothing.', 11);
  const lie = outCubic(pr(t, to - .1, to + .5));
  c.save(); cam(540, lerp(980, 1080, lie), 1.12 + (t - T[11]) * .025); home(t);
  if (lie < .5) kalu({ ...mK(t, 'grin'), eye: 1.05, brow: t > st ? .6 : .2, look: [0, 0] }, 540, FL - 40 - bump(t, tr, .35) * 40, .86, { arms: t > tr - .1 ? A.flex : t > st ? A.up : A.fold, band: true, whistle: true, noTie: true });
  sofa(true);
  if (lie >= .5) { // lying flat on the sofa, eyes closed, blanket up
    c.save(); c.translate(540, 1250); c.rotate(-1.5708); man({ ...KAL, legs: [[-40, -150, -50, 0], [40, -150, 50, 0]], arms: A.down, x: 0, y: 380, s: .62, tie: null, face: { hair: KAL.hair, hairFill: KAL.hairFill, eyes: 'closed', mouth: 'smile', brow: -.2 } }); c.restore();
    blanket(720, 1290, 440, 150, 0); const [hx, hy] = [540 - 380 * .62 + 0, 1250]; void hx; void hy;
    for (let k = 0; k < 3; k++) { const v = (t * .55 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(v * Math.PI); txt('Z', 300 + v * 80, 1040 - v * 160, 54 + k * 12, PAL.cream, { stroke: INK, sw: 8 }); c.restore() } }
  cort(900, FL - 20, .58, t, { voice: 0, arms: lie > .5 ? 'thumb' : 'hips', mouth: 'smile', brow: -.1, band: false, whistleOn: false, look: [-.9, 0] });
  c.restore();
  if (t > tr - .05 && t < to + .2) X.poster('IN TRAINING', 540, 380, { u: pr(t, tr - .05, tr + .4), size: 170 });
  if (t > no - .1) { scrim(.5, 560); X.poster('...TO DO NOTHING', 540, 380, { u: pr(t, no - .1, no + .3), size: 140 }) }
}
// ---------- captions ----------
const KEYS = /^(SICK|WAITS|NOON|scratchy|NAME|Leisure|sickness|THOUSAND|hundred|ME|RUNNING|CORTISOL|BOOST|MUTED|LOUD|BILL|thin|germs|CRASH-LAND|HANDS|TRAINING|nothing)[.,!?…]*$/;
let G = null;
function groups() { if (G) return G; G = []; let cur = []; const fl = () => { if (cur.length) { G.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, line: cur[0].line }); cur = [] } };
  WORDS.forEach(w => { if (cur.length && cur[0].line !== w.line) fl(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 16) fl() }); fl();
  for (let i = 0; i < G.length; i++) { const n = G[i + 1]; G[i].e = n && n.line === G[i].line ? Math.min(n.s, G[i].e + .6) : Math.min(G[i].e + .4, n ? ST[n.line] : 99) } return G }
const SC = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12], ST = T.map((x, i) => i ? x - (i === 1 ? .3 : .08) : 0), SLIDE = new Set([2, 3, 5, 6, 9, 10, 11]);
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const tr = pr(t, ST[i], ST[i] + .24);
  const BZ = new Set([2, 5, 6, 7, 9, 10]); if (BZ.has(i)) { const z = 1 + .016 * Math.max(0, t - ST[i]) + .006 * Math.sin(t * 1.3); c.translate(W / 2, H * .45); c.scale(z, z); c.translate(-W / 2, -H * .45) }
  if (SLIDE.has(i) && tr < 1) { c.save(); c.translate(-W * outCubic(tr), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i - 1](t); c.restore(); c.save(); c.translate(W * (1 - outCubic(tr)), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i](t); c.restore() } else SC[i](t);
  if (i === 7 || i === 8) { const u = pr(t, ST[i], ST[i] + .3); if (u < 1) { c.save(); c.globalAlpha = (1 - u) * .7; c.fillStyle = '#FFFBF1'; c.fillRect(0, 0, W, H); c.restore() } }
  X.caption(groups(), t, KEYS, W, 1640); c.restore();
}
export const cues = [];
