// 2026-12-04 FunWithKen Short "Facebook Is Turning Into a Graveyard" (Type 3 mild dark comedy with real facts). Rigged engine + signature explainer kit.
// Facts (episodes/2026-12-04-graveyard/script.json): Öhman & Watson 2019, Big Data & Society (Oxford Internet Institute): if no new users join after 2018,
// the dead could outnumber the living on Facebook by about 2070. Meta newsroom 2015 "Adding a Legacy Contact": a legacy contact can update the profile picture
// and cover photo, pin a post, answer friend requests; cannot log in or read messages.
// Looks: Kalu bun-marigold-kurta (NEW KALU_LOOKS[10]), Battery spiky-maroon-nehru (NEW BATTERY_LOOKS[10]). World: winter wedding terrace at night. Hook: HOOK-BANK #4. No music.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, face } from './engine.js';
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
const KAL = { ...KALU_LOOKS[10], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[10], neck: 54 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .34, ...o });
const FLOOR = 1560, KX = 330, BX = 760, S = .82;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const mouthK = (t) => talking('k', t) ? { mouth: 'open', open: .1 + .9 * env('k', t) } : {};
const mouthB = (t) => talking('b', t) ? { mouth: 'open', open: .1 + .9 * env('b', t) } : {};
function hand(o, a) { const s = o.s || 1, f = o.flip ? -1 : 1, legH = o.legH || 300, tH = o.torso || 230, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [o.x + f * s * (shX + a[2]), o.y - (o.hop || 0) + s * (shY + 6 + a[3])] }
// ---------- wedding terrace at night ----------
const BULB = ['#FFD98A', '#FFE7B0', '#FFC36B'];
function lights(t, x0, x1, y, sag, n, seed) { // catenary string of warm bulbs, gentle twinkle
  const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([lerp(x0, x1, u), y + Math.sin(u * Math.PI) * sag]) } line(pts, 3, '#2a2418', .6);
  for (let i = 1; i < n; i++) { const u = i / n, x = lerp(x0, x1, u), yy = y + Math.sin(u * Math.PI) * sag + 12, tw = .75 + .25 * Math.sin(t * 2.2 + i * 1.7 + seed);
    c.fillStyle = `rgba(255,205,120,${.18 * tw})`; c.beginPath(); c.arc(x, yy, 26, 0, 7); c.fill(); c.fillStyle = BULB[(i + seed) % 3]; c.beginPath(); c.arc(x, yy, 9, 0, 7); c.fill() } }
