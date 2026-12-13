// 2026-12-13 Professor Kaalu EVERYDAY MYSTERY (adult-leaning, clinical; Hindi voice, character-free): why periods change bathroom trips.
// World: two neighbouring houses (UTERUS and GUT) and a squeeze message delivered to the wrong address. All organs are abstract cartoon blobs.
// Facts: 73% of 156 women had at least one tummy symptom before or during periods (Bernstein et al 2014, BMC Women's Health); prostaglandins make uterus and gut
// muscle contract and can push water into the bowel (same paper; McGill OSS; Cleveland Clinic); whether uterine prostaglandins travel to the gut is not proven, so
// the script says "scientists think"; progesterone after ovulation slows the gut (McGill OSS).
import { W, H, INK, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
export const cues = [];
const L = META.lines;
const T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const PINK = '#F08FA8', GUT = '#F4A27C', GOLD = '#E9B04A';
// ---------- captions (timed from the measured phrase times) ----------
const CAPS = [
  [.02, 2.05, 'I wish someone had told me...'], [2.14, 3.95, 'why your PERIOD'], [4.02, 5.0, 'sends you running'], [5.0, 6.4, 'to the BATHROOM?!'],
  [6.72, 8.45, "Hey! It's NOT just you!"], [8.6, 10.25, 'In one study...'], [10.35, 11.62, 'about 7 in 10?!'], [11.68, 12.8, 'had TUMMY trouble!'],
  [12.83, 14.15, 'And who gets blamed?!'], [14.25, 14.7, 'ME!'], [14.74, 15.98, '"Must be the golgappas!"'], [16.05, 17.15, 'I did NOTHING!'],
  [17.2, 18.08, 'Part ONE!'], [18.12, 19.25, 'Before your period'], [19.25, 20.45, 'a chemical RISES...'], [20.55, 21.55, 'and puts BRAKES'], [21.55, 22.88, 'on your gut. Constipation!'],
  [22.9, 23.9, 'Then, suddenly...'], [23.95, 25.55, 'THUD! It CRASHES!'], [25.6, 26.3, 'And the brakes?'], [26.32, 26.93, 'GONE!!'],
  [26.95, 27.8, 'Move! MY turn!'], [27.84, 30.02, 'Old LINING has to go...'], [30.08, 30.98, 'so send the message:'], [31.0, 31.5, 'SQUEEZE!!'], [31.52, 32.18, 'HARD!'],
  [32.22, 34.1, "Here's the TWIST..."], [34.14, 36.2, 'scientists think some messages'], [36.24, 36.9, 'reach...'], [36.92, 38.08, 'NEXT DOOR!'],
  [38.09, 39.34, 'Who said SQUEEZE?!'], [39.40, 40.99, 'Fine... squeezing...'], [41.04, 42.32, 'and adding WATER too!!'],
  [42.36, 43.34, 'But listen!'], [43.49, 44.72, 'Pain really BAD?'], [44.76, 45.84, 'Something feels OFF?'], [45.89, 47.09, "Don't be shy..."], [47.12, 47.99, 'see a DOCTOR!'],
  [48.03, 50.19, 'So FORGIVE the golgappas!'], [50.34, 52.14, 'It was just a letter...'], [52.19, 54.24, 'to the WRONG ADDRESS!'],
].map(([s, e, txt]) => ({ s, e, txt }));
const KEYS = /PERIOD|BATHROOM|NOT$|TUMMY|^7|NOTHING|BRAKES|Constipation|CRASHES|GONE|LINING|SQUEEZE|NEXT|DOOR|WATER|DOCTOR|FORGIVE|WRONG|ADDRESS/;
// ---------- drawing helpers ----------
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.fillStyle = col; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.a != null) c.globalAlpha = o.a; c.fillText(s, x, y); c.restore() };
const stroke = (pts, lw, col = INK) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() };
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
// big cartoon face with talking mouth
function face(x, y, s, mood, t, a = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const blink = (t % 2.7) > 2.6 ? .12 : 1; c.lineCap = 'round';
  for (const ex of [-38, 38]) { c.save(); c.translate(ex, 0); c.scale(1, blink); circ(0, 0, mood === 'shock' ? 27 : 23, '#fff', 6); circ(mood === 'smug' ? 6 : 0, 3, mood === 'shock' ? 8 : 12, INK); c.restore() }
  const brow = (a1, b1, a2, b2) => { stroke([[a1, b1], [a2, b2]], 9); stroke([[-a1, b1], [-a2, b2]], 9) };
  if (mood === 'angry') brow(-62, -48, -18, -30); else if (mood === 'sad') brow(-62, -30, -20, -50); else if (mood === 'shock') brow(-60, -54, -20, -58); else if (mood === 'bossy') brow(-60, -50, -18, -34); else brow(-58, -42, -22, -44);
  c.beginPath(); c.fillStyle = '#5A1F2B'; c.strokeStyle = INK; c.lineWidth = 9;
  if (a > .1) { c.ellipse(0, 58, 16 + 22 * a, 8 + 30 * a, 0, 0, 7); c.fill(); c.stroke() }
  else if (mood === 'sad' || mood === 'angry') { c.arc(0, 78, 28, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() }
  else if (mood === 'shock') { c.ellipse(0, 60, 15, 21, 0, 0, 7); c.fill(); c.stroke() }
  else { c.arc(0, 36, 32, .15 * Math.PI, .85 * Math.PI); c.stroke() }
  c.restore();
}
function hand(x, y, col) { circ(x, y, 26, col, 9) }
function arm(pts, col) { stroke(pts, 34, INK); stroke(pts, 18, col); hand(...pts[pts.length - 1], col) }
// GUT: coiled tube buddy. o: mood, squeeze (0..1), pose 'idle'|'up'|'hips'|'run'|'hold'
function gut(x, y, s, o, t) {
  const a = env('i', t), sq = o.squeeze || 0, mood = o.mood || 'happy';
  c.save(); c.translate(x, y + Math.sin(t * 2.4) * 5 - a * 14); c.scale(s * (1 - sq * .07 * (1 + Math.sin(t * 11))), s); c.rotate(o.lean || 0);
  const run = o.pose === 'run' ? Math.sin(t * 9) * 55 : 0;
  stroke([[-70, 190], [-80 - run, 300]], 44); stroke([[-70, 190], [-80 - run, 300]], 26, GUT); stroke([[70, 190], [80 + run, 300]], 44); stroke([[70, 190], [80 + run, 300]], 26, GUT);
  rr(-135 - run, 284, 100, 40, 20, INK); rr(35 + run, 284, 100, 40, 20, INK);
  const P = { idle: [[[-210, 40], [-280, 120], [-270, 200]], [[210, 40], [280, 120], [270, 200]]], up: [[[-210, 0], [-300, -80], [-300, -190]], [[210, 0], [300, -80], [300, -190]]], hips: [[[-210, 20], [-300, 90], [-200, 160]], [[210, 20], [300, 90], [200, 160]]], run: [[[-210, 20], [-290, 20 + run], [-320, -40 + run]], [[210, 20], [290, 20 - run], [320, -40 - run]]], hold: [[[-210, 40], [-190, 180], [-60, 190]], [[210, 40], [190, 180], [60, 190]]] }[o.pose || 'idle'];
  P.forEach(p => arm(p, GUT));
  // outer big loop and inner coils
  rr(-240, -170, 480, 380, 150, GUT, 14);
  const coil = [[-175, 90], [-90, 150], [0, 90], [90, 150], [175, 90]];
  c.beginPath(); c.moveTo(-190, 110); for (let i = 1; i < coil.length; i++) { const [px, py] = coil[i - 1], [qx, qy] = coil[i]; c.quadraticCurveTo((px + qx) / 2, i % 2 ? py + 70 + sq * 20 : qy - 90, qx, qy) } c.lineWidth = 14; c.strokeStyle = '#C96F4D'; c.lineCap = 'round'; c.stroke();
  stroke([[-180, -110], [-120, -140], [-40, -146]], 16, 'rgba(255,255,255,.45)');
  face(0, -45, 1.35, mood, t, a);
  c.restore();
}
// UTERUS: rounded pink buddy (deliberately abstract). hat = hard hat
function ute(x, y, s, o, t) {
  const a = env('u', t), sq = o.squeeze || 0, mood = o.mood || 'happy', w = 1 - sq * .12 * (.5 + .5 * Math.sin(t * 12));
  c.save(); c.translate(x, y + Math.sin(t * 2.1 + 1) * 5 - a * 16); c.scale(s * w, s * (2 - w)); c.rotate(o.lean || 0);
  stroke([[-55, 180], [-70, 285]], 44); stroke([[-55, 180], [-70, 285]], 26, PINK); stroke([[55, 180], [70, 285]], 44); stroke([[55, 180], [70, 285]], 26, PINK); rr(-125, 270, 100, 40, 20, INK); rr(25, 270, 100, 40, 20, INK);
  const P = o.pose === 'shout' ? [[[-190, 0], [-280, -70], [-270, -180]], [[190, 0], [270, 40], [300, -30]]] : [[[-190, 20], [-270, 100], [-250, 180]], [[190, 20], [270, 100], [250, 180]]];
  P.forEach(p => arm(p, PINK));
  c.beginPath(); c.moveTo(0, -165); c.bezierCurveTo(230, -190, 260, -40, 160, 70); c.bezierCurveTo(100, 140, 90, 210, 0, 210); c.bezierCurveTo(-90, 210, -100, 140, -160, 70); c.bezierCurveTo(-260, -40, -230, -190, 0, -165); c.closePath(); c.fillStyle = PINK; c.fill(); c.lineWidth = 14; c.strokeStyle = INK; c.stroke();
  stroke([[-165, -75], [-130, -120], [-75, -135]], 16, 'rgba(255,255,255,.45)');
  face(0, -35, 1.35, mood, t, a);
  if (o.hat) { c.save(); c.translate(0, -165); c.beginPath(); c.arc(0, 8, 120, Math.PI, 2 * Math.PI); c.closePath(); c.fillStyle = PAL.amber; c.fill(); c.lineWidth = 11; c.stroke(); rr(-150, -4, 300, 30, 15, PAL.amber, 9); rr(-18, -118, 36, 118, 12, '#FFD77A', 7); c.restore() }
  c.restore();
}
function envelope(x, y, s, rot, t, label) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(-90, -60, 180, 120, 14, '#FFFBF1', 9); stroke([[-86, -54], [0, 14], [86, -54]], 8); circ(0, 20, 22, PAL.coral, 6); txt('!', 0, 22, 34, '#fff'); if (label) txt(label, 0, 96, 40, PAL.cream); c.restore();
}
function golgappa(x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fillStyle = GOLD; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.ellipse(0, -52, 46, 18, 0, 0, 7); c.fillStyle = '#6E4A1E'; c.fill(); c.lineWidth = 7; c.stroke();
  for (const [dx, dy] of [[-55, 10], [50, 36], [-18, 62], [62, -16]]) circ(dx, dy, 6, '#C8862A');
  c.restore(); X.faceOn(x, y + 8 * s, s * 1.05, o.mood || 'sad', t);
  if (o.halo) { c.beginPath(); c.ellipse(x, y - 130 * s, 66 * s, 18 * s, 0, 0, 7); c.lineWidth = 12 * s; c.strokeStyle = PAL.amber; c.stroke() }
}
function plate(x, y, t, mood) { c.beginPath(); c.ellipse(x, y + 62, 235, 46, 0, 0, 7); c.fillStyle = '#D9DCE8'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); golgappa(x - 118, y - 6, .78, t, { mood }); golgappa(x + 118, y - 6, .78, t + 1, { mood }); golgappa(x, y + 12, .9, t + 2, { mood }) }
function house(x, y, w, h, col, sign, lit) {
  c.beginPath(); c.moveTo(x - w / 2 - 34, y); c.lineTo(x, y - 190); c.lineTo(x + w / 2 + 34, y); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
  rr(x - w / 2, y, w, h, 14, '#2A3150', 10);
  rr(x - w / 2 + 28, y + 34, w - 56, h - 34, 10, lit ? 'rgba(255,214,140,.9)' : 'rgba(255,214,140,.35)', 8);
  rr(x - w / 2 + 40, y - 40, w - 80, 76, 14, '#FFFBF1', 7); txt(sign, x, y + 1, 56, INK);
}
function doorWC(x, y, open, t) { rr(x - 160, y - 320, 320, 640, 14, '#20263F', 12); c.save(); c.translate(x - 150, y); c.scale(1 - open * .55, 1); rr(0, -310, 300, 620, 10, '#8A5631', 10); rr(42, -250, 216, 220, 10, '#9C6539', 7); rr(42, 20, 216, 240, 10, '#9C6539', 7); circ(262, 0, 22, PAL.amber, 7); c.restore(); rr(x - 120, y - 420, 240, 80, 14, '#FFFBF1', 7); txt('TOILET', x, y - 377, 58, INK) }
function calendar(x, y, s, t, u) { c.save(); c.translate(x, y); c.scale(s, s); rr(-150, -130, 300, 270, 22, '#FFFBF1', 9); rr(-150, -130, 300, 70, 22, PAL.coral, 9); for (const rx of [-80, 80]) rr(rx - 10, -155, 20, 52, 9, INK); for (let i = 0; i < 15; i++) { const cx = -104 + (i % 5) * 52, cy = -18 + Math.floor(i / 5) * 55; circ(cx, cy, 13, 'rgba(27,30,46,.22)'); if (i === 7 && u > 0) { c.beginPath(); c.arc(cx, cy, 30, -1.6, -1.6 + 6.3 * u); c.lineWidth = 10; c.strokeStyle = PAL.coral; c.stroke() } } c.restore() }
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .007, 540, 950);
  stroke([[40, 1372], [1040, 1372]], 8, 'rgba(246,239,223,.5)');
  doorWC(850, 1040, sm(pr(t, 4.4, 5.2)), t);
  calendar(215, 720, .95 * outBack(pr(t, -.2, .35) || .01), t, sm(pr(t, 2.1, 2.8)));
  const run = sm(pr(t, 4.0, 5.9));
  if (t < 2.14) gut(400, 1090, .95, { mood: 'shock', pose: 'hold', squeeze: 1, lean: Math.sin(t * 7) * .03 }, t);
  else gut(lerp(400, 660, run), 1090, .9 - run * .12, { mood: t < 4 ? 'shock' : 'sad', pose: t < 4 ? 'hold' : 'run', squeeze: t > 2.6 ? 1 : .2, lean: run * .12 }, t);
  if (t < 1.9) for (let i = 0; i < 2; i++) txt('!', 440 + i * 150, 860 - Math.abs(Math.sin(t * 5 + i)) * 24, 130, PAL.amber);
  if (t > 2.6 && t < 4.3) for (let i = 0; i < 3; i++) txt('!', 250 + i * 150, 690 - Math.abs(Math.sin(t * 5 + i)) * 22 + (i === 0 ? 260 : 0), 120, PAL.amber, { a: pr(t, 2.6 + i * .12, 2.85 + i * .12) });
  c.restore();
  X.headline(['Period week =', '*toilet* rush?'], W, 270, t, -.45, 'dark', 130);
}
function person(x, y, r, on, t, i) { const col = on ? PAL.coral : '#C9CCD8'; circ(x, y, r * .55, col, 7); c.beginPath(); c.roundRect(x - r * .8, y + r * .68, r * 1.6, r * 1.25, [r * .7, r * .7, 14, 14]); c.fillStyle = col; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); X.faceOn(x, y, r * .0095, on ? 'sad' : 'happy', t + i) }
function sStudy(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .18); X.headline(['Just', '*you?*'], W, 290, t, t0 - .1, 'cream', 130); c.save(); cam(1 + (t - t0) * .008, 540, 900);
  for (let i = 0; i < 10; i++) { const u = outBack(pr(t, t0 + .1 + i * .08, t0 + .45 + i * .08)); if (u <= 0) continue; const x = 130 + (i % 5) * 205, y = 620 + Math.floor(i / 5) * 250; c.save(); c.translate(x, y); c.scale(u, u); person(0, 0, 96, i < 7 && t > 10.3 + i * .08, t, i); c.restore() }
  const u = pr(t, 10.3, 11.1);
  if (u > 0) { X.bigNumber(7, 400, 1275, 'cream', { u, size: 300 }); txt('IN 10', 700, 1285, 170, PAL.ink, { a: clamp(u * 2) }) }
  txt('had tummy symptoms around their period', 540, 1430, 40, PAL.mute, { font: FONT.body, w: 800, a: clamp(pr(t, 11.6, 12) * 1) });
  c.restore(); X.source('BMC WOMEN’S HEALTH 2014 · 156 WOMEN', W, 110, 'cream');
}
function sBlame(t) {
  const t0 = T[2]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .24); X.headline(['*Blame* the gut?'], W, 290, t, t0, 'cream', 120); c.save(); const punch = sm(pr(t, 16.0, 16.3)); cam(1 + (t - t0) * .008 + punch * .04, 540, 900);
  const m = t < 14.2 ? 'shock' : t < 16 ? 'sad' : 'angry';
  gut(540, 760, 1.18, { mood: m, pose: t < 14.2 ? 'up' : t < 16 ? 'hold' : 'hips' }, t);
  c.save(); c.translate(540, 1280); c.scale(1.2, 1.2); c.translate(-540, -1280); plate(540, 1280, t, t > 16 ? 'shock' : 'sad'); c.restore();
  if (t > 14.75 && t < 16.05) { c.save(); c.translate(230, 1010); c.rotate(-.08); txt('“golgappe!”', 0, 40, 72, PAL.coral, { a: pr(t, 14.75, 15) }); c.restore() }
  if (t > 16.45) X.stamp('NOT ME!', 815, 500, { u: pr(t, 16.45, 16.85), rot: 9, size: 90 });
  c.restore();
}
function road(t, speed, y) { rr(-20, y, 1120, 130, 0, '#3A3F58', 0); for (let i = 0; i < 9; i++) rr(((i * 150 + speed) % 1350) - 150, y + 58, 80, 14, 7, PAL.cream) }
function parcel(x, y) { rr(x - 52, y - 52, 104, 100, 16, '#B5753A', 8); stroke([[x, y - 48], [x, y + 44]], 8, '#7A4A2B'); X.faceOn(x, y - 4, .72, 'happy', 1) }
function brake(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); stroke([[0, 40], [0, 210]], 34); c.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const p = [Math.cos(a) * 150, Math.sin(a) * 150 - 60]; i ? c.lineTo(...p) : c.moveTo(...p) } c.closePath(); c.fillStyle = PAL.coral; c.fill(); c.lineWidth = 13; c.strokeStyle = INK; c.stroke(); txt('SLOW!', 0, -110, 84, '#FFFBF1'); X.faceOn(0, -10, 1, o.mood || 'proud', t, { ink: '#FFFBF1' }); c.restore() }
function sSlow(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); c.save(); cam(1 + (t - t0) * .009, 540, 900);
  X.tag('PART #1 · BEFORE THE PERIOD', 70, 190, 'cream', pr(t, t0, t0 + .3));
  X.headline(['Gut: *brakes on*'], W, 340, t, t0, 'cream', 118);
  road(t, (t - t0) * (t < 20.6 ? 200 : 60), 1150);
  const px = t < 20.6 ? (t - t0) * 120 : (20.6 - t0) * 120 + (t - 20.6) * 18;
  parcel(300 + px * .3, 1100); parcel(140 + px * .3, 1100);
  const drop = outBack(pr(t, 19.3, 19.9));
  if (drop > 0) { brake(690, lerp(380, 880, drop), 1.05, t); X.label('PROGESTERONE', 690, 1315, 'cream', { align: 'center', size: 46, a: clamp(pr(t, 19.6, 20)) }) }
  X.gauge(290, 720, 190, t < 20.6 ? .62 : lerp(.62, .1, sm(pr(t, 20.6, 21.1))), 'cream', { u: pr(t, 18.3, 18.8), left: 'SLOW', right: 'FAST' });
  X.label('can happen, not for everyone', 540, 440, 'cream', { align: 'center', size: 40, a: pr(t, 20.6, 20.9), color: PAL.ink });
  if (t > 21.9) X.banner('CONSTIPATION', 540, 1420, { u: pr(t, 21.9, 22.3), kind: 'blue', size: 72 });
  c.restore();
}
function sDrop(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .012, 540, 850);
  X.headline(['Then it *crashes*'], W, 270, t, t0, 'dark', 118);
  // hormone line: high plateau then cliff
  const pts = [[100, 640], [250, 600], [420, 590], [590, 600], [700, 640], [790, 880], [880, 960], [980, 975]];
  const u = sm(pr(t, t0 + .1, 25.2)), n = u * (pts.length - 1), k = Math.floor(n), part = pts.slice(0, k + 1); if (k < pts.length - 1) part.push([lerp(pts[k][0], pts[k + 1][0], n - k), lerp(pts[k][1], pts[k + 1][1], n - k)]);
  stroke([[90, 1020], [1000, 1020]], 6, 'rgba(246,239,223,.4)'); stroke(part, 18, PAL.coral); circ(...part[part.length - 1], 26, PAL.cream);
  txt('PROGESTERONE', 280, 520, 60, PAL.cream); txt('illustration', 930, 1070, 30, PAL.muteDark, { font: FONT.body, w: 800 });
  const fall = sm(pr(t, 25.5, 26.4));
  if (t > 25.3) { brake(lerp(260, 120, fall), lerp(1180, 1800, fall * fall), .72, t, { mood: 'shock', rot: -fall * 1.4 }) } else brake(260, 1180, .72, t, { mood: t > 23.9 ? 'shock' : 'proud' });
  gut(760, 1180, .62, { mood: t < 26.3 ? 'happy' : 'shock', pose: t < 26.3 ? 'idle' : 'up' }, t);
  if (t > 26.32) X.poster('GONE!', 340, 1290, { u: pr(t, 26.32, 26.7), size: 180 });
  c.restore();
}
function sUte(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .3); X.tag('PART #2 · DAY ONE', 70, 195, 'cream', pr(t, t0, t0 + .3));
  X.headline(['The *uterus*'], W, 340, t, t0, 'cream', 130);
  c.save(); cam(1 + (t - t0) * .008 + .05 * sm(pr(t, 30.95, 31.2)), 540, 850);
  ute(500, 860, 1.12, { mood: 'bossy', hat: true, pose: t > 30.1 ? 'shout' : 'idle', squeeze: t > 31 ? 1 : 0 }, t);
  X.label('UTERUS', 500, 1290, 'cream', { align: 'center', size: 46 });
  if (t > 28 && t < 30.2) X.leader(300, 960, 150, 1150, 'old lining out', 'cream', { u: pr(t, 28, 28.6), size: 34 });
  for (let i = 0; i < 5; i++) { const u = pr(t, 30.2 + i * .25, 31.5 + i * .25); if (u <= 0) continue; const a = -2.5 + i * .5; envelope(500 + Math.cos(a) * lerp(120, 420, outCubic(u)), 800 + Math.sin(a) * lerp(120, 340, outCubic(u)), .72, Math.sin(t * 3 + i) * .15, t) }
  if (t > 30.95) X.poster('SQUEEZE!', 540, 600, { u: pr(t, 30.95, 31.3), size: 170 });
  if (t > 31.5) X.banner('PROSTAGLANDINS', 540, 1360, { u: pr(t, 31.5, 31.9), kind: 'blue', size: 70 });
  c.restore();
}
function sNeighbour(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); X.headline(['Next-door', '*neighbours*'], W, 290, t, t0, 'dark', 112); c.save(); const push = sm(pr(t, 36.8, 37.5)); cam(1 + (t - t0) * .008 + push * .1, lerp(540, 800, push), 1000);
  for (let i = 0; i < 22; i++) circ((i * 263) % 1040 + 20, 160 + (i * 131) % 420, 3 + i % 3, 'rgba(246,239,223,.6)');
  circ(950, 480, 56, '#F6EFDF'); circ(976, 464, 49, '#131931');
  house(270, 900, 430, 430, PINK, 'UTERUS', t > t0); house(810, 900, 430, 430, GUT, 'GUT', t > 37);
  ute(270, 1140, .5, { mood: 'bossy', squeeze: t > 34.2 ? .6 : 0 }, t);
  gut(810, 1140, .48, { mood: t > 37.4 ? 'shock' : 'happy', pose: t > 37.4 ? 'up' : 'idle' }, t);
  stroke([[40, 1330], [1040, 1330]], 10, 'rgba(246,239,223,.5)'); for (let i = 0; i < 5; i++) stroke([[500 + i * 20, 1330], [500 + i * 20, 1230]], 10, 'rgba(246,239,223,.5)');
  for (let i = 0; i < 4; i++) { const u = pr(t, 34.2 + i * .65, 35.9 + i * .65); if (u <= 0) continue; const k = sm(u); envelope(lerp(330, 730 + (i % 2) * 120, k), lerp(1020, 1010, k) - Math.sin(k * Math.PI) * (240 + i * 25), .6, Math.sin(t * 2 + i) * .2, t) }
  if (t > 34.3) X.label('LEADING THEORY', 540, 1420, 'dark', { align: 'center', size: 36, a: pr(t, 34.3, 34.8), color: PAL.amber });
  c.restore();
}
function drop(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, -46); c.bezierCurveTo(46, 8, 34, 42, 0, 42); c.bezierCurveTo(-34, 42, -46, 8, 0, -46); c.fillStyle = '#8CC7F5'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.restore() }
function sWater(t) {
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .3); X.headline(['Gut gets the', '*message*'], W, 290, t, t0, 'cream', 118); c.save(); cam(1 + (t - t0) * .012, 540, 950);
  const sq = t > 39.44 ? 1 : 0;
  gut(540, 950, 1.1, { mood: t < 39.34 ? 'shock' : t < 41.04 ? 'sad' : 'shock', pose: t < 39.34 ? 'up' : t < 41.04 ? 'hold' : 'up', squeeze: sq }, t);
  const in1 = outBack(pr(t, t0, t0 + .35)); if (t < 39.44) envelope(540, lerp(300, 620, in1), 1.2, -.08, t);
  if (t > 39.44) X.banner('SQUEEZING', 290, 1400, { u: pr(t, 39.44, 39.84), kind: 'red', size: 62 });
  if (t > 41.04) { for (let i = 0; i < 7; i++) { const u = (t - 41.04) * 1.3 - i * .1; if (u <= 0) continue; const side = i % 2 ? 1 : -1; drop(540 + side * (320 + (i % 3) * 50), 620 + ((u * 260 + i * 90) % 560), .9) } X.banner('+ WATER', 790, 1400, { u: pr(t, 41.34, 41.74), kind: 'blue', size: 62 }) }
  c.restore();
}
function row(y, s, col, mark, u) { if (u <= 0) return; const x = 70 + (1 - outCubic(u)) * 1000; rr(x, y, 940, 170, 30, '#FFFBF1', 8); circ(x + 100, y + 85, 51.74, col, 7); txt(mark, x + 100, y + 89, 70, INK); txt(s, x + 190, y + 90, 72, INK, { align: 'left' }) }
function sDoc(t) {
  const t0 = T[8]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); X.headline(['When to', 'see a *doctor*'], W, 290, t, t0, 'cream', 120); c.save(); cam(1 + (t - t0) * .007, 540, 900);
  row(620, 'PAIN VERY BAD', PAL.coral, '!', pr(t, 43.44, 43.84));
  row(830, 'SOMETHING FEELS OFF', PAL.amber, '?', pr(t, 44.74, 45.14));
  const u = outBack(pr(t, 45.94, 46.34));
  if (u > 0) { c.save(); c.translate(540, 1190); c.scale(u, u); circ(0, 0, 180, '#FFFBF1', 12); rr(-38, -112, 76, 224, 16, PAL.mint); rr(-112, -38, 224, 76, 16, PAL.mint); c.restore(); X.faceOn(540, 1188, 1.5, 'happy', t, { ink: '#FFFBF1' }) }
  c.restore();
}
function sPay(t) {
  const t0 = T[9]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .012, 540, 900);
  if (t < 50.29) {
    X.headline(['Golgappas:', '*not guilty*'], W, 290, t, t0, 'dark', 130);
    c.save(); cam(1.75, 540, 1100); plate(540, 1040, t, 'happy'); golgappa(540, 1052, .9, t + 2, { mood: 'happy', halo: true }); c.restore();
  } else {
    house(810, 900, 430, 430, GUT, 'GUT', true); house(270, 900, 430, 430, PINK, 'UTERUS', true);
    ute(270, 1140, .5, { mood: 'shock' }, t); gut(810, 1140, .48, { mood: t > 52.24 ? 'angry' : 'sad', pose: t > 52.24 ? 'hips' : 'hold' }, t);
    const fly = sm(pr(t, 50.34, 51.74));
    c.save(); c.translate(lerp(270, 640, fly), lerp(1000, 640, Math.sin(fly * Math.PI * .5))); c.rotate(lerp(.3, -.06, fly)); c.scale(lerp(.6, 1.25, fly), lerp(.6, 1.25, fly)); rr(-170, -105, 340, 210, 18, '#FFFBF1', 9); txt('TO: UTERUS', 0, -38, 56, INK); txt('“SQUEEZE!”', 0, 44.74, 62, PAL.coral); c.restore();
    if (t > 52.24) X.stamp('WRONG ADDRESS!', 540, 360, { u: pr(t, 52.24, 52.69), rot: -7, size: 108, mode: 'dark' });
  }
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], sStudy, 'cream'], [T[2], sBlame, 'cream'], [T[3], sSlow, 'cream'], [T[4], sDrop, 'dark'], [T[5], sUte, 'cream'], [T[6], sNeighbour, 'dark'], [T[7], sWater, 'cream'], [T[8], sDoc, 'cream'], [T[9], sPay, 'dark']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
