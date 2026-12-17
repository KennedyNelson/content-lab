// 2026-12-17 FunWithKen (YouTube, English): "Why You Can't Poop on Vacation". Kalu argues with his own Gut in a fancy hotel bathroom.
// Facts: ~40% of travellers get constipated (Dr T. Pasricha, WHYY The Pulse 2026); colon quiet in sleep, ~3x pressure activity right after waking and after
// meals (Hoogerwerf 2010 review, Am J Physiol GI, citing Rao 2001); anxiety about unfamiliar bathrooms, holding it in makes the urge fade (Cleveland Clinic).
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
export function init(cx, words) { c = cx; bind(c); X.bindExplain(c); WORDS = words || [] }
function cam(cx, cy, z, rot = 0) { c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 14; c.strokeStyle = o.stroke; c.strokeText(s, 0, 0) } c.fillStyle = col; c.fillText(s, 0, 0); c.restore() }
const R = (x, y, w, h, f, lw = 0, r = 0) => { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fillStyle = f; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke() } };
const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore() };

// ---------- Kalu ----------
const KAL = { ...KALU_LOOKS[23], neck: 54, skin: '#6b3f22' };
const FLOWERS = [[-34, 70], [30, 44], [4, 118], [42, 150], [-44, 168]];
function kalu(face, x, y, s, o = {}) {
  const k = { ...KAL, ...o }, legs = o.legs || [[-40, -150, -70, 0], [40, -150, 70, 0]];
  at(x, y - (o.hop || 0), s, () => { c.scale(o.flip ? -1 : 1, 1); for (const l of legs) { const hx = Math.sign(l[0] || 1) * 26, hy = -k.legH, fy = l[3] - 34; const lim = (p, w, col) => { c.lineCap = 'round'; c.lineJoin = 'round'; for (const [ww, cc] of [[w + 14, INK], [w, col]]) { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.lineWidth = ww; c.strokeStyle = cc; c.stroke() } };
    lim([[l[0], l[1]], [l[2], fy]], 26, KAL.skin); lim([[hx, hy], [l[0], l[1]]], 54, '#E7C98F'); const fx = l[2], f = l[3]; shape([[fx - 58, f], [fx - 46, f - 44], [fx + 6, f - 58], [fx + 56, f - 38], [fx + 66, f]], k.shoe, 7, INK, 1.4) } });
  man({ ...k, legs: [], x, y, s, face: { hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...face } });
  const hipY = -k.legH, shY = hipY - k.torso + 18, hop = o.hop || 0, fl = o.flip ? -1 : 1;
  at(x, y - hop, s, () => { c.scale(fl, 1); FLOWERS.forEach(([fx, fy]) => { const px = fx + (o.lean || 0) * k.torso * (1 - fy / k.torso), py = shY + fy; for (let i = 0; i < 5; i++) { const a = i * 1.257; oval(px + Math.cos(a) * 11, py + Math.sin(a) * 11, 8, 8, '#FFF3E0', 0) } oval(px, py, 6, 6, '#F5B63A', 0) });
    // yellow sunglasses parked on the hair
    const hy = shY - k.neck - k.r * .72 - k.r * .8, hx = (o.lean || 0) * k.torso; c.save(); c.translate(hx, hy); c.rotate(o.tilt || 0); for (const q of [-1, 1]) { R(q * 46 - 36, -26, 72, 48, '#20242f', 7, 20); c.lineWidth = 7; c.strokeStyle = '#F2C230'; c.stroke() } line([[-12, -8], [12, -8]], 8, '#F2C230', 0); c.restore() });
}
const mK = (t, idle = 'flat', big = true) => env('k', t) > .12 ? { mouth: big && env('k', t) > .6 ? 'scream' : 'open', open: .3 + .7 * env('k', t) } : { mouth: idle };
const A = { knees: [[-92, 90, -100, 196], [92, 90, 100, 196]], head: [[-100, -20, -70, -190], [100, -20, 70, -190]], up: [[-120, -10, -175, -170], [120, -10, 175, -170]], shh: [[-92, 90, -100, 196], [96, 40, 44, -70]], down: [[-60, 100, -80, 195], [60, 100, 80, 195]], shrug: [[-110, 70, -180, 0], [110, 70, 180, 0]], belly: [[-100, 70, -24, 150], [100, 70, 24, 150]] };
const SIT = { legH: 226, legs: [[-112, -205, -92, 0], [112, -205, 92, 0]] };

