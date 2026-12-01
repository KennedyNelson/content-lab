// 2026-12-01 FunWithKen Short "Your Mom's Voice Works Like a Hug" (Type 4 emotional + real science). Rigged engine + signature explainer kit (dark board).
// Facts (episodes/2026-12-01-momvoice/script.json): Seltzer, Ziegler & Pollak 2010, Proc. R. Soc. B: 61 girls aged 7-12 did a public-speaking + mental-maths
// stress test (TSST-C); comfort from mom in person (hug) or by phone gave similar oxytocin rise and cortisol fall. Seltzer et al. 2012, Evolution and Human Behavior:
// girls who instant-messaged mom showed no oxytocin rise and cortisol as high as no contact.
// Look: Kalu curly-olive-sweater (new, KALU_LOOKS[5]); Mom bun with grey streak, magenta saree. World: empty office at night with rain on the glass + Mom's warm kitchen. Hook: HOOK-BANK #2. No music.
import { bind as bindT, groupWords } from '../toon/toon.js';
import { KALU_LOOKS } from './looks.js';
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
const KAL = { ...KALU_LOOKS[5], neck: 60, skin: '#6b3f22' };
const MOM = { hair: 'bun', hairFill: '#2b2522', body: '#C2457A', tw: 66, torso: 225, legH: 280, r: 118, shoe: '#B8860B', skin: '#9a6440', neck: 56 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const mF = (o = {}) => ({ hair: MOM.hair, hairFill: MOM.hairFill, eye: 1, pupil: .34, ...o });
const FLOOR = 1500;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const mouthK = (t) => talking('k', t) ? { mouth: 'open', open: .1 + .9 * env('k', t) } : {};
const mouthM = (t) => talking('m', t) ? { mouth: 'open', open: .1 + .9 * env('m', t) } : {};
// world position of a hand (arm a, index) for man() options o
function hand(o, a) { const s = o.s || 1, f = o.flip ? -1 : 1, legH = o.legH || 300, tH = o.torso || 230, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [o.x + f * s * (shX + a[2]), o.y - (o.hop || 0) + s * (shY + 6 + a[3])] }
function phoneSmall(x, y, s, rot = 0, glow = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (glow > 0) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, `rgba(150,190,255,${.28 * glow})`); g.addColorStop(1, 'rgba(150,190,255,0)'); c.fillStyle = g; c.fillRect(-260, -260, 520, 520) }
  rect(-34, -62, 68, 124, '#20242E', 6, INK, .6); c.fillStyle = `rgba(190,215,255,${.75 * glow + .1})`; c.fillRect(-26, -52, 52, 102); c.restore();
}
// ---------- empty office at night, rain on the glass ----------
function office(t, o = {}) {
  const g = c.createLinearGradient(0, -400, 0, FLOOR); g.addColorStop(0, '#161C2B'); g.addColorStop(1, '#222A3B'); c.fillStyle = g; c.fillRect(-900, -900, 2900, FLOOR + 900);
  // window wall
  const wx0 = -60, wx1 = 1140, wy0 = 220, wy1 = 1260;
  c.save(); c.beginPath(); c.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); c.clip();
  const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#0C1426'); sg.addColorStop(1, '#25304C'); c.fillStyle = sg; c.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  for (let i = 0; i < 14; i++) { const bx = wx0 + i * 95 + rnd(i) * 30, bh = 260 + rnd(i + 3) * 520, by = wy1 - bh; c.fillStyle = i % 2 ? '#141D33' : '#18223B'; c.fillRect(bx, by, 88, bh);
    for (let r = 0; r < 14; r++) for (let q = 0; q < 3; q++) if (rnd(i * 31 + r * 7 + q) > .62) { c.fillStyle = rnd(i + r + q) > .5 ? 'rgba(255,214,140,.75)' : 'rgba(255,240,200,.45)'; c.fillRect(bx + 12 + q * 26, by + 24 + r * 38, 14, 18) } }
  for (let i = 0; i < 10; i++) { c.save(); c.globalAlpha = .16; c.fillStyle = ['#FFB36B', '#FF6B6B', '#8FC1FF'][i % 3]; c.beginPath(); c.arc(wx0 + rnd(i + 40) * (wx1 - wx0), wy1 - 40 - rnd(i + 50) * 160, 24 + rnd(i + 60) * 30, 0, 7); c.fill(); c.restore() }
  // rain streaks (calm: 300 px/s)
  c.strokeStyle = 'rgba(190,210,240,.22)'; c.lineWidth = 2; for (let i = 0; i < 60; i++) { const rx = wx0 + rnd(i * 3) * (wx1 - wx0), ry = wy0 + ((rnd(i * 5) * 1200 + t * 300) % (wy1 - wy0 + 80)) - 40; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 6, ry + 46); c.stroke() }
  // drops sliding on the glass
  for (let i = 0; i < 18; i++) { const dx = wx0 + 40 + rnd(i + 90) * (wx1 - wx0 - 80), dy = wy0 + ((rnd(i + 70) * 900 + t * (14 + rnd(i) * 20)) % (wy1 - wy0)); c.fillStyle = 'rgba(210,230,255,.35)'; c.beginPath(); c.ellipse(dx, dy, 5, 7, 0, 0, 7); c.fill() }
  c.restore();
  // mullions
  for (const x of [wx0, 340, 740, wx1]) { c.fillStyle = '#0B0F19'; c.fillRect(x - 12, wy0 - 10, 24, wy1 - wy0 + 20) }
  c.fillStyle = '#0B0F19'; c.fillRect(wx0, wy0 - 14, wx1 - wx0, 26); c.fillRect(wx0, wy1 - 12, wx1 - wx0, 26);
  // ceiling lamp pool (one light still on)
  line([[860, -400], [860, 70]], 5, '#0B0F19', 0); shape([[790, 70], [930, 70], [960, 120], [760, 120]], '#3A4252', 5, INK, .6);
  c.save(); const lg = c.createRadialGradient(860, 140, 10, 860, 900, 900); lg.addColorStop(0, 'rgba(255,214,150,.20)'); lg.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(770, 120); c.lineTo(950, 120); c.lineTo(1400, FLOOR + 200); c.lineTo(320, FLOOR + 200); c.closePath(); c.fill(); c.restore();
  // floor
  const fg = c.createLinearGradient(0, FLOOR, 0, FLOOR + 600); fg.addColorStop(0, '#2C3242'); fg.addColorStop(1, '#171B25'); c.fillStyle = fg; c.fillRect(-900, FLOOR, 2900, 1200);
  line([[-900, FLOOR], [2000, FLOOR]], 7, '#0B0F19', 0);
  // background desks with dark monitors
  for (let i = 0; i < 3; i++) { const dx = -120 + i * 360; rect(dx, 1290, 300, 30, '#4A5163', 5, INK, .6); rect(dx + 90, 1170, 120, 90, '#11151F', 5, INK, .5); line([[dx + 150, 1260], [dx + 150, 1290]], 6, INK, 0); line([[dx + 20, 1320], [dx + 20, FLOOR]], 6, INK, 0); line([[dx + 280, 1320], [dx + 280, FLOOR]], 6, INK, 0) }
  // his desk (front right): laptop still glowing, cold chai cup
  if (o.desk !== false) { rect(720, 1230, 420, 34, '#5B6375', 6, INK, .7); line([[750, 1264], [750, FLOOR]], 7, INK, 0); line([[1110, 1264], [1110, FLOOR]], 7, INK, 0);
    shape([[800, 1230], [990, 1230], [1010, 1100], [820, 1100]], '#2A2F3B', 6, INK, .6); c.fillStyle = 'rgba(160,200,255,.55)'; c.fillRect(834, 1112, 162, 100);
    rect(1040, 1180, 46, 50, '#E9E2D0', 5, INK, .5) }
}
function kalu(t, x, y, s, o = {}) { man({ ...KAL, x, y, s, ...o, face: kF({ ...o.face, ...mouthK(t) }) }) }
const PH_ARM = [50, 70, 70, -10];
const EAR = [-30, 40, -128, -150]; // hand at the ear (phone call) // phone held at chest (front arm)
function kaluWithPhone(t, x, y, s, o = {}) { const arms = [[-60, 110, -80, 200], PH_ARM]; const opt = { ...KAL, x, y, s, flip: o.flip, lean: o.lean || 0 }; kalu(t, x, y, s, { ...o, arms }); const [hx, hy] = hand(opt, PH_ARM); phoneSmall(hx + (o.flip ? -10 : 10) * s, hy - 40 * s, s * 1.05, o.flip ? .1 : -.1, o.glow == null ? 1 : o.glow) }

