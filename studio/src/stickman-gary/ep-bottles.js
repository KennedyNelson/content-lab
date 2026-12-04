// 2026-12-04 Professor Kaalu: "1,000 bottles, 1 bad, only 10 test strips" (English voice + captions). Interview puzzle, no rage bait. Hook: HOOK-BANK #3 "Let me save you some time".
// Maths: 2^10 = 1,024 >= 1,000, so every bottle number fits in 10 binary digits; strip k gets a drop from each bottle whose digit k is 1; the red strips spell the bad bottle (693 = 512+128+32+16+4+1).
// 2^20 = 1,048,576. Assumes a perfectly reliable test and exactly one bad bottle.
// Looks: Kalu afro-coral-tee (KALU_LOOKS[12]), Battery mohawk-mustard-sweatshirt + teal apron (BATTERY_LOOKS[12]). World: dusk juice-bottling lab + explainer boards. Calm motion.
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
const KAL = { ...KALU_LOOKS[12], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[12], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
const FLOOR = 1450, KX = 270, BX = 815, SC = .94;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
function cam(cx, cy, z, sx = 0, sy = 0) { c.translate(W / 2 + sx, H / 2 + sy); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, rot, o = {}) { c.save(); c.translate(px, py); c.rotate(rot); man({ ...look, x: 0, y: 0, s: sc, face, ...o }); c.restore() }
const rr = (x, y, w, h, r, fill, lw = 7, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const txt = (s, x, y, size, col, font = X.FONT.head, a = 1, w = '') => { c.save(); c.globalAlpha = clamp(a); c.font = `${w} ${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore() };
// juice bottle: base centre (x,y), height h
function bottle(x, y, h, liq = '#F29B27', o = {}) { const w = h * .42, lw = Math.max(2.5, h * .028); c.save(); c.translate(x, y); c.rotate(o.rot || 0);
  c.beginPath(); c.moveTo(-w / 2, -h * .06); c.lineTo(-w / 2, -h * .58); c.quadraticCurveTo(-w / 2, -h * .72, -w * .18, -h * .76); c.lineTo(-w * .18, -h * .9); c.lineTo(w * .18, -h * .9); c.lineTo(w * .18, -h * .76); c.quadraticCurveTo(w / 2, -h * .72, w / 2, -h * .58); c.lineTo(w / 2, -h * .06); c.quadraticCurveTo(w / 2, 0, w * .34, 0); c.lineTo(-w * .34, 0); c.quadraticCurveTo(-w / 2, 0, -w / 2, -h * .06); c.closePath();
  c.fillStyle = 'rgba(225,245,250,.85)'; c.fill(); c.save(); c.clip(); c.fillStyle = liq; c.fillRect(-w, -h * .64, w * 2, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-w * .34, -h * .7, w * .13, h * .62); c.restore(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke();
  rr(-w * .23, -h, w * .46, h * .11, h * .02, '#334FB4', lw);
  if (o.num != null) { rr(-w * .52, -h * .47, w * 1.04, h * .24, h * .03, '#FFFBF1', lw); txt(String(o.num), 0, -h * .345, h * .17, INK) } c.restore() }
// test strip: top centre (x,y). red 0..1
function strip(x, y, w, h, red = 0, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); rr(-w / 2, 0, w, h, w * .3, '#FFFBF1', Math.max(4, w * .09)); rr(-w * .32, h * .09, w * .64, h * .13, 8, '#8FA3F0', 0);
  const py = h * .52, ph = h * .36; rr(-w * .34, py, w * .68, ph, 10, '#D8D2C2', 0); if (red > 0) { c.globalAlpha = clamp(red); rr(-w * .34, py, w * .68, ph, 10, X.PAL.coral, 0) } c.restore() }
// ---------- dusk bottling lab ----------
function lab(t) {
  const g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#1F5C63'); g.addColorStop(1, '#2F7F7C'); c.fillStyle = g; c.fillRect(-1500, -900, 4200, 3800);
  // round window with a dusk sky and a slow cloud
  c.save(); c.beginPath(); c.arc(540, 330, 190, 0, 7); c.clip(); const s = c.createLinearGradient(0, 140, 0, 520); s.addColorStop(0, '#5B4A8F'); s.addColorStop(1, '#F2A65A'); c.fillStyle = s; c.fillRect(300, 100, 480, 460); oval(610, 400, 62, 62, '#FFE3A1', 0, INK, 0); const cx = 380 + (t * 14) % 340; oval(cx, 300, 90, 26, 'rgba(255,235,220,.8)', 0, INK, 0); c.restore(); c.lineWidth = 18; c.strokeStyle = '#E9D9B8'; c.beginPath(); c.arc(540, 330, 190, 0, 7); c.stroke();
  // shelves of bottles
  for (let r = 0; r < 4; r++) { const y = 700 + r * 175; for (let i = -6; i < 20; i++) bottle(-20 + i * 88, y, 128, ['#F29B27', '#F6B63C', '#EE8A1E'][(i + r + 12) % 3]); rect(-700, y, 2500, 24, '#B9824F', 6, INK, .8) }
  c.fillStyle = 'rgba(15,40,48,.24)'; c.fillRect(-1500, -900, 4200, 2200);
  const hd = c.createLinearGradient(0, 100, 0, 700); hd.addColorStop(0, 'rgba(8,28,36,.7)'); hd.addColorStop(.6, 'rgba(8,28,36,.45)'); hd.addColorStop(1, 'rgba(8,28,36,0)'); c.fillStyle = hd; c.fillRect(-1500, -900, 4200, 1600);
  rect(-1500, FLOOR - 30, 4200, 1200, '#C9B38E', 0, INK, 0); line([[-1500, FLOOR - 30], [2700, FLOOR - 30]], 9, INK, .8);
  for (let x = -600; x < 1800; x += 230) line([[x, FLOOR - 30], [x - 160, 2100]], 5, '#A8916C', .5);
}
function apron(px, py, sc, lean = 0) { const hip = py - BAT.legH * sc, top = hip - BAT.torso * .62 * sc, dx = lean * BAT.torso * .5 * sc; c.save(); c.fillStyle = '#1F8A8A'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(px + dx - 40 * sc, top); c.lineTo(px + dx + 40 * sc, top); c.lineTo(px + 58 * sc, hip + 46 * sc); c.lineTo(px - 58 * sc, hip + 46 * sc); c.closePath(); c.fill(); c.stroke(); c.restore() }
function kalu(t, face, o = {}, x = KX) { puppet(KAL, kF(face), x, FLOOR + 10, SC, 0, o) }
const rest = [[-60, 110, -80, 200], [60, 110, 80, 200]];
function batt(t, face, o = {}, dy = 0, x = BX) { puppet(BAT, bF(face), x, FLOOR + 10 - dy, SC, 0, o); }
const sway = (t) => [Math.sin(t * 7) * 1.2, Math.sin(t * 11) * 1];
function head(t, m) { X.tag('PUZZLE', 56, 64, m); X.source('BINARY CODE · 2¹⁰ = 1,024', W, 95, m); X.progress(W, 170, t / DUR, m) }
// ---------- scenes ----------
function sceneHook(t, a, b) { const tk = talking('k', t); c.save(); cam(540, 975, lerp(1.04, 1.12, sm(pr(t, a, b))), ...sway(t)); lab(t);
  kalu(t, { mouth: tk ? 'open' : 'smile', open: flap(t, tk), brow: -.25, eye: .85, look: [.4, 0] }, { arms: [[-60, 110, -80, 200], [90, 40, 190, -50 + Math.sin(t * 6) * 8]], lean: .05, tilt: .06 });
  batt(t, { mouth: 'flat', brow: .5, eye: 1.05, look: [-.8, 0] }, { arms: [[-60, 110, -80, 200], [40, 100, -20, 60]] }); apron(BX, FLOOR + 10, SC); c.restore() }
function sceneShelf(t, a, b) { c.save(); cam(540, 1000, lerp(1.0, 1.05, pr(t, a, b))); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1F5C63'); g.addColorStop(1, '#17424A'); c.fillStyle = g; c.fillRect(-200, -200, 1500, 2300);
  for (let r = 0; r < 4; r++) { const y = 800 + r * 330; for (let i = 0; i < 6; i++) { const bad = r === 1 && i === 3; bottle(110 + i * 172, y, 250, bad ? '#F29B27' : ['#F29B27', '#F6B63C', '#EE8A1E'][(i + r) % 3], { rot: bad ? Math.sin(t * 24) * .07 * pr(t, a + .15, a + .3) : 0 }) } rect(-100, y, 1300, 34, '#B9824F', 7, INK, .8) } c.restore() }
function grid1000(y0, t, a, badAt, flash) { for (let i = 0; i < 1000; i++) { const col = i % 40, row = Math.floor(i / 40), u = pr(t, a + row * .018, a + row * .018 + .2); if (u <= 0) continue; const x = 98 + col * 22.7, y = y0 + row * 29; const bad = i === badAt && flash; if (bad) { c.fillStyle = X.PAL.coral; c.fillRect(x - 13, y - 22, 26, 38); continue } c.globalAlpha = u; c.fillStyle = bad ? X.PAL.coral : '#EE9A25'; c.fillRect(x - 6, y - 8, 12, 19); c.fillStyle = X.PAL.blue; c.fillRect(x - 3, y - 13, 6, 5); c.globalAlpha = 1 } }
function sceneThousand(t, a, b) { X.board(W, H, 'cream', t); head(t, 'cream'); X.headline(['*1,000* BOTTLES', 'ONLY 1 BAD'], W, 310, t, a - .35, 'cream', 118); const f = t > a + .55; grid1000(640, t, a - .25, 12 * 40 + 23, f);
  if (f) { const x = 98 + 23 * 22.7, y = 640 + 12 * 29, r = pr(t, a + .55, a + .95); c.strokeStyle = X.PAL.coral; c.lineWidth = 10; c.beginPath(); c.arc(x, y, 62, -1.6, -1.6 + 6.3 * r); c.stroke() } }
function sceneTen(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['YOU NEED *ONLY*'], W, 320, t, a - .25, 'dark', 118); X.bigNumber(10, 540, 640, 'dark', { u: pr(t, a + .05, a + .7), size: 360 });
  for (let i = 0; i < 10; i++) { const u = X.outBack(pr(t, a + .2 + i * .07, a + .5 + i * .07)); if (u <= 0) continue; strip(117 + i * 94, 920 + (1 - u) * 90, 66, 420, 0) }
  X.chip('TEST STRIPS · ONE ROUND', 540, 1480, { center: true, size: 42 }) }
function sceneShock(t, a, b) { const tb = talking('b', t), u = t - a, hop = u < .7 ? Math.abs(Math.sin(u * 8.5)) * 38 : 0; c.save(); cam(BX - 40, 890, lerp(1.7, 1.78, sm(pr(t, a, b))), ...sway(t)); lab(t);
  batt(t, { mouth: tb ? 'scream' : 'open', open: flap(t, tb), brow: .9, eye: 1.28, pupil: .2, look: [-.6, 0] }, { arms: [[-110, 20, -150, -110 + Math.sin(u * 11) * 12], [110, 20, 150, -110 - Math.sin(u * 11) * 12]], lean: -.03 }, hop); apron(BX, FLOOR + 10 - hop, SC, -.03); c.restore(); X.headline(['*TEN?!*'], W, 330, t, a, 'dark', 150) }
function sceneNoWay(t, a, b) { c.save(); cam(540, 970, lerp(1.2, 1.14, sm(pr(t, a, b))), ...sway(t)); lab(t);
  kalu(t, { mouth: 'smile', brow: -.5, eye: .6, look: [.9, 0] }, { arms: [[-30, 100, 60, 60], [50, 100, -50, 70]], tilt: .09 });
  batt(t, { mouth: 'wobble', brow: .9, eye: 1.05, pupil: .26, look: [-.8, .3] }, { arms: [[-60, 110, -70, 205], [60, 110, 70, 205]], tilt: -.12, lean: -.04 }); apron(BX, FLOOR + 10, SC, -.04); c.restore(); X.headline(['1,000 BOTTLES', '*10* STRIPS'], W, 300, t, a, 'dark', 116) }
const bits = (n) => n.toString(2).padStart(10, '0');
function digits(n, y, t, a, step = .08, mode = 'dark') { const s = bits(n); for (let i = 0; i < 10; i++) { const u = X.outBack(pr(t, a + i * step, a + i * step + .25)); if (u <= 0) continue; const x = 117 + i * 94, on = s[i] === '1'; c.save(); c.translate(x, y); c.scale(u, u); rr(-40, -62, 80, 124, 18, on ? X.PAL.blue : (mode === 'dark' ? X.PAL.nightCard : '#FFFBF1'), 5, mode === 'dark' ? X.PAL.cream : INK); txt(s[i], 0, 5, 86, on || mode === 'dark' ? X.PAL.cream : INK); c.restore() } }
const VAL = [512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
function sceneBinary(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['NUMBER IT IN', '*BINARY*'], W, 310, t, a, 'dark', 118);
  const u = X.outBack(pr(t, a + .05, a + .4)); bottle(540, 1040 + (1 - u) * 80, 470, '#F29B27', { num: 5 });
  const s0 = a + .3; digits(5, 1250, t, s0, .06); for (let i = 0; i < 10; i++) txt(String(VAL[i]), 117 + i * 94, 1360, 30, X.PAL.blueSoft, X.FONT.mono, pr(t, s0 + .5, s0 + .8), '700');
  X.chip('EXAMPLE: BOTTLE 5 = 4 + 1', 540, 1490, { center: true, size: 38 }) }
function sceneDrop(t, a, b) { X.board(W, H, 'cream', t); head(t, 'cream'); X.headline(['DIGIT *1* ?', 'ADD A DROP'], W, 310, t, a, 'cream', 118);
  bottle(540, 800, 300, '#F29B27', { num: 5 }); digits(5, 965, t, a - 1, .02, 'cream'); const d = wt('strip', 4) - .15;
  for (let i = 0; i < 10; i++) { const on = bits(5)[i] === '1', x = 117 + i * 94; strip(x, 1170, 66, 330, 0); if (!on) continue; const u = pr(t, d, d + .55);
    if (u > 0 && u < 1) { const px = lerp(540, x, sm(u)), py = lerp(790, 1380, u * u); shape([[px, py - 40], [px + 24, py + 4], [px, py + 26], [px - 24, py + 4]], '#F29B27', 6, INK, 1) }
    if (u >= 1) { rr(x - 22, 1342, 44, 118, 10, '#F29B27', 0); c.strokeStyle = X.PAL.blue; c.lineWidth = 10; rr(x - 45, 1158, 90, 354, 26, null, 10, X.PAL.blue) } }
  X.chip('EVERY BOTTLE, ONE PASS', 540, 1575, { center: true, size: 34 }) }
function sceneWait(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['WAIT *ONCE*'], W, 320, t, a, 'dark', 130); const u = pr(t, a, b);
  c.lineWidth = 40; c.strokeStyle = 'rgba(246,239,223,.14)'; c.beginPath(); c.arc(540, 700, 190, 0, 7); c.stroke(); c.strokeStyle = X.PAL.blue; c.lineCap = 'round'; c.beginPath(); c.arc(540, 700, 190, -1.57, -1.57 + 6.28 * sm(u)); c.stroke(); line([[540, 700], [540 + Math.sin(6.28 * sm(u)) * 130, 700 - Math.cos(6.28 * sm(u)) * 130]], 14, X.PAL.cream, .6); oval(540, 700, 18, 18, X.PAL.cream, 0, INK, 0);
  for (let i = 0; i < 10; i++) strip(117 + i * 94, 1000, 66, 420, 0) }
const BAD = 693;
function sceneRed(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['*RED* MEANS 1'], W, 320, t, a - .1, 'dark', 130); const s = bits(BAD); let k = 0;
  for (let i = 0; i < 10; i++) { const on = s[i] === '1', r = on ? pr(t, a + .05 + k * .09, a + .25 + k * .09) : 0; if (on) k++; strip(117 + i * 94, 640, 76, 540, r) }
  digits(BAD, 1330, t, a + .3, .03); X.chip('CLEAN STRIP = 0', 540, 1500, { center: true, size: 38 }) }
function sceneSpell(t, a, b) { const tb = talking('b', t), u = t - a; c.save(); cam(520, 835, lerp(1.27, 1.33, sm(pr(t, a, b))), ...sway(t)); lab(t);
  kalu(t, { mouth: 'smile', brow: -.2, eye: .65, look: [.9, 0] }, { arms: rest, tilt: .05 });
  batt(t, { mouth: tb ? 'scream' : 'grin', open: flap(t, tb), brow: .75, eye: 1.25, pupil: .24, look: [-.6, .5] }, { arms: [[-100, 40, -230, 10 + Math.sin(u * 12) * 10], [60, 100, 90, 190]], lean: -.07 }); apron(BX, FLOOR + 10, SC, -.07); c.restore();
  X.card(80, 215, 920, 330, 'cream', { u: pr(t, a - .3, a) }); const s = bits(BAD); for (let i = 0; i < 10; i++) { strip(150 + i * 87, 245, 56, 190, s[i] === '1' ? 1 : 0); txt(s[i], 150 + i * 87, 488, 76, s[i] === '1' ? X.PAL.coral : INK) } }
function sceneSum(t, a, b) { X.board(W, H, 'cream', t); head(t, 'cream'); X.headline(['ADD THE *RED* ONES'], W, 320, t, a, 'cream', 106);
  const vals = [512, 128, 32, 16, 4, 1]; vals.forEach((v, i) => { const u = pr(t, a - .1 + i * .035, a + .12 + i * .035), col = i % 3, row = Math.floor(i / 3), x = 95 + col * 310, y = 520 + row * 190; X.card(x, y, 270, 150, 'cream', { u, fill: X.PAL.blue }); if (u > 0) txt((i ? '+' : '') + v, x + 135, y + 80, 86, X.PAL.cream, X.FONT.head, u) });
  X.bigNumber(693, 540, 1180, 'cream', { u: pr(t, a + .02, a + .42), size: 380 }) }
function sceneCaught(t, a, b) { const tk = talking('k', t), u = t - a; c.save(); cam(430, 940, lerp(1.4, 1.47, sm(pr(t, a, b))), ...sway(t)); lab(t);
  kalu(t, { mouth: tk && u > .35 ? 'open' : 'grin', open: flap(t, tk) * .6, brow: -.55, eye: .75, look: [.6, 0] }, { arms: [[-60, 110, -80, 200], [100, 60, 235, -40]], tilt: .07, lean: .03 }, 330);
  const up = X.outBack(pr(t, a, a + .3)); bottle(610, 1140 - up * 30, 330, '#E8553D', { num: 693, rot: Math.sin(u * 5) * .03 }); c.restore(); X.headline(['BOTTLE *693*'], W, 320, t, a, 'dark', 140) }
function sceneTwenty(t, a, b) { X.board(W, H, 'dark', t); head(t, 'dark'); X.headline(['NOW *20* STRIPS?'], W, 320, t, a, 'dark', 118);
  for (let i = 0; i < 20; i++) { const row = Math.floor(i / 10), u = i < 10 ? 1 : X.outBack(pr(t, a + .15 + (i - 10) * .07, a + .4 + (i - 10) * .07)); if (u <= 0) continue; strip(117 + (i % 10) * 94, 590 + row * 440 + (1 - u) * 80, 66, 360, 0) } }
function sceneMillion(t, a) { X.board(W, H, 'dark', t); head(t, 'dark'); c.save(); cam(540, 960, lerp(1, 1.05, sm(pr(t, a, DUR))));
  for (let i = 0; i < 20 * 7; i++) { const col = i % 20, row = Math.floor(i / 20), u = pr(t, a + row * .06, a + row * .06 + .3); if (u > 0) bottle(70 + col * 50, 1030 + row * 66 , 58, '#F29B27') ; }
  c.restore(); c.fillStyle = 'rgba(15,19,34,.35)'; c.fillRect(0, 950, W, 680);
  X.headline(['*OVER A MILLION*'], W, 330, t, a, 'dark', 124); X.bigNumber(1048576, 540, 680, 'dark', { u: pr(t, a, a + .85), size: 250 });
  X.label('2²⁰ = 1,048,576 BOTTLES', 540, 880, 'dark', { size: 44, font: X.FONT.mono, align: 'center', color: X.PAL.blueSoft, a: pr(t, a + .5, a + .8) });
  X.chip('ASSUMES A PERFECT TEST · 1 BAD BOTTLE', 540, 1560, { center: true, size: 32 }) }
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const sh = E[0] + .05, th = T[1] - .08, tn = wt('and', 1) - .02, sk = T[2] - .08, nw = wt('For', 2) - .02, bn = T[3] - .07, dr = T[4] - .06, wa = T[5] - .06, rd = wt('red', 5) - .12, sp = T[6] - .06, sm_ = T[7] - .08, ca = wt('Caught', 7) + .2, tw = T[8] - .12, ml = wt('Over', 8) - .1;
  if (t < sh) { sceneHook(t, 0, sh); X.headline(['1,000 BOTTLES', '1 IS *BAD*'], W, 300, t, -1, 'dark', 124) }
  else if (t < th) { sceneShelf(t, sh, th); X.headline(['WHICH *ONE?*'], W, 330, t, sh, 'dark', 140) }
  else if (t < tn) sceneThousand(t, th, tn);
  else if (t < sk) sceneTen(t, tn, sk);
  else if (t < nw) sceneShock(t, sk, nw);
  else if (t < bn) sceneNoWay(t, nw, bn);
  else if (t < dr) sceneBinary(t, bn, dr);
  else if (t < wa) sceneDrop(t, dr, wa);
  else if (t < rd) sceneWait(t, wa, rd);
  else if (t < sp) sceneRed(t, rd, sp);
  else if (t < sm_) sceneSpell(t, sp, sm_);
  else if (t < ca) sceneSum(t, sm_, ca);
  else if (t < tw) sceneCaught(t, ca, tw);
  else if (t < ml) sceneTwenty(t, tw, ml);
  else sceneMillion(t, ml);
  if (t >= sk && t < bn) { X.tag('PUZZLE', 56, 64, 'dark'); X.progress(W, 170, t / DUR, 'dark') }
  if (t < sh || (t >= ca && t < tw)) { X.tag('PUZZLE', 56, 64, 'dark'); X.progress(W, 170, t / DUR, 'dark') }
  const ln = L.findIndex(l => t >= l.s - .05 && t <= l.e + .35);
  const keyFor = [/^time/i, /^(10|thousand)/i, /^(10|thousand)/i, /^binary/i, /^(1\.|drop)/i, /^(red|once)/i, /^spelling/i, /^(693|caught)/i, /^(20|million)/i][ln] || /^$/;
  X.caption(groups, t, keyFor, W, 1720, ln >= 0 ? L[ln].sp : null); c.restore()
}
export const cues = [];
