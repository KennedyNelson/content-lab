// 2026-12-02 Professor Kaalu: "Sunlight is older than cities" (English voice, English captions). Hook: HOOK-BANK #7 "I just realized something".
// Facts: sunlight takes ~8 min from the Sun's surface to Earth (NASA SVS 11084 "Origin Of Light"); energy made in the core "drunken walk" ~40,000 years to the surface (NASA SVS; other estimates 5,000 to 500,000+ yrs, Futura-Sciences 2026 cites ~170,000 yrs, Mitalas & Sills 1992). Cities: oldest ~7,000+ yrs.
// Looks: Kalu afro-yellow-tee (KALU_LOOKS[3]), Battery part-navy-shirt (BATTERY_LOOKS[2]). World: rooftop at sunrise + dark explainer boards. Calm motion.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const flap = (t, on) => on ? .3 + .7 * Math.abs(Math.sin(t * 22)) : .15;
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const T = L.map(l => l.s), E = L.map(l => l.e);
const wt = (w, line, from = 0) => { const k = WD.find(x => x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase()) && x.s >= from); return k ? k.s : T[line] };
const KAL = { ...KALU_LOOKS[3], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[2], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const FLOOR = 1300;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
function cam(cx, cy, z, sx = 0, sy = 0) { c.translate(W / 2 + sx, H / 2 + sy); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, rot, o = {}) { c.save(); c.translate(px, py); c.rotate(rot); man({ ...look, x: 0, y: 0, s: sc, face, ...o }); c.restore() }
// ---------- rooftop at sunrise ----------
function roofBG(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#F7B27A'); g.addColorStop(.5, '#FBD9A0'); g.addColorStop(1, '#FFF0C9'); c.fillStyle = g; c.fillRect(-1500, -700, 4200, FLOOR + 800);
  const sy = 760 - 40 * Math.min(1, t / 8); const gl = c.createRadialGradient(560, sy, 40, 560, sy, 620); gl.addColorStop(0, 'rgba(255,240,170,.85)'); gl.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = gl; c.fillRect(-100, sy - 700, 1400, 1400);
  oval(560, sy, 190, 190, '#FFD24A', 8, INK, 1.2);
  for (let i = 0; i < 3; i++) { const cx = ((i * 520 + t * 18) % 1700) - 300, cy = 300 + i * 130; oval(cx, cy, 130, 36, 'rgba(255,255,255,.7)', 0, INK, 0); oval(cx + 70, cy - 20, 90, 34, 'rgba(255,255,255,.7)', 0, INK, 0) }
  const bl = [[-100, 220, 560], [170, 180, 470], [350, 260, 640], [640, 200, 520], [860, 240, 590]]; // skyline silhouettes
  bl.forEach(([x, w, h], i) => { rect(x, FLOOR - h + 150, w, h, '#C98A62', 0, INK, 0); for (let r = 0; r < 6; r++) for (let q = 0; q < 2; q++) rect(x + 30 + q * (w / 2 - 20), FLOOR - h + 200 + r * 70, 36, 44, 'rgba(255,230,160,.8)', 0, INK, 0) });
  rect(-1500, FLOOR - 40, 4200, 900, '#9B7A62', 0, INK, 0); rect(-1500, FLOOR - 40, 4200, 18, '#6E5240', 0, INK, 0); line([[-1500, FLOOR - 40], [2700, FLOOR - 40]], 9, INK, .8);
  rect(820, FLOOR - 330, 170, 290, '#6E8CB0', 7, INK, 1); shape([[800, FLOOR - 330], [905, FLOOR - 410], [1010, FLOOR - 330]], '#4C6A8E', 7, INK, 1);
  line([[0, FLOOR - 40], [0, FLOOR - 260]], 8, INK, .6); line([[1080, FLOOR - 40], [1080, FLOOR - 260]], 8, INK, .6); line([[0, FLOOR - 260], [1080, FLOOR - 260]], 8, INK, .6)
}
const armsDown = [[-60, 110, -80, 200], [60, 110, 80, 200]];
function pair(t, kPose, bPose, kFace, bFace) { puppet(KAL, kF(kFace), 330, FLOOR + 10, .95, 0, kPose); puppet(BAT, bF(bFace), 700, FLOOR + 10, .95, 0, bPose) }
function sceneHook(t) {
  const tk = talking('k', t), brow = pr(t, T[0] + 1.3, T[0] + 1.7) * (1 - pr(t, T[0] + 3.4, T[0] + 3.8)); c.save(); cam(540, 960, lerp(1, 1.08, sm(pr(t, 0, T[1])))); roofBG(t);
  pair(t, { arms: [[-60, 110, -80, 200], [60, 60, 90 + 70 * brow, -20 - 190 * brow]], lean: .03 * Math.sin(t * 3) }, { arms: armsDown, tilt: .03 },
    { mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: .6, eye: .75 + .15 * (1 - brow), look: [.7, -.45] }, { mouth: 'flat', brow: -.1, eye: .95, look: [-.6, 0] });
  c.restore(); X.headline(['YOUR *SUNLIGHT*', 'IS OLDER'], W, 330, t, T[0] + 1.0, 'cream', 112)
}
function sceneShout(t) {
  const u = t - T[1], tb = talking('b', t), burst = u < .5 ? Math.abs(Math.sin(u * 9)) * 60 : 0; c.save(); cam(540, 900, lerp(1.45, 1.52, sm(pr(t, T[1], E[1])))); roofBG(t);
  puppet(KAL, kF({ mouth: 'smile', brow: .3, eye: .95, look: [.9, 0] }), 330, FLOOR + 10, .95, 0, { arms: armsDown, tilt: .05 });
  puppet(BAT, bF({ mouth: 'scream', open: flap(t, tb), brow: 1, eye: 1.25, pupil: .2, look: [-.7, 0] }), 700, FLOOR + 10 - burst, .95, 0, { arms: [[-70, -20, -170 + Math.sin(u * 12) * 20, -170], [70, -20, 150 + Math.sin(u * 11) * 20, -190]], lean: -.05 }); c.restore()
}
function sceneReal(t) {
  const a = T[4] - .05, u = t - a, tb = talking('b', t); c.save(); cam(560, 900, lerp(1.2, 1.3, sm(pr(t, a, T[5])))); roofBG(t);
  const chin = pr(u, .2, .6) * (1 - pr(u, 1.9, 2.2)), wide = t > T[5] - .05;
  puppet(KAL, kF({ mouth: 'smile', brow: .5, eye: .85, look: [.7, -.1] }), 330, FLOOR + 10, .95, 0, { arms: armsDown });
  puppet(BAT, bF({ mouth: tb ? 'open' : 'flat', open: flap(t, tb) * .6, brow: .9, eye: 1.2, pupil: .26, look: [.5, -.5] }), 700, FLOOR + 10, .95, 0, { arms: chin > .02 ? [[-60, 110, -80, 200], [30, 20, 10, -150 * chin + 110 * (1 - chin)]] : armsDown, lean: -.03 }); c.restore()
}
// ---------- dark boards: the Sun ----------
const SUN = { x: 540, y: 1330, r: 330 };
function sunDisc(cx, cy, r, core) {
  const g = c.createRadialGradient(cx, cy, r * .05, cx, cy, r); g.addColorStop(0, '#FFF6BE'); g.addColorStop(.3 + .1 * core, '#FFC93C'); g.addColorStop(1, '#E8553D'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.lineWidth = 8; c.strokeStyle = X.PAL.cream; c.stroke();
  if (core > 0) { c.save(); c.globalAlpha = core; const k = c.createRadialGradient(cx, cy, 0, cx, cy, r * .3); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(1, 'rgba(255,246,190,0)'); c.fillStyle = k; c.beginPath(); c.arc(cx, cy, r * .3, 0, 7); c.fill(); c.restore() } }
const tgt = { x: SUN.x + SUN.r * Math.cos(-0.9), y: SUN.y + SUN.r * Math.sin(-0.9) };
const PATH = (() => { const n = 34, p = [{ x: SUN.x, y: SUN.y }]; for (let i = 1; i <= n; i++) { const u = i / n, bx = lerp(SUN.x, tgt.x, u), by = lerp(SUN.y, tgt.y, u), j = Math.pow(Math.sin(Math.PI * u), .6) * 120; p.push({ x: bx + (rnd(i) * 2 - 1) * j, y: by + (rnd(i + 50) * 2 - 1) * j }) } p.push(tgt); return p })();
function zigzag(u) { const n = PATH.length - 1, f = u * n, k = Math.floor(f); c.save(); c.strokeStyle = X.PAL.amber; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); c.moveTo(PATH[0].x, PATH[0].y); for (let i = 1; i <= k && i <= n; i++) c.lineTo(PATH[i].x, PATH[i].y); let hx = PATH[Math.min(k, n)].x, hy = PATH[Math.min(k, n)].y; if (k < n) { hx = lerp(PATH[k].x, PATH[k + 1].x, f - k); hy = lerp(PATH[k].y, PATH[k + 1].y, f - k); c.lineTo(hx, hy) } c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(hx, hy, 14, 0, 7); c.fill(); c.restore() }
function earth(x, y, r) { oval(x, y, r, r, '#2F7DD1', 6, X.PAL.cream, 1); oval(x - r * .25, y - r * .1, r * .4, r * .3, '#2FA37A', 0, INK, 0) }
function sunBoards(t) {
  const a0 = wt('eight', 1) - .1, split = wt('But', 2) - .05, d0 = T[3] - .05; X.board(W, H, 'dark', t); X.tag('SPACE', 56, 64, 'dark'); X.source('NASA SVS · ORIGIN OF LIGHT', W, 95, 'dark'); X.progress(W, 170, t / DUR, 'dark');
  if (t < split) { // surface to Earth, 8 minutes
    X.headline(['*SURFACE* TO EARTH'], W, 330, t, a0, 'dark', 112); const u = pr(t, a0 + .2, a0 + 2.2);
    sunDisc(190, 1330, 190, 0); earth(900, 1330, 58); c.save(); c.setLineDash([22, 22]); c.strokeStyle = X.PAL.blueSoft; c.lineWidth = 7; c.beginPath(); c.moveTo(390, 1330); c.lineTo(lerp(390, 840, X.outCubic(u)), 1330); c.stroke(); c.restore();
    c.fillStyle = X.PAL.amber; c.beginPath(); c.arc(lerp(390, 840, X.outCubic(u)), 1330, 16, 0, 7); c.fill();
    X.bigNumber(8, 540, 760, 'dark', { u: pr(t, a0 + .3, a0 + 1.2), size: 260 }); X.label('MINUTES', 540, 930, 'dark', { size: 58, align: 'center', a: pr(t, a0 + .9, a0 + 1.2) });
  } else if (t < d0) { // born in the core
    X.headline(['BORN IN THE *CORE*'], W, 330, t, split, 'dark', 112); sunDisc(SUN.x, SUN.y, SUN.r, sm(pr(t, split + .2, split + .8)));
    const u = pr(t, split + .9, d0); c.save(); c.fillStyle = '#fff'; c.beginPath(); c.arc(SUN.x + Math.sin(t * 30) * 4, SUN.y + Math.cos(t * 27) * 4, 15, 0, 7); c.fill(); c.restore();
    X.chip('CORE', SUN.x, SUN.y + 130, { center: true, size: 34 })
  } else { // drunken walk, forty thousand years
    X.headline(['THE *DRUNKEN* WALK'], W, 330, t, d0, 'dark', 112); sunDisc(SUN.x, SUN.y, SUN.r, .6); const w = wt('forty', 3); zigzag(sm(pr(t, d0 + .3, E[3] - .2)));
    X.bigNumber(40000, 540, 700, 'dark', { u: pr(t, w - .1, w + .9), size: 230 }); X.label('YEARS', 540, 880, 'dark', { size: 58, align: 'center', a: pr(t, w + .5, w + .8) });
    X.label('NASA ESTIMATE · SCIENTISTS\' ESTIMATES VARY', 540, 940, 'dark', { size: 26, font: X.FONT.mono, align: 'center', color: X.PAL.muteDark, a: pr(t, w + .6, w + 1) })
  }
}
function scenePayoff(t) {
  const a = T[5] - .1, w = wt('easy', 5); X.board(W, H, 'cream', t); X.tag('SPACE', 56, 64, 'cream'); X.source('NASA SVS · ORIGIN OF LIGHT', W, 95, 'cream'); X.progress(W, 170, t / DUR, 'cream');
  X.headline(['THE *EASY* PART'], W, 330, t, a + .05, 'cream', 118);
  X.label('SURFACE → EARTH', 80, 760, 'cream', { size: 50, a: pr(t, a + .2, a + .5) }); X.bar(80, 810, 920, 70, .03 * X.outCubic(pr(t, a + .3, a + .8)), 'cream', { color: X.PAL.mint }); X.label('8 MINUTES', 80, 935, 'cream', { size: 54, color: X.PAL.mint, a: pr(t, a + .6, a + .9) });
  X.label('CORE → SURFACE', 80, 1110, 'cream', { size: 50, a: pr(t, w - .4, w - .1) }); X.bar(80, 1160, 920, 70, X.outCubic(pr(t, w - .3, w + 1.4)), 'cream', { color: X.PAL.blue }); X.label('~40,000 YEARS', 80, 1280, 'cream', { size: 56, color: '#C98A12', a: pr(t, w + .5, w + .9) });
  X.label('NOT TO SCALE', 1000, 1280, 'cream', { size: 26, font: X.FONT.mono, align: 'right', color: X.PAL.mute, a: pr(t, w + .8, w + 1.1) })
}
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t); else if (t < wt('eight', 1) - .1) sceneShout(t); else if (t < T[4] - .05) sunBoards(t); else if (t < T[5] - .1) sceneReal(t); else scenePayoff(t);
  const ln = L.findIndex(l => t >= l.s - .05 && t <= l.e + .35);
  const keyFor = [/^cities/i, /^(eight|minutes)/i, /^core/i, /^40,000/i, /^ancient/i, /^easy/i][ln] || /^$/;
  X.caption(groups, t, keyFor, W, 1700, ln >= 0 ? L[ln].sp : null); c.restore()
}
export const cues = [];