// ---------- phone close-up UI ----------
const DRAFT = "I'm fine.";
function phoneUI(t, st) {
  // st: {mode:'chat'|'calling', chars, caretOn, thumb:[x,y,a], press}
  c.save(); c.fillStyle = '#0F1322'; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(540, 900, 100, 540, 900, 1100); g.addColorStop(0, 'rgba(70,90,150,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const px = 200, py = 250, pw = 680, ph = 1360;
  c.fillStyle = '#05070D'; c.beginPath(); c.roundRect(px - 22, py - 22, pw + 44, ph + 44, 80); c.fill(); c.lineWidth = 6; c.strokeStyle = '#2B3245'; c.stroke();
  c.save(); c.beginPath(); c.roundRect(px, py, pw, ph, 62); c.clip();
  c.fillStyle = '#12161F'; c.fillRect(px, py, pw, ph);
  if (st.mode === 'chat') {
    c.fillStyle = '#1B2130'; c.fillRect(px, py, pw, 170);
    c.fillStyle = '#C2457A'; c.beginPath(); c.arc(px + 90, py + 100, 44, 0, 7); c.fill(); X.label('M', px + 90, py + 102, 'dark', { size: 44, align: 'center' });
    X.label('Mom', px + 160, py + 86, 'dark', { size: 44 }); X.label('last seen 9:14 pm', px + 160, py + 130, 'dark', { size: 24, color: 'rgba(246,239,223,.55)', weight: 700 });
    // call icon (top right)
    const cx = px + pw - 90, cy = py + 100, pz = st.press ? 1 - .15 * Math.sin(Math.PI * clamp(st.press)) : 1;
    c.save(); c.translate(cx, cy); c.scale(pz, pz); c.fillStyle = X.PAL.mint; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill(); phoneGlyph(0, 0, 1, X.PAL.cream); c.restore();
    // her message
    X.label('Tue', px + pw / 2, py + 240, 'dark', { size: 24, align: 'center', color: 'rgba(246,239,223,.4)', weight: 700 });
    c.fillStyle = '#262D3F'; c.beginPath(); c.roundRect(px + 40, py + 290, 470, 170, 34); c.fill();
    X.label('Beta, all okay?', px + 76, py + 340, 'dark', { size: 38 }); X.label('Call when you are free.', px + 76, py + 400, 'dark', { size: 32, weight: 700, color: 'rgba(246,239,223,.8)' });
    X.label('9:14 pm', px + 480, py + 440, 'dark', { size: 20, align: 'right', color: 'rgba(246,239,223,.4)', weight: 700 });
    X.label('11:48 pm', px + pw / 2, py + 560, 'dark', { size: 24, align: 'center', color: 'rgba(246,239,223,.4)', weight: 700 });
    // input bar with the unsent draft
    c.fillStyle = '#1B2130'; c.fillRect(px, py + ph - 200, pw, 200);
    c.fillStyle = '#262D3F'; c.beginPath(); c.roundRect(px + 30, py + ph - 160, pw - 170, 100, 50); c.fill();
    const txt = DRAFT.slice(0, st.chars); X.label(txt, px + 76, py + ph - 108, 'dark', { size: 44 });
    if (st.caretOn) { c.font = `800 44px Inter`; const tw = c.measureText(txt).width; c.fillStyle = X.PAL.blueSoft; c.fillRect(px + 80 + tw, py + ph - 136, 5, 56) }
    c.fillStyle = X.PAL.blue; c.beginPath(); c.arc(px + pw - 80, py + ph - 110, 50, 0, 7); c.fill(); c.fillStyle = X.PAL.cream; c.beginPath(); c.moveTo(px + pw - 100, py + ph - 135); c.lineTo(px + pw - 54, py + ph - 110); c.lineTo(px + pw - 100, py + ph - 85); c.lineTo(px + pw - 92, py + ph - 110); c.closePath(); c.fill();
  } else { // calling
    const g2 = c.createLinearGradient(0, py, 0, py + ph); g2.addColorStop(0, '#2B2440'); g2.addColorStop(1, '#141826'); c.fillStyle = g2; c.fillRect(px, py, pw, ph);
    const cx = px + pw / 2, cy = py + 470;
    for (let k = 0; k < 3; k++) { const u = ((t * .7) + k / 3) % 1; c.save(); c.globalAlpha = (1 - u) * .45; c.strokeStyle = X.PAL.blueSoft; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, 120 + u * 170, 0, 7); c.stroke(); c.restore() }
    c.fillStyle = '#C2457A'; c.beginPath(); c.arc(cx, cy, 120, 0, 7); c.fill(); X.label('M', cx, cy + 6, 'dark', { size: 110, align: 'center' });
    X.label('Mom', cx, py + 720, 'dark', { size: 72, align: 'center' });
    X.label(st.answered ? '00:0' + Math.min(9, Math.floor(st.answered)) : 'Calling…', cx, py + 800, 'dark', { size: 36, align: 'center', color: 'rgba(246,239,223,.65)', weight: 700 });
    c.fillStyle = X.PAL.coral; c.beginPath(); c.arc(cx, py + ph - 200, 66, 0, 7); c.fill(); c.save(); c.translate(cx, py + ph - 200); c.rotate(2.35); phoneGlyph(0, 0, 1.2, X.PAL.cream); c.restore();
  }
  c.restore();
  if (st.thumb) { const [tx, ty, a] = st.thumb; c.save(); c.translate(tx, ty); c.rotate(a); c.fillStyle = '#6b3f22'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.roundRect(-55, 0, 110, 520, 55); c.fill(); c.stroke(); c.fillStyle = '#8a5a3c'; c.beginPath(); c.ellipse(0, 50, 34, 42, 0, 0, 7); c.fill(); c.restore() }
  c.restore();
}
function phoneGlyph(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.6); c.fillStyle = col; c.beginPath(); c.roundRect(-8, -24, 16, 48, 6); c.fill(); c.beginPath(); c.roundRect(-16, -26, 32, 13, 6); c.fill(); c.beginPath(); c.roundRect(-16, 13, 32, 13, 6); c.fill(); c.restore() }