// ---------- the Gut: a pink coiled tube with goggle eyes ----------
function tube(p, w, col) { c.lineCap = 'round'; c.lineJoin = 'round'; const d = () => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); }; c.strokeStyle = INK; c.lineWidth = w + 14; d(); c.stroke(); c.strokeStyle = col; c.lineWidth = w; d(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = w * .14; c.save(); c.translate(-w * .06, -w * .26); d(); c.stroke(); c.restore() }
function gut(x, y, s, t, o = {}) {
  const col = o.col || '#F08A9B', sq = o.squeeze || 0, br = Math.sin(t * 3.2) * .012, v = o.voice === 0 ? 0 : env('g', t);
  c.save(); c.translate(x, y - (o.hop || 0)); c.scale(s * (o.flip ? -1 : 1) * (1 + sq * .16), s * (1 - sq * .16 + br)); c.rotate(o.rot || 0);
  // legs
  for (const q of [-1, 1]) { line([[q * 44, -70], [q * 50, -30], [q * (54 + (o.run ? Math.sin(t * 24 + q) * 26 : 0)), -10]], 11, INK, 1); oval(q * 62 + (o.run ? Math.sin(t * 24 + q) * 26 : 0), -8, 30, 15, o.shoe || '#334FB4', 6, INK, .6) }
  const arm = (a, q) => { line([[q * 112, -190], [q * a[0], a[1]], [q * a[2], a[3]]], 13, INK, 1); oval(q * a[2], a[3], 19, 19, col, 6, INK, .6) };
  const AR = { fold: [[168, -150, 40, -128], [168, -150, 40, -128]], hips: [[190, -160, 108, -108], [190, -160, 108, -108]], up: [[176, -240, 190, -350], [176, -240, 190, -350]], point: [[190, -160, 108, -108], [190, -214, 268, -240]], hug: [[150, -130, 60, -170], [150, -130, 60, -170]], sign: [[190, -160, 108, -108], [180, -170, 196, -236]], flex: [[206, -190, 176, -300], [206, -190, 176, -300]] }[o.arms || 'hips'];
  if (o.arms !== 'fold' && o.arms !== 'hug') { arm(AR[0], -1); if (o.arms !== 'sign') arm(AR[1], 1) }
  // coil body: serpentine
  const p = [], hwA = [66, 80, 80, 66], yy = i => -72 - i * 70; for (let i = 0; i < 4; i++) { const dir = i % 2 ? -1 : 1, wob = Math.sin(t * 4 + i) * 3; p.push([-dir * hwA[i] + wob, yy(i)], [dir * hwA[i] + wob, yy(i)]); if (i < 3) for (let k = 1; k < 9; k++) { const a = -Math.PI / 2 + k / 9 * Math.PI; p.push([dir * (lerp(hwA[i], hwA[i + 1], k / 9) + Math.cos(a) * 35) + wob, (yy(i) + yy(i + 1)) / 2 - Math.sin(a) * 35]) } }
  tube(p, 50, col);
  // face
  const ey = -252, lk = o.look || [0, 0], E = o.eye || 1, bl = (t % 3.4) > 3.28 && !o.noblink;
  if (o.mood === 'sleep') { for (const q of [-1, 1]) line([[q * 36 - 22, ey], [q * 36, ey + 11], [q * 36 + 22, ey]], 8, INK, .4) }
  else for (const q of [-1, 1]) { oval(q * 37, ey, 34 * E, (bl ? 5 : 38) * E, '#FFFFFF', 7, INK, .8); if (!bl) oval(q * 37 + lk[0] * 13, ey + lk[1] * 14, (o.pupil || 13), (o.pupil || 13) * 1.12, INK, 0) ; if (o.lid) { c.save(); c.beginPath(); c.ellipse(q * 37, ey, 34 * E, 38 * E, 0, 0, 7); c.clip(); R(q * 37 - 40, ey - 44, 80, 44 * o.lid, col); line([[q * 37 - 36, ey - 44 + 44 * o.lid], [q * 37 + 36, ey - 44 + 44 * o.lid]], 6, INK, 0); c.restore() } }
  const b = o.brow == null ? .3 : o.brow; if (o.mood !== 'sleep') for (const q of [-1, 1]) line([[q * 37 - 26, ey - 50 + q * b * 14 * 1], [q * 37 + 26, ey - 50 - q * b * 14]].map(z => [z[0], z[1]]), 10, INK, .5);
  const my = -180; if (v > .12) { oval(0, my + 2, 26 + v * 12, 10 + v * 30, '#3a0d10', 7, INK, .8); oval(0, my + 10 + v * 12, 15, 5 + v * 7, '#D9534F', 0) } else if (o.mouth === 'smile') line([[-30, my - 6], [-12, my + 8], [12, my + 8], [30, my - 6]], 8, INK, .5); else if (o.mouth === 'wobble') line([[-32, my + 4], [-16, my - 6], [0, my + 6], [16, my - 6], [32, my + 4]], 8, INK, .5); else line([[-26, my + 4], [0, my - 4], [26, my + 4]], 8, INK, .5);
  if (o.arms === 'fold' || o.arms === 'hug') { arm(AR[0], -1); arm(AR[1], 1) }
  if (o.arms === 'sign') { line([[196, -150], [196, -470]], 14, '#8A5A33', 1); c.save(); c.translate(196, -500); c.rotate(.05 + Math.sin(t * 5) * .03); R(-118, -72, 236, 140, '#FFFBF1', 8, 10); txt('ON', 0, -32, 54, PAL.coral); txt('STRIKE', 0, 28, 62, PAL.coral); c.restore(); arm(AR[1], 1) }
  if (o.cap) { shape([[-92, -300], [-60, -372], [30, -400], [130, -350], [150, -300], [80, -330], [88, -302]], '#5B6FD0', 7, INK, .8); oval(152, -292, 18, 18, '#FFFBF1', 6, INK, .5); line([[-96, -302], [92, -302]], 20, '#FFFBF1', 0) }
  if (o.frost) { c.globalAlpha = o.frost; for (const [fx, fy] of [[-100, -300], [96, -240], [-110, -150], [104, -110], [0, -320]]) for (let i = 0; i < 3; i++) { const a = i * 1.047; line([[fx - Math.cos(a) * 20, fy - Math.sin(a) * 20], [fx + Math.cos(a) * 20, fy + Math.sin(a) * 20]], 5, '#FFFFFF', 0) } c.globalAlpha = 1 }
  c.restore();
}

