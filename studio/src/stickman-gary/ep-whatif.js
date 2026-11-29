// 2026-11-29 WHAT-IF reel: "What if the brakes of every vehicle failed right now?" Stickman engine, side-scrolling road, Indian traffic.
// Clean screen: captions + a small speed/distance readout only. Look: Kalu buzz cut, Battery spiky + spectacles.
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, walk, face } from './engine.js';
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
const GROUND = 1300, KP = 4.56; // px per (km/h * s)
const KAL = { ...KALU_LOOKS[1], skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[3] };
const T = L.map(l => l.s), E = L.map(l => l.e);
// ---------- hero speed / position (precomputed) ----------
const spdAt = (t) => { if (t < T[2]) return 100; if (t < E[2]) { const u = (t - T[2]) / (E[2] - T[2]); return 100 * (1 - u) } const w = t - E[2]; return 136 * (1 - Math.exp(-w * .5)) + 3 };
const distAt = (t) => { if (t < T[2]) return 0; if (t < E[2]) { const u = (t - T[2]) / (E[2] - T[2]); return 2.0 * (1 - (1 - u) * (1 - u)) } return 2.0 };
let POS = [], N = 0;
function buildPos() { if (POS.length) return; const dt = 1 / 120; let p = 0; for (let t = 0; t <= 30; t += dt) { POS.push(p); p += spdAt(t) * KP * dt } }
const heroPos = (t) => { buildPos(); const i = Math.min(POS.length - 1, Math.max(0, Math.floor(t * 120))); return POS[i] };
// ---------- vehicle drawing (local coords, ground at y=0, facing right) ----------
function wheel(x, y, r, ph) { oval(x, y, r, r, '#2a2a2e', 7, INK, 1.4); oval(x, y, r * .5, r * .5, '#cfcfd4', 4, INK, 1); for (let k = 0; k < 3; k++) { const a = ph + k * 2.094; line([[x, y], [x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5]], 4, INK, .6) } }
function hatch(col, ph, o = {}) {
  shape([[-170, -44], [-170, -100], [-96, -116], [-56, -190], [80, -190], [136, -116], [172, -100], [172, -44]], col, 8, INK, 1.6);
  shape([[-48, -118], [-24, -176], [30, -176], [30, -118]], '#BFE4F5', 6, INK, 1); shape([[44, -118], [44, -176], [74, -176], [110, -118]], '#BFE4F5', 6, INK, 1);
  line([[-170, -64], [172, -64]], 4, 'rgba(0,0,0,.25)', .5); oval(160, -78, 14, 10, o.brake ? '#ff2a2a' : '#FFE27A', 4, INK, .8);
  wheel(-100, -34, 40, ph); wheel(104, -34, 40, ph);
}
function truck(col, ph) { rect(-290, -330, 330, 270, col, 8, INK, 1.6); shape([[50, -60], [50, -250], [150, -250], [210, -150], [220, -60]], '#E8E2D0', 8, INK, 1.6); shape([[100, -150], [100, -230], [140, -230], [180, -150]], '#BFE4F5', 5, INK, 1); wheel(-200, -42, 46, ph); wheel(-110, -42, 46, ph); wheel(130, -42, 46, ph) }
function bus(col, ph) { rect(-300, -300, 600, 240, col, 8, INK, 1.6); for (let k = 0; k < 7; k++) rect(-270 + k * 78, -270, 56, 70, '#BFE4F5', 5, INK, .8); wheel(-190, -44, 48, ph); wheel(190, -44, 48, ph) }
function auto(col, ph) { shape([[-130, -50], [-130, -190], [-70, -230], [90, -230], [100, -120], [150, -100], [150, -50]], col, 8, INK, 1.6); shape([[-100, -130], [-100, -200], [-60, -210], [-60, -130]], '#222', 5, INK, 1); wheel(-70, -32, 32, ph); wheel(110, -32, 32, ph) }
const TYPES = { hatch, truck, bus, auto };
function vehicle(type, col, x, y, s, ph, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); TYPES[type](col, ph, o); c.restore() }
// hero car with Kalu & Battery heads
function heroCar(x, y, s, ph, t, panic, tb, tk) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const sh = panic * Math.sin(t * 40) * 3;
  c.save(); c.translate(sh, 0);
  face({ ...BAT, r: 40, hair: BAT.hair, hairFill: BAT.hairFill, specs: true, skin: BAT.skin, lw: 5, mouth: panic > .5 ? (tb ? 'scream' : 'scream') : 'smile', open: flap(t, tb) , brow: panic > .5 ? 1 : .2, eye: 1.2, pupil: .22, look: [.6, 0] }), 0;
  c.restore(); c.restore();
}
// ---------- backgrounds ----------
function sky(camX, t) {
  const g = c.createLinearGradient(0, -200, 0, GROUND); g.addColorStop(0, '#FFB27A'); g.addColorStop(.6, '#FFE1A8'); g.addColorStop(1, '#FFF4D6'); c.fillStyle = g; c.fillRect(camX - 4000, -2500, 8000, GROUND + 2500);
  oval(camX + 250, 480, 90, 90, '#FFD84A', 7, INK, 2);
}
function city(camX) { const par = .5; const off = camX * par; for (let i = -8; i < 12; i++) { const wx = Math.floor(off / 260) * 260 + i * 260 + (camX - off), h = 220 + (Math.abs(Math.floor(off / 260) + i) * 83 % 5) * 70; c.fillStyle = (Math.floor(off / 260) + i) % 2 ? '#E9A878' : '#D8926A'; c.fillRect(wx, GROUND - 60 - h, 200, h); c.lineWidth = 6; c.strokeStyle = INK; c.strokeRect(wx, GROUND - 60 - h, 200, h); for (let w = 0; w < 6; w++) { c.fillStyle = '#FFF0C0'; c.fillRect(wx + 24 + (w % 3) * 56, GROUND - 60 - h + 30 + Math.floor(w / 3) * 60, 34, 36) } } }
function road(camX) { c.fillStyle = '#5b5e66'; c.fillRect(camX - 2500, GROUND - 40, 5000, 300); c.fillStyle = '#E8E2D0'; c.fillRect(camX - 2500, GROUND - 46, 5000, 10); c.fillStyle = '#C9B98A'; c.fillRect(camX - 2500, GROUND + 260, 5000, 1200); line([[camX - 2500, GROUND + 260], [camX + 2500, GROUND + 260]], 6, INK, 1); const o = Math.floor(camX / 200) * 200; for (let i = -14; i < 16; i++) rect(o + i * 200, GROUND + 100, 110, 12, '#E8E2D0', 0, INK, 0) }
function hud(t) { const sp = spdAt(t), d = distAt(t); if (t < T[2] - .1 || t > E[3]) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const x = 60, y = 90; c.fillStyle = 'rgba(20,20,24,.82)'; c.beginPath(); c.roundRect(x, y, 420, t < E[2] + .2 ? 190 : 120, 24); c.fill(); c.font = '900 40px Inter'; c.fillStyle = '#9AD7FF'; c.textBaseline = 'middle'; c.fillText('SPEED', x + 26, y + 40); c.fillStyle = '#fff'; c.font = '900 56px Inter'; c.textAlign = 'right'; c.fillText(`${Math.round(sp)} km/h`, x + 394, y + 44); if (t < E[2] + .2) { c.textAlign = 'left'; c.font = '900 40px Inter'; c.fillStyle = '#9AD7FF'; c.fillText('DISTANCE', x + 26, y + 130); c.fillStyle = '#FFD93B'; c.font = '900 56px Inter'; c.textAlign = 'right'; c.fillText(`${d.toFixed(1)} km`, x + 394, y + 134) } c.restore() }
// ---------- scene A traffic ----------
const TRAFFIC = [['truck', '#4DA3D8', 900, 0, .9, 0.92], ['bus', '#E0463C', 1500, 0, .9, 0.88], ['auto', '#F2C230', 2100, 0, .95, 1.0], ['hatch', '#7A4FC9', -700, 0, 1, 1.08], ['auto', '#2BA67A', 2700, 0, .95, 0.95], ['hatch', '#F28C28', 3300, 0, 1, 0.9], ['truck', '#C93A3A', -1500, 0, .9, 1.12], ['bus', '#2E9A6A', -2300, 0, .9, 1.05]];
function sceneA(t) {
  const hp = heroPos(t), camBaseX = hp + 250;
  const wob = t >= T[1] ? Math.sin(t * 50) * 1.5 : 0;
  // camera
  let z = 1 + .08 * sm(pr(t, 0, T[1])), cx = camBaseX, cy = 960;
  const close = sm(pr(t, T[1] - .15, T[1] + .15)) * (1 - sm(pr(t, E[1] + .05, E[1] + .4)));
  z = lerp(z, 2.4, close); cx = lerp(cx, hp + 20, close); cy = lerp(cy, 1100, close);
  const slope = .17 * sm(pr(t, T[3] - .2, T[3] + .5));
  c.save(); c.translate(W / 2, H / 2); c.rotate(slope); c.scale(z, z); c.translate(-cx, -cy);
  sky(cx, t); city(cx); road(cx);
  // milestone posts every 0.5 km
  const ppk = KP * 50; // not to scale; posts decorate
  // traffic
  for (const [type, col, x0, y0, sc, ratio] of TRAFFIC) { const span = 5200; let wx = x0 + ratio * hp; wx = cx + (((wx - cx + span / 2) % span) + span) % span - span / 2; const ph = ratio * hp / 38; vehicle(type, col, wx, GROUND + 90, sc * 1.0, ph) }
  // hero
  const ph = hp / 40, rock = Math.sin(t * 9) * .006;
  c.save(); c.translate(hp, GROUND + 140); c.rotate(rock); c.scale(1.45, 1.45);
  const panic = t >= T[1] - .3 ? 1 : 0, tb = talking('b', t), tk = talking('k', t);
  hatch('#E8607A', ph, { brake: t >= T[0] + 2.7 });
  const hy = -146; c.save(); c.translate(-8, hy); face({ ...KAL, r: 30, hair: KAL.hair, hairFill: KAL.hairFill, skin: KAL.skin, lw: 4, mouth: panic ? 'wobble' : 'smile', brow: panic ? .8 : .2, eye: panic ? 1.15 : 1, pupil: .3, look: [.6, 0] }); c.restore();
  c.save(); c.translate(78 + (panic ? Math.sin(t * 40) * 2 : 0), hy + 2); face({ ...BAT, r: 29, hair: BAT.hair, hairFill: BAT.hairFill, specs: true, skin: BAT.skin, lw: 4, mouth: panic ? 'scream' : 'smile', open: flap(t, tb), brow: panic ? 1 : .2, eye: panic ? 1.2 : 1, pupil: .22, look: [.7, 0] }); c.restore();
  c.restore();
  c.restore();
  // speed streaks while fast
  const sp = spdAt(t); if (t > 0 && sp > 90 && t < T[2] + .5 || (t > T[3] && sp > 60)) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .35; c.strokeStyle = '#fff'; c.lineWidth = 5; for (let i = 0; i < 12; i++) { const y = 200 + ((i * 197) % 1300), x = ((t * 1800 + i * 331) % 1500) - 200; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 160, y); c.stroke() } c.restore() }
}
// ---------- scene B: parked cars rolling down a slope, owners chasing ----------
function sceneB(t) {
  const u = t - T[4]; const cx = 700, slope = .17;
  c.save(); c.translate(W / 2, H / 2); c.rotate(slope); c.scale(1, 1); c.translate(-cx, -960);
  sky(cx, t); city(cx); road(cx);
  const cols = ['#C93A3A', '#4DA3D8', '#F2C230', '#7A4FC9'];
  for (let i = 0; i < 4; i++) { const start = u > .5 + i * .25 ? 1 : 0; const r = Math.max(0, u - (.5 + i * .25)); const x = 140 + i * 330 + .5 * 520 * r * r; vehicle('hatch', cols[i], x, GROUND + 120, .78, x / 40);
    const ox = x - 230 - Math.min(r * 380, 600), wk = walk(t * 9 + i, .9); man({ r: 80, body: ['#F28C28', '#2BA6A0', '#7A4FC9', '#E8607A'][i], tw: 40, legH: 190, torso: 150, neck: 40, skin: '#D9A074', shoe: '#222', x: ox, y: GROUND + 130, s: .55, flip: 1, ...(r > 0 ? wk : {}), arms: r > 0 ? [[50, -60 + Math.sin(t * 14 + i) * 20, 80, -170], [-50, -60, -80, -170]] : undefined, face: { hair: 'buzz', hairFill: '#15110f', mouth: r > 0 ? 'scream' : 'flat', open: .9, brow: .8, eye: 1.1, pupil: .25 } }) }
  c.restore();
}
// ---------- scene C: samosa stall ----------
const CRASH = T[6] - .1, STALLX = 820;
function samosa(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); shape([[-30, 20], [0, -34], [30, 20]], '#E3A23B', 5, INK, .8); c.restore() }
function sceneC(t) {
  c.save(); c.translate(W / 2, H / 2); c.translate(-540, -960 - 0);
  const sk = t > CRASH ? Math.exp(-(t - CRASH) * 6) * Math.sin(t * 60) * 14 : 0; c.translate(sk, 0);
  sky(540, t); city(540); road(540);
  // stall
  const hit = clamp((t - CRASH) / .35), tilt = hit * .22;
  c.save(); c.translate(STALLX + 200 * hit, GROUND + 60); c.rotate(tilt);
  rect(-150, -230, 300, 170, '#B56B3A', 8, INK, 1.6); rect(-170, -255, 340, 36, '#E0463C', 8, INK, 1.4); for (let k = 0; k < 6; k++) rect(-166 + k * 56, -255, 28, 36, '#fff', 0, INK, 0);
  oval(-60, -250, 70, 22, '#2a2a2e', 6, INK, 1); for (let k = 0; k < 7; k++) samosa(-30 + k * 22, -270 - (k % 3) * 10, .6); c.restore();
  // vendor
  const vh = t > CRASH ? Math.abs(Math.sin((t - CRASH) * 7)) * 120 * Math.exp(-(t - CRASH) * .8) : 0;
  man({ r: 80, body: '#fff', tw: 44, legH: 200, torso: 160, neck: 40, skin: '#C9976A', shoe: '#7A4B2A', x: STALLX - 190 + 260 * hit, y: GROUND + 130, s: .62, hop: vh, arms: t > CRASH ? [[-60, -60, -80, -190], [60, -60, 80, -190]] : [[-60, 110, -70, 190], [60, 110, 70, 190]], face: { hair: 'spiky', hairFill: '#15110f', mouth: t > CRASH ? 'scream' : 'smile', open: .9, brow: t > CRASH ? 1 : .2, eye: 1.1, pupil: .25 } });
  // car arrives
  const cxCar = t < CRASH ? STALLX - 330 - 450 * (CRASH - t) : STALLX - 330 + Math.min(1, (t - CRASH) * 3) * 60;
  const ph = cxCar / 40, bt = talking('b', t);
  c.save(); c.translate(cxCar, GROUND + 140); c.scale(1.35, 1.35);
  hatch('#E8607A', ph, { brake: false });
  const hy = -146; c.save(); c.translate(-8, hy); face({ ...KAL, r: 30, hair: KAL.hair, hairFill: KAL.hairFill, skin: KAL.skin, lw: 4, mouth: t > T[6] ? 'grin' : 'wobble', brow: t > T[6] ? .3 : .8, eye: 1.1, pupil: .3, look: [.8, 0] }); c.restore();
  c.save(); c.translate(78 + (t < CRASH ? Math.sin(t * 40) * 2 : 0), hy + 2); face({ ...BAT, r: 29, hair: BAT.hair, hairFill: BAT.hairFill, specs: true, skin: BAT.skin, lw: 4, mouth: t > CRASH ? 'open' : 'scream', open: flap(t, bt), brow: t > CRASH ? .6 : 1, eye: 1.2, pupil: .22, look: [.7, 0] }); c.restore();
  c.restore();
  // flying samosas
  if (t > CRASH) { const u = t - CRASH; for (let k = 0; k < 14; k++) { const a = -1.2 + k * .17, v = 520 + (k * 53) % 240; const x = STALLX + 120 + Math.cos(a) * v * u * .7, y = GROUND - 120 + Math.sin(a) * v * u - 0 + 1200 * u * u * .5 - 400 * 0; if (y < GROUND + 200) samosa(x, y - 200, .8) } }
  c.restore();
}
export function draw(t) {
  setBoil(Math.floor(t * 10)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[4] - .05) sceneA(t); else if (t < T[5] - .05) sceneB(t); else sceneC(t);
  hud(t);
  captions(groups, t, /(brakes?|kilometres|faster|free|samosa|roll|speeds)/i, 1700);
  c.restore();
}
export const cues = [];
