// 2026-12-02 FunWithKen Short "His Gym Playlist Was One Sad Song, 412 Times" (Type 2 relatable comedy + one real fact). Rigged engine + signature explainer kit (cream board).
// Fact (episodes/2026-12-02-recap/script.json): Taruffi & Koelsch 2014, PLOS ONE 9(10):e110490, online survey N = 772: "nostalgia rather than sadness is the most frequent
// emotion evoked by sad music"; sad music can bring "regulation of negative emotion and mood as well as consolation". The recap app, song and play counts are fictional.
// Looks: Kalu quiff-maroon-bomber (NEW KALU_LOOKS[6]), Battery bun-mustard-sweater + white headphones (NEW BATTERY_LOOKS[6]). World: metro carriage on a December morning.
// Hook: HOOK-BANK #10 "Have you ever noticed..." (0.62 s real silence after). No music.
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
const KAL = { ...KALU_LOOKS[6], neck: 60, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[6], neck: 56 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .34, ...o });
const FLOOR = 1560, KX = 360, BX = 740, S = .82;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
const mouthK = (t) => talking('k', t) ? { mouth: 'open', open: .1 + .9 * env('k', t) } : {};
const mouthB = (t) => talking('b', t) ? { mouth: 'open', open: .1 + .9 * env('b', t) } : {};
function hand(o, a) { const s = o.s || 1, f = o.flip ? -1 : 1, legH = o.legH || 300, tH = o.torso || 230, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [o.x + f * s * (shX + a[2]), o.y - (o.hop || 0) + s * (shY + 6 + a[3])] }
function headPos(o) { const s = o.s || 1, f = o.flip ? -1 : 1, legH = o.legH || 300, tH = o.torso || 230, shY = -legH - tH + 18, shX = (o.lean || 0) * tH; return [o.x + f * s * shX, o.y - (o.hop || 0) + s * (shY - (o.neck || 70) - o.r * .72)] }
// ---------- metro carriage, December morning ----------
function carriage(t) {
  const g = c.createLinearGradient(0, -300, 0, FLOOR); g.addColorStop(0, '#DCE6E4'); g.addColorStop(1, '#C9D6D3'); c.fillStyle = g; c.fillRect(-900, -900, 2900, FLOOR + 900);
  // ceiling + light strip
  c.fillStyle = '#B7C6C3'; c.fillRect(-900, -900, 2900, 1080); c.fillStyle = '#FFF9E8'; c.fillRect(-900, 120, 2900, 26); line([[-900, 180], [2000, 180]], 6, '#8FA19D', 0);
  // windows with the city passing (calm: 260 px/s)
  const wy0 = 330, wy1 = 860;
  for (let i = -2; i < 5; i++) {
    const wx = i * 420 + 40; c.save(); c.beginPath(); c.roundRect(wx, wy0, 360, wy1 - wy0, 40); c.clip();
    const sg = c.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, '#F6C9A0'); sg.addColorStop(.55, '#F9E3C4'); sg.addColorStop(1, '#BFD8E6'); c.fillStyle = sg; c.fillRect(wx, wy0, 360, wy1 - wy0);
    const off = X.drift(t, 260, 1400);
    for (let b = 0; b < 16; b++) { const bx = ((b * 175 - off) % 1400 + 1400) % 1400 - 300, bh = 130 + rnd(b) * 260; c.fillStyle = b % 2 ? '#9FB4C7' : '#8AA2B8'; c.fillRect(bx, wy1 - bh, 120, bh);
      c.fillStyle = 'rgba(255,240,210,.6)'; for (let r = 0; r < 5; r++) if (rnd(b * 9 + r) > .5) c.fillRect(bx + 20, wy1 - bh + 24 + r * 44, 22, 18) }
    // low winter sun
    c.fillStyle = 'rgba(255,214,150,.9)'; c.beginPath(); c.arc(wx + 260 - (off * .02) % 40, wy0 + 120, 38, 0, 7); c.fill();
    c.restore(); c.lineWidth = 12; c.strokeStyle = '#7E8F8B'; c.beginPath(); c.roundRect(wx, wy0, 360, wy1 - wy0, 40); c.stroke();
  }
  // sun shafts sliding slowly across the car
  c.save(); c.globalAlpha = .13; c.fillStyle = '#FFD89A'; for (let k = 0; k < 3; k++) { const sx = ((k * 700 + t * 60) % 2100) - 700; c.beginPath(); c.moveTo(sx, 330); c.lineTo(sx + 300, 330); c.lineTo(sx + 620, FLOOR); c.lineTo(sx + 320, FLOOR); c.closePath(); c.fill() } c.restore();
  // seat bench behind them
  rect(-900, 1180, 2900, 70, '#2F7F86', 6, INK, .8); rect(-900, 1250, 2900, 170, '#286B71', 6, INK, .8);
  // poles and the overhead rail with straps (gentle sway)
  rect(-900, 250, 2900, 20, '#C9CFD2', 5, INK, .6);
  for (const px of [-260, 560, 1340]) { rect(px - 14, 180, 28, FLOOR - 180, '#F2C230', 5, INK, .6) }
  for (let k = 0; k < 7; k++) { const hx = -340 + k * 300, sw = Math.sin(t * 1.3 + k) * .05; c.save(); c.translate(hx, 270); c.rotate(sw); line([[0, 0], [0, 90]], 8, '#5E6B70', .4); oval(0, 128, 34, 40, null, 9, '#5E6B70', .6); c.restore() }
  // floor
  const fg = c.createLinearGradient(0, FLOOR, 0, FLOOR + 500); fg.addColorStop(0, '#8C9696'); fg.addColorStop(1, '#5F6969'); c.fillStyle = fg; c.fillRect(-900, FLOOR, 2900, 1200);
  line([[-900, FLOOR], [2000, FLOOR]], 7, INK, 0); for (let k = 0; k < 12; k++) line([[-900 + k * 260, FLOOR + 40], [-860 + k * 260, FLOOR + 40]], 5, 'rgba(255,255,255,.25)', 0);
}
// ---------- characters ----------
const RAIL_ARM = [-10, -120, 20, -250]; // back arm up to a strap
const PH_ARM = [50, 90, 78, 50];
function phoneSmall(x, y, s, rot = 0, glow = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (glow > 0) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 220); g.addColorStop(0, `rgba(255,140,190,${.25 * glow})`); g.addColorStop(1, 'rgba(255,140,190,0)'); c.fillStyle = g; c.fillRect(-220, -220, 440, 440) }
  rect(-34, -62, 68, 124, '#20242E', 6, INK, .6); const gg = c.createLinearGradient(0, -52, 0, 50); gg.addColorStop(0, '#E8457A'); gg.addColorStop(1, '#F59A3C'); c.fillStyle = gg; c.fillRect(-26, -52, 52, 102); c.restore();
}
function kalu(t, o = {}) { const opt = { ...KAL, x: KX, y: FLOOR, s: S, arms: [[-60, 110, -70, 205], [55, 115, 45, 215]], ...o }; man({ ...opt, face: kF({ look: [.8, 0], ...o.face, ...mouthK(t) }) }) }
function headphones(o, onHead) {
  const [hx, hy] = headPos(o), r = o.r * (o.s || 1);
  if (onHead) { line([[hx - r * .9, hy - r * .1], [hx - r * .75, hy - r * 1.0], [hx, hy - r * 1.32], [hx + r * .75, hy - r * 1.0], [hx + r * .9, hy - r * .1]], 13 * (o.s || 1), '#F4F1EA', 0); line([[hx - r * .9, hy - r * .1], [hx - r * .75, hy - r * 1.0], [hx, hy - r * 1.32], [hx + r * .75, hy - r * 1.0], [hx + r * .9, hy - r * .1]], 4, INK, 0);
    oval(hx - r * .92, hy + r * .05, r * .2, r * .28, '#F4F1EA', 6, INK, .6); oval(hx + r * .92, hy + r * .05, r * .2, r * .28, '#F4F1EA', 6, INK, .6) }
  else { const ny = hy + r * 1.05; line([[hx - r * .5, ny - r * .1], [hx, ny + r * .25], [hx + r * .5, ny - r * .1]], 12 * (o.s || 1), '#F4F1EA', 0); oval(hx - r * .55, ny, r * .17, r * .22, '#F4F1EA', 6, INK, .6); oval(hx + r * .55, ny, r * .17, r * .22, '#F4F1EA', 6, INK, .6) }
}
function battery(t, o = {}) {
  const arms = o.arms || [[-60, 110, -80, 200], PH_ARM];
  const opt = { ...BAT, x: BX, y: FLOOR, s: S, flip: true, ...o, arms };
  man({ ...opt, face: bF({ look: [0, .7], ...o.face, ...mouthB(t) }) });
  headphones(opt, !!o.hpOn);
  if (o.phone !== false) { const [hx, hy] = hand(opt, arms[o.phoneArm ?? 1]); phoneSmall(hx - 10 * S, hy - 40 * S, S * 1.05, .1, o.glow == null ? 1 : o.glow) }
}
// ---------- recap phone UI ----------
function phoneFrame(t, draw) {
  c.save(); c.fillStyle = '#14101C'; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(540, 900, 100, 540, 900, 1100); g.addColorStop(0, 'rgba(232,69,122,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const px = 200, py = 230, pw = 680, ph = 1360;
  c.fillStyle = '#05070D'; c.beginPath(); c.roundRect(px - 22, py - 22, pw + 44, ph + 44, 80); c.fill(); c.lineWidth = 6; c.strokeStyle = '#2B3245'; c.stroke();
  c.save(); c.beginPath(); c.roundRect(px, py, pw, ph, 62); c.clip(); draw(px, py, pw, ph); c.restore(); c.restore();
}
function storyBars(px, py, pw, n, act, f) { for (let i = 0; i < n; i++) { const bw = (pw - 80 - (n - 1) * 10) / n, bx = px + 40 + i * (bw + 10); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.roundRect(bx, py + 40, bw, 8, 4); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(bx, py + 40, bw * (i < act ? 1 : i === act ? clamp(f) : 0), 8, 4); c.fill() } }
function albumArt(x, y, s, t) { // abstract "rainy window" cover (no real artwork)
  c.save(); c.translate(x, y); const g = c.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); g.addColorStop(0, '#2C3E78'); g.addColorStop(1, '#5B7BC8'); c.fillStyle = g; c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, 24); c.fill();
  c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, 24); c.clip(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-4, -s / 2, 8, s); c.fillRect(-s / 2, -4, s, 8);
  for (let i = 0; i < 26; i++) { const dx = (rnd(i) - .5) * s, dy = ((rnd(i + 9) * s + t * 18 * (1 + rnd(i))) % s) - s / 2; c.fillStyle = 'rgba(220,235,255,.55)'; c.beginPath(); c.ellipse(dx, dy, 5, 8, 0, 0, 7); c.fill() }
  c.fillStyle = 'rgba(255,214,140,.85)'; c.beginPath(); c.arc(s * .22, -s * .22, s * .09, 0, 7); c.fill(); c.restore() }
