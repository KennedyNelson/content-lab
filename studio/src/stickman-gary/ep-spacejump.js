// 2026-11-29 WHAT-IF-style fact reel: Felix Baumgartner's supersonic space jump (Red Bull Stratos, 14 Oct 2012). Stickman engine.
// Facts (sources: Red Bull Stratos final data, Guinness World Records, Wikipedia): exit 38,969 m, Mach 1.25 = 1,357.6 km/h, supersonic 34 s after exit, max speed at 50 s, thin air = less drag.
// Look: Kalu spiky-teal-tee, Battery quiff-green-tee. Fast motion: chase cams, whip cuts, speed lines. Clean screen: captions + speed/altitude readouts.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, walk } from './engine.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); WD = w; groups = groupWords(w) }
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
// ---------- HUD ----------
function hudSpeed(kmh, mach) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const x = 60, y = 90, w = 520, h = 210; c.fillStyle = 'rgba(10,14,30,.82)'; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill(); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = '900 38px Inter'; c.fillStyle = '#9AD7FF'; c.fillText('SPEED', x + 26, y + 38); c.textAlign = 'right'; c.font = '900 76px Inter'; c.fillStyle = mach ? '#FFD93B' : '#fff'; c.fillText(`${Math.floor(kmh).toLocaleString('en-US')}`, x + w - 150, y + 108); c.font = '900 36px Inter'; c.fillStyle = '#9AD7FF'; c.textAlign = 'left'; c.fillText('km/h', x + w - 138, y + 116);
  const bx = x + 26, bw = w - 52, by = y + 170; c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(bx, by, bw, 14); c.fillStyle = mach ? '#FFD93B' : '#5BD1FF'; c.fillRect(bx, by, bw * clamp(kmh / 1400), 14); const sx = bx + bw * 1225 / 1400; c.fillStyle = '#fff'; c.fillRect(sx - 3, by - 14, 6, 42); c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('SOUND', sx, by - 26); c.restore() }
function hudAlt(km) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const x = 60, y = 90, w = 520, h = 130; c.fillStyle = 'rgba(10,14,30,.82)'; c.beginPath(); c.roundRect(x, y, w, h, 26); c.fill(); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = '900 38px Inter'; c.fillStyle = '#9AD7FF'; c.fillText('HEIGHT', x + 26, y + 38); c.textAlign = 'right'; c.font = '900 72px Inter'; c.fillStyle = '#fff'; c.fillText(km.toFixed(0), x + w - 130, y + 86); c.font = '900 36px Inter'; c.fillStyle = '#9AD7FF'; c.textAlign = 'left'; c.fillText('km', x + w - 118, y + 94); c.restore() }
// ---------- scene A/B: capsule and jump ----------
function capsule(x, y, door = 1) { c.save(); c.translate(x, y); // balloon strings + balloon (top, partly out of frame)
  line([[-90, -250], [-30, -900]], 5, INK, .5); line([[90, -250], [30, -900]], 5, INK, .5);
  oval(0, -1250, 520, 380, '#EAF3FF', 8, INK, 1.6);
  rect(-200, -250, 400, 330, '#F2F4F8', 8, INK, 1.6); rect(-200, -250, 400, 70, '#E0463C', 8, INK, 1.2); oval(-60, -90, 60, 60, '#BFE4F5', 6, INK, 1);
  rect(120, -175, 110, 230, door ? '#222831' : '#F2F4F8', 6, INK, 1); rect(200, 60, 120, 18, '#C8CDD6', 6, INK, 1); c.restore() }