function garland(x, y, len, t, seed) { // hanging marigold strand
  const sw = Math.sin(t * .9 + seed) * 4; for (let k = 0; k < len; k++) { const yy = y + k * 26, xx = x + sw * k / len; c.fillStyle = k % 5 === 4 ? '#C9302C' : (k % 2 ? '#F4A21B' : '#F7C531'); c.beginPath(); c.arc(xx, yy, 14, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,50,0,.45)'; c.lineWidth = 2; c.stroke() } }
function terrace(t) {
  const g = c.createLinearGradient(0, -300, 0, FLOOR); g.addColorStop(0, '#0E1430'); g.addColorStop(.7, '#26294E'); g.addColorStop(1, '#3B3358'); c.fillStyle = g; c.fillRect(-1200, -900, 3500, FLOOR + 900);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.25 + .2 * Math.sin(t * 1.3 + i)})`; c.beginPath(); c.arc(-300 + rnd(i) * 1700, -200 + rnd(i + 50) * 700, 2.4, 0, 7); c.fill() }
  // distant city lights
  for (let b = 0; b < 14; b++) { const bx = -400 + b * 140, bh = 120 + rnd(b + 9) * 160; c.fillStyle = '#1A1D38'; c.fillRect(bx, 1180 - bh, 120, bh + 40); for (let w = 0; w < 6; w++) if (rnd(b * 7 + w) > .5) { c.fillStyle = 'rgba(255,214,140,.55)'; c.fillRect(bx + 14 + (w % 3) * 34, 1200 - bh + Math.floor(w / 3) * 44, 16, 20) } }
  // parapet wall
  rect(-1200, 1180, 3500, 120, '#C9B79A', 5, INK, .8); rect(-1200, 1170, 3500, 24, '#E4D6BC', 5, INK, .6);
  // shamiana fringe at the top
  for (let k = 0; k < 26; k++) { const x = -500 + k * 90; shape([[x, 120], [x + 90, 120], [x + 45, 230]], k % 2 ? '#C9302C' : '#F2B233', 4, INK, .8) }
  rect(-600, 60, 2400, 64, '#B0262A', 5, INK, .6);
  lights(t, -200, 1300, 260, 120, 18, 0); lights(t, -300, 1400, 420, 90, 20, 5);
  for (let k = 0; k < 7; k++) garland(-60 + k * 200, 124, 6 + (k % 3) * 2, t, k);
  // dessert table (background, right)
  rect(820, 1270, 360, 30, '#F4EFE3', 5, INK, .6); rect(840, 1300, 320, 160, '#F4EFE3', 5, INK, .6);
  oval(930, 1250, 70, 26, '#D9D2C2', 5, INK, .8); for (let i = 0; i < 4; i++) oval(895 + i * 24, 1236, 14, 12, '#7B3A1C', 3, INK, .4);
  oval(1080, 1250, 64, 24, '#D9D2C2', 5, INK, .8);
  // floor tiles
  const fg = c.createLinearGradient(0, FLOOR - 260, 0, FLOOR + 600); fg.addColorStop(0, '#6E5F7A'); fg.addColorStop(1, '#4C4058'); c.fillStyle = fg; c.fillRect(-1200, 1300, 3500, 1400);
  for (let k = 0; k < 18; k++) line([[-1200 + k * 220, 1300], [-1500 + k * 260, FLOOR + 900]], 3, 'rgba(20,15,30,.25)', 0);
  for (let k = 0; k < 5; k++) line([[-1200, 1340 + k * k * 40], [2300, 1340 + k * k * 40]], 3, 'rgba(20,15,30,.2)', 0);
}
function glow() { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * .35, 100, W / 2, H * .35, H * .7); v.addColorStop(0, 'rgba(255,200,120,.08)'); v.addColorStop(1, 'rgba(10,10,30,.25)'); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore() }
// ---------- phone + characters ----------
function phone(x, y, s, rot = 0, screen = '#2a2f4a') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(-34, -60, 68, 120, '#1B1E2E', 5, INK, .4); c.fillStyle = screen; c.fillRect(-26, -50, 52, 100); c.restore() }
function kalu(t, o = {}) { const opt = { ...KAL, x: KX, y: FLOOR, s: S, arms: [[-60, 110, -70, 205], [55, 115, 45, 215]], ...o }; man({ ...opt, face: kF({ look: [.8, 0], ...o.face, ...mouthK(t) }) }); return opt }
const SELFIE = [[-55, 110, -75, 205], [70, -20, 150, -150]];
function battery(t, o = {}) {
  const arms = o.arms || SELFIE; const opt = { ...BAT, x: BX, y: FLOOR, s: S, flip: true, ...o, arms };
  man({ ...opt, face: bF({ look: [-.8, 0], ...o.face, ...mouthB(t) }) });
  if (o.phone !== false) { const [hx, hy] = hand(opt, arms[1]); phone(hx - 4, hy - 34, o.ps || 1, o.prot || .15) }
  return opt;
}
// ---------- board 1: the Oxford projection ----------
function sceneChart(t) {
  const M = 'dark'; X.board(W, H, M, t); X.tag('HARD TRUTH', 56, 64, M); X.source('OXFORD INTERNET INSTITUTE · 2019', W, 95, M); X.progress(W, 170, t / DUR, M);
  X.headline(['MORE *DEAD* USERS', 'THAN LIVING'], W, 360, t, T[2] - .15, M, 104);
  const x0 = 150, x1 = 950, yB = 1240, yT = 720, ch = pr(t, T[2] + .3, wt('dead', 2) + .6);
  // axes
  c.save(); c.strokeStyle = 'rgba(246,239,223,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, yT - 20); c.lineTo(x0, yB); c.lineTo(x1 + 20, yB); c.stroke(); c.restore();
  X.label('2019', x0, yB + 44, M, { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.muteDark });
  X.label('2100', x1, yB + 44, M, { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.muteDark });
  const yr = (y) => x0 + (x1 - x0) * (y - 2019) / 81, live = (u) => yB - (yB - yT) * (1 - .78 * Math.pow(u, 1.15)), dead = (u) => yB - (yB - yT) * (.06 + .86 * Math.pow(u, .8));
  const draw = (f, col, upto) => { c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60 * upto; i++) { const u = i / 60, x = lerp(x0, x1, u); i ? c.lineTo(x, f(u)) : c.moveTo(x, f(u)) } c.stroke(); c.restore() };
  if (ch > 0) { draw(live, X.PAL.blueSoft, ch); draw(dead, X.PAL.coral, ch) }
  if (ch > .2) { X.label('LIVING', x0 + 30, live(0) - 40, M, { size: 34, color: X.PAL.blueSoft, a: pr(ch, .2, .4) }); X.label('DEAD', x0 + 30, dead(.06) + 46, M, { size: 34, color: X.PAL.coral, a: pr(ch, .2, .4) }) }
  // crossing ~2070
  const cx = yr(2070), cu = (cx - x0) / (x1 - x0), y0 = wt('2070', 2) - .05, a = pr(t, y0, y0 + .9);
  if (ch >= cu && a > 0) {
    c.save(); c.setLineDash([14, 12]); c.strokeStyle = 'rgba(245,182,58,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx, yT - 40); c.lineTo(cx, yB); c.stroke(); c.restore();
    c.fillStyle = X.PAL.amber; c.beginPath(); c.arc(cx, (live(cu) + dead(cu)) / 2, 16, 0, 7); c.fill() }
  if (a > 0) { const yrN = Math.round(2019 + 51 * X.outCubic(a)); c.save(); c.translate(540, 1470); const z = lerp(.88, 1, X.outBack(pr(a, 0, .35))); c.scale(z, z); c.font = `200px ${X.FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 14; c.strokeStyle = X.PAL.night; c.lineJoin = 'round'; c.strokeText('~' + yrN, 0, 0); c.fillStyle = X.PAL.amber; c.fillText('~' + yrN, 0, 0); c.restore() }
  if (t > y0 + .6) X.label('SCENARIO: NO NEW USERS AFTER 2018', 540, 1590, M, { size: 28, align: 'center', font: X.FONT.mono, weight: 700, color: X.PAL.blueSoft, a: pr(t, y0 + .6, y0 + 1) });
}
// ---------- board 2: legacy contact ----------
function sceneLegacy(t) {
  const M = 'cream', b0 = wt('legacy', 4) - .25; X.board(W, H, M, t); X.tag('LEGACY CONTACT', 56, 64, M); X.source('META NEWSROOM · 2015', W, 95, M); X.progress(W, 170, t / DUR, M);
  X.headline(['WHEN YOU *DIE*,', 'THEY GET YOUR PAGE'], W, 380, t, b0 + .05, M, 96);
  const c1 = wt('cant', 5) - .1, c2 = wt('can', 5, c1 + .4) - .1;
  const row = (y, u, ok, txt, active) => { if (u <= 0) return; X.card(110, y, 860, 230, M, { u, fill: active ? '#FFFBF1' : '#FFFBF1', stroke: active ? X.PAL.blue : X.PAL.ink });
    if (u > .3) { c.save(); c.globalAlpha = pr(u, .3, .7); const ix = 220, iy = y + 115; c.fillStyle = ok ? X.PAL.mint : X.PAL.coral; c.beginPath(); c.arc(ix, iy, 52, 0, 7); c.fill(); c.strokeStyle = X.PAL.cream; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath();
      if (ok) { c.moveTo(ix - 24, iy + 2); c.lineTo(ix - 6, iy + 20); c.lineTo(ix + 26, iy - 18) } else { c.moveTo(ix - 20, iy - 20); c.lineTo(ix + 20, iy + 20); c.moveTo(ix + 20, iy - 20); c.lineTo(ix - 20, iy + 20) } c.stroke(); c.restore();
      X.label(ok ? 'CAN' : "CAN'T", 310, y + 70, M, { size: 34, font: X.FONT.mono, weight: 700, color: ok ? X.PAL.mint : X.PAL.coral, a: pr(u, .3, .7) });
      if (active) { c.save(); c.globalAlpha = pr(u, .3, .7); X.chip(txt, 310, y + 145, { size: 50 }); c.restore() } else X.label(txt, 310, y + 145, M, { size: 56, a: pr(u, .3, .7) }) } };
  row(900, pr(t, c1, c1 + .45), false, 'READ YOUR CHATS', false);
  row(1200, pr(t, c2, c2 + .45), true, 'CHANGE YOUR PHOTO', true);
}
// ---------- payoff: the profile photo Kalu picked ----------
function stuffedFace(x, y, r) { // Battery mid-bite: eyes shut, cheeks full of gulab jamun, syrup on the chin
  c.save(); c.translate(x, y);
  oval(-r * .78, r * .38, r * .32, r * .28, BAT.skin, 6, INK, 1.2); oval(r * .78, r * .38, r * .32, r * .28, BAT.skin, 6, INK, 1.2);
  face({ r, skin: BAT.skin, hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eyes: 'closed', mouth: 'open', open: 1, lw: 6, brow: .4 });
  oval(0, r * .62, r * .2, r * .18, '#7B3A1C', 5, INK, .6); c.fillStyle = 'rgba(255,240,200,.7)'; c.beginPath(); c.arc(-r * .06, r * .56, r * .05, 0, 7); c.fill();
  line([[r * .12, r * .78], [r * .14, r * .98]], 6, '#C98A3A', .4);
  c.restore() }