function cardTop(t, px, py, pw, ph, a0, u412) {
  const g = c.createLinearGradient(px, py, px + pw, py + ph); g.addColorStop(0, '#C2185B'); g.addColorStop(1, '#F57C3A'); c.fillStyle = g; c.fillRect(px, py, pw, ph);
  storyBars(px, py, pw, 5, 1, pr(t, a0, a0 + 2.5));
  X.label('YOUR YEAR IN MUSIC', px + pw / 2, py + 120, 'dark', { size: 30, align: 'center', font: X.FONT.mono, weight: 700, color: 'rgba(255,255,255,.75)' });
  const u = pr(t, a0, a0 + .4); c.save(); c.globalAlpha = clamp(u * 2);
  X.label('TOP SONG', px + pw / 2, py + 210, 'dark', { size: 64, align: 'center', font: X.FONT.head, weight: 400 });
  const z = lerp(.9, 1, X.outBack(u)); c.save(); c.translate(px + pw / 2, py + 520); c.scale(z, z); albumArt(0, 0, 400, t); c.restore();
  X.label('rain on my window (slowed)', px + pw / 2, py + 790, 'dark', { size: 40, align: 'center' });
  X.label('sad lofi mix', px + pw / 2, py + 845, 'dark', { size: 30, align: 'center', weight: 700, color: 'rgba(255,255,255,.75)' });
  c.restore();
  if (u412 > 0) { X.bigNumber(412, px + pw / 2, py + 1040, 'dark', { u: u412, size: 230 }); X.label('PLAYS', px + pw / 2, py + 1200, 'dark', { size: 48, align: 'center', font: X.FONT.head, weight: 400, a: pr(u412, .4, 1) }) }
}
function cardTime(t, px, py, pw, ph, a0) {
  const g = c.createLinearGradient(px, py, px + pw, py + ph); g.addColorStop(0, '#1E1B4B'); g.addColorStop(1, '#4C2C8F'); c.fillStyle = g; c.fillRect(px, py, pw, ph);
  storyBars(px, py, pw, 5, 2, pr(t, a0, a0 + 2.5));
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,255,255,${.25 + .35 * rnd(i + 3)})`; c.beginPath(); c.arc(px + rnd(i) * pw, py + 150 + rnd(i + 7) * 700, 2 + rnd(i + 2) * 3, 0, 7); c.fill() }
  const u = pr(t, a0, a0 + .45); c.save(); c.globalAlpha = clamp(u * 2);
  X.label('YOU LISTENED MOST AT', px + pw / 2, py + 260, 'dark', { size: 44, align: 'center', font: X.FONT.head, weight: 400 });
  // crescent moon
  c.save(); c.translate(px + pw / 2, py + 560); const z = lerp(.85, 1, X.outBack(u)); c.scale(z, z); c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(60, -40, 120, 0, 7); c.fill(); c.restore();
  c.save(); c.translate(px + pw / 2, py + 900); c.scale(z, z); c.font = `200px ${X.FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#FFFFFF'; c.fillText('2:47 AM', 0, 0); c.restore();
  X.label('every. single. night.', px + pw / 2, py + 1060, 'dark', { size: 34, align: 'center', weight: 700, color: 'rgba(255,255,255,.7)', a: pr(t, a0 + .5, a0 + .9) });
  c.restore();
}
function playerUI(t, px, py, pw, ph, tPress, tTick) {
  const g = c.createLinearGradient(px, py, px, py + ph); g.addColorStop(0, '#2C3E78'); g.addColorStop(1, '#121626'); c.fillStyle = g; c.fillRect(px, py, pw, ph);
  X.label('NOW PLAYING', px + pw / 2, py + 110, 'dark', { size: 28, align: 'center', font: X.FONT.mono, weight: 700, color: 'rgba(255,255,255,.7)' });
  albumArt(px + pw / 2, py + 470, 480, t);
  X.label('rain on my window (slowed)', px + pw / 2, py + 790, 'dark', { size: 40, align: 'center' });
  // progress
  const p = t > tPress ? (t - tPress) * .03 : 0; c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.roundRect(px + 60, py + 870, pw - 120, 10, 5); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(px + 60, py + 870, Math.max(10, (pw - 120) * p), 10, 5); c.fill(); c.beginPath(); c.arc(px + 60 + (pw - 120) * p, py + 875, 14, 0, 7); c.fill();
  // play / pause button
  const bx = px + pw / 2, by = py + 1030, pz = 1 - .12 * Math.sin(Math.PI * pr(t, tPress - .05, tPress + .2)); c.save(); c.translate(bx, by); c.scale(pz, pz); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.fillStyle = '#121626';
  if (t < tPress) { c.beginPath(); c.moveTo(-24, -36); c.lineTo(38, 0); c.lineTo(-24, 36); c.closePath(); c.fill() } else { c.fillRect(-26, -34, 18, 68); c.fillRect(8, -34, 18, 68) } c.restore();
  // play count chip
  const n = t < tTick ? 412 : 413, k = X.outBack(pr(t, tTick, tTick + .35)); c.save(); c.translate(bx, py + 1220); const z = t < tTick ? 1 : lerp(1.25, 1, k); c.scale(z, z); X.chip(`${n} PLAYS`, 0, 0, { center: true, size: 58, fill: t < tTick ? 'rgba(255,255,255,.18)' : X.PAL.blue }); c.restore();
}
// ---------- scenes ----------
function sceneHook(t) {
  const c1 = wt('every', 0) - .1, c2 = wt('app', 0) - .3; c.save();
  if (t < c1) { const u = sm(pr(t, 0, c1)); cam(lerp(550, 555, u), lerp(1060, 1045, u), lerp(1.3, 1.38, u)); carriage(t);
    kalu(t, { face: { look: [.85, .1], brow: -.1, eye: .95 } }); battery(t, { face: { mouth: 'smile', look: [0, .8] } }) }
  else if (t < c2) { const u = sm(pr(t, c1, c2)); cam(KX + 40, 1000, lerp(1.72, 1.8, u)); carriage(t);
    kalu(t, { face: { look: [.9, 0], brow: .15, eye: .95, mouth: talking('k', t) ? undefined : 'smile' } }); battery(t, { face: { mouth: 'smile' } }) }
  else { const u = sm(pr(t, c2, T[1] - .1)); cam(BX - 20, 1000, lerp(1.75, 1.85, u)); carriage(t);
    kalu(t, {}); battery(t, { face: { mouth: 'smile', look: [-.1, .8], brow: -.1 } }) }
  c.restore();
}
function sceneSmug(t) {
  const u = sm(pr(t, T[1] - .1, T[2] - .2)), fl = wt('pure', 1) - .05; c.save(); cam(BX - 40, 980, lerp(1.55, 1.65, u)); carriage(t); kalu(t, { face: { look: [.9, .1], brow: -.3, mouth: 'flat' } });
  const flex = sm(pr(t, fl, fl + .25)); const arms = flex > 0 ? [[-60, 110, -80, 200], [lerp(50, 150, flex), lerp(90, 30, flex), lerp(78, 175, flex), lerp(50, -110, flex)]] : undefined;
  battery(t, { arms, phoneArm: flex > 0 ? 0 : 1, hop: 10 * Math.sin(Math.PI * pr(t, fl, fl + .3)), face: { look: [.2, -.3], brow: 0, eye: 1.05, mouth: talking('b', t) ? undefined : 'grin' }, tilt: -.05 });
  c.restore();
}
function sceneRecap(t) {
  const a0 = T[2] - .2, b0 = T[3] - .12, u412 = pr(t, wt('412', 2) - .05, wt('412', 2) + .85);
  phoneFrame(t, (px, py, pw, ph) => {
    const sl = X.outCubic(pr(t, b0, b0 + .28));
    if (sl < 1) { c.save(); c.translate(-sl * pw, 0); cardTop(t, px, py, pw, ph, a0, u412); c.restore() }
    if (sl > 0) { c.save(); c.translate((1 - sl) * pw, 0); cardTime(t, px, py, pw, ph, b0); c.restore() }
  });
}
function sceneLaugh(t) {
  const cut = wt('247', 4) - .1; c.save();
  if (t < cut) { const u = sm(pr(t, T[4] - .25, cut)), sh = 4 * Math.sin(t * 22) * (talking('k', t) ? .5 : 1);
    cam(KX + 40, 990, lerp(1.8, 1.9, u)); carriage(t); kalu(t, { hop: Math.abs(sh), face: { look: [.9, .1], brow: -.3, eye: .85, mouth: talking('k', t) ? undefined : 'grin' }, tilt: .04 }); battery(t, {}) }
  else { const u = sm(pr(t, cut, T[5] - .2)); cam(BX - 20, 990, lerp(1.85, 1.95, u)); carriage(t); kalu(t, {});
    battery(t, { glow: .5, face: { look: [-.8, -.1], brow: -.7, eye: 1.15, pupil: .22, mouth: 'wobble' }, tilt: .05 }) }
  c.restore();
}
function sceneSnap(t) {
  const d = wt('sad', 5) - .1, u = sm(pr(t, T[5] - .2, T[6] - .25)); c.save(); cam(BX - 60, 1000, lerp(1.5, 1.6, u)); carriage(t); kalu(t, { face: { look: [.9, 0], brow: .1, mouth: 'smile' } });
  if (t < d) battery(t, { hop: 14 * Math.sin(Math.PI * pr(t, T[5] - .1, T[5] + .25)), face: { look: [-.9, -.1], brow: .8, eye: 1.05 }, tilt: .06, arms: [[-60, 110, -80, 200], [130, 40, 200, -20]] });
  else { const k = sm(pr(t, d, d + .6)); battery(t, { squash: .06 * k, face: { look: [-.3, .8], brow: lerp(.2, -.6, k), eye: .9, mouth: talking('b', t) ? undefined : 'frown' }, tilt: .04 * k, glow: .6 }) }
  c.restore();
}
function sceneBoard(t) {
  const M = 'cream'; X.board(W, H, M, t); const p2 = wt('the', 6, wt('people', 6)) - .15;
  X.tag('SCIENCE', 56, 64, M); X.source('TARUFFI & KOELSCH · PLOS ONE 2014', W, 95, M); X.progress(W, 170, t / DUR, M);
  if (t < p2) {
    X.headline(['DO SAD SONGS', 'MAKE YOU *SAD*?'], W, 380, t, T[6] - .5, M, 104);
    const n0 = wt('772', 6) - .05; if (t > wt('survey', 6) - .1) X.chip('ONLINE SURVEY', 540, 720, { center: true, size: 40 });
    X.bigNumber(772, 540, 960, M, { u: pr(t, n0, n0 + .9), size: 260 });
    if (t > n0) X.label('PEOPLE ASKED', 540, 1130, M, { size: 44, align: 'center', a: pr(t, n0 + .3, n0 + .7) });
    // tiny crowd of dots draws in
    for (let i = 0; i < 40; i++) { const a = pr(t, n0 + i * .012, n0 + i * .012 + .3); if (a <= 0) continue; c.save(); c.globalAlpha = a; c.fillStyle = i % 9 === 0 ? X.PAL.blue : X.PAL.ink; c.beginPath(); c.arc(220 + (i % 10) * 71, 1250 + Math.floor(i / 10) * 66, 20, 0, 7); c.fill(); c.restore() }
  } else {
    X.headline(['TOP FEELING FROM', '*SAD SONGS*'], W, 380, t, p2 - .4, M, 104);
    const sAt = wt('sadness', 6) - .15, nAt = wt('nostalgia', 6) - .1, cAt = wt('comfort', 6) - .3, dimS = t > nAt;
    c.save(); c.globalAlpha = dimS ? .4 : 1; X.card(140, 700, 800, 200, M, { u: pr(t, p2 + .3, p2 + .7) });
    if (t > p2 + .45) { X.label('SADNESS', 540, 800, M, { size: 64, align: 'center', font: X.FONT.head, weight: 400 }); const k = X.outCubic(pr(t, wt('sadness', 6) + .25, wt('sadness', 6) + .6)); if (k > 0) { c.strokeStyle = X.PAL.coral; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(330, 805); c.lineTo(330 + 420 * k, 795); c.stroke() } }
    c.restore();
    X.card(140, 960, 800, 260, M, { u: pr(t, nAt, nAt + .4), stroke: X.PAL.blue });
    if (t > nAt + .1) { X.label('#1', 230, 1090, M, { size: 60, font: X.FONT.head, weight: 400, color: X.PAL.blue, a: pr(t, nAt + .1, nAt + .4) }); X.chip('NOSTALGIA', 600, 1090, { center: true, size: 66 }) }
    if (t > cAt) { const z = X.outBack(pr(t, cAt, cAt + .4)); c.save(); c.translate(540, 1340); c.scale(lerp(.8, 1, z), lerp(.8, 1, z)); X.chip('CAN EVEN COMFORT YOU', 0, 0, { center: true, size: 42, fill: X.PAL.mint }); c.restore() }
  }
}
function sceneHeal(t) {
  const u = sm(pr(t, T[7] - .2, E[7] + .3)); c.save(); cam(BX - 60, 1000, lerp(1.7, 1.8, u)); carriage(t); kalu(t, { face: { look: [.9, .1], brow: 0, mouth: 'flat' } });
  battery(t, { glow: .7, face: { look: [-.8, -.4], brow: -.4, eye: 1.05, mouth: talking('b', t) ? undefined : 'smile' }, tilt: -.06 }); c.restore();
}
function scenePlay(t) { phoneFrame(t, (px, py, pw, ph) => playerUI(t, px, py, pw, ph, T[8] - .78, T[8] + .02)) }
function sceneEnd(t) {
  const s0 = T[8] + .75, u = sm(pr(t, s0, DUR)); c.save(); cam(lerp(555, 550, u), lerp(1080, 1060, u), lerp(1.3, 1.36, u)); carriage(t);
  kalu(t, { face: { look: [.9, .2], brow: -.2, eye: .85, mouth: 'flat' } });
  battery(t, { hpOn: true, glow: .4, tilt: .06 * Math.sin(t * 2.2), face: { eyes: 'closed', brow: -.3, mouth: 'smile' } }); c.restore();
}
// ---------- main ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  if (t < T[1] - .1) sceneHook(t);
  else if (t < T[2] - .2) sceneSmug(t);
  else if (t < T[4] - .25) sceneRecap(t);
  else if (t < T[5] - .2) sceneLaugh(t);
  else if (t < T[6] - .25) sceneSnap(t);
  else if (t < T[7] - .2) sceneBoard(t);
  else if (t < E[7] + .25) sceneHeal(t);
  else if (t < T[8] + .75) scenePlay(t);
  else sceneEnd(t);
  const ln = L.find(l => t >= l.s - .05 && t <= l.e + .35); X.caption(groups, t, /^(exposes|gym|412|2:47|772|nostalgia|healing|413)\b/i, W, 1700, ln && ln.sp);
  c.restore();
}
export const cues = [];