function sceneJump(t) {
  const tj = 1.5; // leaves the capsule
  const u0 = t < tj ? 0 : t - tj;
  c.save();
  if (t < 1.9) {
    skyGrad(.9); earthArc(3500, 2050);
    const z = lerp(1.1, 1.9, sm(pr(t, 0, 1.45))), cx = lerp(520, 640, sm(pr(t, 0, 1.45))), cy = lerp(980, 1010, sm(pr(t, 0, 1.45)));
    c.save(); cam(cx, cy, z, 0, 0, 0);
    capsule(540, 1000, 1);
    const sal = pr(t, .5, 1.0) * (1 - pr(t, 1.1, 1.2));
    const kx = 640 + (t < tj ? 0 : u0 * 200), ky = 1000 + 80 - 0 + (t < tj ? 0 : 1400 * u0 * u0);
    const arms = sal > .01 ? [[-60, 110, -80, 200], [70, -10, 90 + 20, -160 + 50 * (1 - sal)]] : [[-60, 110, -80, 200], [60, 110, 80, 200]];
    if (t < tj + .25) puppet(KAL, kF({ mouth: 'grin', brow: .6, look: [.6, .3], eye: 1.1 }), 330 + 320, 1078, .42, t < tj ? 0 : -u0 * 3, { arms, lean: t < tj ? 0 : .3 * pr(t, tj, tj + .2) }, 0, true);
    c.restore();
    if (t >= tj) { c.save(); c.fillStyle = '#fff'; c.globalAlpha = .6 * pr(t, tj + .1, tj + .4) * (1 - pr(t, 1.7, 1.9)); c.fillRect(0, 0, W, H); c.restore() }
  } else {
    sceneFall(t, 1.9, 3.3, true);
  }
  c.restore();
}
// falling shot: s0..s1 local range; side chase camera
function sceneFall(t, s0, s1, hook, speedKm = 600, mach = false, shot = 0) {
  const u = t - s0, v = 2600 + u * 800;
  const alt = hook ? lerp(.95, .8, pr(t, s0, s1)) : lerp(.9, .35, pr(t, 10.9, 16.2));
  skyGrad(alt); earthArc(lerp(2500, 1700, pr(t, hook ? s0 : 10.9, hook ? s1 : 16.2) ), 2000, 1);
  rushClouds(t, v, 6); streaks(t, v * 1.1, 20, .5);
  const wob = Math.sin(t * 38) * 8, sx = Math.sin(t * 61) * (hook ? 8 : 5), sy = Math.cos(t * 53) * 6;
  c.save(); c.translate(sx, sy);
  const kx = 540 + Math.sin(t * 3.1) * 40, ky = 960 + Math.sin(t * 2.3) * 30;
  const fl = Math.sin(t * 25);
  const arms = [[-90, 40 + fl * 40, -190, -60 + fl * 60], [90, 40 - fl * 40, 190, -60 - fl * 60]], legs = [[-30 + fl * 20, -120, -70 + fl * 60, 0], [30 - fl * 20, -120, 70 - fl * 60, 0]];
  puppet(KAL, kF({ mouth: 'scream', open: .9, brow: .9, eye: 1.25, pupil: .24, look: [.8, .3] }), kx, ky, hook ? .62 : .66, Math.PI / 2 + Math.sin(t * 5) * .08, { arms, legs, tilt: wob * .01 }, CEN(KAL), true);
  c.restore();
}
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
function sceneBanter(t) { // L1 Battery shouts
  const u = t - T[1], sh = u < .5 ? Math.sin(u * 60) * 6 * (1 - u * 2) : 0;
  c.save(); const z = lerp(.95, 1.2, sm(pr(t, T[1], E[1]))) * (1 + .5 * sm(pr(t, T[1] + 1.4, T[1] + 1.55)) * (1 - sm(pr(t, T[1] + 2.0, T[1] + 2.2))));
  cam(lerp(520, 600, sm(pr(t, T[1], E[1]))), 1000, z, 0, sh, 0); terraceBG(t); stairs();
  const tk = false, tb = talking('b', t), hop = Math.abs(Math.sin(u * 11)) * 70 * (1 - pr(t, E[1] - .5, E[1]));
  puppet(KAL, kF({ mouth: 'smile', brow: .3, look: [.6, 0] }), 330, FLOOR, .95, 0, { arms: [[-110, 90, -20, 160], [110, 90, 20, 160]], lean: Math.sin(t * 3) * .015 });
  puppet(BAT, bF({ mouth: 'scream', open: flap(t, tb), brow: 1, eye: 1.2, pupil: .22, look: [-.5, 0] }), 760, FLOOR - hop, .95, 0, { arms: [[-60, 20 + Math.sin(u * 14) * 30, -170 + Math.sin(u * 14) * 30, -60], [70, 20 + Math.sin(u * 13) * 30, 190, -30 + Math.sin(u * 12) * 40]], lean: -.07, tilt: Math.sin(u * 9) * .08 }, 0);
  c.restore();
}
function sceneAscent(t) { // L2 first half: rising to 39 km
  const u = pr(t, T[2] - .05, 8.6), km = 39 * sm(u) ;
  skyGrad(clamp(km / 39) * .95);
  if (km > 30) earthArc(lerp(2800, 2100, pr(km, 30, 39)), 2000, 1);
  const v = 1500 + 3000 * (1 - u); // clouds fall away fast
  for (let i = 0; i < 9; i++) { const y = ((rnd(i + 3) * 2600 + t * v * (.5 + rnd(i) * .7)) % 2800) - 300; if (km < 24) cloud(rnd(i + 1) * 1100, y, 1.4 + rnd(i + 7) * 1.3, clamp(1 - km / 24)) }
  // plane at about 11 km: passes by
  const py = lerp(-200, 2300, pr(t, 6.95, 7.55)); if (py > -200 && py < 2300) { c.save(); c.translate(900, py); c.scale(-1, 1); rect(-170, -30, 340, 60, '#fff', 7, INK, 1.2); shape([[-40, 0], [60, -190], [110, -190], [70, 0]], '#E6EAF2', 6, INK, 1); shape([[-40, 0], [60, 190], [110, 190], [70, 0]], '#E6EAF2', 6, INK, 1); shape([[130, -30], [175, -110], [195, -110], [175, -30]], '#E6EAF2', 6, INK, 1); c.restore() }
  c.save(); c.translate(Math.sin(t * 17) * 3, Math.sin(t * 13) * 4); capsule(540, 1180 + Math.sin(t * 4) * 12, 1); puppet(KAL, kF({ mouth: 'grin', brow: .5, look: [.2, -.4] }), 700, 1258, .36, 0, { arms: [[-60, 110, -80, 200], [60, 110, 80, 200]] }, 0, true); c.restore();
  hudAlt(km);
}
function sceneAir(t) { // L2 second half: thin air diagram
  const u = t - 8.6; c.fillStyle = '#0B1530'; c.fillRect(-100, -100, W + 200, H + 200);
  const panel = (y, h, n, label, col) => { c.save(); c.fillStyle = 'rgba(255,255,255,.06)'; c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.roundRect(90, y, 900, h, 36); c.fill(); c.stroke(); c.clip(); const pop = sm(pr(u, 0, .35)); for (let i = 0; i < n; i++) { const bx = 110 + rnd(i * 2 + y) * 860, by = y + 20 + rnd(i * 2 + 1 + y) * (h - 40), wx = Math.sin(t * (4 + rnd(i) * 5) + i) * 26, wy = Math.cos(t * (5 + rnd(i + 3) * 4) + i * 2) * 26; c.fillStyle = col; c.globalAlpha = .9 * pop; c.beginPath(); c.arc(bx + wx, by + wy, 8, 0, 7); c.fill() } c.globalAlpha = 1;
    const fy = y + 40 + ((t * 300) % (h - 120)); c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.arc(540, fy, 28, 0, 7); c.stroke(); line([[540, fy + 28], [540, fy + 110]], 8, '#fff', 0); line([[480, fy + 60], [600, fy + 60]], 8, '#fff', 0); c.restore(); c.save(); c.font = '900 52px Inter'; c.fillStyle = col; c.textBaseline = 'middle'; c.fillText(label, 120, y - 36); c.restore() };
  panel(380, 560, 120, 'GROUND AIR: THICK', '#FF8A5B'); panel(1040, 560, 7, '39 KM UP: THIN', '#5BD1FF');
}
function sceneRocket(t) { // L3 phases
  const fu = pr(t, T[3], 15.7), flight = 50 * fu; // seconds of flight 0..50
  const kmh = 1357.6 * (1 - Math.pow(1 - fu, 2)), mach = kmh >= 1225;
  const tm = T[3] + (1 - Math.sqrt(1 - 1225 / 1357.6)) * (15.7 - T[3]); // time when crossing Mach 1
  const sub = t < 12.4 ? 0 : t < 13.35 ? 1 : t < 14.9 ? 2 : 3;
  c.save();
  if (sub === 1) { // extreme close-up face
    skyGrad(.7); streaks(t, 7000, 30, .6); const z = 1; c.save(); c.translate(Math.sin(t * 70) * 14, Math.cos(t * 60) * 12);
    puppet(KAL, kF({ mouth: 'scream', open: 1, brow: 1, eye: 1.5, pupil: .18, look: [0, .2] }), 540, 1950, 1.9, Math.sin(t * 33) * .05, { arms: [[-120, 30, -240, -120], [120, 30, 240, -120]], neck: 60 }, 0, true); c.restore();
  } else if (sub === 2) { // wide with shockwave
    sceneFallInner(t, 10.9, .5, true);
    const uu = t - 13.35; for (let k = 0; k < 4; k++) { const r = ((uu * 1700 + k * 260) % 1500); c.save(); c.globalAlpha = (1 - r / 1500) * .85; c.strokeStyle = '#fff'; c.lineWidth = 14 - k * 2; c.beginPath(); c.ellipse(540, 960, r * .45, r, 0, 0, 7); c.stroke(); c.restore() }
    c.save(); c.globalAlpha = .75 * (1 - pr(t, 13.35, 13.7)); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore();
  } else { sceneFallInner(t, 10.9, sub === 3 ? .8 : .4, sub === 3) }
  c.restore(); hudSpeed(kmh, mach);
}
function sceneFallInner(t, s0, w, big) { const u = t - s0, v = 3000 + (t - s0) * 900; const a = lerp(.85, .3, pr(t, 10.9, 16.2)); skyGrad(a); earthArc(lerp(2400, 1600, pr(t, 10.9, 16.2)), 2000, 1); rushClouds(t, v, 7); streaks(t, v * 1.1, 26, .55);
  const fl = Math.sin(t * 26), zz = big ? 1.25 : 1, sx = Math.sin(t * 61) * 9, sy = Math.cos(t * 53) * 7; c.save(); c.translate(sx, sy);
  puppet(KAL, kF({ mouth: 'scream', open: .9, brow: .9, eye: 1.25, pupil: .24, look: [.8, .3] }), 540 + Math.sin(t * 3) * 50, 960 + Math.sin(t * 2.3) * 40, .66 * zz, Math.PI / 2 + Math.sin(t * 6) * .1, { arms: [[-90, 40 + fl * 40, -190, -60 + fl * 60], [90, 40 - fl * 40, 190, -60 - fl * 60]], legs: [[-30 + fl * 20, -120, -70 + fl * 60, 0], [30 - fl * 20, -120, 70 - fl * 60, 0]] }, CEN(KAL), true); c.restore() }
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
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneJump(t);
  else if (t < T[2] - .05) sceneBanter(t);
  else if (t < 8.6) sceneAscent(t);
  else if (t < T[3] - .05) sceneAir(t);
  else if (t < T[4] - .05) sceneRocket(t);
  else if (t < T[5] - .05) sceneStairsTop(t);
  else sceneFaint(t);
  captions(groups, t, /(sound|faster|39|1,357|thin|fainted|34|50|stairs)/i, 1700);
  c.restore();
}
export const cues = [];