function profileCard(cx, cy, s, u, t) {
  if (u <= 0) return; c.save(); c.translate(cx, cy); const z = lerp(.86, 1, X.outBack(u)) * s; c.scale(z, z); c.globalAlpha = clamp(u * 2);
  // phone body
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(-330 + 14, -560 + 18, 660, 1120, 70); c.fill();
  c.fillStyle = '#15182A'; c.beginPath(); c.roundRect(-330, -560, 660, 1120, 70); c.fill();
  c.fillStyle = '#F7F4EC'; c.beginPath(); c.roundRect(-300, -520, 600, 1040, 46); c.fill();
  // cover photo (lights)
  c.save(); c.beginPath(); c.roundRect(-300, -520, 600, 300, [46, 46, 0, 0]); c.clip(); const g = c.createLinearGradient(0, -520, 0, -220); g.addColorStop(0, '#1C2147'); g.addColorStop(1, '#4A3C6A'); c.fillStyle = g; c.fillRect(-300, -520, 600, 300);
  for (let i = 0; i < 12; i++) { c.fillStyle = BULB[i % 3]; c.beginPath(); c.arc(-270 + i * 50, -420 + Math.sin(i / 11 * Math.PI) * 50, 8, 0, 7); c.fill() } c.restore();
  // round profile photo
  c.save(); c.beginPath(); c.arc(0, -210, 170, 0, 7); c.fillStyle = '#F7F4EC'; c.fill(); c.beginPath(); c.arc(0, -210, 156, 0, 7); c.clip(); c.fillStyle = '#E9C78A'; c.fillRect(-160, -370, 320, 320); stuffedFace(0, -190, 105); c.restore();
  c.strokeStyle = '#15182A'; c.lineWidth = 6; c.beginPath(); c.arc(0, -210, 158, 0, 7); c.stroke();
  // Remembering label + name
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(27,30,46,.6)'; c.font = `700 40px ${X.FONT.body}`; c.fillText('Remembering', 0, 30);
  c.fillStyle = X.PAL.ink; c.font = `800 74px ${X.FONT.body}`; c.fillText('Battery', 0, 100);
  c.fillStyle = 'rgba(27,30,46,.5)'; c.font = `600 32px ${X.FONT.body}`; c.fillText('Profile photo updated by Kalu', 0, 170);
  // fake post placeholders
  for (let k = 0; k < 3; k++) { c.fillStyle = 'rgba(27,30,46,.08)'; c.beginPath(); c.roundRect(-250, 240 + k * 90, 500 - k * 90, 54, 18); c.fill() }
  c.restore() }