// ---------- scene 1: hook ----------
function sceneHook(t) {
  const cut = wt('this', 0) - .05; c.save();
  if (t < cut) { const u = sm(pr(t, 0, cut)); cam(lerp(560, 600, u), lerp(980, 1000, u), lerp(1.0, 1.08, u)); office(t);
    kaluWithPhone(t, 560, FLOOR, .82, { face: { look: [0, .9], brow: -.5, eye: .85, nod: 0 }, tilt: .06 });
  } else { const u = sm(pr(t, cut, T[1] - .05)); cam(560, lerp(860, 850, u), lerp(1.95, 2.05, u)); office(t);
    kaluWithPhone(t, 560, FLOOR, .82, { face: { look: [0, .8], brow: lerp(-.5, -.8, u), eye: .8, mouth: talking('k', t) ? undefined : 'frown' }, tilt: .06 });
  }
  c.restore();
}
// ---------- scene 2: the unsent "I'm fine." then he looks up ----------
function sceneDraft(t) {
  const cut = wt('like', 1) - .12;
  if (t < cut) { const u = sm(pr(t, T[1] - .05, cut)); c.save(); c.translate(540, 960); c.scale(lerp(1, 1.05, u), lerp(1, 1.05, u)); c.translate(-540, -930); phoneUI(t, { mode: 'chat', chars: DRAFT.length, caretOn: Math.floor(t * 2) % 2 === 0 }); c.restore(); return }
  const u = sm(pr(t, cut, T[2] - .25)); c.save(); cam(lerp(600, 590, u), 860, lerp(1.9, 1.98, u)); office(t);
  kaluWithPhone(t, 560, FLOOR, .82, { face: { look: [.6, -.4], brow: .3, eye: 1.02, mouth: talking('k', t) ? undefined : 'smile' }, tilt: -.03, glow: .6 });
  c.restore();
}
// ---------- scenes 3-5: the science board ----------
function judge(x, y, s, u) { if (u <= 0) return; c.save(); c.globalAlpha = clamp(u * 2); c.translate(x, y); c.scale(s * lerp(.8, 1, X.outBack(u)), s * lerp(.8, 1, X.outBack(u)));
  rect(-70, 40, 140, 120, '#3A4466', 6, X.PAL.cream, .5); c.fillStyle = '#F4EFE3'; c.strokeStyle = X.PAL.cream; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 48, 0, 7); c.fillStyle = '#D9C3A5'; c.fill(); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(-16, -6, 6, 0, 7); c.arc(16, -6, 6, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-14, 22); c.lineTo(14, 22); c.stroke(); c.beginPath(); c.moveTo(-28, -22); c.lineTo(-6, -18); c.moveTo(28, -22); c.lineTo(6, -18); c.stroke(); c.restore() }
