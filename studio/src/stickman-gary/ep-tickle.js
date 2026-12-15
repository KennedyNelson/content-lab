// 2026-12-15 Professor Kaalu EVERYDAY MYSTERY (clean family, body quirk; Hindi voice, English captions, character-free: personified CEREBELLUM + a cartoon forearm): why you can't tickle yourself.
// Facts (Blakemore, Scientific American Q&A 2003; UCL; ScienceAlert 2016): the cerebellum predicts the sensation of your OWN movement and that prediction cancels the response of other
// brain areas (somatosensory cortex, anterior cingulate) so self-touch is not tickly; robot studies: a small delay between your movement and the touch makes it feel tickly, longer delay = more tickly.
// Gauge values are illustrative (no numbers claimed). Looks: no looks.js characters.
import { W, H, INK, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const L = META.lines;
const T = L.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const SKIN = '#E7B48B', SKIN2 = '#F3CDA8', LIL = '#B9A6F0', LILD = '#8E7AD0', BLUE = '#4F6BE0';
const CAPS = CAPJ.map(([s, e, txt]) => ({ s, e, txt }));
const KEYS = /NOTICED|LAUGH|YOURSELF|NOTHING|HAND|BRAIN|CEREBELLUM|PREDICT|SPOIL|ONE|FEEL|MUTES|TICKLE|ELSE|WHOSE|TRICK|DELAY|BACK|SOMEONE|KNOWS|SPOILER|INSIDE/;
// ---------- helpers ----------
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.fillStyle = col; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.a != null) c.globalAlpha = o.a; c.fillText(s, x, y); c.restore() };
const stroke = (pts, lw, col = INK) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke() };
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function cam(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
// face: moods happy | laugh | flat | shock | sad | smug | curious | angry ; a = mouth open 0..1 (speech)
function face(x, y, s, mood, t, a = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const blink = (t % 2.7) > 2.6 ? .12 : 1; c.lineCap = 'round';
  for (const ex of [-38, 38]) {
    c.save(); c.translate(ex, 0);
    if (mood === 'laugh') { c.beginPath(); c.arc(0, 4, 20, 1.15 * Math.PI, 1.85 * Math.PI); c.lineWidth = 9; c.strokeStyle = INK; c.stroke() }
    else if (mood === 'smug') { c.scale(1, blink); circ(0, 0, 22, '#fff', 6); circ(8, 6, 11, INK); rr(-26, -26, 52, 24, 4, 'rgba(255,255,255,0)'); stroke([[-26, -10], [26, -10]], 12, INK) }
    else if (mood === 'flat') { c.scale(1, blink); circ(0, 0, 22, '#fff', 6); circ(0, 6, 10, INK); stroke([[-26, -6], [26, -6]], 10, INK) }
    else { c.scale(1, blink); circ(0, 0, mood === 'shock' ? 27 : 23, '#fff', 6); circ(mood === 'curious' ? 7 : 0, 3, mood === 'shock' ? 8 : 12, INK) }
    c.restore()
  }
  const brow = (a1, b1, a2, b2) => { stroke([[a1, b1], [a2, b2]], 9); stroke([[-a1, b1], [-a2, b2]], 9) };
  if (mood === 'angry') brow(-62, -48, -18, -30); else if (mood === 'sad') brow(-62, -30, -20, -50); else if (mood === 'shock') brow(-60, -56, -20, -62); else if (mood === 'curious') { stroke([[-60, -44], [-20, -48]], 9); stroke([[20, -58], [60, -46]], 9) } else if (mood === 'smug') brow(-60, -44, -20, -48); else if (mood !== 'laugh' && mood !== 'flat') brow(-58, -42, -22, -44);
  c.beginPath(); c.fillStyle = '#5A1F2B'; c.strokeStyle = INK; c.lineWidth = 9;
  if (mood === 'laugh') { c.ellipse(0, 52, 34, 28 + 8 * Math.abs(Math.sin(t * 14)), 0, 0, 7); c.fill(); c.stroke() }
  else if (a > .1) { c.ellipse(0, 58, 16 + 22 * a, 8 + 30 * a, 0, 0, 7); c.fill(); c.stroke() }
  else if (mood === 'flat') { stroke([[-26, 54], [26, 54]], 9) }
  else if (mood === 'sad' || mood === 'angry') { c.arc(0, 78, 28, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke() }
  else if (mood === 'shock') { c.ellipse(0, 60, 15, 21, 0, 0, 7); c.fill(); c.stroke() }
  else if (mood === 'smug') { c.arc(0, 40, 32, .2 * Math.PI, .7 * Math.PI); c.stroke() }
  else { c.arc(0, 36, 32, .15 * Math.PI, .85 * Math.PI); c.stroke() }
  c.restore();
}
// cartoon forearm with a face on it. sq = squirm 0..1
function limb(x, y, s, mood, t, o = {}) {
  const sq = o.squirm || 0; c.save(); c.translate(x + Math.sin(t * 23) * sq * 7, y + Math.cos(t * 19) * sq * 5); c.rotate(Math.sin(t * 17) * sq * .05 + (o.rot || 0)); c.scale(s, s);
  stroke([[-240, 0], [200, 0]], 176, INK); stroke([[-240, 0], [200, 0]], 150, SKIN);
  circ(255, 0, 96, SKIN, 12); for (const k of [-1.4, -.5, .5, 1.4]) { stroke([[318, k * 34], [372, k * 42]], 38, INK); stroke([[318, k * 34], [372, k * 42]], 22, SKIN) }
  face(-30, 0, 1.15, mood, t, o.a || 0); c.restore();
}
// a hand with sleeve (rot 0 = pointing right). Used for "your hand" (blue sleeve) and "someone else" (coral sleeve)
function glove(x, y, rot, s, sleeve) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rr(-300, -50, 240, 100, 22, sleeve, 9); circ(0, 0, 60, SKIN2, 9);
  for (const k of [-.75, -.25, .25, .75]) { stroke([[44, k * 38], [104, k * 46]], 28, INK); stroke([[44, k * 38], [104, k * 46]], 13, SKIN2) }
  c.restore();
}
function feather(x, y, rot, s, a = 1, dash = false) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha *= a; if (dash) c.setLineDash([16, 12]);
  stroke([[0, 0], [190, -6]], 8, INK); c.beginPath(); c.moveTo(14, 0); c.bezierCurveTo(60, -78, 150, -70, 214, -8); c.bezierCurveTo(150, 36, 60, 34, 14, 0); c.fillStyle = dash ? 'rgba(255,251,241,.35)' : '#FFFBF1'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  stroke([[40, 0], [190, -8]], 4, 'rgba(27,30,46,.4)'); c.restore();
}
// hand + feather held together: palm at (x,y), pointing at angle a (rad); feather base sits just past the fingers
function tickler(x, y, a, s, sleeve, fa = 1) { glove(x, y, a, s, sleeve); feather(x + Math.cos(a) * 100 * s, y + Math.sin(a) * 100 * s, a, s, fa) }
// CEREBELLUM buddy: lilac folded blob, headset, tiny limbs. o: mood, pose idle|up|point|hips|hold, a
function cb(x, y, s, o, t) {
  const a = o.a != null ? o.a : env('c', t); c.save(); c.translate(x, y + Math.sin(t * 2.3) * 5 - a * 10); c.scale(s, s); c.rotate(o.lean || 0);
  stroke([[-70, 150], [-80, 270]], 44); stroke([[-70, 150], [-80, 270]], 26, LIL); stroke([[70, 150], [80, 270]], 44); stroke([[70, 150], [80, 270]], 26, LIL); rr(-130, 256, 100, 40, 20, INK); rr(30, 256, 100, 40, 20, INK);
  const P = { idle: [[[-215, 20], [-290, 100], [-270, 170]], [[215, 20], [290, 100], [270, 170]]], up: [[[-215, -10], [-300, -90], [-290, -200]], [[215, -10], [300, -90], [290, -200]]], hips: [[[-215, 10], [-300, 80], [-190, 150]], [[215, 10], [300, 80], [190, 150]]], hold: [[[-215, 30], [-180, 170], [-70, 170]], [[215, 30], [180, 170], [70, 170]]], point: [[[-215, 20], [-290, 100], [-270, 170]], [[215, 0], [330, -20], [430, o.py || 60]]] }[o.pose || 'idle'];
  P.forEach(p => { stroke(p, 34, INK); stroke(p, 18, LIL); circ(...p[p.length - 1], 26, LIL, 9) });
  c.beginPath(); c.ellipse(0, 0, 238, 178, 0, 0, 7); c.fillStyle = LIL; c.fill(); c.lineWidth = 14; c.strokeStyle = INK; c.stroke();
  c.save(); c.beginPath(); c.ellipse(0, 0, 230, 170, 0, 0, 7); c.clip(); for (let i = 0; i < 5; i++) { const yy = -120 + i * 62; c.beginPath(); c.moveTo(-250, yy); c.bezierCurveTo(-120, yy - 28, 120, yy + 28, 250, yy); c.lineWidth = 8; c.strokeStyle = LILD; c.stroke() } c.restore();
  c.beginPath(); c.arc(0, -10, 214, 1.12 * Math.PI, 1.88 * Math.PI); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); circ(-206, -6, 38, '#3A4170', 9); circ(206, -6, 38, '#3A4170', 9); stroke([[-206, 24], [-170, 120], [-90, 138]], 9); circ(-80, 138, 17, INK);
  rr(-120, -42, 240, 112, 40, 'rgba(185,166,240,.9)'); face(0, -4, 1.2, o.mood || 'happy', t, a); c.restore();
}
function muteBtn(x, y, s, pressed) { c.save(); c.translate(x, y + (pressed ? 14 : 0)); c.scale(s, s); circ(0, 18, 120, '#8A2E22', 0); circ(0, 0, 120, PAL.coral, 12); c.beginPath(); c.moveTo(-60, -20); c.lineTo(-30, -20); c.lineTo(10, -56); c.lineTo(10, 56); c.lineTo(-30, 20); c.lineTo(-60, 20); c.closePath(); c.fillStyle = '#FFFBF1'; c.fill(); stroke([[40, -34], [78, 34]], 12, '#FFFBF1'); stroke([[78, -34], [40, 34]], 12, '#FFFBF1'); c.restore() }
function robot(x, y, s, t, reach) { // little robot with a feather arm; reach 0..1 moves the arm toward (x+..)
  c.save(); c.translate(x, y); c.scale(s, s); rr(-90, 0, 180, 190, 24, '#9AA3C4', 10); rr(-70, -120, 140, 110, 22, '#B9C2E0', 10); circ(-28, -66, 16, PAL.mint, 6); circ(28, -66, 16, PAL.mint, 6); stroke([[-30, -30], [30, -30]], 8); stroke([[0, -120], [0, -170]], 8); circ(0, -178, 12, PAL.coral, 6);
  const ex = lerp(-120, -330, reach), ey = lerp(70, 250, reach); stroke([[-86, 60], [-180, 40], [ex, ey]], 30, INK); stroke([[-86, 60], [-180, 40], [ex, ey]], 16, '#9AA3C4'); feather(ex - 10, ey + 6, 2.4, .8); c.restore() }