// ---------- world 1: fancy hotel bathroom ----------
const FL = 1500;
function toilet(x, y, s, o = {}) { // front view, closed lid unless o.open
  const g = o.col || '#FBF7EE', tr = o.trim || '#D9A033';
  at(x, y, s, () => { R(-118, -470, 236, 210, g, 8, 24); R(-132, -496, 264, 40, g, 8, 16); R(-28, -492, 56, 20, tr, 5, 10);
    shape([[-120, -236], [-96, -80], [-70, 0], [70, 0], [96, -80], [120, -236]], g, 8, INK, .6); if (o.open) { oval(0, -330, 124, 128, g, 8, INK, .6); oval(0, -236, 138, 44, g, 8, INK, .6); oval(0, -236, 92, 24, '#8FC7DD', 6, INK, .5) } else { oval(0, -244, 140, 42, g, 8, INK, .6); oval(0, -254, 132, 34, '#FFFFFF', 5, INK, .5) } });
}
function bathroom(t, o = {}) {
  const g = c.createLinearGradient(0, -200, 0, FL); g.addColorStop(0, '#0F5B4E'); g.addColorStop(1, '#17806C'); c.fillStyle = g; c.fillRect(-900, -900, 2900, FL + 900);
  c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.10)'; for (let x = -900; x < 2000; x += 118) { c.beginPath(); c.moveTo(x, -900); c.lineTo(x, FL); c.stroke() } for (let y = 20; y < FL; y += 118) { c.beginPath(); c.moveTo(-900, y); c.lineTo(2000, y); c.stroke() }
  R(-900, 1000, 2900, 18, '#D9A033');
  R(-900, FL - 60, 2900, 60, '#F4EBDD', 6); // skirting
  // floor: black and cream checks
  R(-900, FL, 2900, 1200, '#EFE5D3'); for (let i = -8; i < 18; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) R(i * 130, FL + j * 110, 130, 110, '#23352F'); line([[-900, FL], [2000, FL]], 8, INK, 0);
  // window with the sea
  R(60, 330, 320, 400, '#D9A033', 8, 160); c.save(); c.beginPath(); c.roundRect(84, 354, 272, 352, 136); c.clip(); R(84, 354, 272, 220, '#8ED8F0'); R(84, 560, 272, 160, '#2493BE'); oval(285, 440, 34, 34, '#FFE08A', 0); for (let i = 0; i < 4; i++) { const xx = 84 + ((i * 90 + t * 12) % 300); line([[xx, 600 + i * 22], [xx + 40, 600 + i * 22]], 5, 'rgba(255,255,255,.6)', 0) }
  line([[130, 720], [150, 560], [168, 470]], 14, '#7A4B2A', 0); for (let k = 0; k < 5; k++) { const a = -2.9 + k * .68 + Math.sin(t * 1.1 + k) * .05; shape([[168, 468], [168 + Math.cos(a) * 60, 450 + Math.sin(a) * 50], [168 + Math.cos(a) * 104, 480 + Math.sin(a) * 60]], '#2FA37A', 4, INK, .5) } c.restore();
  // sink counter and mirror on the right
  oval(860, 640, 165, 205, '#D9A033', 8, INK, .6); oval(860, 640, 138, 178, '#CFEAE6', 5, INK, .5); line([[790, 720], [880, 560]], 10, 'rgba(255,255,255,.7)', 0); line([[840, 740], [930, 590]], 6, 'rgba(255,255,255,.6)', 0);
  R(690, 1040, 1100, 60, '#FBF7EE', 8, 10); for (const mx of [760, 900, 1010]) line([[mx, 1052], [mx + 40, 1066], [mx + 64, 1090]], 3, 'rgba(90,90,110,.35)', 1); R(720, 1100, 1040, FL - 1100, '#0B4339', 8); R(890, 1130, 8, 320, '#D9A033');
  if (!o.noTap) { line([[1010, 1040], [1010, 960], [960, 950], [950, 976]], 18, '#D9A033', 0); }
  if (!o.noToilet) toilet(400, FL, 1.12);
  // toilet roll + fern
  line([[610, 1130], [690, 1130]], 10, '#D9A033', 0); oval(650, 1158, 34, 34, '#FFFFFF', 6, INK, .5); R(650, 1158, 36, 80, '#FFFFFF', 5); oval(650, 1158, 10, 10, '#C9BFA8', 4, INK, 0);
}
function suitcase(x, y, s, rot = 0, col = '#E8553D') { at(x, y, s, () => { c.rotate(rot); R(-44, -318, 88, 90, 'rgba(0,0,0,0)', 10, 14); R(-95, -240, 190, 232, col, 8, 26); for (const q of [-40, 0, 40]) line([[q, -218], [q, -32]], 5, 'rgba(0,0,0,.22)', 0); oval(-62, -2, 16, 16, '#222', 0); oval(62, -2, 16, 16, '#222', 0); R(-70, -176, 62, 46, '#F5B63A', 4, 8); oval(44, -82, 24, 24, '#8ED8F0', 5, INK, .4) }) }
const sweat = (x, y, t, n = 3) => { for (let i = 0; i < n; i++) { const v = (t * .8 + i / n) % 1; c.save(); c.globalAlpha = 1 - v; shape([[x + i * 44, y + v * 70 - 18], [x + i * 44 + 10, y + v * 70 + 4], [x + i * 44, y + v * 70 + 14], [x + i * 44 - 10, y + v * 70 + 4]], '#8ED8F0', 4, INK, .4); c.restore() } };
function scrim(a, y = 560) { const g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, `rgba(5,20,18,${a})`); g.addColorStop(.65, `rgba(5,20,18,${a * .75})`); g.addColorStop(1, 'rgba(5,20,18,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y) }
function head(lines, t, t0, mode, size = 112, y = 380) { X.headline(lines, W, y, t, t0, mode, size) }
function hdr(t, mode, tagT, src) { X.progress(W, 150, t / DUR, mode); X.tag(tagT, 56, 186, mode); if (src) X.source(src, W, 270, mode) }

// ---------- scenes ----------
function s1(t) { // hook
  const day = wt('but', 0), still = wt('and', 0), poop = wt('POOP', 0), push = outCubic(pr(t, still, poop + .1));
  c.save(); cam(lerp(420, 400, push), lerp(1010, 960, push), lerp(1.12, 1.5, push) + t * .012 + (t > poop ? outCubic(pr(t, poop, poop + .18)) * .16 : 0)); bathroom(t); suitcase(150, FL + 70, 1);
  const sc = t > poop && t < EN[0] + .15;
  kalu({ ...(sc ? { mouth: 'scream', open: 1 } : mK(t, t > EN[0] ? 'wobble' : 'flat', false)), eye: sc ? 1.28 : 1.05, pupil: sc ? .2 : .34, brow: t < day ? .2 : t < still ? -.5 : .7, look: t < day ? [Math.sin(t * 2.4) * .9, .1] : [0, 0] }, 400, FL + 30, 1, { ...SIT, arms: t < day ? A.shh : t > still ? A.belly : A.knees, tilt: t < day ? .05 : 0, hop: sc ? Math.sin(pr(t, poop, poop + .3) * Math.PI) * 26 : 0, lean: t < day ? .04 : 0 });
  if (t > still) sweat(520, 720, t); c.restore();
  scrim(.9, 760); txt('DAY 4.', 540, 270, 130, PAL.cream, { stroke: '#06201c', sw: 20 }); txt("STILL CAN'T POOP", 540, 425, 140 * (1 + (t > poop ? .06 * Math.sin(pr(t, poop, poop + .35) * Math.PI) : 0)), PAL.amber, { stroke: '#06201c', sw: 26 });
  // four "day" ticks
  for (let i = 0; i < 4; i++) { const u = outBack(pr(t, day + i * .24, day + i * .24 + .28)); if (u > 0) at(300 + i * 160, 610, u, () => { oval(0, 0, 54, 54, '#F5B63A', 0); for (let k = 0; k < 8; k++) { const a = k * .785 + t * .3; line([[Math.cos(a) * 64, Math.sin(a) * 64], [Math.cos(a) * 78, Math.sin(a) * 78]], 8, '#F5B63A', 0) } txt(String(i + 1), 0, 4, 66, INK) }) }
}
function s2(t) { // Gut on the counter
  const u = t - T[1], nw = wt('NOT', 1), up = outBack(pr(t, T[1] - .25, T[1] + .2)), ci = wt('in', 1);
  c.save(); cam(850, 900, 1.5 + u * .03); bathroom(t, { noTap: true });
  c.save(); c.beginPath(); c.rect(0, -500, 2000, 1540); c.clip(); gut(850, 1046 + (1 - up) * 420, .98, t, { arms: t > nw - .1 && t < ci ? 'sign' : t >= ci ? 'fold' : 'hips', brow: t > nw ? 1 : .3, look: t >= ci ? [-.9, .2] : [0, 0], lid: t >= ci ? .9 : 0, hop: t > nw && t < nw + .3 ? Math.sin(pr(t, nw, nw + .3) * Math.PI) * 30 : 0 }); c.restore();
  c.restore();
}
function s3(t) { // who said that
  const a = T[2], who = wt('WHO', 2), tk = wt('TALKING', 2), z = t > tk ? 2.05 : 1.75;
  c.save(); cam(400, 800, z + (t - a) * .03, t > tk ? -.03 : 0); bathroom(t);
  kalu({ ...mK(t, 'wobble'), eye: t > who ? 1.32 : 1.12, pupil: t > who ? .17 : .3, brow: t > who ? .2 : -.4, look: t < who ? [-.9, 0] : t < tk ? [.9, 0] : [0, -.2] }, 400, FL + 30, 1, { ...SIT, arms: t > who ? A.head : A.knees, hop: t > who && t < who + .3 ? Math.sin(pr(t, who, who + .3) * Math.PI) * 34 : 0, tilt: t < who ? -.1 : t < tk ? .1 : 0 });
  c.restore();
}
function s4(t) { // your gut / not my toilet
  const a = T[3], th = wt('And', 3), no = wt('is', 3), my = wt('MY', 3);
  if (t < th - .05) { c.save(); cam(640, 930, 1.12 + (t - a) * .03); bathroom(t, { noTap: true });
    kalu({ mouth: 'open', open: .5, eye: 1.25, pupil: .2, brow: .2, look: [1, .1] }, 400, FL + 30, 1, { ...SIT, arms: A.belly, lean: -.08 }); gut(850, 1046, .98, t, { arms: 'flex', mouth: 'smile', brow: 0, look: [-.8, 0] }); c.restore();
    const u = pr(t, a + .25, a + .6); if (u > 0) X.poster('YOUR GUT', 540, 420, { u, size: 170 }) }
  else { const u = t - th; c.save(); cam(560, 1080, 1.25 + u * .025); bathroom(t, { noToilet: true, noTap: true }); // the fancy toilet on show
    c.save(); c.globalAlpha = .28; oval(400, 1180, 330, 380, '#FFE9A8', 0); c.restore(); toilet(400, FL, 1.3, { col: '#F7DFA0', trim: '#B97E17' }); for (let i = 0; i < 5; i++) { const v = (t * .9 + i * .23) % 1, sx = 400 + [-190, 170, -120, 200, 30][i], sy = [880, 960, 1280, 1230, 800][i], q = Math.sin(v * Math.PI) * 26; line([[sx - q, sy], [sx + q, sy]], 7, '#FFF6D5', 0); line([[sx, sy - q], [sx, sy + q]], 7, '#FFF6D5', 0) }
    gut(790, 1500, 1.02, t, { arms: t > no ? 'fold' : 'point', flip: t <= no, brow: t > no ? .8 : .2, look: t > no ? (t > my ? [0, 0] : [-.9, 0]) : [.9, 0], lid: t > no ? .8 : 0 }); c.restore();
    if (t > my) X.banner('NOT MINE', 540, 420, { u: pr(t, my, my + .35), kind: 'red', size: 130 }) }
}
function traveller(x, y, s, sad, me, t) { at(x, y, s, () => { const col = sad ? PAL.amber : 'rgba(246,239,223,.30)', ink = PAL.night; oval(0, -150, 46, 48, me ? '#6b3f22' : col, 0); R(-56, -96, 112, 128, me ? '#17B3C4' : col, 0, 40); if (me) { for (let k = 0; k < 7; k++) { const a = 3.3 + k * .47; oval(Math.cos(a) * 42, -158 + Math.sin(a) * 42, 18, 18, '#15110f', 0) } } R(66, -44, 46, 76, me ? PAL.coral : col, 0, 10); R(78, -66, 22, 26, 'rgba(0,0,0,0)'); line([[78, -44], [78, -64], [100, -64], [100, -44]], 6, me ? PAL.coral : sad ? PAL.amber : '#5c6275', 0);
  if (sad) { X.faceOn(0, -160, .62, me ? 'shock' : 'sad', t, { ink: me ? '#FFFFFF' : ink }) } else X.faceOn(0, -160, .62, 'happy', t, { ink }) }) }
function s5(t) { // 4 in 10
  const a = T[4], f = wt('40%', 4), bl = wt('all', 4), you = wt('Just', 4); X.board(W, H, 'dark', t); hdr(t, 'dark', "YOU'RE NOT ALONE", 'DR T. PASRICHA / WHYY 2026');
  head(t < you ? ['ABOUT *4 IN 10*', 'TRAVELLERS'] : ['ONE OF THEM?', '*YOU.*'], t, t < you ? a + .1 : you, 'dark', 118, 390);
  const zi = outCubic(pr(t, you, you + .5)); const zz = 1 + (t - a) * .008; c.save(); c.translate(540, 1000); c.scale(zz, zz); c.translate(-540 - 10 * zi, -1000);
  for (let i = 0; i < 10; i++) { const row = Math.floor(i / 5), x = 140 + (i % 5) * 196, y = 860 + row * 300, u = outBack(pr(t, a + .15 + i * .05, a + .45 + i * .05)); if (u <= 0) continue; const hit = [1, 3, 5, 7].includes(i), ht = f + [1, 3, 5, 7].indexOf(i) * .16, sad = hit && t > ht, me = i === 7 && t > you; traveller(x, y + (sad ? Math.sin(t * (t > bl ? 11 : 7) + i) * (t > bl ? 9 : 5) : 0), u * (sad ? 1 + .12 * Math.sin(pr(t, ht, ht + .3) * Math.PI) : 1) * (me ? 1 + zi * .28 : 1), sad, me, t) } c.restore();
  if (t < you) X.bigNumber(40, 540, 1370, 'dark', { u: pr(t, f, f + .7), suffix: '%', size: 210 }); else X.label('day 4 and counting', 540, 1370, 'dark', { size: 50, align: 'center', color: PAL.amber, a: pr(t, you + .2, you + .5) });
}
function s6(t) { // but why
  const b = wt('But', 5), w = wt('WHY', 5), z = outCubic(pr(t, w, w + .6)); c.save(); cam(400, lerp(790, 900, z), lerp(2.0, 1.15, z)); bathroom(t);
  kalu({ ...mK(t, 'flat'), eye: t > b ? 1.3 : 1.15, pupil: t > b ? .18 : .26, brow: t > b ? -.8 : -.2, look: t > w ? [0, -.8] : [.6, 0] }, 400, FL + 30, 1, { ...SIT, arms: t > w ? A.up : t > b ? A.head : A.knees, tilt: t > w ? -.06 : 0 }); c.restore();
}
// day curve: 0 = midnight ... 1 = noon. activity 1 = baseline daytime
const CX = u => 120 + u * 840, CY = v => 1180 - v * 190, act = u => .12 + (u > .58 ? 2.75 * Math.exp(-Math.pow((u - .66) / .055, 2)) + .75 * pr(u, .58, .64) : 0) + .0;
function s7(t) { // the clock
  const a = T[6], ck = wt('CLOCK', 6), ni = wt('All', 6), wk = wt('You', 6), bo = wt('BOOM', 6), sqz = wt('squeeze', 6), th = wt('THREE', 6);
  X.board(W, H, 'dark', t); const sky = outCubic(pr(t, wk, wk + .5)); if (sky > 0) { c.save(); c.globalAlpha = sky * .2; const g = c.createLinearGradient(0, 600, 0, H); g.addColorStop(0, 'rgba(245,182,58,0)'); g.addColorStop(1, '#F5B63A'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore() }
  hdr(t, 'dark', 'GUT SCIENCE', 'AM J PHYSIOL GI 2010 (REVIEW)');
  if (t < ni - .06) { head(['YOUR GUT RUNS', 'ON A *CLOCK*'], t, a + .05, 'dark', 122, 400); const u = outBack(pr(t, a + .05, a + .4)); at(540, 1010, u, () => { oval(0, 0, 290, 290, '#1A2036', 10, PAL.cream, .8); for (let i = 0; i < 12; i++) { const n = i * Math.PI / 6; line([[Math.cos(n) * 240, Math.sin(n) * 240], [Math.cos(n) * 268, Math.sin(n) * 268]], 9, PAL.cream, 0) } const h = (t - a) * 2.6; line([[0, 0], [Math.cos(h - 1.57) * 215, Math.sin(h - 1.57) * 215]], 12, PAL.amber, 0); line([[0, 0], [Math.cos(h / 5 - 1) * 225, Math.sin(h / 5 - 1) * 225]], 8, PAL.blueSoft, 0) }); gut(540, 1200, .86, t, { arms: 'flex', mouth: 'smile', brow: .2 }); return }
  head(t < wk ? ['ALL NIGHT:', '*ZZZ...*'] : t < bo ? ['MORNING...'] : ['MORNING: *SQUEEZE!*'], t, t < wk ? ni : t < bo ? wk : bo, 'dark', 118, 390);
  // axis
  line([[CX(0), 1200], [CX(1), 1200]], 6, 'rgba(246,239,223,.5)', 0); [['MIDNIGHT', .06], ['WAKE UP', .6], ['NOON', .97]].forEach(([s, u]) => X.label(s, CX(u), 1244, 'dark', { size: 32, align: 'center', color: s === 'WAKE UP' && t > wk ? PAL.amber : PAL.muteDark }));
  const prog = t < wk ? lerp(0, .56, pr(t, ni - .05, wk)) : t < bo ? lerp(.56, .6, pr(t, wk, bo)) : lerp(.6, 1, outCubic(pr(t, bo, bo + .9)));
  const pts = []; for (let u = 0; u <= prog; u += .006) pts.push([CX(u), CY(act(u)) + (u < .56 ? Math.sin(u * 60 + t * 2) * 3 : 0)]); if (pts.length > 1) line(pts, 13, t > bo ? PAL.amber : PAL.blueSoft, 0);
  if (t < bo) { const gx = CX(.28), z = t < wk; gut(gx + (z ? 0 : 40 * pr(t, wk, bo)), 1150, .84, t, { mood: z ? 'sleep' : '', cap: z, arms: z ? 'hug' : 'hips', rot: z ? Math.sin(t * 1.6) * .05 : 0, eye: 1.15, voice: z ? .0 === 1 ? 1 : 0 : 1 }); if (z) for (let k = 0; k < 3; k++) { const v = (t * .55 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(v * Math.PI); txt('Z', gx + 150 + v * 90, 860 - v * 170, 60 + k * 14, PAL.blueSoft); c.restore() }
    if (!z) { const s = outBack(pr(t, wk, wk + .45)); at(CX(.6), 900, s, () => { oval(0, 0, 70, 70, PAL.amber, 0); for (let k = 0; k < 10; k++) { const n = k * .628 + t * .5; line([[Math.cos(n) * 86, Math.sin(n) * 86], [Math.cos(n) * 110, Math.sin(n) * 110]], 10, PAL.amber, 0) } }) } }
  else { const q = t > sqz ? Math.abs(Math.sin((t - sqz) * 7.5)) * (1 - pr(t, EN[6] - .1, EN[6] + .3)) : Math.sin(pr(t, bo, bo + .3) * Math.PI); gut(300, 1150, .98, t, { arms: 'flex', squeeze: q * 1.5, eye: 1.2, brow: .9 });
    if (t > th) { X.bigNumber(3, 800, 1390, 'dark', { u: pr(t, th, th + .01) ? 1 : 0, size: 1 }); const u = outBack(pr(t, th, th + .3)); at(540, 1390, u, () => txt('~3X STRONGER', 0, 0, 150, PAL.amber, { stroke: PAL.night })) } }
}
function offence(i, t, t0, text, draw) { const u = outCubic(pr(t, t0, t0 + .35)); if (u <= 0) return; const y = 760 + i * 250; c.save(); c.globalAlpha = u; c.translate((1 - u) * 160, 0); at(560, y, 1, draw); X.label(text, 660, y, 'cream', { size: 54, font: FONT.head, weight: 400 }); c.restore(); const k = pr(t, t0 + .25, t0 + .5); if (k > 0) { line([[500, y - 70], [lerp(500, 620, k), lerp(y - 70, y + 70, k)]], 14, PAL.coral, 0); if (k > .5) line([[620, y - 70], [lerp(620, 500, (k - .5) * 2), lerp(y - 70, y + 70, (k - .5) * 2)]], 14, PAL.coral, 0) } }
function s8(t) { // crimes
  const a = T[7], n = wt('New', 7), up = wt('up', 7), no = wt('and', 7); X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .26); hdr(t, 'cream', 'THE CRIME SCENE'); head(['THEN *YOU* DID THIS'], t, a + .05, 'cream', 118, 400);
  gut(190, 1400, 1.0, t, { arms: 'point', brow: 1, look: t < n ? [0, 0] : [.9, .1 + (t > no ? .5 : 0)], hop: t < a + .3 ? Math.sin(pr(t, a, a + .3) * Math.PI) * 30 : 0 });
  offence(0, t, n, 'NEW TIME ZONE', () => { oval(0, 0, 66, 66, '#8ED8F0', 7, INK, .6); shape([[-40, -20], [-10, -44], [16, -16], [-12, 14]], '#2FA37A', 0); shape([[10, 10], [44, 4], [30, 44]], '#2FA37A', 0) });
  offence(1, t, up, 'UP AT NOON', () => { oval(0, 6, 58, 58, '#FFFBF1', 8, INK, .6); line([[0, 6], [0, -32]], 9, INK, 0); line([[0, 6], [1, -20]], 13, INK, 0); oval(-38, -52, 20, 14, PAL.coral, 6, INK, .4, -.6); oval(38, -52, 20, 14, PAL.coral, 6, INK, .4, .6) });
  offence(2, t, no, 'NO BREAKFAST', () => { oval(0, 10, 78, 44, '#FFFFFF', 7, INK, .6); oval(0, 6, 44, 24, '#F1EBDD', 4, INK, .4) });
}
function s9(t) { // it's called a vacation
  const a = T[8], it = wt("It's", 8), v = wt('VACATION', 8); c.save(); cam(400, 830, t < it ? 1.9 : t < v ? 2.2 : 1.55); bathroom(t);
  kalu({ ...mK(t, 'frown'), eye: t > v ? 1.25 : t > it ? .8 : 1.1, pupil: t > v ? .2 : .34, brow: 1, look: [.8, .05] }, 400, FL + 30, 1, { ...SIT, arms: t > v ? A.up : t < it ? A.shrug : A.knees, hop: t > v ? Math.sin(pr(t, v, v + .35) * Math.PI) * 34 : 0 }); c.restore();
  if (t > v) { scrim(.6, 620); X.poster('VACATION!', 540, 420, { u: pr(t, v, v + .45), size: 200 }) }
}
function s10(t) { // scared
  const a = T[9], sc = wt("I'm", 9), sb = wt('Strange', 9), ts = wt('Travel', 9), ju = wt('I', 9), fr = wt('freeze', 9);
  const fz = outCubic(pr(t, fr - .1, fr + .3)), dk = outCubic(pr(t, sb - .1, sb + .4));
  if (t < sb - .05) { c.save(); cam(850, 900, t < sc ? 1.55 : 1.75 + (t - sc) * .04); bathroom(t, { noTap: true }); gut(850, 1046, .98, t, { arms: t < sc ? 'fold' : 'hug', brow: t < sc ? .8 : -1, look: t < sc ? [-.9, 0] : [0, .2], eye: t < sc ? 1 : 1.25, mouth: 'wobble', pupil: t < sc ? 13 : 9 }); c.restore(); return }
  c.save(); cam(560, 1060, 1.06 + (t - sb) * .03); bathroom(t, { noToilet: true, noTap: true }); c.save(); c.globalAlpha = .62 * dk; c.fillStyle = '#071A24'; c.fillRect(-900, -900, 2900, 3600); c.restore();
  toilet(720, FL + 20, 1.62, { open: true, col: '#DDE6EA', trim: '#7E8B93' }); // looming toilet with eyes
  for (const q of [-1, 1]) { oval(720 + q * 64, 915, 36, 28, '#FFFFFF', 7, INK, .6); oval(720 + q * 64 - 12, 924, 11, 13, INK, 0); line([[720 + q * 64 - 42, 874 + q * 15], [720 + q * 64 + 42, 874 - q * 15]], 12, INK, 0) }
  const sh = t < fr ? Math.sin(t * 34) * 3 : 0; gut(270 + sh, FL + 120, .92, t, { arms: 'hug', brow: -1, eye: 1.3, pupil: 8, look: t > ju ? [0, .3] : [1, -.6], mouth: 'wobble', col: fz > .5 ? '#A9DDF2' : '#F08A9B', noblink: true, frost: fz });
  if (fz > 0) { c.save(); c.globalAlpha = .42 * fz; R(110, FL + 120 - 330, 320, 350, '#CFF2FF', 0, 26); c.globalAlpha = fz; c.lineWidth = 8; c.strokeStyle = '#FFFFFF'; c.beginPath(); c.roundRect(110, FL - 210, 320, 350, 26); c.stroke(); line([[140, FL - 170], [190, FL - 100]], 10, '#FFFFFF', 0); c.restore() } c.restore();
  scrim(.75, 620); hdr(t, 'dark', 'STRESS MODE', 'CLEVELAND CLINIC / WHYY'); if (t < ts) head(['*STRANGE* BATHROOM'], t, sb, 'dark', 120, 400); else if (t < fr - .1) head(['+ TRAVEL *STRESS*'], t, ts, 'dark', 120, 400); else head(['*FROZEN.*'], t, fr - .1, 'dark', 170, 410);
}
function s11(t) { // what do you want
  const w = wt('What', 10), g = wt('WANT', 10); c.save(); cam(lerp(620, 560, pr(t, w, g)), 930, 1.14 + (t - T[10]) * .035 + (t > g ? .18 * outCubic(pr(t, g, g + .2)) : 0)); bathroom(t, { noTap: true });
  kalu({ ...mK(t, 'flat'), eye: t > g ? 1.25 : 1, pupil: t > g ? .2 : .34, brow: t > g ? .9 : -.5, look: [1, .1] }, 400, FL + 30, 1, { ...SIT, arms: t > g ? A.up : t > w ? A.shrug : A.knees, lean: t > w ? .12 : 0, hop: t > g ? Math.sin(pr(t, g, g + .3) * Math.PI) * 24 : 0 });
  gut(850, 1046, .98, t, { voice: 0, arms: t > g ? 'fold' : 'hug', brow: t > g ? .5 : -.6, look: t > g ? [0, -.1] : [-.9, 0], mouth: t > g ? 'smile' : 'wobble', lid: t > g ? .6 : 0 }); c.restore();
}
const ICON = {
  water: t => { shape([[-74, -110], [74, -110], [56, 110], [-56, 110]], 'rgba(255,255,255,.75)', 9, INK, .6); shape([[-66, -46 + Math.sin(t * 5) * 5], [66, -46 - Math.sin(t * 5) * 5], [52, 100], [-52, 100]], '#5BB9E6', 0); oval(-14, 30, 10, 10, 'rgba(255,255,255,.7)', 0); oval(20, -4, 7, 7, 'rgba(255,255,255,.7)', 0) },
  veg: t => { shape([[-24, 20], [24, 20], [32, 112], [-32, 112]], '#A8CF7A', 9, INK, .6); for (const [x, y, r] of [[-62, 0, 48], [62, 0, 48], [-32, -56, 52], [34, -56, 52], [0, -10, 54]]) oval(x, y, r, r * .92, '#3E9B55', 8, INK, 1.2); X.faceOn(0, -12, .7, 'proud', t) },
  coffee: t => { R(-80, -50, 150, 150, '#FFFBF1', 9, 22); oval(86, 20, 32, 40, 'rgba(0,0,0,0)', 11, INK, .5); oval(-5, -48, 72, 17, '#6B3F22', 8, INK, .5); for (let k = 0; k < 3; k++) { const y = -80 - ((t * 50 + k * 22) % 60); c.save(); c.globalAlpha = .8 * (1 - (-80 - y) / 60); line([[-44 + k * 40, y], [-32 + k * 40, y - 22], [-44 + k * 40, y - 44]], 8, '#8d8577', 0); c.restore() } },
  door: (t, o) => { R(-82, -120, 164, 236, '#8A5A33', 9, 8); if (o > 0) { R(-70, -108, 140, 216, '#FFE9A8', 0, 4); shape([[-70, -108], [lerp(70, -20, o), -108 - 14 * o], [lerp(70, -20, o), 108 + 20 * o], [-70, 108]], '#B97745', 7, INK, .3); oval(lerp(50, -34, o), 6, 8, 8, PAL.amber, 0) } else { R(-70, -108, 140, 216, '#B97745', 7, 4); oval(48, 6, 10, 10, PAL.amber, 5, INK, .3) } }
};
function s12(t) { // demands
  const wa = wt('Water', 11), ve = wt('A', 11), co = wt('Morning', 11), kn = wt('and', 11), op = wt('OPEN', 11); X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .34); hdr(t, 'cream', "THE GUT'S DEMANDS", 'CLEVELAND CLINIC / WHYY');
  head(t < op ? ['GIVE ME *THIS*'] : ["DON'T *HOLD IT IN*"], t, t < op ? T[11] + .02 : op, 'cream', 122, 400);
  const items = [['water', wa, 'WATER'], ['veg', ve, 'A REAL VEGETABLE'], ['coffee', co, 'MORNING COFFEE'], ['door', kn, 'ANSWER THE KNOCK']];
  items.forEach(([k, t0, lab], i) => { const u = outBack(pr(t, t0, t0 + .32)); if (u <= 0) return; const act = i === 3 || t < (items[i + 1] || [0, 99])[1], x = 300 + (i % 2) * 480, y = 720 + Math.floor(i / 2) * 400, knock = k === 'door' && t < op ? Math.sin(t * 38) * 5 * (Math.sin(t * 9) > 0 ? 1 : 0) : 0; c.save(); c.globalAlpha = act ? 1 : .75; at(x + knock, y, u * (act ? 1.16 : 1), () => ICON[k](t, k === 'door' ? outCubic(pr(t, op, op + .3)) : 0)); X.label(lab, x, y + 172, 'cream', { size: 38, align: 'center', color: act ? PAL.blue : PAL.ink }); c.restore() });
  X.label('Days without going + pain or vomiting? See a doctor.', 540, 1392, 'cream', { size: 37, align: 'center', weight: 800, color: PAL.mute, a: pr(t, co, co + .4) });
}
// ---------- world 2: home hallway ----------
function home(t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, FL); g.addColorStop(0, '#E9A77C'); g.addColorStop(1, '#F3C79B'); c.fillStyle = g; c.fillRect(-900, -900, 3200, FL + 900); R(-900, 1080, 3200, FL - 1080, '#C9714E'); R(-900, 1068, 3200, 16, '#FBF1DF', 4); R(-900, FL, 3200, 1200, '#A8693C'); for (let j = 0; j < 6; j++) line([[-900, FL + 60 + j * 120], [2300, FL + 60 + j * 120]], 5, 'rgba(0,0,0,.16)', 0); line([[-900, FL], [2300, FL]], 8, INK, 0);
  // front door open to the evening (left)
  R(-60, 640, 380, FL - 640, '#5B3A78', 9); const s = c.createLinearGradient(0, 640, 0, FL); s.addColorStop(0, '#4A3A86'); s.addColorStop(1, '#E98B6A'); R(-38, 662, 336, FL - 662, s); for (let i = 0; i < 6; i++) oval(10 + i * 52, 720 + (i * 53) % 130, 4, 4, '#FFF6D5', 0); R(-38, 1250, 120, 250, '#3B2F63'); R(110, 1180, 100, 320, '#463874'); for (let i = 0; i < 4; i++) R(128 + (i % 2) * 40, 1210 + Math.floor(i / 2) * 60, 20, 28, '#FFD98A'); shape([[-38, 662], [-210, 620], [-210, FL + 60], [-38, FL]], '#8A5A33', 8, INK, .4);
  // photo frames, hook, plant, shoe rack
  R(420, 720, 150, 180, '#FBF1DF', 8, 6); X.faceOn(495, 800, .9, 'happy', 1); R(600, 780, 110, 130, '#FBF1DF', 8, 6); oval(655, 845, 30, 30, '#2FA37A', 0); 
  shape([[490, FL], [470, 1390], [610, 1390], [590, FL]], '#334FB4', 8, INK, .6); for (let k = 0; k < 6; k++) { const a = -2.7 + k * .42 + Math.sin(t * 1.2 + k) * .03; shape([[532, 1392], [540 + Math.cos(a) * 130 - 12, 1392 + Math.sin(a) * 150], [540 + Math.cos(a) * 150, 1392 + Math.sin(a) * 190], [552, 1392]], '#3E9B55', 6, INK, .8) }
  // bathroom (right): x 900..1260
  const open = o.open == null ? 1 : o.open; R(880, 640, 400, FL - 640, '#FBF1DF', 9); R(905, 665, 350, FL - 665, '#BFE3EE'); 
  if (open > .02) { c.save(); c.beginPath(); c.rect(905, 665, 350, FL - 665); c.clip(); if (o.glow) { c.save(); c.globalAlpha = o.glow; for (let k = 0; k < 12; k++) { const a = k * .5236 + t * .12; shape([[1080, 1260], [1080 + Math.cos(a) * 700, 1260 + Math.sin(a) * 700], [1080 + Math.cos(a + .24) * 700, 1260 + Math.sin(a + .24) * 700]], '#FFF1B5', 0) } c.restore() } c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.7)'; for (let x = 905; x < 1260; x += 70) { c.beginPath(); c.moveTo(x, 665); c.lineTo(x, FL); c.stroke() } toilet(1080, FL - 8, .98, { open: true, trim: '#9AA3B5' }); c.restore(); }
  if (o.inside) { c.save(); c.beginPath(); c.rect(905, 300, 350, FL + 80 - 300); c.clip(); o.inside(); c.restore() }
  if (open < 1) { const wv = 350 * (1 - open); shape([[905, 665], [905 + wv, 665 - open * 24], [905 + wv, FL + open * 30], [905, FL]], '#E8E0CF', 8, INK, .2); if (open < .05) { oval(1222, 1110, 15, 15, '#D9A033', 6, INK, .3) } }
}
function s13(t) { // home
  const a = T[12], h = wt('Home', 12), ho = wt('ho', 12); c.save(); cam(lerp(360, 340, pr(t, a, h)), lerp(1000, 920, outCubic(pr(t, h - .1, h + .5))), lerp(1.18, 1.6, outCubic(pr(t, h - .1, h + .5))) + (t - a) * .015); home(t);
  const inn = outCubic(pr(t, a - .4, a + .25)); kalu({ ...mK(t, 'smile', t < h), eyes: t > h - .6 && t < ho ? 'closed' : undefined, brow: t > ho ? -.6 : -.1, eye: t > ho ? 1.3 : 1, pupil: t > ho ? .18 : .34 }, lerp(120, 350, inn), FL + 40, 1, { arms: t < h - .6 ? A.up : A.down, hop: t < a + .4 ? Math.abs(Math.sin((t - a) * 9)) * 18 : 0, tilt: t > h && t < ho ? .08 : 0 }); suitcase(lerp(-60, 190, inn), FL + 70, 1.02); c.restore();
  const u = pr(t, a - .1, a + .25); c.save(); c.globalAlpha = u; txt('DAY 8. HOME.', 540, 380, 150, PAL.cream, { stroke: INK, sw: 24 }); c.restore();
}
function s14(t) { // payoff
  const a = T[13], our = wt('OUR', 13), yes = wt('Oh', 13), run = wt('RUN', 13), end = EN[13], slam = end + .78;
  if (t < our - .05) { c.save(); cam(250, 1080, 1.7 + (t - a) * .04); home(t); kalu({ mouth: 'flat', eye: 1.2, pupil: .22, brow: -.5, look: [-.9, .5] }, 350, FL + 40, 1, { arms: A.belly }); suitcase(190, FL + 70, 1.02); gut(190, FL + 70 - 246, .62, t, { arms: 'point', look: [.9, 0], eye: 1.2, brow: -.3 }); c.restore(); return }
  if (t < yes - .05) { const u = t - our; c.save(); cam(1080, 1080, 1.35 + u * .07); home(t, { glow: .85 }); c.restore(); X.poster('OUR TOILET', 540, 430, { u: pr(t, our, our + .4), size: 190 }); return }
  // run: Kalu dashes right, gut riding on his head
  const r = sm(pr(t, run - .12, slam - .24)), x = lerp(350, 1080, r), op = 1 - pr(t, slam - .16, slam), sh = t > slam && t < slam + .25 ? Math.sin((t - slam) * 60) * 4 * (1 - pr(t, slam, slam + .25)) : 0;
  const tip = outCubic(pr(t, run + .1, run + .5)), w = t > run - .12 ? walk(t * 21, 1) : { legs: undefined, arms: A.up, hop: 0 }, sc = lerp(1, .88, r);
  const runner = () => { kalu({ mouth: 'scream', open: 1, eye: 1.3, pupil: .18, brow: -.6, look: [1, 0] }, x, FL + lerp(40, 10, r), sc, { ...w, lean: t > run ? .2 : 0 }); gut(x + (t > run ? 34 : 0), FL + lerp(40, 10, r) - 742 * sc - (w.hop || 0), .56, t, { arms: 'up', eye: 1.25, brow: .8, look: [.9, 0] }) };
  c.save(); cam(lerp(560, 860, sm(pr(t, run - .1, slam + .25))) + sh, lerp(1060, 1090, r), lerp(1.08, 1.2, pr(t, slam, slam + 1))); home(t, { open: op, glow: .8, inside: r > .93 && t < slam ? runner : null });
  suitcase(190, FL + 70, 1.02, -tip * 1.45); if (r <= .93) runner();
  if (t > run && t < slam) for (let i = 0; i < 4; i++) { const v = (t * 2.2 + i / 4) % 1; c.save(); c.globalAlpha = (1 - v) * .5; oval(x - 120 - v * 120 - i * 24, FL + 20 - v * 40, 22 + v * 26, 16 + v * 18, '#FBF1DF', 0); c.restore() }
  if (t > slam + .12) { const u = pr(t, slam + .12, slam + .5); at(1080, 930, outBack(u), () => { c.rotate(Math.sin((t - slam) * 9) * .12 * Math.exp(-(t - slam) * 2)); line([[-80, -50], [0, -110], [80, -50]], 6, INK, 0); R(-140, -52, 280, 108, PAL.coral, 8, 14); txt('OCCUPIED', 0, 4, 62, PAL.cream) }) }
  c.restore();
}
// ---------- captions ----------
const KEYS = /^(FOUR|POOP|WORKING|TALKING|GUT|MY|40%|WHY|CLOCK|BOOM|THREE|NOON|VACATION|SCARED|freeze|WANT|vegetable|OPEN|OUR|RUN)[.,!?…]*$/;
let G = null;
function groups() { if (G) return G; G = []; let cur = []; const fl = () => { if (cur.length) { G.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, line: cur[0].line }); cur = [] } };
  WORDS.forEach(w => { if (cur.length && (cur[0].line !== w.line || (cur[0].p !== w.p && cur.length > 1) )) fl(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 16) fl() }); fl();
  for (let i = 0; i < G.length; i++) { const n = G[i + 1]; G[i].e = n && n.line === G[i].line ? Math.min(n.s, G[i].e + .6) : Math.min(G[i].e + .4, n ? ST[n.line] : 99) } return G }
const SC = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14], ST = T.map((x, i) => i ? x - (i === 1 ? .28 : i === 12 ? .42 : .07) : 0), SLIDE = new Set([4, 6, 11, 12]);
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  const tr = pr(t, ST[i], ST[i] + .24);
  if (SLIDE.has(i) && tr < 1) { c.save(); c.translate(-W * outCubic(tr), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i - 1](t); c.restore(); c.save(); c.translate(W * (1 - outCubic(tr)), 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SC[i](t); c.restore() } else SC[i](t);
  X.caption(groups(), t, KEYS, W, 1600); c.restore();
}
export const cues = [];