function heartIcon(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-60, -10, -40, -60, 0, -30); c.bezierCurveTo(40, -60, 60, -10, 0, 30); c.fill(); c.restore() }
function bubbleIcon(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.roundRect(-46, -34, 92, 60, 18); c.fill(); c.beginPath(); c.moveTo(-20, 22); c.lineTo(-34, 44); c.lineTo(0, 24); c.fill(); for (let i = -1; i <= 1; i++) { c.fillStyle = X.PAL.night; c.beginPath(); c.arc(i * 22, -4, 7, 0, 7); c.fill() } c.restore() }
function resultCard(t, x, y, w, kind, title, at, upAt, downAt, o = {}) {
  const M = 'dark', u = pr(t, at, at + .4); if (u <= 0) return; c.save(); c.globalAlpha = o.dim ? .4 : 1;
  X.card(x, y, w, 520, M, { u, stroke: o.active ? X.PAL.blueSoft : undefined });
  if (u > .5) { const cx = x + w / 2;
    if (kind === 'hug') heartIcon(cx, y + 100, 1.1, X.PAL.coral); else if (kind === 'call') { c.fillStyle = X.PAL.mint; c.beginPath(); c.arc(cx, y + 95, 52, 0, 7); c.fill(); phoneGlyph(cx, y + 95, 1.15, X.PAL.cream) } else bubbleIcon(cx, y + 98, 1.1, X.PAL.blueSoft);
    X.label(title, cx, y + 195, M, { size: 42, align: 'center' });
    const bx = x + 40, bw = w - 80;
    X.label('LOVE HORMONE', bx, y + 270, M, { size: 24, font: X.FONT.mono, color: X.PAL.muteDark, weight: 700 });
    const up = o.flat ? .18 : lerp(.18, .92, X.outCubic(pr(t, upAt, upAt + .8))); X.bar(bx, y + 300, bw, 34, up, M, { color: X.PAL.mint });
    X.label('STRESS', bx, y + 380, M, { size: 24, font: X.FONT.mono, color: X.PAL.muteDark, weight: 700 });
    const dn = o.flat ? .88 : lerp(.88, .3, X.outCubic(pr(t, downAt, downAt + .8))); X.bar(bx, y + 410, bw, 34, dn, M, { color: X.PAL.coral });
  } c.restore() }
