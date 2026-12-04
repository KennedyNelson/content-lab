// 2026-12-05 FunWithKen Short "Pregnant from five days ago" (taboo-but-normal lane, sex education). Family B clean kinetic board. No characters, no BGM.
// Effects: kinetic headline pops, draw-on timeline, push-in camera, count-up number, gold poster slam, meaning banners, whoosh SFX.
import { groupWords } from '../toon/toon.js';
import { W, H, bind } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ s: l[1], e: l[2] }));
const T = L.map(l => l.s), E = L.map(l => l.e);
let c, groups = [], WD = [];
export function init(cx, w) { c = cx; bind(c); X.bindExplain(c); groups = groupWords(w); WD = w }
const { PAL, pr, sm, outCubic, outBack } = X;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
// start time of the first word in line li matching regex
const wt = (li, re, d = 0) => { const w = WD.find(x => x.line === li && re.test(x.w)); return w ? w.s : (T[li] + d) };
const txt = (s, x, y, size, col, al = 'center', font = 'Inter', wt_ = 800, a = 1) => { c.save(); c.globalAlpha = a; c.font = `${wt_} ${size}px ${font}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore() };
const MODES = ['dark', 'dark', 'cream', 'cream', 'cream', 'dark', 'dark'];
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const ink = (m) => m === 'dark' ? PAL.cream : PAL.ink;

function timeline(m, t, t0, y, o = {}) {
  const xs = DAYS.map((_, i) => 150 + i * 156), u = pr(t, t0, t0 + 1.6);
  c.save(); c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = m === 'dark' ? 'rgba(246,239,223,.35)' : 'rgba(27,30,46,.3)'; c.beginPath(); c.moveTo(xs[0], y); c.lineTo(lerp(xs[0], xs[5], outCubic(u)), y); c.stroke();
  xs.forEach((x, i) => { const du = pr(u, i / 6, i / 6 + .25); if (du <= 0) return; const hot = (o.hotMon && i === 0) || (o.hotSat && i === 5); c.save(); c.translate(x, y); const z = outBack(du); c.scale(z, z); c.fillStyle = hot ? (i === 0 ? '#7C95FF' : PAL.amber) : ink(m); c.globalAlpha = hot ? 1 : .8; c.beginPath(); c.arc(0, 0, hot ? 30 : 20, 0, 7); c.fill(); c.restore(); txt(DAYS[i], x, y + 70, 40, hot ? (i === 0 ? '#7C95FF' : PAL.amber) : ink(m), 'center', 'Inter', 800, du) });
  c.restore(); return xs;
}
function egg(x, y, r, a = 1, pulse = 0) {
  r = Math.max(1, r); c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#FFF3C4'); g.addColorStop(1, '#F5B63A');
  c.fillStyle = 'rgba(245,182,58,.18)'; c.beginPath(); c.arc(x, y, r * (1.35 + pulse * .08), 0, 7); c.fill();
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = 'rgba(201,132,16,.55)'; c.beginPath(); c.arc(x + r * .08, y + r * .05, r * .32, 0, 7); c.fill(); c.restore();
}
function sperm(x, y, s, t, ph, col, ang = 0) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round'; c.lineWidth = 7;
  c.beginPath(); for (let i = 0; i <= 14; i++) { const k = i / 14, px = -k * 90, py = Math.sin(t * 7 + ph + k * 6) * 14 * k; i ? c.lineTo(px, py) : c.moveTo(px, py) } c.stroke();
  c.beginPath(); c.ellipse(0, 0, 22, 15, 0, 0, 7); c.fill(); c.restore();
}
function scene0(t, m) { // hook
  const s = T[0], tm = wt(0, /^Monday/i), ts = wt(0, /^Saturday/i);
  X.headline(['Sex on *Monday*', 'pregnant on', '*Saturday*'], W, 330, t, 0.05, m, 118);
  timeline(m, t, 0.4, 1000, { hotMon: t > tm - .05, hotSat: t > ts - .05 });
  const u = pr(t, ts + .1, ts + .9); if (u > 0) { X.bigNumber(5, 400, 1290, m, { u, size: 200 }); txt('DAYS APART', 640, 1300, 60, m === 'dark' ? PAL.cream : PAL.ink, 'left', 'Anton', 400, clamp(u * 2)) }
}
function scene1(t, m) {
  const s = T[1];
  X.banner('A TIMING TRICK', 540, 560, { kind: 'blue', size: 118, u: pr(t, wt(1, /^isn't/i) - .1, wt(1, /^isn't/i) + .45) });
  X.poster('GENIUS', 540, 960, { size: 300, u: pr(t, wt(1, /^Genius/i) - .05, wt(1, /^Genius/i) + .5) });
  X.label('NOT LUCK', 540, 330, m, { size: 120, font: 'Anton', weight: 400, align: 'center', a: pr(t, s + .2, s + .6) });
}
function scene2(t, m) { // egg
  const s = T[2], u = pr(t, s, s + .6), cy = 780; X.tag('PART 1 · THE EGG', 56, 150, m);
  const pulse = Math.sin(t * 4) * .5 + .5; egg(540, cy, 170 * outBack(u), clamp(u * 3), pulse);
  const tw = wt(2, /^twelve/i), ru = pr(t, tw, tw + 1.6);
  c.save(); c.lineWidth = 14; c.lineCap = 'round'; c.strokeStyle = PAL.blue; c.beginPath(); c.arc(540, cy, 290, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * outCubic(ru)); c.stroke(); c.restore();
  X.leader(420, cy - 130, 300, cy - 330, 'Egg cell', m, { u: pr(t, s + .6, s + 1.4) });
  if (ru > 0) txt('12–24 HOURS', 540, 1240, 130, PAL.blue, 'center', 'Anton', 400, clamp(ru * 3));
  const od = WD.filter(x => x.line === 2 && /^One/i.test(x.w)).pop().s; if (t > od - .05) X.banner('ONE DAY', 540, 1400, { kind: 'red', size: 100, u: pr(t, od - .05, od + .35) });
}
function scene3(t, m) { // sperm crowd
  const s = T[3], tf = wt(3, /^five/i); X.tag('PART 2 · THE SPERM', 56, 150, m);
  egg(880, 780, 80, pr(t, s, s + .5), 0); txt('DOOR OPENS', 880, 940, 34, PAL.mute, 'center', 'Inter', 800, pr(t, s + .6, s + 1));
  for (let i = 0; i < 26; i++) { const u = pr(t, s + .2 + i * .03, s + .8 + i * .03); if (u <= 0) continue; const cols = 6, gx = 130 + (i % cols) * 78 + rnd(i) * 22, gy = 560 + Math.floor(i / cols) * 120 + rnd(i + 9) * 30; sperm(gx - (1 - outCubic(u)) * 300, gy + Math.sin(t * 2 + i) * 6, .8, t, i, PAL.blue) }
  const nu = pr(t, tf, tf + 1.3); if (nu > 0) { X.bigNumber(5, 330, 1230, m, { u: nu, size: 300 }); txt('DAYS', 520, 1250, 120, ink(m), 'left', 'Anton', 400, clamp(nu * 2)) }
  const ts = wt(3, /^waiting/i); if (t > ts) X.label('WAITING…', 540, 1420, m, { size: 80, font: 'Anton', weight: 400, align: 'center', a: pr(t, ts, ts + .4), color: PAL.blue });
}
function scene4(t, m) { // fertile window
  const s = T[4], xs = [0, 1, 2, 3, 4, 5, 6].map(i => 120 + i * 140), y = 900; X.tag('THE FERTILE WINDOW', 56, 150, m);
  const lab = ['-5', '-4', '-3', '-2', '-1', 'O', '+1'];
  const tw = wt(4, /^six/i), tb = wt(4, /^five/i), td = wt(4, /^itself/i, 2);
  xs.forEach((x, i) => { const du = pr(t, s + .2 + i * .1, s + .6 + i * .1); if (du <= 0) return; const on = i < 6 && t > wt(4, /^about/i) + .1 + (i < 6 ? 0 : 9), col = i === 6 ? (m === 'cream' ? 'rgba(27,30,46,.25)' : 'rgba(246,239,223,.25)') : (on ? PAL.mint : ink(m)); c.save(); c.translate(x, y); const z = outBack(du); c.scale(z, z); c.fillStyle = col; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.restore(); txt(lab[i], x, y + 100, 46, ink(m), 'center', 'Anton', 400, du) });
  if (t > tb - .1) X.leader(120 + 2 * 140, y - 60, 120 + 2 * 140, y - 230, '5 days before', m, { u: pr(t, tb - .1, tb + .7), size: 40, fill: PAL.blue });
  if (t > td - .5) { const u = pr(t, td - .5, td + .3); egg(xs[5], y - 8, 30 * outBack(u), clamp(u * 3), 0) }
  const u6 = pr(t, tw, tw + 1.1); if (u6 > 0) { X.bigNumber(6, 330, 1320, m, { u: u6, size: 300 }); txt('DAYS', 520, 1340, 120, ink(m), 'left', 'Anton', 400, clamp(u6 * 2)) }
  X.banner('FERTILE WINDOW', 540, 440, { kind: 'green', size: 100, u: pr(t, tw - .1, tw + .4) });
}
function scene5(t, m) { // myth
  const s = T[5], tn = wt(5, /^Nope/i), tx = wt(5, /^stress/i);
  X.stamp('MYTH', 800, 330, { u: pr(t, s + .1, s + .6), mode: m, color: 'coral' });
  X.label('ONLY ON', 540, 520, m, { size: 90, font: 'Anton', weight: 400, align: 'center', a: pr(t, s + .2, s + .5) });
  X.label('OVULATION DAY', 540, 640, m, { size: 120, font: 'Anton', weight: 400, align: 'center', a: pr(t, s + .3, s + .7) });
  const su = pr(t, tn - .6, tn - .1); if (su > 0) { c.save(); c.strokeStyle = PAL.coral; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(100, 650); c.lineTo(lerp(100, 980, outCubic(su)), 630); c.stroke(); c.restore() }
  X.banner('NOPE', 540, 830, { kind: 'red', size: 130, u: pr(t, tn - .05, tn + .35) });
  txt('IT CAN SHIFT WITH', 540, 1030, 52, PAL.muteDark, 'center', 'Inter', 800, pr(t, tx - .6, tx - .2));
  const items = ['STRESS', 'ILLNESS', 'TRAVEL']; items.forEach((it, i) => { const u = pr(t, tx - .1 + i * .55, tx + .3 + i * .55); if (u > 0) txt(it, 540 + (1 - outCubic(u)) * 200, 1150 + i * 130, 100, i === 1 ? '#7C95FF' : PAL.cream, 'center', 'Anton', 400, clamp(u * 3)) });
  const tg = wt(5, /^gamble/i); if (t > tg - .3) X.banner('COUNTING DAYS = GAMBLE', 540, 1500, { kind: 'red', size: 66, u: pr(t, tg - .3, tg + .2) });
}
function scene6(t, m) { // close
  const s = T[6], ta = wt(6, /^protection/i), tp = wt(6, /^Aim/i), te = wt(6, /^egg/i), tt = wt(6, /^Timing/i);
  X.source('ACOG · MAYO CLINIC · PLANNED PARENTHOOD', W, 1790, m, pr(t, s + 1, s + 1.6));
  X.banner('AVOID? PROTECTION EVERY TIME', 540, 420, { kind: 'green', size: 66, u: pr(t, ta - .8, ta - .3) });
  X.banner('PLAN? AIM FOR THE 6 DAYS', 540, 600, { kind: 'blue', size: 66, u: pr(t, tp - .5, tp) });
  X.poster('EGG: 1 DAY', 540, 960, { size: 190, u: pr(t, te - .05, te + .5) });
  X.poster('SPERM: 5 DAYS', 540, 1190, { size: 190, u: pr(t, wt(6, /^sperm/i) - .05, wt(6, /^sperm/i) + .5) });
  const u = pr(t, tt, tt + .6); if (u > 0) X.label('TIMING IS EVERYTHING', 540, 1420, m, { size: 76, font: 'Anton', weight: 400, align: 'center', a: u, color: PAL.amber });
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 0; k < T.length; k++) if (t >= T[k] - .3) i = k;
  const m = MODES[i]; X.board(W, H, m, t); X.progress(W, 80, t / DUR, m); X.source('EDUCATIONAL · 18+', W, 170, m);
  const lt = t - (T[i] - .3), z = 1 + .035 * clamp(lt / (E[i] - T[i] + .3)); // slow push-in per scene
  c.save(); c.translate(W / 2, 880); c.scale(z, z); c.translate(-W / 2, -880);
  [scene0, scene1, scene2, scene3, scene4, scene5, scene6][i](t, m); c.restore();
  const ln = L.findIndex(l => t >= l.s - .05 && t <= l.e + .35); const keys = /^(monday|saturday|pregnant|five|six|one|nope|myth|protection|egg|sperm|timing|genius|luck|window)/i;
  X.caption(groups, t, keys, W, 1700, 'n'); c.restore();
}
export const cues = [];