function clock(x, y, r, f, mode) { circ(x, y, r, mode === 'dark' ? PAL.nightCard : '#FFFBF1', 9, mode === 'dark' ? PAL.cream : INK); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; stroke([[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], 5, mode === 'dark' ? PAL.cream : INK) } const a = -Math.PI / 2 + f * Math.PI * 2; stroke([[x, y], [x + Math.cos(a) * r * .68, y + Math.sin(a) * r * .68]], 9, PAL.coral); circ(x, y, 9, mode === 'dark' ? PAL.cream : INK) }
function slash(cx, cy, s, col = PAL.coral) { stroke([[cx - 50 * s, cy - 22 * s], [cx + 50 * s, cy - 22 * s]], 16 * s, col); stroke([[cx - 50 * s, cy + 22 * s], [cx + 50 * s, cy + 22 * s]], 16 * s, col); stroke([[cx - 30 * s, cy + 60 * s], [cx + 30 * s, cy - 60 * s]], 14 * s, col) }
// ---------- scenes ----------
function sHook(t) {
  X.board(W, H, 'dark', t); c.save(); cam(1 + t * .006, 540, 950);
  const bT = sm(pr(t, 2.1, 2.7)), gT = sm(pr(t, 3.6, 4.0));
  // panel A: someone else tickles
  limb(400, 760, .62, 'laugh', t, { squirm: t < 3.6 ? 1 : .35 });
  tickler(595 + Math.sin(t * 7) * 14, 656 + Math.sin(t * 9) * 10, Math.PI - .45, .62, PAL.coral);
  X.label('SOMEONE ELSE', 330, 590, 'dark', { align: 'center', size: 44 });
  X.gauge(880, 840, 120, .94, 'dark', { u: pr(t, .3, 1), value: 'LOL' });
  // panel B: you
  c.save(); c.globalAlpha = bT; c.translate(0, (1 - bT) * 80);
  limb(400, 1210, .62, 'flat', t, {}); X.label('YOU', 330, 1040, 'dark', { align: 'center', size: 44, a: bT });
  c.globalAlpha = bT * gT; tickler(595 + Math.sin(t * 7) * 14, 1106 + Math.sin(t * 9) * 10, Math.PI - .45, .62, BLUE); c.restore();
  if (t > 4.6) X.gauge(880, 1270, 120, .04, 'dark', { u: pr(t, 4.6, 5.4), value: 'ZERO' });
  c.restore(); X.headline(["Can't tickle", '*yourself?*'], W, 270, t, -.4, 'dark', 118);
}
function sBrain(t) {
  const t0 = T[1]; X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .2); c.save(); cam(1 + (t - t0) * .008, 540, 900);
  X.headline(['Your *brain*', 'knew first'], W, 290, t, t0, 'cream', 124);
  X.tag('HAND VS BRAIN', 70, 540, 'cream', pr(t, t0 + .5, t0 + .8));
  const bx = 110, bw = 860, u1 = sm(pr(t, t0 + .8, t0 + 1.9)), u2 = sm(pr(t, t0 + 1.8, t0 + 3.2));
  X.label('BRAIN PREDICTS', bx, 800, 'cream', { size: 50, a: clamp(u1 * 3) }); if (u1 > .02) rr(bx, 850, Math.max(110, 380 * u1), 110, 55, LIL, 8);
  X.label('HAND TOUCHES', bx + 260, 1030, 'cream', { size: 50, a: clamp(u2 * 3) }); if (u2 > .02) rr(bx + 260, 1080, Math.max(110, 540 * u2), 110, 55, BLUE, 8);
  if (t > t0 + 2.0) { c.save(); c.setLineDash([14, 12]); stroke([[bx + 260, 790], [bx + 260, 1260]], 6, PAL.coral); c.restore(); X.label('TOUCH', bx + 260, 1300, 'cream', { align: 'center', size: 38, color: PAL.coral, a: pr(t, t0 + 2.0, t0 + 2.4) }) }
  if (u1 > .5) X.faceOn(bx + 440, 905, .8, t < t0 + 2.6 ? 'happy' : 'proud', t, {});
  c.restore();
}
function head(x, y, s, t, o = {}) { // side-view head with brain + cerebellum at the back-bottom (illustration)
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-250, 60); c.bezierCurveTo(-330, -260, 60, -340, 230, -170); c.bezierCurveTo(260, -110, 250, -60, 320, -10); c.lineTo(250, 30); c.lineTo(270, 80); c.bezierCurveTo(240, 220, 120, 290, -40, 300); c.bezierCurveTo(-150, 300, -250, 230, -250, 60); c.closePath(); c.fillStyle = 'rgba(246,239,223,.08)'; c.fill(); c.lineWidth = 12; c.strokeStyle = PAL.cream; c.stroke();
  c.beginPath(); c.ellipse(-20, -90, 190, 130, -.1, 0, 7); c.fillStyle = '#F2A7B5'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
  const pulse = 1 + (o.pulse ? Math.sin(t * 8) * .05 : 0); c.save(); c.translate(-150, 110); c.scale(pulse, pulse); c.beginPath(); c.ellipse(0, 0, 105, 70, .2, 0, 7); c.fillStyle = LIL; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); for (let i = -1; i <= 1; i++) stroke([[-70, i * 24], [70, i * 24 + 8]], 6, LILD); c.restore(); c.restore();
}
function sMeet(t) {
  const t0 = T[2]; X.board(W, H, 'dark', t); c.save(); const cut = sm(pr(t, t0 + 1.5, t0 + 2.0));
  cam(1 + (t - t0) * .006, 540, 900);
  X.headline(['Meet the', '*cerebellum*'], W, 290, t, t0, 'dark', 112);
  if (cut < 1) { c.save(); c.globalAlpha = 1 - cut; head(540, 1000, 1.25, t, { pulse: t > t0 + .8 }); X.leader(400, 1140, 160, 1360, 'CEREBELLUM', 'dark', { u: pr(t, t0 + .5, t0 + 1.3), size: 36 }); c.restore() }
  if (cut > 0) { c.save(); c.globalAlpha = cut; c.translate(540, 1050); c.scale(lerp(.6, 1, outBack(cut)), lerp(.6, 1, outBack(cut))); c.translate(-540, -1050); cb(540, 1020, .95, { mood: t > t0 + 3.1 ? 'smug' : 'happy', pose: t > t0 + 3.1 ? 'hips' : 'idle' }, t); c.restore() }
  if (t > t0 + 1.9) X.label('JOB: PREDICT', 540, 560, 'dark', { align: 'center', size: 52, color: '#7C95FF', a: pr(t, t0 + 1.9, t0 + 2.3) });
  if (t > t0 + 3.1) X.label('HOBBY: SPOILERS', 540, 640, 'dark', { align: 'center', size: 44, color: PAL.amber, a: pr(t, t0 + 3.1, t0 + 3.5) });
  c.restore();
}
function sPredict(t) {
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26); X.tag('PART #1 · YOUR OWN TOUCH', 70, 190, 'cream', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .008, 540, 950);
  X.headline(['Brain *predicts*'], W, 340, t, t0 + .1, 'cream', 118);
  cb(190, 1030, .45, { mood: t < t0 + 2.3 ? 'curious' : 'smug', pose: 'idle' }, t);
  const reach = sm(pr(t, t0 + 1.0, t0 + 4.2)); limb(680, 1190, .72, 'happy', t, { squirm: 0 });
  tickler(lerp(300, 460, reach), lerp(640, 964, reach), .9, .72, BLUE);
  const g = pr(t, t0 + 2.3, t0 + 2.8); if (g > 0) { feather(505, 1020, .9, .72, .8 * g, true); X.leader(540, 1030, 600, 900, 'PREDICTED TOUCH', 'cream', { u: g, size: 30 }) }
  c.restore();
}
function sMute(t) {
  const t0 = T[4]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .009, 540, 900);
  X.headline(['Signal *muted*'], W, 290, t, t0, 'dark', 124);
  const shrink = 1 - sm(pr(t, t0 + .9, t0 + 1.9)), full = sm(pr(t, t0 - .1, t0 + .4));
  X.label('TICKLE SIGNAL', 110, 510, 'dark', { size: 40 }); X.bar(110, 560, 860, 74, shrink * full, 'dark', { color: PAL.coral });
  const press = pr(t, t0 + .6, t0 + 1.0) > .3;
  cb(330, 1130, .66, { mood: t < t0 + 2.6 ? 'smug' : 'happy', pose: 'point', py: -110 }, t); muteBtn(700, 1050, .75, press);
  if (t > t0 + 2.5) { limb(540, 1330, .46, 'flat', t, {}); }
  if (t > t0 + 2.55) X.stamp('NOPE!', 800, 800, { u: pr(t, t0 + 2.55, t0 + 2.95), rot: 8, size: 86, mode: 'dark' });
  c.restore();
}
function sOther(t) {
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .26); X.tag('PART #2 · SOMEONE ELSE', 70, 190, 'cream', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .009, 540, 950);
  X.headline(['A *stranger*', 'touches'], W, 330, t, t0 + .05, 'cream', 108);
  X.label('TICKLE SIGNAL', 110, 640, 'cream', { size: 38 }); X.bar(110, 690, 860, 66, sm(pr(t, t0 + 1.2, t0 + 1.8)), 'cream', { color: PAL.coral });
  const sh = t > t0 + 1.0; cb(240, 1010, .5, { mood: sh ? 'shock' : 'curious', pose: sh ? 'up' : 'idle' }, t);
  if (sh) for (let i = 0; i < 2; i++) txt('?!', 140 + i * 210, 850 - Math.abs(Math.sin(t * 5 + i)) * 20, 90, PAL.coral, { a: pr(t, t0 + 1 + i * .15, t0 + 1.3) });
  limb(660, 1250, .72, t > t0 + 1.6 ? 'laugh' : 'happy', t, { squirm: t > t0 + 1.6 ? 1 : 0 });
  const k = sm(pr(t, t0 + .5, t0 + 1.5)); tickler(lerp(1300, 912, k) + Math.sin(t * 8) * 10 * k, lerp(1100, 1138, k), Math.PI - .35, .72, PAL.coral);
  c.restore();
}
function sRobot(t) {
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tag('PART #3 · THE DELAY TRICK', 70, 190, 'dark', pr(t, t0, t0 + .3)); c.save(); cam(1 + (t - t0) * .007, 540, 900);
  X.headline(['Add a *delay*'], W, 340, t, t0 + .05, 'dark', 118);
  const f = sm(pr(t, t0 + 1.0, t0 + 5.3)); X.gauge(540, 680, 200, lerp(.05, .93, f), 'dark', { u: pr(t, t0 + .3, .9 + t0), left: 'NOT TICKLY', right: 'TICKLY', value: ''});
  clock(210, 1010, 78, clamp((t - (t0 + 2.0)) / 2.4), 'dark'); X.label('SMALL DELAY', 210, 1130, 'dark', { align: 'center', size: 30, color: PAL.amber, a: pr(t, t0 + 2.0, t0 + 2.4) });
  const reach = sm(pr(t, t0 + 3.2, t0 + 3.9)) * (1 - sm(pr(t, t0 + 6.3, t0 + 6.7)) * .0);
  robot(880, 1060, .78, t, reach); limb(470, 1280, .6, t > t0 + 4.0 ? 'laugh' : 'flat', t, { squirm: t > t0 + 4.0 ? 1 : 0 });
  if (t > T[6] + 5.5) X.poster('TICKLY AGAIN!', 540, 850, { u: pr(t, T[6] + 5.5, T[6] + 5.9), size: 118 });
  c.restore();
}
function card(x, y, w, h, title, u, mode) { X.card(x, y, w, h, mode, { u }); if (u > 0) X.label(title, x + w / 2, y + 62, mode, { align: 'center', size: 40, a: clamp(u * 2), color: mode === 'dark' ? PAL.cream : PAL.ink }) }
function sWhy(t) {
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .26); c.save(); cam(1 + (t - t0) * .008, 540, 900);
  X.headline(['*Mismatch!*'], W, 290, t, t0, 'cream', 130);
  const u1 = pr(t, t0 + .9, t0 + 1.3), u2 = pr(t, t0 + 1.5, t0 + 1.9);
  card(90, 480, 400, 330, 'PREDICTED', u1, 'cream'); card(590, 480, 400, 330, 'FELT', u2, 'cream');
  if (u1 > 0) feather(210, 700, 1.3, .8, clamp(u1 * 1.5), true); if (u2 > 0) feather(770 + Math.sin(t * 6) * 6, 700, 1.0, .8, clamp(u2 * 1.5));
  if (t > t0 + 1.9) { c.save(); c.globalAlpha = pr(t, t0 + 1.9, t0 + 2.3); stroke([[510, 600], [570, 600]], 16, PAL.coral); stroke([[510, 650], [570, 650]], 16, PAL.coral); stroke([[520, 700], [560, 550]], 14, PAL.coral); c.restore() }
  cb(540, 1100, .62, { mood: t < t0 + 2.4 ? 'curious' : 'shock', pose: t < t0 + 2.4 ? 'hold' : 'up' }, t);
  if (t > t0 + 2.9) X.banner('STRANGER ALERT', 540, 1400, { u: pr(t, t0 + 2.9, t0 + 3.3), kind: 'red', size: 78 });
  if (t > t0 + 3.4) X.stamp('GENIUS!', 830, 960, { u: pr(t, t0 + 3.4, t0 + 3.8), rot: -7, size: 76, color: 'mint' });
  c.restore();
}
function sPay(t) {
  const t0 = T[8]; X.board(W, H, 'dark', t); c.save(); cam(1 + (t - t0) * .006, 540, 950);
  X.headline(['Why not', '*yourself?*'], W, 290, t, t0, 'dark', 112);
  cb(560, 1000, .9, { mood: t < T[8] + 3.4 ? 'curious' : 'smug', pose: t < T[8] + 3.4 ? 'idle' : 'hips' }, t);
  limb(330, 1350, .5, 'flat', t, {}); tickler(640 + Math.sin(t * 7) * 10, 1322, Math.PI - .4, .5, BLUE);
  if (t > T[8] + 1.9 && t < T[8] + 4.9) for (let i = 0; i < 2; i++) txt('!', 400 + i * 270, 560 - Math.abs(Math.sin(t * 5 + i)) * 20, 120, PAL.amber, { a: pr(t, T[8] + 1.9 + i * .1, T[8] + 2.2 + i * .1) });
  if (t > 48.66) X.poster('BIGGEST SPOILER', 540, 590, { u: pr(t, 48.66, 49.06), size: 120 });
  if (t > 50.85) X.poster('IS INSIDE YOU', 540, 740, { u: pr(t, 50.85, 51.25), size: 120 });
  c.restore();
}
const SC = [[0, sHook, 'dark'], [T[1], sBrain, 'cream'], [T[2], sMeet, 'dark'], [T[3], sPredict, 'cream'], [T[4], sMute, 'dark'], [T[5], sOther, 'cream'], [T[6], sRobot, 'dark'], [T[7], sWhy, 'cream'], [T[8], sPay, 'dark']];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; while (i + 1 < SC.length && t >= SC[i + 1][0] - .06) i++;
  const [s, fn, mode] = SC[i]; const u = i ? pr(t, s - .06, s + .18) : 1;
  c.save(); if (u < 1) { SC[i - 1][1](s - .07); c.restore(); c.save(); c.translate((1 - outCubic(u)) * W, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); fn(t) } else fn(t); c.restore();
  X.progress(W, 150, t / DUR, mode);
  X.caption(CAPS, t, KEYS, W, 1535, 'n');
  c.restore();
}