// ---------- scenes ----------
function sceneHook(t) {
  const c1 = wt('facebook', 0) - .12, c2 = E[0] + .08; c.save();
  if (t < c1) { const u = sm(pr(t, 0, c1)); cam(550, lerp(1090, 1070, u), lerp(1.3, 1.36, u)); terrace(t);
    kalu(t, { face: { look: [.85, .1], brow: -.2, eye: .95, mouth: talking('k', t) ? undefined : 'flat' } }); battery(t, { face: { mouth: 'smile', look: [-.2, -.6], brow: .3 }, tilt: -.08 }) }
  else if (t < c2) { const u = sm(pr(t, c1, c2)); cam(KX + 40, 1000, lerp(1.66, 1.76, u)); terrace(t);
    kalu(t, { face: { look: [.9, 0], brow: -.35, eye: .9 } }); battery(t, { face: { mouth: 'smile', look: [-.2, -.6] }, tilt: -.08 }) }
  else { const u = sm(pr(t, c2, T[1])); cam(BX - 40, 1000, lerp(1.7, 1.75, u)); terrace(t); kalu(t, {});
    const k = sm(pr(t, c2 + .05, c2 + .4)); battery(t, { face: { mouth: k > .5 ? 'flat' : 'smile', look: [lerp(-.2, -.9, k), lerp(-.6, 0, k)], brow: lerp(.3, .8, k), eye: lerp(1, 1.12, k) }, tilt: lerp(-.08, 0, k) }) }
  c.restore(); glow();
}
function sceneBro(t) {
  const u = sm(pr(t, T[1] - .05, T[2] - .25)); c.save(); cam(BX - 30, lerp(990, 1010, u), lerp(1.8, 1.86, u)); terrace(t); kalu(t, {});
  const hp = 14 * Math.sin(Math.PI * pr(t, T[1], T[1] + .3)); battery(t, { hop: hp, face: { look: [-.9, -.1], brow: .9, eye: 1.12, pupil: .27 }, tilt: .05, arms: [[-55, 110, -75, 205], [70, 20, 165, -60]], prot: -.3 });
  c.restore(); glow();
}
function sceneWhisper(t) {
  const u = sm(pr(t, T[3] - .2, T[4] - .2)); c.save(); cam(BX - 40, lerp(1000, 1060, u), lerp(1.78, 1.86, u)); terrace(t); kalu(t, {});
  const o = battery(t, { face: { look: [-.15, .9], brow: .5, eye: 1.15, pupil: .24 }, tilt: .06, arms: [[-55, 110, -75, 205], [40, 90, 110, 60]], prot: .4, ps: 1.1 });
  const [hx, hy] = hand(o, [40, 90, 110, 60]); c.save(); const g = c.createRadialGradient(hx, hy - 120, 10, hx, hy - 120, 320); g.addColorStop(0, 'rgba(160,200,255,.22)'); g.addColorStop(1, 'rgba(160,200,255,0)'); c.fillStyle = g; c.fillRect(hx - 400, hy - 500, 800, 800); c.restore();
  c.restore(); glow();
}
function sceneYep(t) {
  const u = sm(pr(t, T[4] - .2, wt('legacy', 4) - .25)); c.save(); cam(KX + 60, 1010, lerp(1.7, 1.76, u)); terrace(t);
  const sh = Math.sin(Math.PI * pr(t, T[4], T[4] + .5));
  kalu(t, { arms: [[-70, 60 - sh * 30, -150, -10 - sh * 40], [70, 60 - sh * 30, 150, -10 - sh * 40]], face: { look: [.6, -.1], brow: .25, mouth: talking('k', t) ? undefined : 'smile' }, tilt: -.05 * sh }); battery(t, { phone: false, arms: [[-55, 110, -75, 205], [55, 110, 75, 205]] });
  c.restore(); glow();
}
function sceneDeal(t) {
  const u = sm(pr(t, T[6] - .2, T[7] - .2)); c.save(); cam(lerp(560, 545, u), 1080, lerp(1.3, 1.36, u)); terrace(t);
  kalu(t, { face: { look: [.85, .1], brow: -.1, mouth: talking('k', t) ? undefined : 'flat' } });
  const hp = 10 * Math.sin(Math.PI * pr(t, T[6] + .3, T[6] + .6)); battery(t, { x: BX - 120, hop: hp, phone: false, lean: -.05, arms: [[-55, 110, -75, 205], [90, 10, 300, -20]], face: { mouth: talking('b', t) ? undefined : 'grin', look: [-.8, -.2], brow: -.2, eye: .95 } });
  c.restore(); glow();
}
function sceneGrin(t) {
  const u = sm(pr(t, T[7] - .2, E[7] + .1)); c.save(); cam(KX + 50, lerp(990, 1010, u), lerp(1.82, 1.94, u)); terrace(t);
  const g = sm(pr(t, wt('great', 7) + .2, wt('great', 7) + .7));
  const o = kalu(t, { arms: [[-60, 110, -70, 205], [60, 60, 120, -20]], face: { look: [lerp(.8, .1, g), lerp(0, .2, g)], brow: lerp(0, -.5, g), eye: lerp(1, .82, g), pupil: .3, mouth: talking('k', t) ? undefined : 'grin' }, tilt: lerp(0, -.06, g) });
  const [hx, hy] = hand(o, [60, 60, 120, -20]); phone(hx + 6, hy - 34, 1.1, -.1);
  battery(t, { phone: false, arms: [[-55, 110, -75, 205], [55, 110, 75, 205]] });
  c.restore(); glow();
}
function scenePayoff(t) {
  const P0 = E[7] + .1, u = sm(pr(t, P0, DUR)); c.save(); cam(lerp(615, 625, u), 1000, lerp(1.42, 1.48, u)); terrace(t);
  kalu(t, { arms: [[-60, 110, -70, 205], [60, 60, 120, -20]], face: { look: [.9, .1], brow: -.5, eye: .82, mouth: 'grin' }, tilt: -.06 });
  battery(t, { phone: false, arms: [[-55, 110, -75, 205], [40, 40, 60, -60]], face: { look: [-.3, .5], brow: .95, eye: 1.2, pupil: .22, mouth: 'wobble' }, tilt: .05 });
  c.restore(); glow();
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(10,12,28,${.25 * pr(t, P0, P0 + .3)})`; c.fillRect(0, 0, W, 2 * H); c.restore();
  profileCard(330, 820, .62, pr(t, P0 + .05, P0 + .5), t);
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const B2 = wt('legacy', 4) - .25;
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .25) sceneBro(t);
  else if (t < T[3] - .2) sceneChart(t);
  else if (t < T[4] - .2) sceneWhisper(t);
  else if (t < B2) sceneYep(t);
  else if (t < T[6] - .2) sceneLegacy(t);
  else if (t < T[7] - .2) sceneDeal(t);
  else if (t < E[7] + .1) sceneGrin(t);
  else scenePayoff(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /^(truth|graveyard|selfie|2070|dead|outlive|legacy|profile|photo)\b/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
