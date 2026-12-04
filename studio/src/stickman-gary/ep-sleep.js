// 2026-12-05 Professor Kaalu rage-bait + science: all-nighters are not "hard work" (17 h awake ~ 0.05% BAC on some tests; 24 h ~ 0.10%).
// Sources: Williamson & Feyer 2000, Occup Environ Med 57:649 (17-19 h awake: performance on some tests equal or worse than 0.05% BAC; longer: up to 0.1%); NIOSH (17 h ~0.05%, 24 h ~0.10%).
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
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
const T = L.map(l => l.s), E = L.map(l => l.e);
const KAL = { ...KALU_LOOKS[14], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[14], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function P(look, face, x, y, sc, o = {}) { man({ ...look, x, y, s: sc, face, ...o }) }
const CAPK = /^(disagree|hard|eleven|seventeen|alcohol|twenty|drunk|potato|sleep(?![?\w])|charging)/i;
const FL = 1560;
// ---------- room (Battery's study at dawn) ----------
function roomBG(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2B2F55'); g.addColorStop(.55, '#E39A6B'); g.addColorStop(1, '#F6D9A8'); c.fillStyle = g; c.fillRect(-1200, -600, 3500, 3000);
  // window with sunrise
  oval(210, 820, 120, 120, '#FF8F4A', 0, INK, 0);
  for (let i = 0; i < 4; i++) { const x = 560 + i * 120; rect(x, 360 - (i % 2) * 40, 90, 120 + (i % 2) * 40, '#3b3f6b', 6, INK, 1) }
  rect(-1200, FL, 3500, 700, '#8A6B4E', 0, INK, 0); line([[-1200, FL], [2300, FL]], 8, INK, 1);
  // desk
  rect(420, 1180, 420, 30, '#5A3E2B', 6, INK, 1.2); rect(440, 1210, 24, 350, '#5A3E2B', 4, INK, 1); rect(800, 1210, 24, 350, '#5A3E2B', 4, INK, 1);
  for (let i = 0; i < 4; i++) { rect(440 + i * 0 + (i < 2 ? i * 48 : 300 + (i - 2) * 48) , 1110, 38, 70, ['#2BA6A0', '#E8553D', '#2BA6A0', '#F5B63A'][i], 6, INK, 1) } // energy cans
}
function laptop(t, mode) { // mode 0 blank glow, 1 email unsent, 2 email with subject
  rect(500, 1000, 270, 180, '#14181F', 10, INK, 1.4); rect(512, 1012, 246, 156, mode ? '#F6EFDF' : '#8FD6F5', 6, INK, .8);
  if (mode) { c.save(); c.font = `800 18px ${X.FONT.mono}`; c.fillStyle = '#1B1E2E'; c.fillText('TO: BOSS', 526, 1040); c.fillText('4:02 AM', 670, 1040); if (mode === 2) { c.fillText('SUBJECT:', 526, 1076); c.font = `800 27px ${X.FONT.mono}`; c.fillStyle = '#C0392B'; c.fillText('I LOVE POTATO', 526, 1118) } else c.fillText('SUBJECT: ...', 526, 1076); c.restore() }
}
function roomScene(t, a, b, o = {}) {
  const u = pr(t, a, b), kk = talking('k', t), bb = talking('b', t), tt = t - a; c.save();
  cam(o.cx || 640, o.cy || 1120, lerp(o.z0 || 1, o.z1 || 1.08, sm(u))); roomBG(t);
  P(KAL, kF(o.kface ? o.kface(tt, kk) : { mouth: kk ? 'open' : 'smile', open: flap(t, kk), brow: .3, look: [.6, 0] }), 280, FL, .8, { arms: o.kArms || [[-80, 80, -30, 170], [80, 70, 90, 150]], lean: Math.sin(t * 2) * .01 });
  const hop = o.bhop ? o.bhop(tt) : 0;
  P(BAT, bF(o.bface(tt, bb)), 960, FL, .8, { arms: o.bArms ? o.bArms(tt) : [[-60, 60, -50, 150], [60, 60, 50, 150]], hop, lean: o.blean ? o.blean(tt) : 0, tilt: o.btilt ? o.btilt(tt) : 0 });
  laptop(t, o.lap || 0); if (o.after) o.after(tt);
  c.restore();
}
const sleepyEyes = (tt) => ({ eye: .55, pupil: .3, brow: -.5, mouth: 'wobble', look: [0, .5] });
function sceneHook(t) {
  roomScene(t, 0, T[1] - .05, { z0: 1, z1: 1.07, cx: 640, cy: 1150, blean: (tt) => .08 + Math.sin(tt * 1.2) * .03, bArms: () => [[-60, 90, -40, 190], [60, 90, 40, 190]], bface: (tt, b) => ({ ...sleepyEyes(tt), mouth: 'frown' }), btilt: (tt) => .1 + Math.sin(tt * 1.2) * .06, kArms: [[-90, 60, -40, 150], [90, 50, 110, 100]],
    kface: (tt, k) => ({ mouth: k ? 'grin' : 'smile', open: flap(t, k), brow: .6, eye: .95, look: [.7, 0] }) });
  X.headline(['ALL-NIGHTER = *HARD WORK?*'], W, 215, t, .5, 'dark', 92);
}
function sceneRage(t) {
  const a = T[1] - .05; roomScene(t, a, T[2] - .05, { z0: 1.12, z1: 1.2, cx: 700, cy: 1130, bhop: (tt) => Math.abs(Math.sin(tt * 7)) * 50 * (1 - pr(tt, 0, 2.2)),
    bface: (tt, b) => ({ mouth: b ? 'scream' : 'open', open: flap(t, b), brow: 1, eye: 1.35, pupil: .2, look: [-.5, 0] }),
    bArms: (tt) => [[-90, -20, -190 + Math.sin(tt * 13) * 25, -170], [90, -20, 200 + Math.sin(tt * 12) * 25, -170]], btilt: (tt) => Math.sin(tt * 8) * .07,
    kArms: [[-60, 110, 30, 90], [60, 110, -20, 90]], kface: (tt) => ({ mouth: 'smile', brow: -.3, eye: .8, look: [.7, 0] }) });
}
// ---------- board scenes ----------
function stage(t, mode, tintName, tagTxt, src) {
  X.board(W, H, mode, t); X.tint(W, H, tintName, mode === 'dark' ? .1 : .2); X.tag(tagTxt, 56, 64, mode); X.source(src, W, 95, mode); X.progress(W, 170, t / DUR, mode);
  c.save(); c.fillStyle = mode === 'dark' ? 'rgba(246,239,223,.06)' : 'rgba(27,30,46,.07)'; c.fillRect(0, 1190, W, 800); c.fillStyle = mode === 'dark' ? X.PAL.cream : X.PAL.ink; c.fillRect(0, 1190, W, 6); c.restore();
}
function presenters(t, kf, bf, kArm, bArm) {
  const kk = talking('k', t), bb = talking('b', t), FY = 1740, S2 = .62;
  P(KAL, kF({ mouth: kk ? 'open' : 'smile', open: flap(t, kk), brow: .5, look: [.2, -.6], ...kf }), 280, FY, S2, { arms: kArm || [[-70, 70, -40, 160], [80, -30, 150, -170 + Math.sin(t * 3) * 8]], lean: Math.sin(t * 2) * .01 });
  P(BAT, bF({ mouth: bb ? 'scream' : 'smile', open: flap(t, bb), brow: .3, look: [-.4, -.6], ...bf }), 810, FY, S2, { arms: bArm || [[-60, 70, -50, 150], [60, 70, 50, 150]], lean: -.02 });
}
function bacScene(t, a, b, hours, f, val, wow) {
  stage(t, 'cream', 'sky', 'SCIENCE', 'WILLIAMSON & FEYER · NIOSH'); X.headline([`*${hours} HOURS* AWAKE`], W, 300, t, a + .05, 'cream', 130);
  X.card(110, 440, 860, 700, 'cream', { u: X.pr(t, a, a + .35) });
  X.gauge(540, 880, 300, f, 'cream', { u: X.pr(t, a + .3, a + 1.3), left: 'SHARP', right: 'IMPAIRED', value: `${val} BAC` });
  X.chip('BRAIN ≈ BLOOD ALCOHOL', 540, 1085, { center: true, size: 30 });
  if (wow) { const lu = X.pr(t, a + 2.6, a + 3.4); X.leader(783, 704, 660, 560, 'DRUNK-DRIVING LIMIT (US)', 'cream', { u: lu, size: 26, fill: X.PAL.coral, side: 'left' }); X.bubble(val, 800, 560, { u: X.pr(t, a + 1.8, a + 2.3), color: 'amber', r: 122 }) }
}
function sceneBAC1(t) { const a = T[2] - .05; bacScene(t, a, E[2], 17, .5, '0.05%', false); presenters(t, {}, { mouth: 'wobble', brow: -.3, eye: .9 }, null, [[-60, 70, -50, 150], [60, 70, 50, 150]]) }
function sceneBAC2(t) { const a = T[3] - .05; bacScene(t, a, E[3], 24, 1, '0.10%', true); presenters(t, { mouth: talking('k', t) ? 'scream' : 'grin', open: flap(t, true), brow: 1, eye: 1.2 }, { mouth: 'scream', open: .8, brow: 1, eye: 1.4, pupil: .2 }, [[-90, -20, -170, -160], [90, -20, 170, -160]], [[-60, -20, -30, -150], [60, -20, 30, -150]]) }
function sceneEmail1(t) {
  const a = T[4] - .05; roomScene(t, a, T[5] - .05, { z0: 1.25, z1: 1.45, cx: 760, cy: 1100, lap: 1, bface: (tt, b) => ({ mouth: b ? 'scream' : 'wobble', open: flap(t, b), brow: 1, eye: 1.4, pupil: .18, look: [-.8, .2] }), bArms: (tt) => [[-60, -10, 0, -150], [60, -10, 10, -150]], kArms: [[-80, 80, -30, 170], [80, 60, 60, 160]], kface: () => ({ mouth: 'smile', brow: .2, eye: .9, look: [.8, 0] }) });
}
function sceneEmail2(t) {
  const a = T[5] - .05, u = pr(t, a, a + 2.4), stamp = X.pr(t, a + 2.7, a + 3.2); roomScene(t, a, T[6] - .05, { z0: 1.3, z1: 1.4, cx: 760, cy: 1100, lap: 2, bface: (tt) => ({ mouth: 'wobble', brow: 1, eye: 1.1, pupil: .2, look: [-.5, .3] }), bArms: (tt) => [[-40, 0, 20, -125], [40, 0, -10, -125]], btilt: (tt) => -.1,
    kArms: [[-80, 40, -30, 150], [80, -30, 30, 60]], kface: (tt, k) => ({ mouth: 'grin', brow: .6, eye: .7, look: [.8, 0] }),
    after: () => { X.stamp('SENT!', 820, 930, { u: stamp, color: 'coral', rot: -8, size: 60, mode: 'cream' }) } });
  void u;
}
function sceneFix(t) {
  const a = T[6] - .05, b = E[6], fill = sm(pr(t, a + 1.2, a + 4)); stage(t, 'cream', 'mint', 'THE FIX', 'NIOSH · WILLIAMSON & FEYER');
  X.headline(['SLEEP = *CHARGING*'], W, 310, t, a + .05, 'cream', 118);
  X.card(110, 450, 860, 680, 'cream', { u: X.pr(t, a, a + .3) });
  c.save(); c.translate(540, 800); const bu = X.outBack(X.pr(t, a + .3, a + .9)); c.scale(bu, bu); c.fillStyle = '#FFFBF1'; c.lineWidth = 12; c.strokeStyle = X.PAL.ink; c.beginPath(); c.roundRect(-250, -130, 500, 260, 36); c.fill(); c.stroke(); c.fillStyle = X.PAL.ink; c.beginPath(); c.roundRect(250, -50, 40, 100, 12); c.fill();
  const col = fill < .35 ? X.PAL.coral : fill < .7 ? X.PAL.amber : '#7BC367'; c.fillStyle = col; c.beginPath(); c.roundRect(-226, -106, 452 * lerp(.06, 1, fill), 212, 24); c.fill();
  c.fillStyle = X.PAL.ink; c.font = `110px ${X.FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${Math.round(lerp(5, 100, fill))}%`, 0, 6); c.restore();
  c.save(); c.strokeStyle = X.PAL.ink; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(830, 800); c.bezierCurveTo(930, 800, 930, 980, 800, 1010); c.stroke(); c.restore(); X.label('YOUR BRAIN', 540, 1040, 'cream', { size: 40, align: 'center' });
  X.stamp('GENIUS!', 770, 560, { u: X.pr(t, a + 3.2, a + 3.7), color: 'mint', rot: -7, size: 62, mode: 'cream' });
  presenters(t, { mouth: talking('k', t) ? 'open' : 'grin', brow: .6 }, { eyes: 'closed', mouth: 'smile', brow: .4 }, [[-70, 70, -40, 160], [80, -30, 150, -170 + Math.sin(t * 3) * 8]], [[-60, 70, -50, 150], [60, 70, 50, 150]]);
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .05) sceneRage(t);
  else if (t < T[3] - .05) sceneBAC1(t);
  else if (t < T[4] - .05) sceneBAC2(t);
  else if (t < T[5] - .05) sceneEmail1(t);
  else if (t < T[6] - .05) sceneEmail2(t);
  else sceneFix(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, CAPK, W, 1835, ln && ln.sp);
  c.restore();
}
export const cues = [];
