// 2026-11-29 WHAT-IF-style fact reel: Felix Baumgartner's supersonic space jump (Red Bull Stratos, 14 Oct 2012). Stickman engine.
// Facts (sources: Red Bull Stratos final data, Guinness World Records, Wikipedia): exit 38,969 m, Mach 1.25 = 1,357.6 km/h, supersonic 34 s after exit, max speed at 50 s, thin air = less drag.
// Look: Kalu spiky-teal-tee, Battery quiff-green-tee. Fast motion: chase cams, whip cuts, speed lines. Clean screen: captions + speed/altitude readouts.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, walk } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const T = L.map(l => l.s), E = L.map(l => l.e);
const KAL = { ...KALU_LOOKS[2], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[1], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const FLOOR = 1300;
// ---------- helpers ----------
function cam(cx, cy, z, rot = 0, sx = 0, sy = 0) { c.translate(W / 2 + sx, H / 2 + sy); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, rot, o = {}, off = 0, helmet = false) {
  c.save(); c.translate(px, py); c.rotate(rot);
  man({ ...look, x: 0, y: off * sc, s: sc, face, ...o });
  if (helmet) { const hy = off * sc + sc * (-look.legH - look.torso + 18 - (look.neck || 60) - look.r * .72); c.beginPath(); c.arc(0, hy, sc * look.r * 1.3, 0, 7); c.fillStyle = 'rgba(200,230,255,.16)'; c.fill(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke(); c.beginPath(); c.arc(-sc * look.r * .45, hy - sc * look.r * .5, sc * look.r * .35, 3.6, 4.7); c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke() }
  c.restore();
}
const CEN = (look) => look.legH + look.torso * .5;
function skyGrad(a) { // a 0 ground-blue .. 1 near-space
  const top = [lerp(80, 4, a), lerp(170, 8, a), lerp(240, 28, a)].map(Math.round), bot = [lerp(200, 30, a), lerp(235, 70, a), lerp(255, 140, a)].map(Math.round);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${bot})`); c.fillStyle = g; c.fillRect(-3000, -3000, 8000, 9000);
  if (a > .45) { c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { c.globalAlpha = (a - .45) * 1.8 * (.4 + rnd(i + 9) * .6); c.beginPath(); c.arc(rnd(i) * 1080, rnd(i + 50) * 1920, 1.5 + rnd(i + 3) * 3, 0, 7); c.fill() } c.globalAlpha = 1 }
}
function cloud(x, y, s, al = 1) { c.save(); c.globalAlpha = al; c.fillStyle = '#fff'; c.strokeStyle = 'rgba(0,0,0,.0)'; for (const [dx, dy, r] of [[-70, 10, 46], [-20, -18, 62], [40, -4, 54], [90, 14, 38], [10, 24, 50]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill() } c.restore() }
function earthArc(cy, R, glow = 1) { c.save(); c.beginPath(); c.arc(540, cy, R, 0, 7); c.fillStyle = '#2d78c8'; c.fill(); c.lineWidth = 16; c.strokeStyle = `rgba(150,215,255,${.9 * glow})`; c.stroke(); c.clip(); c.fillStyle = '#4aa05a'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(540 + (rnd(i) - .5) * 1400, cy - R + 90 + rnd(i + 3) * 260, 140 + rnd(i + 5) * 120, 40 + rnd(i + 7) * 40, 0, 0, 7); c.fill() } c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(540 + (rnd(i + 20) - .5) * 1500, cy - R + 40 + rnd(i + 4) * 300, 110 + rnd(i + 6) * 90, 22, 0, 0, 7); c.fill() } c.restore() }
function streaks(t, v, n = 26, alpha = .55) { c.save(); c.strokeStyle = '#fff'; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = rnd(i * 3 + 1) * 1200 - 60, len = 240 + rnd(i + 8) * 500, sp = v * (.6 + rnd(i + 2) * .8), y = 1920 + 300 - ((t * sp + rnd(i + 5) * 2600) % 2800); c.globalAlpha = alpha * (.4 + rnd(i + 11) * .6); c.lineWidth = 3 + rnd(i + 4) * 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + len); c.stroke() } c.restore() }
function rushClouds(t, v, dens = 7) { for (let i = 0; i < dens; i++) { const sp = v * (.7 + rnd(i) * .7), y = 2300 - ((t * sp + rnd(i + 3) * 2600) % 2700); cloud(rnd(i + 1) * 1100, y, 1.3 + rnd(i + 7) * 1.5, .9) } }
// ---------- terrace ----------
const TER = { st0: 720 };
function terraceBG(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#FF9A6B'); g.addColorStop(.45, '#FFCF8A'); g.addColorStop(1, '#FFE9B8'); c.fillStyle = g; c.fillRect(-1500, -500, 4200, 3200);
  oval(820, 520, 110, 110, '#FFE27A', 8, INK, 2);
  for (let i = 0; i < 7; i++) { const x = -300 + i * 330, h = 360 + rnd(i) * 360; rect(x, FLOOR - 120 - h, 270, h + 120, i % 2 ? '#C98B6B' : '#B7745A', 8, INK, 1.4); for (let k = 0; k < 6; k++) rect(x + 30 + (k % 3) * 70, FLOOR - 120 - h + 50 + Math.floor(k / 3) * 90, 46, 56, '#FFEFC0', 5, INK, .8) }
  // water tank
  rect(60, FLOOR - 640, 260, 300, '#2f4858', 8, INK, 1.6); for (const lx of [90, 290]) line([[lx, FLOOR - 340], [lx, FLOOR - 140]], 10, INK, .6);
  // clothesline
  line([[-100, FLOOR - 640], [1250, FLOOR - 600]], 5, INK, .5); for (let k = 0; k < 4; k++) { const x = 260 + k * 230, sw = Math.sin(t * 3 + k) * 14; shape([[x, FLOOR - 630], [x + 90, FLOOR - 630], [x + 100 + sw, FLOOR - 470], [x + sw * .5, FLOOR - 470]], ['#E8607A', '#F2C230', '#4DA3D8', '#7A4FC9'][k], 6, INK, 1) }
  // floor
  rect(-1500, FLOOR, 2700, 900, '#C9B98A', 0, INK, 0); line([[-1500, FLOOR], [TER.st0 + 20, FLOOR]], 10, INK, 1);
  rect(-1500, FLOOR + 6, 1700, 14, '#A89868', 0, INK, 0)
}
function stairs() { // steps descending to the right from terrace edge
  for (let n = 0; n < 6; n++) { const x = TER.st0 + n * 130, y = FLOOR + n * 80; rect(x, y, 140, 1200, n % 2 ? '#B9A878' : '#C9B98A', 8, INK, 1.2); line([[x, y], [x + 130, y]], 8, INK, .6) }
  line([[TER.st0 + 10, FLOOR - 220], [TER.st0 + 760, FLOOR + 400]], 12, INK, 1); for (let n = 0; n < 4; n++) { const x = TER.st0 + 10 + n * 170, y = FLOOR - 220 + n * 160; line([[x, y], [x, y + 200]], 8, INK, .6) }
}
// ---------- final stairs ----------
function sceneStairsTop(t) { // L4 Battery at top of the stairs, knees knocking
  const u = t - T[4]; c.save(); const z = lerp(1.1, 1.55, sm(pr(t, T[4], E[4]))); cam(lerp(640, 760, sm(pr(t, T[4], E[4]))), 1060, z, Math.sin(t * 4) * .01, 0, 0); terraceBG(t); stairs();
  const tb = talking('b', t);
  puppet(KAL, kF({ mouth: 'smile', brow: .3, look: [.8, 0] }), 330, FLOOR, .95, 0, { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: Math.sin(t * 3) * .015 });
  const kn = Math.sin(u * 30) * 18;
  puppet(BAT, bF({ mouth: tb ? 'open' : 'wobble', open: flap(t, tb), brow: 1, eye: 1.2, pupil: .2, look: [.8, .8] }), 640, FLOOR, .95, 0, { legs: [[-40 + kn, -150, -70, 0], [40 - kn, -150, 70, 0]], arms: [[-60, 60, -30, 170], [60, 60, 40, 170]], lean: .09, tilt: Math.sin(u * 20) * .05, squash: .1 }, 0);
  c.restore();
}
function sceneFaint(t) { // L5 Battery goes down 3 steps and faints
  const u = t - T[5]; c.save(); const x0 = 700, sx = Math.sin(t * 50) * (u > 1.55 && u < 1.9 ? 10 : 0); cam(lerp(560, 640, sm(pr(t, T[5], T[5] + 1.8))), lerp(1080, 1200, sm(pr(t, T[5], T[5] + 1.8))), lerp(1.15, .95, sm(pr(t, T[5] + 1.2, T[5] + 2.2))), 0, sx, 0); terraceBG(t); stairs();
  const step = (n) => ({ x: x0 + n * 130 - 40, y: FLOOR + n * 80 }); let bp, rot = 0, bo = {}, face = bF({ mouth: 'wobble', brow: 1, eye: 1.2, pupil: .2, look: [.6, .8] });
  const s1 = pr(u, .1, .5), s2 = pr(u, .5, .95), s3 = pr(u, .95, 1.35);
  if (u < 1.35) { const n = u < .5 ? 0 : u < .95 ? 1 : 2; const a = n === 0 ? step(0) : step(n), b = step(n + 1), k = n === 0 ? s1 : n === 1 ? s2 : s3; bp = { x: lerp(n === 0 ? 640 : a.x, b.x, sm(k)), y: lerp(a.y, b.y, sm(k)) - Math.sin(Math.PI * k) * 40 }; bo = { ...walk(u * 9, .5), lean: .06, arms: [[-60, 60, -30, 170], [60, 60, 40, 170]] }; }
  else { const f = pr(u, 1.35, 1.95); bp = { x: step(3).x + 20 * f, y: step(3).y - Math.sin(Math.PI * f) * 120 + 40 * f }; rot = -f * (Math.PI * .5); bo = { arms: [[-90, -20, -150, -150], [90, -20, 150, -150]], legs: [[-40, -150, -70, 0], [40, -150, 70, 0]] }; face = bF({ mouth: 'open', open: .3, brow: -.4, eye: .4, pupil: .5, look: [0, 0] }) }
  puppet(KAL, kF({ mouth: u > 1.5 ? 'grin' : 'smile', brow: .4, look: [.8, 0] }), 330, FLOOR, .95, 0, { arms: u > 1.7 ? [[-60, 110, -80, 200], [70, 10, 100, -10]] : [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: Math.sin(t * 3) * .015 });
  puppet(BAT, face, bp.x, bp.y, .95, rot, bo, u >= 1.35 ? CEN(BAT) * .0 : 0);
  c.restore();
}

// ---------- scene 1: hook (calm) ----------
const TJ = () => T[0] + (E[0] - T[0]) * .5;
function capsule(x, y) { c.save(); c.translate(x, y); line([[-90, -250], [-30, -900]], 5, INK, .5); line([[90, -250], [30, -900]], 5, INK, .5); oval(0, -1250, 520, 380, '#EAF3FF', 8, INK, 1.6); rect(-200, -250, 400, 330, '#F2F4F8', 8, INK, 1.6); rect(-200, -250, 400, 70, '#E0463C', 8, INK, 1.2); oval(-60, -90, 60, 60, '#BFE4F5', 6, INK, 1); rect(120, -175, 110, 230, '#222831', 6, INK, 1); rect(200, 60, 120, 18, '#C8CDD6', 6, INK, 1); c.restore() }
function sceneJump(t) {
  const tj = TJ(); c.save();
  if (t < tj + .5) {
    skyGrad(.9); earthArc(3500, 2050);
    const k = sm(pr(t, 0, tj + .5)), z = lerp(1.1, 1.32, k); c.save(); cam(lerp(560, 620, k), 1010, z); capsule(540, 1000);
    const u = Math.max(0, t - tj), sal = pr(t, .45, .95) * (1 - pr(t, tj - .5, tj - .3));
    const arms = sal > .01 ? [[-60, 110, -80, 200], [70, -10, 110, -110 - 40 * (1 - sal)]] : [[-60, 110, -80, 200], [60, 110, 80, 200]];
    puppet(KAL, kF({ mouth: t < tj ? 'grin' : 'open', brow: t < tj ? .5 : 1, look: [.7, .3], eye: 1.1 }), 650 + u * 90, 1078 + 900 * u * u, .42, -u * 1.6, { arms, lean: .25 * pr(t, tj - .15, tj + .15) }, 0, true);
    c.restore();
  } else sceneFall(t);
  c.restore();
}
function sceneFall(t) {
  const a = lerp(.92, .8, pr(t, TJ(), E[0])); skyGrad(a); earthArc(lerp(2700, 2150, pr(t, TJ(), E[0])), 2000);
  for (let i = 0; i < 5; i++) { const y = 2300 - ((t * (200 + rnd(i) * 120) + rnd(i + 3) * 2600) % 2700); cloud(rnd(i + 1) * 1100, y, 1.2 + rnd(i + 7) * 1.3, .85) }
  const fl = Math.sin(t * 9) * .6, ky = 900 + Math.sin(t * 2.1) * 25;
  puppet(KAL, kF({ mouth: 'scream', open: .8, brow: .9, eye: 1.25, pupil: .24, look: [.8, .3] }), 540 + Math.sin(t * 1.7) * 30, ky, .66, Math.PI / 2 + Math.sin(t * 3) * .05, { arms: [[-90, 40 + fl * 30, -190, -60 + fl * 40], [90, 40 - fl * 30, 190, -60 - fl * 40]], legs: [[-30 + fl * 12, -120, -70 + fl * 30, 0], [30 - fl * 12, -120, 70 - fl * 30, 0]] }, CEN(KAL), true);
  const rt = T[0] + (E[0] - T[0]) * .82, ru = pr(t, rt, rt + 1.0); if (ru > 0 && ru < 1) { c.save(); c.globalAlpha = .55 * (1 - ru); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.ellipse(540, ky, 90 + ru * 520, 60 + ru * 380, 0, 0, 7); c.stroke(); c.restore() }
}
// ---------- scene 2: banter (acting) ----------
function sceneBanter(t) {
  const u = t - T[1], tb = talking('b', t), push = sm(pr(t, T[1], E[1])); c.save();
  cam(lerp(520, 610, push), 1000, lerp(.95, 1.14, push), 0, 0, 0); terraceBG(t); stairs();
  const burst = u < .7 ? Math.abs(Math.sin(u * 8)) * 90 : 0, early = u < 1.1;
  puppet(KAL, kF({ mouth: u > 1.8 ? 'grin' : 'smile', brow: -.2, eye: u > 1.8 ? .75 : .9, look: [.7, 0] }), 330, FLOOR, .95, 0, { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: Math.sin(t * 3) * .012, tilt: .03 });
  const bArms = early ? [[-70, -20, -170 + Math.sin(u * 14) * 20, -170], [70, -20, 190 + Math.sin(u * 13) * 20, -170]] : [[-60, -30, -50, -220], [60, -30, 50, -220]];
  puppet(BAT, bF({ mouth: 'scream', open: flap(t, tb), brow: 1, eye: 1.25, pupil: .2, look: [-.5, 0] }), 760, FLOOR - burst, .95, 0, { arms: bArms, lean: -.06, tilt: Math.sin(u * 9) * .06 * (1 - pr(u, 1.5, 3)) });
  c.restore();
}
// ---------- scene 3: height + thin air (signature explainer, dark board) ----------
const SCALE = { y0: 1450, y1: 600 }; const hy = (km) => SCALE.y0 - km / 39 * (SCALE.y0 - SCALE.y1);
function sceneHeight(t) {
  const a = T[2] - .05, b = E[2], mid = a + (b - a) * .5; X.board(W, H, 'dark', t); X.tag('FACT', 56, 64, 'dark'); X.source('RED BULL STRATOS · 2012', W, 95, 'dark'); X.progress(W, 170, t / DUR, 'dark');
  if (t < mid) {
    X.headline(['*39 KM* UP'], W, 330, t, a + .05, 'dark', 150);
    X.card(120, 500, 840, 1060, 'dark', { u: X.pr(t, a, a + .4) });
    const k = sm(pr(t, a + .4, mid - .35)), km = 39 * k, ax = 300; c.save(); c.strokeStyle = X.PAL.muteDark; c.lineWidth = 6; c.beginPath(); c.moveTo(ax, hy(0)); c.lineTo(ax, hy(39)); c.stroke();
    for (const [v, lab] of [[0, 'GROUND'], [8.8, 'EVEREST'], [11, 'AIRLINER'], [39, 'THE JUMP']]) { const shown = km >= v - .05; c.globalAlpha = shown ? 1 : .35; c.beginPath(); c.moveTo(ax - 22, hy(v)); c.lineTo(ax + 22, hy(v)); c.stroke(); const left = v === 8.8, lx = left ? ax - 60 : ax + 60, al = left ? 'right' : 'left'; X.label(lab, lx, hy(v) - 18, 'dark', { size: 36, align: al }); X.label(v === 0 ? '0 km' : `${v === 8.8 ? '9' : v} km`, lx, hy(v) + 24, 'dark', { size: 30, font: X.FONT.mono, color: X.PAL.blueSoft, align: al }) }
    c.globalAlpha = 1; c.fillStyle = X.PAL.blue; c.beginPath(); c.arc(ax, hy(km), 26, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = X.PAL.cream; c.stroke(); c.restore();
    X.chip(`${Math.round(km)} km`, ax + 330, hy(km), { size: 40 });
  } else {
    X.headline(['AIR IS *THIN*'], W, 330, t, mid + .02, 'dark', 150);
    const u0 = pr(t, mid, mid + .4), panel = (y, h, n, label, col) => { X.card(100, y, 880, h, 'dark', { u: u0 }); if (u0 < .6) return; c.save(); c.beginPath(); c.roundRect(100, y, 880, h, 30); c.clip(); for (let i = 0; i < n; i++) { const bx = 130 + rnd(i * 2 + y) * 820, by = y + 30 + rnd(i * 2 + 1 + y) * (h - 60), wx = Math.sin(t * (2 + rnd(i) * 2) + i) * 14, wy = Math.cos(t * (2.2 + rnd(i + 3) * 2) + i * 2) * 14; c.fillStyle = col; c.beginPath(); c.arc(bx + wx, by + wy, 9, 0, 7); c.fill() } const fy = y + 40 + ((t * 120) % (h - 130)); c.strokeStyle = X.PAL.cream; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(540, fy, 24, 0, 7); c.moveTo(540, fy + 24); c.lineTo(540, fy + 96); c.moveTo(490, fy + 54); c.lineTo(590, fy + 54); c.stroke(); c.restore(); X.label(label, 130, y - 30, 'dark', { size: 44, color: col }) };
    panel(560, 420, 110, 'GROUND: THICK AIR', X.PAL.coral); panel(1110, 420, 7, '39 KM: THIN AIR', X.PAL.blueSoft);
  }
}
// ---------- scene 4: speed (signature explainer, dark board) ----------
function sceneSpeed(t) {
  const a = T[3] - .05, b = E[3], wow = a + (b - a) * .62; X.board(W, H, 'dark', t); X.tag('FACT', 56, 64, 'dark'); X.source('RED BULL STRATOS · 2012', W, 95, 'dark'); X.progress(W, 170, t / DUR, 'dark');
  if (t < wow) X.headline(['*34 SECONDS*', 'TO BEAT SOUND'], W, 300, t, a + .05, 'dark', 118);
  else X.bigNumber(1357, 540, 360, 'dark', { u: pr(t, wow, wow + .9), size: 250 });
  if (t >= wow) { X.label('KM/H', 540, 520, 'dark', { size: 54, align: 'center', color: X.PAL.cream }); X.chip('MACH 1.25', 540, 590, { center: true, size: 40 }) }
  const cy = 700; X.card(110, cy, 860, 420, 'dark', { u: pr(t, a, a + .35) });
  c.save(); c.beginPath(); c.roundRect(110, cy, 860, 420, 30); c.clip(); const g = c.createLinearGradient(0, cy, 0, cy + 420); g.addColorStop(0, '#2d6fcf'); g.addColorStop(1, '#8cc4f2'); c.fillStyle = g; c.fillRect(110, cy, 860, 420);
  for (let i = 0; i < 4; i++) { const y = cy + 520 - ((t * (150 + rnd(i) * 80) + rnd(i + 3) * 900) % 900); cloud(160 + rnd(i + 1) * 700, y, .7 + rnd(i + 7) * .5, .9) }
  puppet(KAL, kF({ mouth: 'scream', open: .8, brow: .9, eye: 1.25, pupil: .24, look: [.8, .3] }), 540 + Math.sin(t * 1.5) * 20, cy + 210 + Math.sin(t * 2) * 10, .3, Math.PI / 2 + Math.sin(t * 3) * .05, { arms: [[-90, 40, -190, -60 + Math.sin(t * 8) * 30], [90, 40, 190, -60 - Math.sin(t * 8) * 30]] }, CEN(KAL), true); c.restore();
  const fs = Math.floor(50 * pr(t, a + .3, wow + .8)); X.chip(`${fs} s`, 150, cy + 44, { size: 38 });
  const rows = [['AIRLINER', 900, '~900', 0], ['SOUND AT 39 KM', 1086, '1,086', .7], ['FELIX', 1357, '1,357', 1.4]];
  rows.forEach(([lab, v, txt, dl], i) => { const y = 1190 + i * 130, u = X.outCubic(pr(t, a + .5 + dl, a + 1.6 + dl)); X.label(lab, 120, y - 36, 'dark', { size: 30, font: X.FONT.mono, color: X.PAL.muteDark }); X.bar(120, y - 6, 700, 38, u * v / 1400, 'dark', { color: i === 2 ? X.PAL.blue : (i === 1 ? X.PAL.coral : '#7C86A8') }); X.label(txt, 960, y + 12, 'dark', { size: 46, align: 'right', a: u }) });
}

// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneJump(t);
  else if (t < T[2] - .05) sceneBanter(t);
  else if (t < T[3] - .05) sceneHeight(t);
  else if (t < T[4] - .05) sceneSpeed(t);
  else if (t < T[5] - .05) sceneStairsTop(t);
  else sceneFaint(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /(sound|faster|39|1,357|thin|fainted|34|50|stairs|Lies)/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
