// 2026-12-04 Kalu reel "Paanch sau": Kalu plays dead to recover Rs 500; Battery plays dead back; a dead man's thumb still unlocks.
// Rigged engine, moving camera (push-ins, dutch angles, close-ups, thumb insert), library SFX only (asm.py).
// Looks: Kalu quiff-cobalt-kurta [11], Battery part-cream-kurta [11]. World: dim mauve front room set up for a "mourning".
import { bind as bindT, captions, groupWords, label } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, face as drawFace, dot, text, drop } from './engine.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
const WORDS = await (await fetch('/data/words.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
const { sit: SIT, flop: FLOP, thumb: THUMB, press: PRESS, paid: PAID, arre: ARRE } = META;
let c, groups = [];
export function init(cx) { c = cx; bind(c); bindT(c); groups = groupWords(WORDS) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .02 && t <= l.e + .02);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const wt = (w, ln, d) => { const q = WORDS.find(x => x.line === ln && x.w.toLowerCase().replace(/[^a-z]/g, '').startsWith(w)); return q ? q.s : d };
const mouth = (k, t, idle) => talking(k, t) ? { mouth: 'open', open: .15 + .85 * env(k, t) } : idle;
const KAL = { ...KALU_LOOKS[11], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[11], neck: 58 };
const fc = (P, o) => ({ hair: P.hair, hairFill: P.hairFill, eye: 1, pupil: .34, ...o });
const K = (x, y, z, r = 0) => ({ x, y, z, r });
const mix = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), r: lerp(a.r, b.r, u) });
const move = (t, a, b, A, B) => mix(A, B, sm(pr(t, a, b)));
function withCam(k, depth, fn) { c.save(); c.translate(W / 2, H / 2); c.rotate(k.r * depth); const z = 1 + (k.z - 1) * depth; c.scale(z, z); c.translate(-(540 + (k.x - 540) * depth), -(960 + (k.y - 960) * depth)); fn(); c.restore() }
const fill = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h) };
function marigold(x, y, r, i = 0) { oval(x, y, r, r, i % 3 === 2 ? '#F7C531' : '#F2891E', 3.5, '#8a4308', 2) }
function garland(p0, p1, sag, n, r) { for (let i = 0; i <= n; i++) { const u = i / n; marigold(lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + Math.sin(u * Math.PI) * sag, r, i) } }
// ---------------- room ----------------
function wall(t) {
  const g = c.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#5E4668'); g.addColorStop(1, '#8A6579'); fill(g, -900, -900, 2900, 2420);
  for (let x = -900; x < 2000; x += 120) fill('rgba(255,255,255,.035)', x, -900, 46, 2420);
  // window with dusk
  rect(730, 400, 300, 360, '#F0A860', 11, INK, 1); fill('#7C5C8E', 741, 411, 278, 130); oval(880, 640, 52, 52, '#FFE2A0', 0); line([[880, 400], [880, 760]], 9, INK, 0); line([[730, 580], [1030, 580]], 9, INK, 0);
  const sw = Math.sin(t * 1.3) * 8; shape([[700, 380], [790, 380], [770 + sw, 560], [790 + sw, 800], [700, 810]], '#2E7D75', 8, INK, 1.4); shape([[970, 380], [1060, 380], [1060, 810], [972 - sw, 800], [990 - sw, 560]], '#2E7D75', 8, INK, 1.4);
  // wall lamp glow
  const lg = c.createRadialGradient(40, 700, 20, 40, 700, 420); lg.addColorStop(0, 'rgba(255,205,120,.5)'); lg.addColorStop(1, 'rgba(255,205,120,0)'); fill(lg, -400, 280, 880, 840);
}
function portrait(t) {
  const x = 330, y = 640;
  rect(x - 135, y - 170, 270, 330, '#C99A3E', 11, INK, 1); rect(x - 108, y - 143, 216, 276, '#BFD8E6', 7, INK, .8);
  c.save(); c.beginPath(); c.rect(x - 106, y - 141, 212, 272); c.clip(); shape([[x - 90, y + 135], [x - 60, y + 70], [x + 60, y + 70], [x + 90, y + 135]], KAL.body, 6, INK, 1);
  c.translate(x, y - 5); drawFace({ ...fc(KAL, { mouth: 'grin', brow: -.2 }), r: 68, skin: KAL.skin, lw: 6, hairStill: true }); c.restore();
  garland([x - 138, y - 165], [x + 138, y - 165], 360, 24, 17);
}
function diyaTable(t) {
  rect(40, 1010, 210, 34, '#6B4326', 8, INK, .8); line([[70, 1044], [60, 1520]], 16, '#4d2f1a', 0); line([[220, 1044], [232, 1520]], 16, '#4d2f1a', 0);
  oval(145, 990, 46, 20, '#B9772F', 6, INK, .8);
  for (const [dx, h] of [[-24, 120], [0, 145], [24, 112]]) { const x = 145 + dx; line([[145 + dx * .3, 984], [x, 984 - h]], 5, '#3b2a1c', 0); dot(x, 984 - h, 6, '#FF8A3C'); const p = []; for (let i = 0; i < 14; i++) p.push([x + Math.sin(i * .75 - t * 3 + dx) * (4 + i * 2.4), 978 - h - i * 20]); c.save(); c.globalAlpha = .45; line(p, 5, '#EDE6F2', 1); c.restore() }
}
function floor() { fill('#A9744F', -900, 1500, 2900, 1300); line([[-900, 1500], [2000, 1500]], 8, INK, 0); c.strokeStyle = 'rgba(60,30,10,.3)'; c.lineWidth = 5; for (let y = 1580; y < 2500; y += 105) { c.beginPath(); c.moveTo(-900, y); c.lineTo(2000, y); c.stroke() } }
function platform() {
  shape([[30, 1352], [1050, 1352], [1072, 1615], [850, 1590], [610, 1625], [360, 1592], [10, 1618]], '#DCD6CC', 9, INK, 1.4);
  for (const x of [170, 420, 690, 900]) line([[x, 1385], [x - 14, 1565]], 5, '#ABA398', 1.4);
  shape([[20, 1340], [1060, 1340], [1052, 1382], [28, 1382]], '#F6F2EA', 8, INK, 1);
  for (let i = 0; i < 34; i++) { const x = 60 + rnd(i) * 960, y = 1420 + rnd(i + 40) * 140; oval(x, y, 11, 7, i % 3 ? '#F2891E' : '#D93B4B', 2.5, '#8a4308', 1, rnd(i) * 3) }
}
function pillow() { shape([[70, 1338], [95, 1290], [330, 1296], [392, 1340], [330, 1365], [100, 1362]], '#E9C6CF', 8, INK, 1.2) }
// ---------------- Kalu: lies on the platform and sits up around his hip ----------------
const KP = { x: 575, y: 1275 };
const kHeadDist = KAL.torso - 18 + KAL.neck + KAL.r * .72;
function qrCard(x, y, s = 1, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-100, -128, 200, 256, '#FFFFFF', 8, INK, .6);
  c.fillStyle = '#111'; const n = 11, q = 13.6, o = -n * q / 2;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const corner = (i < 4 && j < 4) || (i > 6 && j < 4) || (i < 4 && j > 6); if (!corner && rnd(i * 13 + j * 7 + 3) > .5) c.fillRect(o + i * q, o + j * q - 22, q, q) }
  for (const [i, j] of [[0, 0], [7, 0], [0, 7]]) { const X = o + i * q, Y = o + j * q - 22; c.fillRect(X, Y, q * 4, q * 4); c.fillStyle = '#fff'; c.fillRect(X + 9, Y + 9, q * 4 - 18, q * 4 - 18); c.fillStyle = '#111'; c.fillRect(X + 18, Y + 18, q * 4 - 36, q * 4 - 36) }
  text('₹500', 0, 92, 52, '#111', { w: 900 }); c.restore();
}
function kalu(t, up, face, arms, o = {}) {
  const ang = lerp(-Math.PI / 2, 0, up);
  c.save(); c.translate(KP.x, KP.y); c.rotate(ang);
  const m = { ...KAL, legH: 2, x: 0, y: 2, legs: [[0, 0, 0, 0], [0, 0, 0, 0]], shoe: '#F6F2EA', arms, tilt: o.tilt || 0, face: fc(KAL, { ...face, ...mouth('k', t, {}) }) };
  man(m);
  // kurta placket + garland round the neck
  const sh = -2 - KAL.torso + 18 + 2; line([[0, sh + 8], [0, sh + 120]], 5, '#F5D06A', .6);
  garland([-62, sh + 6], [62, sh + 6], 118, 12, 14);
  // cotton in the nose while "dead"
  if (o.cotton) { const hy = sh - KAL.neck - KAL.r * .72 + 2; for (const dx of [-11, 17]) oval(dx, hy + KAL.r * .27, 11, 13, '#FFFFFF', 3.5, '#777', 1.6) }
  c.restore();
}
// world position of Kalu's hand when sitting (up = 1)
const kHand = (a) => [KP.x + a[2], KP.y - KAL.torso + 18 + 6 + a[3]];
function sheet(t) {
  shape([[548, 1244], [640, 1218], [790, 1232], [905, 1224], [945, 1172], [985, 1180], [1002, 1262], [1008, 1352], [540, 1356]], '#F6F2EA', 8, INK, 1.4);
  line([[610, 1262], [760, 1285], [930, 1262]], 4, '#C5BDB0', 1); line([[640, 1315], [880, 1325]], 4, '#C5BDB0', 1);
}
// ---------------- Battery ----------------
function battery(t, mode) {
  const sob = Math.sin(t * 13) * 7, tk = talking('b', t);
  let o = { ...BAT, x: 866, y: 1585, lean: -.1 }, arms, face = { specs: true }, hop = 0;
  if (mode === 'wail') { arms = [[-120, -20, -150, -150 - sob], [100, 0, 90, -170 + sob]]; face = { specs: true, eyes: 'closed', brow: -.95, ...mouth('b', t, { mouth: 'wobble' }) }; if (tk) { face.mouth = 'scream' }; hop = Math.abs(sob) }
  else if (mode === 'vow') { arms = [[-80, 100, -190, 150], [40, 90, -34, 66 + sob * .4]]; face = { specs: true, brow: -.9, eye: .95, look: [-.8, .5], ...mouth('b', t, { mouth: 'smile' }) }; o.lean = -.14 }
  else if (mode === 'shock') { arms = [[-100, 30, -170, -60], [100, 30, 170, -60]]; face = { specs: true, brow: -1, eye: 1.3, pupil: .18, look: [-.9, 0], ...mouth('b', t, { mouth: 'scream', open: .9 }) }; o.lean = .08; hop = Math.sin(pr(t, SIT + .15, SIT + .65) * Math.PI) * 70 }
  else if (mode === 'chest') { const sh = Math.sin(t * 24) * 5; arms = [[-90, 80, -20 + sh, 32], [80, 100, 8 - sh, 62]]; face = { specs: true, brow: -.9, eye: .95, look: [.2, -.8], ...mouth('b', t, { mouth: 'wobble' }) }; o.lean = .05 + Math.sin(t * 5) * .05 }
  man({ ...o, hop, arms, face: fc(BAT, face) });
  if (mode === 'wail') for (let i = 0; i < 6; i++) { const ph = (t * 1.7 + i / 6) % 1, side = i % 2 ? 1 : -1; drop(o.x - 28 + side * (55 + ph * 95), 975 + ph * ph * 230 - hop, 1.15) }
}
// falling / lying Battery, drawn in front of the platform
function batteryDown(t, u, face) {
  const x = lerp(862, 480, u), y = lerp(1295, 1555, u * u), a = (Math.PI / 2) * u * u;
  c.save(); c.translate(x, y); c.rotate(a);
  const legH = BAT.legH;
  man({ ...BAT, x: 0, y: legH, arms: [[-60, 110, -30, 70], [90, 110, lerp(10, 200, u), lerp(100, 40, u)]], face: fc(BAT, { specs: true, ...face }) });
  c.restore();
}
function scene(t, k, s) {
  withCam(k, .85, () => { wall(t); portrait(t) });
  withCam(k, 1, () => {
    floor(); diyaTable(t);
    if (!s.down && s.b !== 'none') battery(t, s.b);
    if (s.down && s.down < .5) batteryDown(t, s.down, s.bf);
    platform(); pillow();
    kalu(t, s.up, s.kf, s.arms || [[-50, 90, -40, 190], [60, 90, 70, 190]], s.ko || {});
    sheet(t);
    if (s.card) { const [hx, hy] = kHand(s.arms[0]); const p = back(pr(t, s.card, s.card + .25)); if (p > 0) { qrCard(hx - 5, hy - 135, p, -.07 + Math.sin(t * 5) * .025); dot(hx, hy, 20) } }
    if (s.phone) { const [px, py] = kHand(s.arms[0]); rect(px - 38, py - 112, 76, 134, '#1B1E2E', 7, INK, .6); fill('#E4E9F8', px - 26, py - 98, 52, 102); c.save(); c.translate(px, py - 50); c.scale(.22, .22); fingerprint(0, -8, '#334FB4'); c.restore(); dot(px, py + 8, 20) }
    if (s.down >= .5) { batteryDown(t, s.down, s.bf) }
    if (s.down === 1) { for (let i = 0; i < 3; i++) { const ph = (t * .55 + i / 3) % 1; c.save(); c.globalAlpha = .8 * (1 - ph); marigold(760 + i * 70, 1500 - ph * 150, 9, i); c.restore() } }
  });
}
const deadFace = { eyes: 'closed', mouth: 'flat' };
// thumb insert: a limp hand, a phone with a fingerprint pad
function fingerprint(x, y, col) { c.save(); c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 1; i <= 5; i++) { c.beginPath(); c.ellipse(x, y + i * 3, i * 18, i * 23, 0, Math.PI * (.82 + .05 * (i % 2)), Math.PI * (2.2 - .04 * i)); c.stroke() } c.restore() }
function insert(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3D2C49'); g.addColorStop(1, '#6A4B63'); fill(g, 0, 0, W, H);
  const z = 1 + .12 * sm(pr(t, THUMB, ARRE)), hit = t >= PRESS ? Math.sin(pr(t, PRESS, PRESS + .18) * Math.PI) : 0, paid = t >= PAID;
  c.save(); c.translate(540, 990 + hit * 8); c.rotate(-.05 + .025 * pr(t, THUMB, ARRE)); c.scale(z, z); c.translate(-540, -960);
  // Kalu's hand holding the phone from the left
  line([[-250, 1560], [130, 1330], [270, 1300]], 150, INK, 0); line([[-250, 1560], [130, 1330], [270, 1300]], 128, KAL.skin, 0);
  rect(230, 520, 520, 920, '#1B1E2E', 13, INK, 1); rect(258, 556, 464, 848, paid ? '#2FA37A' : '#F6F2EA', 5, INK, .4);
  if (!paid) { text('Send ₹500', 490, 660, 76, '#1B1E2E', { w: 900 }); text('to: Kalu', 490, 745, 52, '#5a5f73'); oval(490, 1090, 150, 165, '#E4E9F8', 7, '#334FB4', 1); fingerprint(490, 1075, '#334FB4') }
  else { const p = back(pr(t, PAID, PAID + .25)); c.save(); c.translate(490, 860); c.scale(p, p); oval(0, 0, 140, 140, '#FFFFFF', 9, INK, 1); line([[-72, 4], [-20, 60], [80, -52]], 30, '#2FA37A', 0); c.restore(); text('₹500', 490, 1110, 130, '#FFFFFF', { w: 900 }); text('PAID', 490, 1240, 76, '#FFFFFF', { w: 900 }) }
  for (const y of [760, 880, 1000]) { oval(232, y + 330, 54, 36, KAL.skin, 8, INK, 1) }
  // Battery's limp hand lowers its thumb onto the pad
  const u = sm(pr(t, THUMB, PRESS)), away = sm(pr(t, PAID + .02, PAID + .3));
  const tx = lerp(980, 520, u) + away * 260, ty = lerp(1640, 1100, u) + away * 190;
  const arm = [[1450, ty + 520], [tx + 330, ty + 215], [tx + 190, ty + 130]];
  line(arm, 190, INK, 0); line(arm, 168, BAT.skin, 0); line([[1450, ty + 520], [tx + 400, ty + 262]], 215, INK, 0); line([[1450, ty + 520], [tx + 402, ty + 263]], 192, BAT.body, 0);
  oval(tx + 215, ty + 150, 150, 125, BAT.skin, 10, INK, 1.4, .5);
  for (let i = 0; i < 3; i++) oval(tx + 235 + i * 12, ty + 215 + i * 62, 105, 36, BAT.skin, 9, INK, 1.2, .28);
  line([[tx + 190, ty + 120], [tx + 20, ty + 10]], 112, INK, 0); line([[tx + 190, ty + 120], [tx + 20, ty + 10]], 92, BAT.skin, 0);
  oval(tx + 6, ty - 2, 34, 22, '#F7D9C0', 5, INK, .6, .6);
  if (hit > 0) for (let i = 0; i < 9; i++) { const a = -2.9 + i * .38; line([[tx + Math.cos(a) * (150 + 50 * hit), ty + Math.sin(a) * (150 + 50 * hit)], [tx + Math.cos(a) * (190 + 80 * hit), ty + Math.sin(a) * (190 + 80 * hit)]], 11, '#F5B63A', 0) }
  c.restore();
}
// final close-up: "dead" Battery's eyes snap open; Kalu grins above with the paid phone
function finale(t) {
  const u = sm(pr(t, ARRE, DUR)), sh = Math.sin(t * 55) * 4 * (1 - pr(t, ARRE, ARRE + .35));
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5E4668'); g.addColorStop(1, '#8A6579'); fill(g, 0, 0, W, H);
  c.save(); c.translate(540 + sh, 960); const z = 1 + .13 * u; c.scale(z, z); c.translate(-540, -960);
  const kx = 300, arms = [[-70, 120, -40, 230], [150, 20, 255, -150]];
  man({ ...KAL, x: kx, y: 1700, s: 1.34, lean: .06, tilt: .1, arms, face: fc(KAL, { mouth: 'grin', brow: .35, eye: .95, look: [.8, .8] }) });
  const hx = kx + 1.34 * (.06 * KAL.torso + 255), hy = 1700 + 1.34 * (-KAL.legH - KAL.torso + 24 - 150);
  c.save(); c.translate(hx + 8, hy - 138); c.rotate(.12); rect(-80, -140, 160, 280, '#1B1E2E', 8, INK, .6); fill('#2FA37A', -64, -122, 128, 244); line([[-36, -22], [-8, 10], [42, -48]], 17, '#fff', 0); text('₹500', 0, 62, 44, '#fff', { w: 900 }); c.restore(); dot(hx, hy, 24);
  // pillow and Battery's big head
  shape([[190, 1360], [330, 1180], [900, 1200], [1080, 1380], [940, 1560], [300, 1540]], '#E9C6CF', 10, INK, 1.4);
  shape([[-100, 1500], [330, 1450], [560, 1570], [1180, 1500], [1180, 2100], [-100, 2100]], BAT.body, 11, INK, 1.4);
  const open = t >= ARRE + .06;
  c.save(); c.translate(690, 1260); c.rotate(.3 - .12 * back(pr(t, ARRE + .06, ARRE + .3)));
  drawFace({ ...fc(BAT, open ? { eye: 1.35, pupil: .17, brow: -1, look: [-.7, -.7], mouth: 'scream', open: .6 + .4 * Math.abs(Math.sin(t * 17)) } : { eyes: 'closed', mouth: 'flat' }), specs: true, r: 215, skin: BAT.skin, lw: 11, hairStill: true }); c.restore();
  c.restore();
}
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const S2 = L[1].s, E2 = L[1].e, S3 = L[2].s, S4 = L[3].s, E4 = L[3].e, S5 = L[4].s;
  const kaise = wt('aise', 0, 1.1) - .08, paanch = wt('paanch', 1, S2 + 1.2) - .06, scan = wt('le', 2, S3 + 1.4) - .08, angootha = wt('murde', 4, S5 + .35) - .06;
  const deadS = { up: 0, kf: deadFace, ko: { cotton: true } };
  const upArms = [[-130, 40, -215, -55], [80, 100, 120, 175]];
  let cap = true;
  if (t < kaise) scene(t, move(t, 0, kaise, K(525, 1075, .98), K(545, 1080, 1.07)), { ...deadS, b: 'wail' });
  else if (t < S2 - .06) scene(t, move(t, kaise, S2, K(800, 1045, 1.72, .03), K(808, 1030, 1.9, .015)), { ...deadS, b: 'wail' });
  else if (t < paanch) scene(t, move(t, S2, paanch, K(575, 1130, 1.18, -.025), K(600, 1130, 1.32, -.015)), { ...deadS, b: 'vow' });
  else if (t < E2 - .32) scene(t, move(t, paanch, E2, K(790, 1070, 1.65, .02), K(780, 1065, 1.78, .01)), { ...deadS, b: 'vow' });
  else if (t < SIT + .22) { const op = t > E2 + .02; scene(t, move(t, E2 - .32, SIT + .22, K(300, 1260, 1.95, -.03), K(290, 1262, 2.18, -.045)), { up: 0, b: 'vow', ko: { cotton: true }, kf: op ? { eye: 1.2, pupil: .2, brow: .5, look: [0, 0], mouth: 'flat' } : t > E2 - .13 ? { eye: .7, pupil: .25, mouth: 'flat' } : deadFace }) }
  else if (t < scan) { const up = back(pr(t, SIT + .22, SIT + .6)); scene(t, move(t, SIT + .22, SIT + .62, K(420, 1170, 1.55, -.04), K(580, 1010, 1.17, 0)), { up, b: t < S3 + .9 ? 'shock' : 'shock', ko: { cotton: t < SIT + .45 }, arms: upArms, card: S3 + .35, kf: { eye: 1.15, pupil: .22, brow: .15, look: [.8, 0], mouth: 'grin' } }) }
  else if (t < S4 - .06) scene(t, move(t, scan, S4, K(480, 960, 1.55, .03), K(450, 935, 1.74, .015)), { up: 1, b: 'none', arms: upArms, card: S3 + .35, kf: { brow: .4, look: [.9, 0], mouth: 'grin' } });
  else if (t < FLOP - .3) scene(t, move(t, S4, FLOP - .3, K(690, 1045, 1.36, -.015), K(704, 1035, 1.48, -.025)), { up: 1, b: 'chest', arms: [[-90, 100, -70, 200], [80, 100, 100, 190]], kf: { brow: .2, look: [.9, .1], mouth: 'flat' } });
  else if (t < E4 + .22) { const down = pr(t, FLOP - .22, FLOP + .2); const sq = t > FLOP + .2 && t < FLOP + .4 ? Math.sin(t * 60) * 4 : 0; scene(t, move(t, FLOP - .3, E4 + .22, K(600, 1220 + sq, 1.05), K(610, 1250 + sq, 1.12, .015)), { up: 1, b: 'chest', down: down || .001, bf: down < 1 ? { eye: 1.2, mouth: 'scream' } : { eyes: 'x', mouth: talking('b', t) ? 'open' : 'wobble', open: env('b', t) }, arms: [[-110, 80, -170, 150], [90, 100, 130, 170]], kf: { brow: .1, look: [.6, .8], mouth: 'flat', eye: .95 } }) }
  else if (t < angootha) scene(t, move(t, E4 + .22, angootha, K(555, 940, 1.62, .02), K(540, 925, 1.88, -.01)), { up: 1, b: 'none', bf: { eyes: 'x', mouth: 'wobble' }, arms: [[-90, 90, -150, 150], [90, 100, 130, 170]], kf: t < S5 ? { eye: .8, pupil: .3, brow: 0, look: [.4, .9], mouth: 'flat' } : { eye: .85, brow: .45, look: [.5, .8], mouth: 'smile' } });
  else if (t < THUMB) { const reach = sm(pr(t, angootha, angootha + .8)); const pa = [[-120, 70, -190, lerp(150, 20, reach)], [lerp(90, 120, reach), lerp(100, 140, reach), lerp(130, 190, reach), lerp(170, 255, reach)]]; scene(t, move(t, angootha, THUMB, K(570, 1215, 1.12, -.035), K(620, 1250, 1.27, -.055)), { up: 1, down: 1, bf: { eyes: 'x', mouth: 'wobble' }, arms: pa, phone: true, kf: { brow: .6, look: [.7, .8], mouth: 'grin' } }) }
  else if (t < ARRE) insert(t);
  else finale(t);
  c.setTransform(1, 0, 0, 1, 0, 0);
  // vignette
  const v = c.createRadialGradient(540, 960, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(20,5,25,0)'); v.addColorStop(1, 'rgba(20,5,25,.38)'); fill(v, 0, 0, W, H);
  label([['Jab dost ', '#111'], ['₹500', '#D7261E'], [' wapas na de', '#111']], W / 2, 235, 54);
  if (cap && t < THUMB) captions(groups, t, /^(Kaalu|paanch|sau|Badhiya|Zinda|scan|seena|murde|angootha)/i, 1590);
  c.restore();
}
export const cues = [];