function sceneBoard(t) {
  const M = 'dark'; X.board(W, H, M, t); const b4 = T[3] - .1, b5 = T[4] - .1;
  X.tag('SCIENCE', 56, 64, M); X.source(t < b5 ? 'SELTZER ET AL. · PROC R SOC B 2010' : 'SELTZER ET AL. · EVOL HUM BEHAV 2012', W, 95, M); X.progress(W, 170, t / DUR, M);
  if (t < b4) { // 61 girls, stress test
    X.headline(['ONE *STRESS* TEST'], W, 330, t, T[2] - .2, M, 112);
    const w61 = wt('61', 2) - .05; if (t < w61) { X.chip('2010 STUDY', 540, 640, { center: true, size: 56, fill: X.PAL.blue }); X.label('UNIVERSITY OF WISCONSIN', 540, 760, M, { size: 32, font: X.FONT.mono, color: X.PAL.muteDark, align: 'center', a: pr(t, T[2] + .3, T[2] + .7) }) } if (t >= w61) X.bigNumber(61, 540, 640, M, { u: pr(t, w61, w61 + .9), size: 260 });
    if (t > w61) X.label('GIRLS, AGE 7 TO 12', 540, 800, M, { size: 40, align: 'center', a: pr(t, w61 + .3, w61 + .7) });
    const sp = wt('speech', 2) - .05, ma = wt('math', 2) - .05;
    X.card(110, 900, 400, 170, M, { u: pr(t, sp, sp + .4) }); if (t > sp + .15) { X.label('SPEECH', 310, 985, M, { size: 46, align: 'center', a: pr(t, sp + .15, sp + .4) }) }
    X.card(570, 900, 400, 170, M, { u: pr(t, ma, ma + .4) }); if (t > ma + .15) { X.label('MATH TEST', 770, 985, M, { size: 46, align: 'center', a: pr(t, ma + .15, ma + .4) }) }
    const st = wt('strangers', 2) - .15; for (let i = 0; i < 3; i++) judge(300 + i * 240, 1260, 1.25, pr(t, st + i * .12, st + i * .12 + .4));
    if (t > st) X.label('IN FRONT OF STRANGERS', 540, 1480, M, { size: 30, font: X.FONT.mono, color: X.PAL.muteDark, align: 'center', a: pr(t, st + .3, st + .7) });
  } else if (t < b5) { // hug vs phone call
    X.headline(['MOM\'S *VOICE*', '= A HUG'], W, 320, t, b4, M, 108);
    const hugAt = wt('hug', 3) - .1, callAt = wt('phone', 3) - .15, upAt = wt('up', 3) - .3, downAt = wt('stress', 3) - .1;
    resultCard(t, 80, 620, 440, 'hug', 'HUG', hugAt, upAt, downAt, { active: t < callAt });
    resultCard(t, 560, 620, 440, 'call', 'PHONE CALL', callAt, upAt, downAt, { active: t >= callAt });
    if (t > upAt + .5) X.chip('SAME RESULT', 540, 1260, { center: true, size: 40, fill: X.PAL.mint });
  } else { // texting
    X.headline(['BUT *TEXTING*?'], W, 330, t, b5, M, 112);
    resultCard(t, 80, 470, 440, 'hug', 'HUG', -1, -1, -1, { dim: true });
    resultCard(t, 560, 470, 440, 'call', 'PHONE CALL', -1, -1, -1, { dim: true });
    const tx = wt('texting', 4) - .15; c.save(); const z = lerp(.9, 1, X.outBack(pr(t, tx, tx + .4))); c.translate(540, 1220); c.scale(z, z); c.translate(-540, -1220);
    resultCard(t, 250, 960, 580, 'text', 'TEXT ONLY', tx, 99, 99, { flat: true, active: true }); c.restore();
    const hi = wt('stress', 4) - .05; if (t > hi) X.chip('STRESS STAYED HIGH', 540, 1560, { center: true, size: 40, fill: X.PAL.coral });
  }
}
// ---------- scene 6: delete "I'm fine." and press call ----------
function sceneCall(t) {
  const del = wt('deleted', 5) - .05, callW = wt('call', 5), ringA = callW + .35, ringB = T[6] - .9;
  if (t < del - .05) { const u = sm(pr(t, T[5] - .2, del)); c.save(); cam(lerp(620, 600, u), lerp(900, 880, u), lerp(1.55, 1.7, u)); office(t);
    kaluWithPhone(t, 560, FLOOR, .82, { face: { look: [0, .9], brow: .1, eye: .95 }, tilt: .04, glow: .9 }); c.restore(); return }
  if (t < ringA) { const n = Math.max(0, DRAFT.length - Math.floor((t - del - .1) / .16)); const tp = pr(t, callW - .55, callW);
    const thumb = n > 0 || t < callW - .55 ? [840, 1560, -.25] : [lerp(840, 790, sm(tp)), lerp(1560, 360, sm(tp)), lerp(-.25, -.45, sm(tp))];
    phoneUI(t, { mode: 'chat', chars: n, caretOn: Math.floor(t * 3) % 2 === 0, thumb, press: pr(t, callW - .02, callW + .2) }); return }
  if (t < ringB) { phoneUI(t, { mode: 'calling' }); return }
  const u = sm(pr(t, ringB, T[6])); c.save(); cam(560, 860, lerp(1.85, 1.95, u)); office(t);
  const arm = EAR; kalu(t, 560, FLOOR, .82, { arms: [[-60, 110, -80, 200], arm], face: { eyes: 'closed', brow: .2 }, tilt: .05 });
  const [hx, hy] = hand({ ...KAL, x: 560, y: FLOOR, s: .82 }, arm); phoneSmall(hx + 4, hy - 8, .75, -.25, .3); c.restore();
}
// ---------- scene 7: Mom answers (split screen) ----------
function kitchen(t, x0, y0) { // Mom's warm kitchen at night (drawn in its own panel coords)
  const g = c.createLinearGradient(0, 0, 0, 960); g.addColorStop(0, '#F1C98A'); g.addColorStop(1, '#E0A866'); c.fillStyle = g; c.fillRect(-400, -400, 1900, 1800);
  c.fillStyle = '#2F8C8A'; c.fillRect(-400, 560, 1900, 70); for (let i = 0; i < 24; i++) { c.fillStyle = i % 2 ? '#3AA3A0' : '#2F8C8A'; c.fillRect(-400 + i * 80, 560, 80, 70) }
  rect(-100, 630, 1300, 60, '#8A5A34', 6, INK, .8); c.fillStyle = '#A66E3F'; c.fillRect(-100, 690, 1300, 400);
  rect(120, 520, 90, 110, '#C0C6CF', 6, INK, .6); oval(820, 600, 70, 30, '#B0B7C2', 6, INK, .6); line([[890, 590], [950, 570]], 8, INK, .3);
  // steam from the pot
  for (let k = 0; k < 3; k++) { const u = ((t * .5) + k / 3) % 1; c.save(); c.globalAlpha = (1 - u) * .5; line([[800 + k * 20, 560 - u * 160], [790 + k * 20 + Math.sin(t * 2 + k) * 10, 520 - u * 160]], 6, '#FFF6E8', .5); c.restore() }
  // window with the night and a small diya on the sill
  rect(560, 120, 300, 280, '#1E2A47', 8, INK, .8); line([[710, 120], [710, 400]], 7, INK, 0); line([[560, 260], [860, 260]], 7, INK, 0); dot(620, 180, 4, '#FFF1B8'); dot(800, 210, 3, '#FFF1B8');
  // hanging lamp glow
  line([[300, -200], [300, 80]], 5, INK, 0); shape([[240, 80], [360, 80], [390, 130], [210, 130]], '#C0392B', 5, INK, .6);
  c.save(); const lg = c.createRadialGradient(300, 160, 10, 300, 300, 520); lg.addColorStop(0, 'rgba(255,240,190,.45)'); lg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = lg; c.fillRect(-200, 0, 1000, 900); c.restore();
}
function momFig(t, x, y, s, o = {}) {
  const arm = EAR; const opt = { ...MOM, x, y, s, flip: true };
  man({ ...MOM, x, y, s, flip: true, arms: [[60, 110, 70, 190], arm], ...o, face: mF({ ...o.face, ...mouthM(t) }) });
  // grey streak + bindi + saree pallu
  const shY = -MOM.legH - MOM.torso + 18, hy = y + s * (shY - MOM.neck - MOM.r * .72);
  c.save(); c.translate(x, hy); c.scale(-s, s); line([[MOM.r * .1, -MOM.r * 1.1], [MOM.r * .55, -MOM.r * .75]], 10, '#B9B3AA', .5); c.restore();
  dot(x, hy - MOM.r * .52 * s, 9 * s, '#C0392B');
  c.save(); c.translate(x, y); c.scale(-s, s); shape([[-MOM.tw * .7, shY + 10], [MOM.tw * .2, shY + 10], [MOM.tw * 1.05, -MOM.legH - 20], [MOM.tw * .7, -MOM.legH + 40]], '#F2C230', 6 / s, INK, .8); c.restore();
  const [hx, hy2] = hand(opt, arm); phoneSmall(hx - 6 * s, hy2 - 10 * s, s * .9, .25, 0);
}
function sceneMom(t) {
  const s0 = T[6] - .05, u = sm(pr(t, s0, DUR)), slide = X.outCubic(pr(t, s0, s0 + .35));
  // top panel: Mom
  c.save(); c.beginPath(); c.rect(0, 0, W, 955); c.clip(); c.translate(0, lerp(-120, 0, slide));
  c.save(); c.translate(540, 480); c.scale(lerp(1.55, 1.62, u), lerp(1.55, 1.62, u)); c.translate(-560, -440);
  kitchen(t); const laugh = t < wt('hello', 6) ? Math.abs(Math.sin((t - s0) * 10)) * 8 : 0;
  momFig(t, 560, 1060 - laugh, .9, { face: { eye: 1.05, brow: t > wt('so', 6) - .1 && t < wt('did', 6) - .1 ? .6 : .2, mouth: talking('m', t) ? undefined : 'smile' }, tilt: -.05 });
  c.restore(); c.restore();
  // bottom panel: Kalu, rain window
  c.save(); c.beginPath(); c.rect(0, 965, W, 955); c.clip(); c.translate(0, 960 + lerp(120, 0, slide));
  const k = pr(t, wt('eat', 6) - .2, wt('eat', 6) + .8);
  c.save(); c.translate(540, 480); c.scale(lerp(1.75, 1.85, u), lerp(1.75, 1.85, u)); c.translate(-560, -1060); office(t);
  const arm = EAR; const open = t > wt('hello', 6) + .2;
  kalu(t, 560, FLOOR + 8 * sm(k), .82, { arms: [[-60, 110, -80, 200], arm], face: { eyes: open && t < wt('eat', 6) + .4 ? undefined : 'closed', look: [-.3, -.4], brow: lerp(.2, .5, k), mouth: k > .3 ? 'smile' : 'flat', eye: 1.02 }, tilt: lerp(.05, -.04, sm(k)) });
  const [hx, hy] = hand({ ...KAL, x: 560, y: FLOOR + 8 * sm(k), s: .82 }, arm); phoneSmall(hx + 4, hy - 8, .75, -.25, .2);
  c.restore(); c.restore();
  c.fillStyle = '#0B0F19'; c.fillRect(0, 955, W, 10);
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .05) sceneHook(t);
  else if (t < T[2] - .25) sceneDraft(t);
  else if (t < T[5] - .2) sceneBoard(t);
  else if (t < T[6] - .05) sceneCall(t);
  else sceneMom(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /^(hug|61|call|texting)\b/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
