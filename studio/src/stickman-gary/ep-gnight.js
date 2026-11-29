// 2026-11-29 FunWithKen Short "Good night, Claude" (Type 2 relatable comedy). Rigged engine. Battery alone at a night desk, chat screen inserts. Hook #7 "I just realized something".
// Look: Battery curly-lilac-tee (engine.js man + looks.js). Clean screen: captions + chat insert only. No music.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
let c, groups = [];
export function init(cx, w) { c = cx; bind(c); bindT(c); X.bindExplain(c); groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const T = L.map(l => l.s), E = L.map(l => l.e);
const BAT = { ...BATTERY_LOOKS[0], neck: 60 };
const FLOOR = 1450, DESK = 1330;

// ---------- room ----------
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16193a'); g.addColorStop(1, '#0b0d22'); c.fillStyle = g; c.fillRect(-1500, -1500, 4200, 5000);
  // window with moon + city lights
  c.save(); c.translate(790, 300); rect(-170, -170, 340, 400, '#0a1030', 8, '#05060f', 2); c.fillStyle = '#F6EFD8'; c.beginPath(); c.arc(60, -70, 44, 0, 7); c.fill(); c.fillStyle = '#16193a'; c.beginPath(); c.arc(80, -84, 40, 0, 7); c.fill();
  for (let i = 0; i < 14; i++) { const x = -150 + (i * 53) % 300, y = 150 + ((i * 37) % 60); c.fillStyle = i % 3 ? '#F2C230' : '#F6EFD8'; c.globalAlpha = .6 + .3 * Math.sin(t * .8 + i); c.fillRect(x, y, 14, 18) } c.globalAlpha = 1; line([[0, -170], [0, 230]], 8, '#05060f', 1); line([[-170, 30], [170, 30]], 8, '#05060f', 1); c.restore();
  // warm lamp glow (left)
  const lg = c.createRadialGradient(230, 1180, 20, 230, 1180, 560); lg.addColorStop(0, 'rgba(255,200,110,.30)'); lg.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = lg; c.fillRect(-400, 600, 1300, 1200);
}
function chair() { rect(330, 930, 420, 560, '#3b2f58', 8, INK, 2) ; rect(330, 930, 420, 90, '#4a3b6c', 0, INK, 1) }
function desk() {
  rect(60, DESK, 960, 60, '#9a6b3f', 8, INK, 2); rect(100, DESK + 60, 880, 420, '#7a5230', 8, INK, 2); line([[540, DESK + 70], [540, DESK + 470]], 6, INK, 1);
  // lamp
  line([[210, DESK], [250, DESK - 190], [330, DESK - 300]], 12, '#2a2a33', 1.4); shape([[290, DESK - 330], [390, DESK - 340], [420, DESK - 270], [300, DESK - 262]], '#F2C230', 8, INK, 1.4);
  // laptop seen from behind
  rect(400, DESK - 215, 290, 215, '#B9BDC9', 8, INK, 2); oval(545, DESK - 108, 20, 20, '#E8E9EE', 4, INK, .8); rect(380, DESK - 14, 330, 24, '#9aa0b0', 8, INK, 1.4);
}
function talk(sp, t) { return L.some(l => l.sp === sp && t >= l.s - .03 && t <= l.e + .05) }
function battery(t) {
  const i = L.findIndex(l => l.sp === 'b' && t >= l.s && t <= l.e + .4), mt = talk('b', t), op = mt ? .12 + .38 * env('b', t) : 0;
  let f = { hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, look: [0, .1], brow: .2, mouth: mt ? 'open' : 'flat', open: op };
  const idx = T.length ? L.findIndex(l => t >= l.s - .05 && t <= l.e + .5) : -1; let hop = 0, tilt = 0, nod = 0;
  if (idx === 0) { f.brow = .5; f.look = [.15, -.1]; f.eye = 1.1; if (t > E[0] - 1.1) { f.look = [.4, .35]; f.brow = .1 } }
  else if (idx === 2) { f.mouth = mt ? 'open' : 'grin'; f.eye = 1.3; f.brow = .9; f.pupil = .4; hop = Math.max(0, Math.sin((t - T[2]) * 14)) * 14 * (1 - pr(t, T[2], T[2] + .6)); tilt = .04 }
  else if (idx === 3) { f.look = [.45, .5]; f.brow = .5; f.eye = .95; tilt = -.05; f.mouth = mt ? 'open' : 'smile' }
  else if (idx === 5) { f.brow = -.3; tilt = .06; if (!mt) { f.mouth = 'smile'; f.eyes = 'closed' } else f.look = [0, .3] }
  else if (idx === 7) { f.brow = -.7; f.eye = .8; f.look = [-.2, .5]; nod = .12 * sm(pr(t, T[7], T[7] + .8)) }
  else if (t > E[8] - .1) { f.mouth = 'smile'; f.eyes = 'closed'; f.brow = .1; tilt = .05 }
  if (!mt && idx !== 2 && idx !== 5 && !(t > E[8] - .1) && idx !== 3) f.mouth = idx === 7 ? 'frown' : 'flat';
  man({ ...BAT, x: 540, y: FLOOR - hop, s: 1, squash: .9, face: f, tilt, nod, arms: [[-60, 100, -40, 190], [60, 100, 40, 190]] });
}
// ---------- chat screen ----------
const MSG = [
  { who: 'u', at: T[0] + 2.7, txt: 'Good night' },
  { who: 'c', at: T[1] - .05, txt: 'Good night! Sleep well.', dots: 1.0 },
  { who: 'u', at: T[3] + .1, txt: 'Did you miss me today?' },
  { who: 'c', at: T[4] - .05, txt: "I don't experience time between chats, so I couldn't miss anyone. But I'm really glad you're here.", dots: .8 },
  { who: 'c', at: T[6] - .05, txt: 'Have you tried texting a friend?', dots: .6 },
  { who: 'c', at: T[8] - .05, txt: 'I never will.', dots: .6 },
];
function wrap(s, max, size) { c.font = `800 ${size}px Inter`; const w = s.split(' '), o = []; let cur = ''; for (const x of w) { const n = cur ? cur + ' ' + x : x; if (c.measureText(n).width > max && cur) { o.push(cur); cur = x } else cur = n } o.push(cur); return o }
function screen(t, z) {
  c.save(); c.fillStyle = '#080a1a'; c.fillRect(0, 0, W, H); c.translate(540, 900); c.scale(z, z); c.translate(-540, -900);
  X.card(70, 200, 940, 1360, 'dark', { u: 1 });
  c.fillStyle = '#E8754A'; c.beginPath(); c.arc(170, 290, 34, 0, 7); c.fill(); c.fillStyle = X.PAL.cream; c.font = '800 46px Inter'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Claude', 230, 290);
  const vis = MSG.filter(m => t >= m.at - (m.dots || 0)), size = 58, maxW = 700, boxes = [];
  let y = 0; for (const m of vis) { const shown = t >= m.at, ls = shown ? wrap(m.txt, maxW, size) : ['···']; const h = ls.length * 76 + 50; boxes.push({ m, ls, h, y }); y += h + 28 }
  const top = 360, bottom = 1500, shift = Math.max(0, y - (bottom - top));
  c.save(); c.beginPath(); c.rect(70, 340, 940, 1190); c.clip();
  for (const b of boxes) { const yy = top + b.y - shift; if (yy + b.h < 330) continue; const m = b.m, shown = t >= m.at; let w = 0; c.font = `800 ${size}px Inter`; for (const l of b.ls) w = Math.max(w, c.measureText(l).width); w += 64; const u = shown ? sm(pr(t, m.at, m.at + .18)) : 1;
    const x = m.who === 'u' ? 1010 - 40 - w : 110; c.save(); c.globalAlpha = u; c.fillStyle = m.who === 'u' ? X.PAL.blue : '#232A45'; c.beginPath(); c.roundRect(x, yy, w, b.h, 36); c.fill();
    c.fillStyle = X.PAL.cream; c.textAlign = 'left'; c.textBaseline = 'middle';
    if (!shown) { for (let k = 0; k < 3; k++) { c.globalAlpha = .4 + .6 * Math.max(0, Math.sin(t * 7 - k)); c.beginPath(); c.arc(x + 50 + k * 34, yy + b.h / 2, 9, 0, 7); c.fill() } } else b.ls.forEach((l, k) => c.fillText(l, x + 32, yy + 25 + 38 + k * 76)); c.restore() }
  c.restore(); c.restore();
}
// ---------- shots ----------
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function worldShot(t, cx, cy, z) { c.save(); cam(cx, cy, z); room(t); chair(); battery(t); desk(); c.restore() }
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const A = (a, b) => t >= a && t < b;
  if (A(0, T[0] + 2.4)) worldShot(t, 540, 1080, lerp(1.4, 1.5, pr(t, 0, 2.4)));
  else if (A(T[0] + 2.4, T[2] - .1)) screen(t, lerp(1, 1.03, pr(t, T[0] + 2.4, T[2])));
  else if (A(T[2] - .1, T[4] - .1)) worldShot(t, 540, 960, lerp(1.9, 2.05, pr(t, T[2], T[4])));
  else if (A(T[4] - .1, T[4] + 3.4)) screen(t, lerp(1, 1.03, pr(t, T[4], T[4] + 3.4)));
  else if (A(T[4] + 3.4, T[6] - .1)) worldShot(t, 540, 960, lerp(2.0, 2.12, pr(t, T[4] + 3.4, T[6])));
  else if (A(T[6] - .1, T[7] - .15)) screen(t, lerp(1, 1.03, pr(t, T[6], T[7])));
  else if (A(T[7] - .15, T[8] - .1)) worldShot(t, 540, 1060, lerp(1.35, 1.45, pr(t, T[7], T[8])));
  else if (A(T[8] - .1, T[8] + 1.0)) screen(t, 1.02);
  else worldShot(t, 540, 960, lerp(2.0, 2.15, pr(t, T[8] + 1.0, DUR)));
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35);
  X.caption(groups, t, /^(night|back!|miss|nicest|read\.|never|realized)/i, W, 1700, ln && ln.sp === 'b' ? 'b' : 'k');
  c.restore();
}
export const cues = [];
