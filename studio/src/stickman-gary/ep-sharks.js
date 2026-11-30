// 2026-11-30 FunWithKen Short "Sharks Are Older Than Trees" (Type 1 funny knowledge). Rigged engine + signature explainer kit (dark board).
// Facts (script.json): sharks ~450 million years (earliest shark-like scales, Ordovician); first trees ~385 million years (Wattieza / Archaeopteris, Devonian);
// ~65 million years with no trees, land plants then were mosses/liverworts a few cm tall. Sources: Live Science, Discover Wildlife (BBC), Natural History Museum.
// Look: Kalu buzz-red-hoodie, Battery spiky-pink-tee. World: aquarium shark tunnel at night + ancient Devonian shore. Hook: HOOK-BANK #1. No music.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, dot } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
const WORDS = await (await fetch('/data/words.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const T = L.map(l => l.s), E = L.map(l => l.e);
const wt = (w, line, after = 0) => { const x = WORDS.find(k => k.line === line && k.w.toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(w) && k.s >= after); return x ? x.s : T[line] };
const KAL = { ...KALU_LOOKS[1], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[3], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const FLOOR = 1500;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const mouthK = (t) => talking('k', t) ? { mouth: 'open', open: .1 + .9 * env('k', t) } : {};
const mouthB = (t) => talking('b', t) ? { mouth: 'open', open: .1 + .9 * env('b', t) } : {};

// ---------- shark (side view, faces +x) ----------
function shark(x, y, s, dir = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * dir, s); const lw = 6 / s * (o.lwk || 1), body = o.body || '#7F93A8', sw = Math.sin((o.t || 0) * 5) * 14;
  shape([[-250, 0], [-370 , -120 + sw], [-330, 0 + sw * .3], [-380, 105 + sw]], body, lw, INK, 1.2);
  shape([[40, -82], [-25, -215], [-95, -78]], body, lw, INK, 1);
  shape([[305, 12], [245, -48], [100, -92], [-100, -82], [-255, -18], [-285, 2], [-255, 26], [-100, 70], [100, 78], [245, 48]], body, lw, INK, 1.6);
  shape([[292, 22], [200, 46], [0, 66], [-170, 34], [-90, 26], [100, 36], [230, 24]], '#EEF2F5', 0, INK, .6);
  shape([[70, 42], [10, 150], [-45, 52]], body, lw, INK, 1);
  for (let i = 0; i < 3; i++) line([[150 - i * 26, -30], [140 - i * 26, 30]], lw * .7, INK, .5);
  const ex = 205, ey = -22; oval(ex, ey, 19, 21, '#FFFFFF', lw * .8, INK, .6); const lk = o.look || [0, 0]; dot(ex + lk[0] * 8, ey + lk[1] * 8, o.pupil || 8);
  if (o.lid) shape([[ex - 22, ey - 24], [ex + 22, ey - 24], [ex + 22, ey - 24 + 26 * o.lid], [ex - 22, ey - 24 + 22 * o.lid]], body, lw * .7, INK, .4);
  if (o.brow != null) line([[ex - 28, ey - 34 + o.brow * 10], [ex + 26, ey - 40 - o.brow * 10]], lw, INK, .5);
  const op = o.open || 0; if (op > .05) { shape([[232, 30], [298, 18], [292, 30 + op * 40], [240, 40 + op * 30]], '#3a0d10', lw * .8, INK, .6); }
  else if (o.smirk) line([[236, 34], [270, 30], [294, 16]], lw * .8, INK, .5); else line([[240, 32], [294, 22]], lw * .8, INK, .5);
  c.restore();
}
function treeIcon(x, y, s, o = {}) { // early tree (Archaeopteris-like): straight trunk, fern-like tiers
  c.save(); c.translate(x, y); c.scale(s, s); const lw = 6 / s;
  rect(-16, -260, 32, 260, '#8A5A34', lw, INK, 1);
  const tiers = [[-250, 150], [-330, 120], [-400, 86]];
  tiers.forEach(([ty, w], i) => shape([[-w, ty + 40], [0, ty - 50], [w, ty + 40], [0, ty + 20]], ['#3E8E4E', '#4FA35C', '#63B86B'][i], lw, INK, 1.2));
  if (o.face) { const u = o.face; c.globalAlpha = u; for (const q of [-1, 1]) { oval(q * 30, -262, 13, 14, '#FFFFFF', 4, INK, .4); dot(q * 30 - 5, -262, 6) } line([[-22, -240], [-8, -245], [8, -237], [22, -243]], lw * .7, INK, .3); if (o.sweat) { c.fillStyle = '#8ED0F0'; c.beginPath(); c.ellipse(70, -275 + o.sweat * 18, 8, 12, 0, 0, 7); c.fill() } c.globalAlpha = 1 }
  c.restore();
}
// ---------- aquarium shark tunnel ----------
function tunnel(t, sharkX, sharkY = 520, sharkS = .9) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#2A86BF'); g.addColorStop(.55, '#155C93'); g.addColorStop(1, '#0B3A66'); c.fillStyle = g; c.fillRect(-900, -900, 2900, FLOOR + 900);
  c.save(); for (let i = 0; i < 5; i++) { const x = 100 + i * 230 + Math.sin(t * .4 + i) * 30; c.globalAlpha = .07 + .03 * Math.sin(t * .7 + i * 2); c.fillStyle = '#E6F6FF'; c.beginPath(); c.moveTo(x - 40, -100); c.lineTo(x + 50, -100); c.lineTo(x + 220, FLOOR); c.lineTo(x + 60, FLOOR); c.closePath(); c.fill() } c.restore();
  for (let i = 0; i < 9; i++) { const fx = ((rnd(i) * 1400 + t * (30 + rnd(i + 2) * 25)) % 1500) - 200, fy = 300 + rnd(i + 5) * 700; c.save(); c.globalAlpha = .55; c.fillStyle = i % 3 ? '#F2C230' : '#9FD6F2'; c.beginPath(); c.ellipse(fx, fy, 18, 9, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(fx - 16, fy); c.lineTo(fx - 30, fy - 9); c.lineTo(fx - 30, fy + 9); c.fill(); c.restore() }
  if (sharkX != null) shark(sharkX, sharkY, sharkS, -1, { t, body: '#6F86A0' });
  c.save(); c.fillStyle = 'rgba(230,246,255,.5)'; for (let i = 0; i < 26; i++) { const bx = rnd(i * 3) * 1100, by = FLOOR - ((t * (40 + rnd(i + 1) * 40) + rnd(i + 7) * 1500) % 1500); c.beginPath(); c.arc(bx + Math.sin(t * 2 + i) * 6, by, 4 + rnd(i + 4) * 6, 0, 7); c.fill() } c.restore();
  for (const sx of [-30, 1110]) for (let k = 0; k < 4; k++) { const bx = sx + (k - 1.5) * 40, sway = Math.sin(t * 1.3 + k) * 22; line([[bx, FLOOR], [bx + sway * .5, FLOOR - 200], [bx + sway, FLOOR - 380 - k * 40]], 14, '#2E8B57', 2) }
  // glass arch ribs + dark wall corners
  c.save(); c.beginPath(); c.rect(-900, -900, 2900, FLOOR + 900); c.moveTo(-160, FLOOR); c.ellipse(540, FLOOR, 700, 1260, 0, Math.PI, 2 * Math.PI); c.closePath(); c.fillStyle = '#071A2E'; c.fill('evenodd'); c.restore();
  c.save(); c.strokeStyle = '#0A2238'; c.lineWidth = 34; c.beginPath(); c.ellipse(540, FLOOR, 700, 1260, 0, Math.PI, 0); c.stroke(); c.lineWidth = 6; c.strokeStyle = 'rgba(180,230,255,.35)'; c.beginPath(); c.ellipse(540, FLOOR, 670, 1230, 0, Math.PI * 1.08, Math.PI * 1.32); c.stroke(); c.restore();
  for (const a of [1.25, 1.5, 1.75]) { c.save(); c.strokeStyle = 'rgba(10,34,56,.8)'; c.lineWidth = 14; c.beginPath(); c.moveTo(540 + Math.cos(Math.PI * a) * 700, FLOOR + Math.sin(Math.PI * a) * 1260); c.lineTo(540 + Math.cos(Math.PI * a) * 760, FLOOR + Math.sin(Math.PI * a) * 1330); c.stroke(); c.restore() }
  // walkway
  const fg = c.createLinearGradient(0, FLOOR, 0, FLOOR + 600); fg.addColorStop(0, '#16324A'); fg.addColorStop(1, '#0A1724'); c.fillStyle = fg; c.fillRect(-900, FLOOR, 2900, 1200);
  c.save(); c.globalAlpha = .18; c.fillStyle = '#7FCBF2'; for (let i = 0; i < 6; i++) { const y = FLOOR + 40 + i * 60, w = 300 + Math.sin(t * 1.5 + i) * 60; c.fillRect(540 - w / 2 + Math.sin(t + i) * 40, y, w, 6) } c.restore();
  line([[-900, FLOOR], [2000, FLOOR]], 8, '#05101C', 0);
}
const tint = () => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(20,90,170,.10)'; c.fillRect(0, 0, W, H); c.restore() };
function kalu(t, x, y, s, o = {}) { man({ ...KAL, x, y, s, ...o, face: kF({ ...o.face, ...mouthK(t) }) }) }
function batt(t, x, y, s, o = {}) { man({ ...BAT, x, y, s, ...o, face: bF({ ...o.face, ...mouthB(t) }) }) }

// ---------- scene 1: hook in the tunnel ----------
function sceneHook(t) {
  const cut = wt('sharks', 0) - .1; c.save();
  if (t < cut) { // wide: shark glides overhead, both look up
    const u = sm(pr(t, 0, cut)); cam(540, lerp(980, 940, u), lerp(1.0, 1.06, u));
    tunnel(t, 1020 - t * 200, 640, .95);
    kalu(t, 380, FLOOR, .78, { face: { look: [-.3, -.9], brow: .3 }, arms: [[-60, 110, -80, 200], [70, -20, 120, -140]] });
    batt(t, 730, FLOOR, .74, { flip: true, face: { look: [.4, -.9], brow: .5, eye: 1.1 } });
  } else { // close on Kalu, shark crosses behind
    const u = sm(pr(t, cut, T[1])), trees = wt('trees', 0) - .05, k = pr(t, trees, trees + .25); cam(lerp(430, 460, u), lerp(900, 880, u), lerp(1.75, 1.84, u));
    tunnel(t, 800 - (t - cut) * 160, 640, .75);
    kalu(t, 400, FLOOR, .9, { face: { look: [.6, 0], brow: lerp(.1, .8, k), eye: lerp(.95, 1.12, k), mouth: t > E[0] ? 'grin' : undefined }, lean: .06 * u, tilt: -.04 * u, arms: [[-60, 110, -80, 200], [60, 100, 120, 160]] });
  }
  c.restore(); tint();
}
// ---------- scene 2: Battery's disbelief ----------
function sceneNoWay(t) {
  const cut = wt('trees', 1) - .1; c.save();
  if (t < cut) { const u = sm(pr(t, T[1], cut)); cam(lerp(700, 690, u), 880, lerp(1.8, 1.86, u)); tunnel(t, 1300 - (t - T[1]) * 140, 600, .8);
    const la = Math.abs(Math.sin((t - T[1]) * 9)) * (1 - pr(t, T[1] + .4, T[1] + 1.2));
    batt(t, 700, FLOOR - la * 14, .9, { flip: true, face: { look: [.5, 0], brow: .9, eye: 1.15, mouth: talking('b', t) ? undefined : 'grin' }, tilt: Math.sin((t - T[1]) * 8) * .05 * (1 - pr(t, T[1], T[1] + 1.2)), arms: [[-70, -20, -170, -170], [70, -20, 180, -160]] });
  } else { const u = sm(pr(t, cut, T[2])); cam(560, 1050, lerp(1.22, 1.28, u)); tunnel(t, 1250 - (t - cut) * 180, 520, .95);
    kalu(t, 360, FLOOR, .85, { face: { look: [.7, 0], brow: -.2, eye: .85, mouth: 'smile' } });
    batt(t, 740, FLOOR, .82, { flip: true, face: { look: [.6, 0], brow: 1, eye: 1.1 }, lean: -.05, arms: [[-70, 60, -150, -40 + Math.sin(t * 6) * 20], [70, 60, 160, -60 + Math.sin(t * 6.5) * 20]] });
  }
  c.restore(); tint();
}
// ---------- scenes 3-5: deep-time board ----------
const AX = 330, my = (m) => 600 + (500 - m) / 200 * 940;
function sceneBoard(t) {
  const M = 'dark'; X.board(W, H, M, t); X.tag('FACT', 56, 64, M); X.source('LIVE SCIENCE · NHM LONDON', W, 95, M); X.progress(W, 170, t / DUR, M);
  const b4 = T[3] - .05, b5 = T[4] - .05;
  if (t < b4) X.headline(['*SHARKS* SHOWED UP'], W, 340, t, T[2] - .05, M, 116);
  else if (t < b5) X.headline(['THE FIRST *TREES*'], W, 340, t, b4, M, 116);
  else X.headline(['*65 MILLION* YEARS', 'WITH NO TREES'], W, 300, t, b5, M, 104);
  X.card(110, 520, 860, 1090, M, { u: pr(t, T[2] - .1, T[2] + .3) });
  // axis: 500 M (top) -> 300 M (bottom), arrow to today
  const ua = X.outCubic(pr(t, T[2] + .05, T[2] + .6)); c.save(); c.strokeStyle = X.PAL.muteDark; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(AX, my(500)); c.lineTo(AX, lerp(my(500), my(300), ua)); c.stroke();
  if (ua > .95) { c.beginPath(); c.moveTo(AX - 18, my(300) - 20); c.lineTo(AX, my(300)); c.lineTo(AX + 18, my(300) - 20); c.stroke() } c.restore();
  X.label('MILLION YEARS AGO', 160, 575, M, { size: 28, font: X.FONT.mono, color: X.PAL.muteDark });
  X.label('TODAY ↓', AX, my(300) + 40, M, { size: 28, font: X.FONT.mono, color: X.PAL.muteDark, align: 'center', a: ua });
  const mark = (m, at, icon, txt, active) => { const u = X.outBack(pr(t, at, at + .4)); if (u <= 0) return; const y = my(m); c.save(); c.globalAlpha = clamp(u * 2); c.fillStyle = active ? X.PAL.blue : '#7C86A8'; c.beginPath(); c.arc(AX, y, 24 * clamp(u, 0, 1.2), 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = X.PAL.cream; c.stroke(); c.restore(); c.save(); c.globalAlpha = clamp(u * 2); icon(y, u); c.restore(); X.chip(txt, AX + 46, y, { size: 34, fill: active ? X.PAL.blue : '#3A4466' }) };
  const t450 = T[2] + .35, t385 = T[3] + .3;
  mark(450, t450, (y, u) => shark(205, y, .2 * clamp(u, 0, 1.1), 1, { t, lwk: .8 }), '450 M', t < b4);
  mark(385, t385, (y, u) => treeIcon(205, y + 70, .34 * clamp(u, 0, 1.1)), '385 M', t >= b4 && t < b5);
  // wow numbers (one per beat)
  const wow3 = wt('450', 2) - .05, wow4 = wt('385', 3) - .05;
  if (t < b4) { X.bigNumber(450, 760, my(450) + 40, M, { u: pr(t, wow3, wow3 + .9), size: 190 }); if (t > wow3) X.label('MILLION YEARS', 760, my(450) + 160, M, { size: 34, align: 'center', a: pr(t, wow3 + .3, wow3 + .7) }) }
  else if (t < b5) { X.bigNumber(385, 760, my(385) + 30, M, { u: pr(t, wow4, wow4 + .9), size: 190 }); if (t > wow4) X.label('MILLION YEARS', 760, my(385) + 150, M, { size: 34, align: 'center', a: pr(t, wow4 + .3, wow4 + .7) }) }
  else { // the gap
    const ub = X.outCubic(pr(t, b5 + .2, b5 + 1.0)), bx = 600, y0 = my(450), y1 = my(385); c.save(); c.strokeStyle = X.PAL.amber; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx - 26, y0); c.lineTo(bx, y0); c.lineTo(bx, lerp(y0, y1, ub)); if (ub > .98) c.lineTo(bx - 26, y1); c.stroke(); c.restore();
    X.bigNumber(65, 800, (y0 + y1) / 2 - 10, M, { u: pr(t, wt('65', 4) - .05, wt('65', 4) + .85), size: 190 });
    if (t > wt('no', 4) - .1) X.chip('NO TREES', 800, (y0 + y1) / 2 + 130, { center: true, size: 38, fill: X.PAL.coral })
    // tiny moss row teaser appears with "world"
    const um = pr(t, wt('world', 4) - .1, wt('world', 4) + .5); if (um > 0) { c.save(); c.globalAlpha = um; X.label('ONLY MOSS ON LAND', 540, 1500, M, { size: 34, font: X.FONT.mono, color: X.PAL.mint, align: 'center' }); c.restore() }
  }
}
// ---------- ancient Devonian shore ----------
const SEA = 1000;
function ancient(t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, SEA); g.addColorStop(0, '#BFD9E0'); g.addColorStop(1, '#F2E3C2'); c.fillStyle = g; c.fillRect(-900, -900, 2900, SEA + 900);
  oval(820, 380, 90, 90, '#FFF1B8', 0, INK, 0);
  shape([[-200, SEA], [150, 760], [420, 840], [700, 700], [1000, 800], [1300, 720], [1400, SEA]], '#B7A994', 6, INK, 1.4);
  // shore (right): bare rock with tiny moss
  shape([[520, SEA + 40], [640, 930], [760, 900], [1500, 880], [1500, 2400], [700, 2400]], '#9C8B74', 7, INK, 1.4);
  for (let i = 0; i < 12; i++) { const mx = 690 + i * 62 + rnd(i) * 20, mY = 905 - (i < 2 ? -12 : 0); oval(mx, mY, 16 + rnd(i + 3) * 8, 9, '#6FAF4E', 4, INK, .6) }
  // sea (left / lower) water body
  const sg = c.createLinearGradient(0, SEA, 0, H); sg.addColorStop(0, '#3B8DB8'); sg.addColorStop(1, '#123E66'); c.save(); c.beginPath(); c.moveTo(-900, SEA); c.lineTo(600, SEA); c.lineTo(760, 2400); c.lineTo(-900, 2400); c.closePath(); c.fillStyle = sg; c.fill(); c.restore();
  if (o.tree) o.tree();
  if (o.shark) o.shark();
  // water overlay (makes the submerged part of the shark sit under the surface)
  c.save(); c.beginPath(); c.moveTo(-900, SEA); for (let x = -900; x <= 640; x += 40) c.lineTo(x, SEA + Math.sin(x * .02 + t * 2) * 6); c.lineTo(760, 2400); c.lineTo(-900, 2400); c.closePath(); c.fillStyle = 'rgba(40,120,170,.45)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.beginPath(); for (let x = -900; x <= 640; x += 40) c.lineTo(x, SEA + Math.sin(x * .02 + t * 2) * 6); c.stroke(); c.restore();
}
function sceneMoss(t) { // end of L5: the world with no trees
  const a = wt('just', 4) - .1, u = sm(pr(t, a, T[5])); c.save(); cam(lerp(560, 720, u), lerp(1060, 960, u), lerp(1.0, 1.12, u));
  ancient(t, { shark: () => shark(lerp(-300, 360, pr(t, a, T[5] + .3)), 1300, .75, 1, { t, look: [.5, -.3] }) }); c.restore();
}
// ---------- scene 6: Battery realises (tunnel, close) ----------
function sceneRealise(t) {
  const u = sm(pr(t, T[5], T[6])), k = pr(t, wt('so', 5) - .1, wt('so', 5) + .4); c.save(); cam(700, 860, lerp(1.9, 2.02, u));
  tunnel(t, 1300 - (t - T[5]) * 170, 560, .9);
  batt(t, 700, FLOOR, .9, { flip: true, face: { look: [lerp(.2, -.2, k), lerp(0, -.5, k)], brow: lerp(.4, 1.1, k), eye: lerp(1, 1.25, k), pupil: lerp(.32, .24, k) }, lean: -.04 * k, arms: [[-60, 110, -80, 200], [60, 80, 40, 20 - 40 * k]] });
  c.restore(); tint();
}
// ---------- scene 7: payoff on the ancient shore ----------
function scenePayoff(t) {
  const s0 = T[6] - .1, grow = X.outBack(pr(t, s0 + .05, s0 + .9)), rise = sm(pr(t, s0 + .5, s0 + 1.3)), quote = wt('who', 6) - .08, cl = sm(pr(t, s0 + 1.2, quote));
  c.save(); cam(lerp(620, 610, cl), lerp(980, 930, cl), lerp(1.08, 1.3, cl));
  const nerv = pr(t, quote + .2, quote + .5);
  ancient(t, {
    tree: () => treeIcon(830, 905, lerp(.05, 1.0, clamp(grow, 0, 1.1)), { face: nerv, sweat: pr(t, quote + .5, quote + 1.6) }),
    shark: () => { const sp = t >= quote && t <= E[6] + .05; shark(450, lerp(1250, 990, rise), .78, 1, { t: t * .4, rot: lerp(.12, -.12, rise), look: [1, -.2 * rise], brow: rise > .5 ? (t > quote ? .8 : .4) : null, lid: t > quote - .4 ? .35 : 0, open: sp ? .15 + .85 * env('k', t) : 0, smirk: t > E[6] }) }
  });
  c.restore();
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .1) sceneNoWay(t);
  else if (t < wt('just', 4) - .1) sceneBoard(t);
  else if (t < T[5] - .05) sceneMoss(t);
  else if (t < T[6] - .1) sceneRealise(t);
  else scenePayoff(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /^(older|450|385|65|new)\b/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
