// 2026-12-03 FunWithKen Short "Your Plants Aren't Cleaning Your Air" (Type 1 funny knowledge, myth-bust with a dry dark edge). Rigged engine + signature explainer kit (dark board).
// Facts (episodes/2026-12-03-plants/script.json): Cummings & Waring 2019, J Expo Sci Environ Epidemiol (review of a dozen studies over 30 years): 100 to 1,000 plants per m² of floor
// to match a building's air handling "or even just a couple open windows"; the NASA 1989 tests were run in sealed lab chambers (typical chambers ~1 m³ or smaller).
// "About a thousand more" = derived: a ~10 m² room x 100 plants/m² minimum (labelled on screen). Trend: Delhi smog season, people rushing to buy "air-purifying" plants.
// Looks: Kalu part-rust-sweater (NEW KALU_LOOKS[7]), Battery mohawk-violet-hoodie (NEW BATTERY_LOOKS[7]). World: small flat on a smoggy winter day, ~30 plants. Hook: HOOK-BANK #9. No music.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man } from './engine.js';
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
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const wt = (w, line, after = 0) => { const x = WORDS.find(k => k.line === line && norm(k.w).startsWith(w) && k.s >= after); return x ? x.s : T[line] };
const KAL = { ...KALU_LOOKS[7], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[7], neck: 56 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .34, ...o });
const FLOOR = 1560, KX = 300, BX = 770, S = .82;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const mouthK = (t) => talking('k', t) ? { mouth: 'open', open: .1 + .9 * env('k', t) } : {};
const mouthB = (t) => talking('b', t) ? { mouth: 'open', open: .1 + .9 * env('b', t) } : {};
function hand(o, a) { const s = o.s || 1, f = o.flip ? -1 : 1, legH = o.legH || 300, tH = o.torso || 230, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [o.x + f * s * (shX + a[2]), o.y - (o.hop || 0) + s * (shY + 6 + a[3])] }
// ---------- plants ----------
const POTS = ['#C8643B', '#EDE7DA', '#9AA3A8', '#8FB39A', '#D9A86C'];
const LEAF = ['#2F8F4E', '#3FA35F', '#4C7F3A', '#2B7A63'];
function plant(x, y, s, kind, t, seed = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const sw = Math.sin(t * 1.1 + seed) * .03, lf = LEAF[seed % 4], pot = POTS[seed % 5];
  c.save(); c.rotate(sw);
  if (kind === 0) { // snake plant: tall pointed blades
    for (let i = 0; i < 5; i++) { const bx = (i - 2) * 16, hh = 170 + rnd(seed * 7 + i) * 90, lean = (i - 2) * 9; shape([[bx - 14, -70], [bx + lean - 4, -70 - hh], [bx + 14, -70]], i % 2 ? '#3E8E4C' : '#5AA35A', 5, INK, .8); line([[bx + lean * .4, -90], [bx + lean * .7, -50 - hh * .8]], 3, '#D8E27A', .4) } }
  else if (kind === 1) { // monstera-ish: big round leaves on stems
    for (let i = 0; i < 4; i++) { const a = -2.4 + i * .55, lx = Math.cos(a) * 120, ly = -90 + Math.sin(a) * 110 - 40; line([[0, -70], [lx * .7, ly + 20]], 5, INK, .6); oval(lx, ly, 62, 48, lf, 5, INK, 1.2, a + 1.6); line([[lx - 30, ly], [lx + 30, ly]], 3, 'rgba(0,0,0,.25)', .3) } }
  else if (kind === 2) { // money plant: trailing round leaves
    for (let i = 0; i < 9; i++) { const a = -3 + i * .38, r = 60 + rnd(seed + i) * 50; oval(Math.cos(a) * r, -90 + Math.sin(a) * r * .8, 26, 22, i % 2 ? lf : '#6BBF59', 4, INK, .8) }
    for (const q of [-1, 1]) for (let k = 0; k < 4; k++) oval(q * (62 + k * 6), -40 + k * 34, 20, 17, '#6BBF59', 4, INK, .6) }
  else { // fern / areca: thin arching fronds
    for (let i = 0; i < 7; i++) { const a = -2.9 + i * .3, ex = Math.cos(a) * 170, ey = -70 + Math.sin(a) * 160; line([[0, -70], [ex * .5, ey * .9 - 30], [ex, ey]], 5, '#3B8A48', .8); for (let k = 1; k < 5; k++) { const px = ex * k / 5, py = -70 + (ey + 70) * k / 5 - 20 * Math.sin(k / 5 * 3.14); line([[px, py], [px + 18, py - 22]], 4, '#4FA05A', .4); line([[px, py], [px - 18, py - 18]], 4, '#4FA05A', .4) } } }
  c.restore();
  shape([[-56, -78], [56, -78], [44, 0], [-44, 0]], pot, 6, INK, 1); rect(-62, -92, 124, 22, pot, 6, INK, .6);
  c.restore();
}
// ~30 plants placed around the room (world coords), sorted back to front
const ROOM_PLANTS = [
  [120, 1395, .8, 0], [215, 1400, .7, 3], [455, 1392, .65, 1], [560, 1398, .6, 2], [930, 1395, .8, 1], [1010, 1400, .7, 0],
  [330, 862, .42, 2], [430, 866, .38, 0], [540, 862, .4, 3], [650, 866, .38, 1], [750, 862, .42, 2], // window sill
  [910, 1010, .45, 2], [1000, 1010, .42, 0], [910, 1200, .45, 3], [1000, 1200, .45, 1], // shelf right
  [60, 1060, .45, 1], [150, 1060, .4, 2], // shelf left
  [-40, 1530, .9, 3], [520, 1560, .75, 0], [1110, 1540, .9, 1],
  [40, 1900, .9, 2], [210, 1930, .85, 0], [430, 1915, .8, 1], [640, 1930, .85, 3], [860, 1915, .8, 2], [1060, 1930, .9, 0], [1180, 1880, .7, 1],
  [-60, 1700, .7, 0], [1200, 1700, .8, 3], [330, 1720, .6, 2],
].map((p, i) => ({ x: p[0], y: p[1], s: p[2], k: p[3], i }));
// payoff jungle: more plants pop in around Battery until only his head is above the leaves
const JUNGLE = Array.from({ length: 34 }, (_, i) => ({ x: BX - 340 + rnd(i * 3 + 1) * 720 + (i % 2 ? 60 : -60), y: 1300 + rnd(i * 5 + 2) * 620, s: .9 + rnd(i * 11) * .7, k: i % 4, i: i + 40 })).sort((a, b) => a.y - b.y);
// ---------- the flat on a smoggy day ----------
function smog(x0, y0, w, h, t, thick = 1) {
  const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#C9C1A3'); g.addColorStop(1, '#A9A796'); c.fillStyle = g; c.fillRect(x0, y0, w, h);
  c.fillStyle = 'rgba(255,236,190,.55)'; c.beginPath(); c.arc(x0 + w * .7, y0 + h * .28, 46, 0, 7); c.fill(); // dim sun through haze
  for (let b = 0; b < 9; b++) { const bx = x0 + b * w / 8 - 30, bh = h * (.25 + rnd(b + 4) * .35); c.fillStyle = `rgba(110,112,108,${.35 + .1 * (b % 2)})`; c.fillRect(bx, y0 + h - bh, w / 9, bh) }
  for (let k = 0; k < 4; k++) { const off = X.drift(t, 22 + k * 8, w + 600); c.fillStyle = `rgba(200,195,170,${.28 * thick})`; c.beginPath(); c.ellipse(x0 - 300 + ((off + k * 260) % (w + 600)), y0 + h * (.35 + k * .15), 340, 60, 0, 0, 7); c.fill() }
  c.fillStyle = `rgba(185,180,150,${.25 * thick})`; c.fillRect(x0, y0, w, h);
}
function room(t, plants = true) {
  const g = c.createLinearGradient(0, -400, 0, FLOOR); g.addColorStop(0, '#E6D8BE'); g.addColorStop(1, '#D9C8A8'); c.fillStyle = g; c.fillRect(-1200, -900, 3500, FLOOR + 900);
  // window with smog
  smog(290, 300, 500, 540, t); c.lineWidth = 14; c.strokeStyle = '#F4EFE3'; c.strokeRect(290, 300, 500, 540); line([[540, 300], [540, 840]], 12, '#F4EFE3', 0); line([[290, 300], [790, 300], [790, 840], [290, 840], [290, 300]], 5, INK, 1);
  rect(260, 840, 560, 34, '#F4EFE3', 5, INK, .6); // sill
  // curtains
  shape([[180, 260], [290, 260], [300, 960], [210, 990]], '#5E8C8A', 5, INK, 1.4); shape([[790, 260], [900, 260], [870, 990], [780, 960]], '#5E8C8A', 5, INK, 1.4); line([[150, 255], [930, 255]], 8, '#6E5235', 0);
  // shelves
  rect(860, 1010, 220, 18, '#8B6440', 5, INK, .6); rect(860, 1200, 220, 18, '#8B6440', 5, INK, .6); rect(10, 1060, 200, 18, '#8B6440', 5, INK, .6);
  // skirting + floor
  rect(-1200, FLOOR - 40, 3500, 40, '#F4EFE3', 5, INK, .6);
  const fg = c.createLinearGradient(0, FLOOR, 0, FLOOR + 600); fg.addColorStop(0, '#B98A5E'); fg.addColorStop(1, '#8E6542'); c.fillStyle = fg; c.fillRect(-1200, FLOOR, 3500, 1400);
  for (let k = 0; k < 16; k++) line([[-1200 + k * 230, FLOOR], [-1300 + k * 260, FLOOR + 900]], 3, 'rgba(60,35,15,.25)', 0);
  if (plants) for (const p of ROOM_PLANTS) if (p.y < 1450) plant(p.x, p.y, p.s, p.k, t, p.i);
}
function frontPlants(t) { for (const p of ROOM_PLANTS) if (p.y >= 1450) plant(p.x, p.y, p.s, p.k, t, p.i) }
function haze() { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(190,180,140,.10)'; c.fillRect(0, 0, W, H); c.restore() }
// ---------- characters ----------
function kalu(t, o = {}) { const opt = { ...KAL, x: KX, y: FLOOR, s: S, arms: [[-60, 110, -70, 205], [55, 115, 45, 215]], ...o }; man({ ...opt, face: kF({ look: [.8, 0], ...o.face, ...mouthK(t) }) }) }
const HOLD = [[28, 110, 70, 175], [48, 110, 95, 170]];
function battery(t, o = {}) {
  const arms = o.arms || HOLD; const opt = { ...BAT, x: BX, y: FLOOR, s: S, flip: true, ...o, arms };
  man({ ...opt, face: bF({ look: [-.8, 0], ...o.face, ...mouthB(t) }) });
  if (o.pot !== false && !o.arms) { const [hx, hy] = hand(opt, arms[1]); plant(hx + 14, hy + 40, .55, 2, t, 7) }
}
// ---------- board pieces ----------
function sealedBox(cx, cy, u, t) {
  if (u <= 0) return; c.save(); c.translate(cx, cy); const z = lerp(.85, 1, X.outBack(u)); c.scale(z, z); c.globalAlpha = clamp(u * 2);
  const w = 300, h = 300, d = 90; c.fillStyle = 'rgba(143,163,240,.10)'; c.fillRect(-w / 2, -h / 2, w, h);
  plant(0, h / 2 - 8, .9, 0, t, 3);
  c.strokeStyle = X.PAL.blueSoft; c.lineWidth = 6; c.strokeRect(-w / 2, -h / 2, w, h); c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(-w / 2 + d, -h / 2 - d); c.lineTo(w / 2 + d, -h / 2 - d); c.lineTo(w / 2, -h / 2); c.moveTo(w / 2 + d, -h / 2 - d); c.lineTo(w / 2 + d, h / 2 - d); c.lineTo(w / 2, h / 2); c.stroke();
  // lock/seal mark
  c.fillStyle = X.PAL.blue; c.beginPath(); c.roundRect(w / 2 - 20, -h / 2 + 20, 60, 50, 10); c.fill(); c.strokeStyle = X.PAL.cream; c.lineWidth = 6; c.beginPath(); c.arc(w / 2 + 10, -h / 2 + 22, 18, Math.PI, 0); c.stroke();
  c.restore();
}
function sceneBoxBoard(t) {
  const M = 'dark'; X.board(W, H, M, t); X.tag('MYTH CHECK', 56, 64, M); X.source('NASA CLEAN AIR STUDY · 1989', W, 95, M); X.progress(W, 170, t / DUR, M);
  X.headline(['NASA TESTED IN A', '*SEALED BOX*'], W, 380, t, T[2] - .45, M, 104);
  const b0 = T[2] + .1; sealedBox(540, 900, pr(t, b0, b0 + .45), t);
  if (t > b0 + .3) X.label('≈ 1 m³ OR SMALLER, IN A LAB', 540, 1150, M, { size: 36, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.blueSoft, a: pr(t, b0 + .3, b0 + .7) });
  const n0 = wt('not', 2) - .1; if (t > n0) { const z = X.outBack(pr(t, n0, n0 + .35)); c.save(); c.translate(540, 1330); c.scale(lerp(.8, 1, z), lerp(.8, 1, z)); X.chip('NOT YOUR ROOM', 0, 0, { center: true, size: 56, fill: X.PAL.coral }); c.restore() }
}
function sceneGridBoard(t) {
  const M = 'dark'; X.board(W, H, M, t); X.tag('SCIENCE', 56, 64, M); X.source('CUMMINGS & WARING · JESEE 2019', W, 95, M); X.progress(W, 170, t / DUR, M);
  const rv = wt('review', 3) - .2, nd = wt('need', 3) - .2, n1 = wt('1000', 3) - .05, pm = wt('per', 3) - .1;
  if (t < nd) { X.headline(['A 2019 REVIEW OF', '*12 STUDIES*'], W, 380, t, T[3] - .3, M, 104); if (t > rv + .2) X.label('30 YEARS OF PLANT TESTS', 540, 596, M, { size: 34, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.blueSoft, a: pr(t, rv + .2, rv + .6) }) }
  else X.headline(['PLANTS NEEDED TO', 'MATCH *AIRFLOW*'], W, 380, t, nd - .1, M, 104);
  // 1 m x 1 m floor square
  const g0 = T[3] + .2, gu = X.outCubic(pr(t, g0, g0 + .7)), x0 = 290, y0 = 680, sz = 500;
  if (gu > 0) { c.save(); c.strokeStyle = X.PAL.blueSoft; c.lineWidth = 7; c.setLineDash([22, 14]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + sz * gu, y0); c.lineTo(x0 + sz * gu, y0 + sz * gu); c.moveTo(x0, y0); c.lineTo(x0, y0 + sz * gu); c.lineTo(x0 + sz * gu, y0 + sz * gu); c.stroke(); c.restore();
    X.label('1 m', x0 + sz / 2, y0 - 30, M, { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.blueSoft, a: gu }); X.label('1 m', x0 - 50, y0 + sz / 2, M, { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.blueSoft, a: gu }) }
  // the square fills with little plants as the number counts
  const fu = pr(t, wt('100', 3) - .1, n1 + 1.0), N = 400, shown = Math.floor(N * X.outCubic(fu));
  for (let i = 0; i < shown; i++) { const gx = i % 20, gy = Math.floor(i / 20); const px = x0 + 14 + gx * 24.4 + (gy % 2) * 6, py = y0 + 14 + gy * 24.4; c.fillStyle = i % 37 === 0 ? X.PAL.mint : '#3FA35F'; c.beginPath(); c.arc(px, py, 9, 0, 7); c.fill() }
  if (t > wt('100', 3) - .1) X.chip('100 TO', 540, 1270, { center: true, size: 44 });
  X.bigNumber(1000, 540, 1420, M, { u: pr(t, n1, n1 + .9), size: 190 });
  if (t > pm) X.label('PLANTS IN EVERY m²', 540, 1555, M, { size: 40, align: 'center', font: X.FONT.head, weight: 400, a: pr(t, pm, pm + .3) });
}
// ---------- room scenes ----------
function sceneHook(t) {
  const c1 = wt('your', 0) - .15, c2 = E[0] + .05; c.save();
  if (t < c1) { const u = sm(pr(t, 0, c1)); cam(540, lerp(1140, 1110, u), lerp(1.14, 1.2, u)); room(t);
    kalu(t, { face: { look: [.85, .1], brow: -.2, eye: .95 } }); battery(t, { face: { mouth: 'grin', look: [.4, .9] }, tilt: -.04 }); frontPlants(t) }
  else if (t < c2) { const u = sm(pr(t, c1, c2)); cam(KX + 60, 1000, lerp(1.7, 1.78, u)); room(t);
    kalu(t, { face: { look: [.9, 0], brow: -.35, eye: .9 } }); battery(t, { face: { mouth: 'smile' } }); frontPlants(t) }
  else { const u = sm(pr(t, c2, T[1])); cam(BX - 30, 1000, lerp(1.7, 1.76, u)); room(t); kalu(t, {});
    const k = sm(pr(t, c2 + .1, c2 + .5)); battery(t, { face: { mouth: k > .5 ? 'flat' : 'smile', look: [-.9, -.1], brow: lerp(0, .5, k), eye: lerp(1, 1.12, k) } }); frontPlants(t) }
  c.restore(); haze();
}
function sceneWhat(t) {
  const n = wt('nasa', 1) - .1; c.save();
  if (t < n) { const u = sm(pr(t, T[1] - .05, n)); cam(BX - 40, 990, lerp(1.82, 1.9, u)); room(t); kalu(t, {});
    battery(t, { hop: 14 * Math.sin(Math.PI * pr(t, T[1], T[1] + .3)), face: { look: [-.9, -.1], brow: .8, eye: 1.15, pupil: .26 }, tilt: .05, arms: [[40, 60, 120, -40], [60, 60, 140, -30]] });
    const [hx, hy] = hand({ ...BAT, x: BX, y: FLOOR, s: S, flip: true, hop: 14 * Math.sin(Math.PI * pr(t, T[1], T[1] + .3)) }, [60, 60, 140, -30]); plant(hx + 10, hy + 40, .55, 2, t, 7); frontPlants(t) }
  else { const u = sm(pr(t, n, T[2] - .25)); cam(560, 1080, lerp(1.32, 1.38, u)); room(t); kalu(t, { face: { look: [.9, .1], brow: -.2, mouth: talking('k', t) ? undefined : 'flat' } });
    battery(t, { face: { look: [-.9, -.2], brow: .6, eye: 1.05 }, tilt: .04, arms: [[-60, 110, -80, 200], [70, 40, 170, -60]], pot: false }); frontPlants(t) }
  c.restore(); haze();
}
function sceneWhisper(t) {
  const u = sm(pr(t, T[4] - .2, T[5] - .2)); c.save(); cam(BX - 40, lerp(1040, 1120, u), lerp(1.75, 1.7, u)); room(t); kalu(t, {});
  battery(t, { face: { look: [-.2, .95], brow: .4, eye: 1.1, pupil: .24 }, tilt: .03, squash: .03 }); frontPlants(t); c.restore(); haze();
}
function sceneWindows(t) {
  const cw = wt('open', 5) - .15; c.save();
  if (t < cw) { const u = sm(pr(t, T[5] - .2, cw)); cam(KX + 80, 1000, lerp(1.62, 1.7, u)); room(t);
    const sh = sm(pr(t, T[5], T[5] + .3)); kalu(t, { arms: [[-60, 110, -70, 205], [lerp(55, 70, sh), lerp(115, 20, sh), lerp(45, 170, sh), lerp(215, -40, sh)]], face: { look: [.6, -.5], brow: .2, mouth: talking('k', t) ? undefined : 'smile' }, tilt: -.04 }); battery(t, {}); frontPlants(t) }
  else { const u = sm(pr(t, cw, T[6] + .2)); cam(540, lerp(600, 585, u), lerp(1.75, 1.85, u)); room(t); }
  c.restore(); haze();
}
function sceneSeen(t) {
  const u = sm(pr(t, T[6] - .2, T[7] - .3)); c.save(); cam(lerp(780, 795, u), 1050, lerp(1.5, 1.56, u)); room(t); kalu(t, { face: { look: [.9, 0], brow: 0, mouth: 'flat' } });
  const se = wt('seen', 6) - .05, k = sm(pr(t, se, se + .2));
  battery(t, { hop: 10 * Math.sin(Math.PI * pr(t, se, se + .3)), face: { look: [-.6, -.6], brow: lerp(-.4, .7, k), eye: lerp(.9, 1.12, k), mouth: talking('b', t) ? undefined : 'frown' }, tilt: -.05, arms: [[-60, 110, -80, 200], [lerp(60, 80, k), lerp(100, -40, k), lerp(80, 120, k), lerp(180, -200, k)]], pot: false });
  frontPlants(t); c.restore(); haze();
}
function sceneDeadpan(t) {
  const u = sm(pr(t, T[7] - .3, E[7] + .15)); c.save(); cam(KX + 60, 1000, lerp(1.8, 1.88, u)); room(t);
  kalu(t, { face: { look: [.9, .05], brow: -.15, eye: .85, mouth: talking('k', t) ? undefined : 'flat' } }); battery(t, { pot: false, arms: [[-60, 110, -80, 200], [60, 110, 80, 200]] }); frontPlants(t); c.restore(); haze();
}
function sceneJungle(t) {
  const P0 = E[7] + .15, u = sm(pr(t, P0, DUR)); c.save(); cam(lerp(600, 640, u), lerp(1220, 1200, u), lerp(1.05, 1.12, u)); room(t);
  kalu(t, { face: { look: [.9, .1], brow: -.15, eye: .85, mouth: 'flat' } });
  battery(t, { pot: false, arms: [[-60, 110, -80, 200], [60, 110, 80, 200]], face: { look: [0, -.2], brow: .9, eye: 1.18, pupil: .22, mouth: 'wobble' } });
  frontPlants(t);
  JUNGLE.forEach((p, i) => { const a = pr(t, P0 + i * .045, P0 + i * .045 + .3); if (a <= 0) return; const z = X.outBack(a); plant(p.x, p.y, p.s * lerp(.4, 1, z), p.k, t, p.i) });
  c.restore(); haze();
  const la = pr(t, P0 + .9, P0 + 1.3); if (la > 0) X.label('~10 m² ROOM × 100 PER m² (MINIMUM)', W / 2, 1830, 'dark', { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: 'rgba(255,255,255,.85)', a: la });
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .25) sceneWhat(t);
  else if (t < T[3] - .2) sceneBoxBoard(t);
  else if (t < T[4] - .2) sceneGridBoard(t);
  else if (t < T[5] - .2) sceneWhisper(t);
  else if (t < T[6] - .2) sceneWindows(t);
  else if (t < T[7] - .3) sceneSeen(t);
  else if (t < E[7] + .15) sceneDeadpan(t);
  else sceneJungle(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /^(cleaning|thirty|sealed|1,000|square|windows|seen|thousand)\b/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
