// 2026-11-30 Professor Kaalu (English): "The binary search bug". Rigged engine + signature explainer kit.
// Facts (sources: Joshua Bloch, "Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken", Google Research blog, 2 Jun 2006;
// Jon Bentley, Programming Pearls (1986, binary search proved correct in ch. 5); int max 2^31-1 = 2,147,483,647):
// the line  int mid = (low + high) / 2;  overflows when low+high > 2^31-1 (arrays of ~2^30 elements); escaped detection ~two decades; JDK carried it "nine years or so".
// Derived example: 1,500,000,000 + 1,500,000,000 wraps to -1,294,967,296 in 32-bit ints (3,000,000,000 - 2^32).
// Look: Kalu bun-purple-tee, Battery buzz-grey-hoodie. World: interview room with whiteboard, then cream/dark explainer boards. Calm motion (zoom <= 5 %/s, no shake).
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
const wt = (w, line, from = 0) => { const k = WD.find(x => x.line === line && x.s >= from && x.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(w)); return k ? k.s : T[line] };
const KAL = { ...KALU_LOOKS[4], neck: 60, skin: '#6b3f22' }, BAT = { ...BATTERY_LOOKS[4], neck: 60 };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, ...o });
const bF = (o = {}) => ({ hair: BAT.hair, hairFill: BAT.hairFill, specs: true, eye: 1, pupil: .32, ...o });
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function puppet(look, face, px, py, sc, o = {}) { man({ ...look, x: px, y: py, s: sc, face, ...o }) }
const FLOOR = 1500;
function mini(look, face, px, py, sc, o, dark) { if (dark) { c.save(); c.fillStyle = '#F6EFDF'; c.beginPath(); c.roundRect(px - 105, py - 300, 210, 330, 36); c.fill(); c.restore() } puppet(look, face, px, py, sc, o) }
const dk = 'dark', cr = 'cream';
function furniture(t, mode, src) { X.board(W, H, mode, t); X.tag('CODING FACT', 56, 64, mode); X.source(src, W, 95, mode); X.progress(W, 170, t / DUR, mode) }
// ---------- interview room ----------
function room(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6E86C9'); g.addColorStop(1, '#8EA3DA'); c.fillStyle = g; c.fillRect(-800, -400, 2700, 2900);
  rect(-800, -600, 2700, FLOOR + 560, '#D9D2C3', 0, INK, 0);
  rect(-800, FLOOR - 40, 2700, 900, '#A9784D', 0, INK, 0); line([[-800, FLOOR - 40], [1900, FLOOR - 40]], 10, INK, 1);
  // window with night city
  rect(700, 420, 330, 500, '#233567', 8, INK, 1.4); for (let i = 0; i < 5; i++) rect(720 + i * 60, 760 - (i % 3) * 90, 46, 160 + (i % 3) * 90, '#2F4585', 4, INK, .8);
  for (let i = 0; i < 12; i++) { c.fillStyle = '#FFE9A0'; c.fillRect(730 + (i % 6) * 48, 560 + Math.floor(i / 6) * 120 + (i % 3) * 20, 12, 16) }
  line([[865, 420], [865, 920]], 8, INK, .6);
  // whiteboard
  rect(60, 520, 560, 640, '#F7F6F1', 10, INK, 1.4); rect(50, 1160, 580, 26, '#7B7F8E', 6, INK, .8);
  c.save(); c.globalAlpha = 1; const u1 = pr(t, 2.0, 3.6);
  const cells = 7, cw = 66, bx = 100, by = 760; for (let i = 0; i < cells; i++) { const u = pr(u1, i / cells * .6, i / cells * .6 + .35); if (u <= 0) continue; rect(bx + i * cw, by, cw - 6, 74, '#FFFFFF', 5, '#334FB4', .6); X.label(String(i * 3 + 1), bx + i * cw + cw / 2 - 3, by + 38, cr, { size: 32, align: 'center', color: '#334FB4' }) }
  const ptr = (i, lab, col, yy) => { const u = pr(t, 3.0 + i * .15, 3.5 + i * .15); if (u <= 0) return; X.label(lab, bx + [0, 3, 6][i] * cw + cw / 2 - 3, yy, cr, { size: 40, align: 'center', color: col, a: u }) };
  ptr(0, 'low', '#334FB4', by + 130); ptr(1, 'mid', '#E8553D', by + 130); ptr(2, 'high', '#334FB4', by + 130);
  line([[bx + 3 * cw + 30, by + 82], [bx + 3 * cw + 30, by + 100]], 6, '#E8553D', .5);
  X.label('BINARY SEARCH', 340, 620, cr, { size: 60, align: 'center', font: X.FONT.head, color: '#1B1E2E' });
  const tb = wt('broken', 0); const ux = pr(t, tb, tb + .35); if (ux > 0) { c.globalAlpha = ux; line([[120, 560], [560, 1120]], 20, '#E8553D', .8); line([[560, 560], [120, 1120]], 20, '#E8553D', .8) }
  c.restore();
}
// ---------- main timeline ----------
export function draw(t) {
  setBoil(Math.floor(t * 12)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let who = L.find(l => t >= l.s - .05 && t <= l.e + .35); who = who && who.sp;
  const kt = talking('k', t), bt = talking('b', t);
  if (t < 1.95) { // A1 hook headline on dark board with Kalu
    furniture(t, cr, 'GOOGLE RESEARCH · 2006'); X.headline(['THE HARD', '*TRUTH*'], W, 360, t, .12, cr, 150);
    const z = 1 + .04 * pr(t, 0, 1.95); c.save(); c.translate(540, 1450); c.scale(z, z); c.translate(-540, -1450);
    puppet(KAL, kF({ mouth: 'flat', brow: .55, eye: .95, look: [0, .1] }), 540, 1480, .98, { arms: [[-70, 110, -60, 190], [70, 110, 60, 190]], lean: 0 }); c.restore();
  } else if (t < 4.45) { // A2 interview room, board draws on
    const k = sm(pr(t, 1.95, 4.45)); c.save(); cam(lerp(540, 560, k), 960, lerp(1.0, 1.06, k)); room(t);
    const tb = wt('broken', 0), sad = t > tb;
    puppet(KAL, kF({ mouth: sad ? 'frown' : (kt ? 'open' : 'flat'), open: flap(t, kt), brow: sad ? -.5 : .5, eye: 1, look: [.3, .1] }), 650, FLOOR, .95, { arms: [[-60, 110, -50, 190], [70, 40, 190, -30 - Math.sin(t * 5) * 14]], lean: .04, flip: true });
    puppet(BAT, bF({ mouth: 'flat', brow: .2, look: [-.8, 0] }), 900, FLOOR, .95, { arms: [[-50, 60, 20, 120], [50, 60, -20, 120]], flip: true }); c.restore();
  } else if (t < 6.12) { // A3 timeline 1986 -> 2006
    furniture(t, cr, 'PROGRAMMING PEARLS · GOOGLE RESEARCH'); X.headline(['BROKEN FOR', '*20 YEARS*'], W, 360, t, 4.5, cr, 130);
    X.card(90, 700, 900, 520, cr, { u: pr(t, 4.6, 5.0) });
    const k = X.outCubic(pr(t, 4.9, 5.9)); X.bar(160, 960, 760, 46, k, cr, { color: X.PAL.blue });
    X.label('1986', 160, 900, cr, { size: 52, font: X.FONT.mono }); X.label('2006', 920, 900, cr, { size: 52, font: X.FONT.mono, align: 'right', a: k });
    X.label('BOOK PROOF', 160, 1070, cr, { size: 34, font: X.FONT.mono, color: X.PAL.mute }); if (k > .9) X.label('BUG FOUND', 920, 1070, cr, { size: 34, font: X.FONT.mono, color: X.PAL.coral, align: 'right' });
    puppet(KAL, kF({ mouth: 'frown', brow: -.2, look: [0, .1] }), 800, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] });
  } else if (t < T[2] - .05) { // B Battery reacts (also covers the 0.7 s silence)
    const k = sm(pr(t, 6.12, T[2])); c.save(); cam(lerp(560, 600, k), 1020, lerp(1.0, 1.16, k)); room(t);
    const u = t - 6.3; const jaw = clamp(u / .3);
    puppet(KAL, kF({ mouth: 'flat', brow: .3, look: [.9, 0] }), 330, FLOOR, .95, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] });
    puppet(BAT, bF({ mouth: 'scream', open: bt ? flap(t, true) : .3 + .7 * jaw, brow: 1, eye: 1.25, pupil: .2, look: [-.6, 0] }), 760, FLOOR - (u > 0 && u < .5 ? Math.sin(u * 6.3) * 70 : 0), 1.0, { arms: bt ? [[-70, -20, -170 + Math.sin(t * 14) * 18, -170], [70, -20, 180 + Math.sin(t * 13) * 18, -170]] : [[-60, 30, -90, -30], [60, 30, 90, -30]], lean: -.05 }); c.restore();
  } else if (t < 11.55) { // C1 proven in 1986
    furniture(t, cr, 'PROGRAMMING PEARLS · 1986'); X.headline(['*PROVEN*', 'IN 1986'], W, 360, t, T[2], cr, 150);
    X.card(190, 760, 700, 640, cr, { u: pr(t, T[2] + .3, T[2] + .75) });
    const u = pr(t, T[2] + .45, T[2] + .9); if (u > 0) { c.save(); c.globalAlpha = u; rect(300, 850, 480, 400, '#334FB4', 8, INK, 1.2); rect(300, 850, 50, 400, '#22398A', 0, INK, 0); X.label('PROGRAMMING', 560, 990, dk, { size: 50, align: 'center', font: X.FONT.head, color: '#F6EFDF' }); X.label('PEARLS', 560, 1060, dk, { size: 78, align: 'center', font: X.FONT.head, color: '#F6EFDF' }); X.chip('JON BENTLEY', 560, 1160, { center: true, size: 34, fill: '#F6EFDF', color: '#1B1E2E' }); c.restore() }
    const tk = wt('taught', 2); const m = pr(t, tk, tk + .35); if (m > 0) X.chip('PROOF OK', 540, 1450, { center: true, size: 50, fill: X.PAL.mint });
    puppet(KAL, kF({ mouth: 'smile', brow: .3, look: [-.4, 0] }), 880, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] });
  } else if (t < T[3] - .05) { // C2 the one line of code
    furniture(t, dk, 'BLOCH · GOOGLE RESEARCH · 2006'); const a = wt('one', 2, 10.5); X.headline(['ONE *LINE* HID IT'], W, 340, t, a - .1, dk, 118);
    X.card(70, 600, 940, 520, dk, { u: pr(t, a, a + .35) });
    const code = 'int mid = (low + high) / 2;', n = Math.floor(code.length * X.outCubic(pr(t, a + .4, a + 2.0)));
    c.save(); c.font = `700 52px ${X.FONT.mono}`; c.fillStyle = X.PAL.cream; c.textBaseline = 'middle'; c.textAlign = 'left'; const cx0 = 120; c.fillText(code.slice(0, n), cx0, 800);
    const hl = pr(t, wt('mid', 2, a), wt('mid', 2, a) + .4); if (hl > 0 && n >= 22) { const pre = c.measureText('int mid = ').width, wd = c.measureText('(low + high)').width; c.strokeStyle = X.PAL.coral; c.lineWidth = 7; c.beginPath(); c.roundRect(cx0 + pre - 10, 760, wd + 20, 80, 14); c.stroke(); }
    c.restore(); const bg = pr(t, a + 2.0, a + 2.4); if (bg > 0) { X.chip('THE BUG', 540, 960, { center: true, size: 46, fill: X.PAL.coral }) }
    mini(KAL, kF({ mouth: 'wobble', brow: .6, eye: 1.05, look: [-.4, .1] }), 880, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] }, true);
  } else if (t < 16.95) { // D1 int max
    furniture(t, dk, 'JAVA INT = 32 BITS · 2³¹ − 1'); X.headline(['AN INT *MAXES OUT*'], W, 340, t, T[3], dk, 110);
    const a = T[3] + .5; X.bigNumber(2147483647, 540, 760, dk, { u: pr(t, a, a + 1.0), size: 150 });
    X.label('LARGEST 32-BIT INT', 540, 900, dk, { size: 40, align: 'center', font: X.FONT.mono, color: X.PAL.muteDark, a: pr(t, a + .6, a + 1) });
    X.card(90, 1010, 900, 220, dk, { u: pr(t, a + .3, a + .7) }); X.bar(140, 1100, 800, 60, X.outCubic(pr(t, a + .5, a + 1.5)), dk, { color: X.PAL.blue });
    X.label('0', 140, 1075, dk, { size: 30, font: X.FONT.mono, color: X.PAL.muteDark }); X.label('FULL', 940, 1075, dk, { size: 30, font: X.FONT.mono, align: 'right', color: X.PAL.muteDark });
    mini(KAL, kF({ mouth: 'open', open: flap(t, kt), brow: .9, eye: 1.2, pupil: .26, look: [-.3, .1] }), 860, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] }, true);
  } else if (t < 18.9) { // D2 overflow example
    furniture(t, dk, 'DERIVED EXAMPLE · 32-BIT MATHS'); const a = 16.95, tn = wt('negative', 3);
    X.headline(['THE SUM FLIPS *NEGATIVE*'], W, 340, t, a, dk, 100);
    X.card(70, 520, 940, 760, dk, { u: pr(t, a, a + .35) });
    X.label('low + high', 540, 640, dk, { size: 44, align: 'center', font: X.FONT.mono, color: X.PAL.muteDark });
    X.label('1,500,000,000', 540, 740, dk, { size: 80, align: 'center', font: X.FONT.head }); X.label('+ 1,500,000,000', 540, 840, dk, { size: 80, align: 'center', font: X.FONT.head });
    c.save(); c.strokeStyle = X.PAL.cream; c.lineWidth = 6; c.beginPath(); c.moveTo(200, 910); c.lineTo(880, 910); c.stroke(); c.restore();
    const sh = pr(t, a + .5, tn - .1), neg = t >= tn;
    if (!neg) X.label((3000000000 * sh).toLocaleString('en-US', { maximumFractionDigits: 0 }), 540, 1040, dk, { size: 120, align: 'center', font: X.FONT.head, color: X.PAL.cream, a: sh > 0 ? 1 : 0 });
    else { const u = pr(t, tn, tn + .35); c.save(); c.translate(540, 1060); const z = lerp(.85, 1, X.outBack(u)); c.scale(z, z); X.label('-1,294,967,296', 0, 0, dk, { size: 120, align: 'center', font: X.FONT.head, color: X.PAL.coral }); c.restore(); X.chip('NEGATIVE INDEX', 540, 1180, { center: true, size: 42, fill: X.PAL.coral }) }
    mini(KAL, kF({ mouth: 'scream', open: .6, brow: 1, eye: 1.3, pupil: .22, look: [-.3, .1] }), 860, 1640, .38, { arms: [[-60, 30, -90, -20], [60, 30, 90, -20]] }, true);
  } else if (t < 20.65) { // E1 nine years
    furniture(t, cr, 'BLOCH · GOOGLE RESEARCH · 2006'); X.headline(['JAVA CARRIED IT'], W, 340, t, T[4], cr, 118);
    X.bigNumber(9, 540, 760, cr, { u: pr(t, T[4] + .3, T[4] + 1.1), size: 330 }); X.label('YEARS', 540, 960, cr, { size: 90, align: 'center', font: X.FONT.head, a: pr(t, T[4] + .8, T[4] + 1.1) });
    X.card(120, 1080, 840, 190, cr, { u: pr(t, T[4] + .4, T[4] + .8) }); for (let i = 0; i < 9; i++) { const u = X.outBack(pr(t, T[4] + .9 + i * .08, T[4] + 1.2 + i * .08)); if (u > 0) { c.save(); c.translate(180 + i * 85, 1175); c.scale(u, u); c.fillStyle = X.PAL.blue; c.beginPath(); c.roundRect(-30, -40, 60, 80, 14); c.fill(); c.restore() } }
    puppet(KAL, kF({ mouth: 'flat', brow: .2, eye: .95, look: [-.3, .1] }), 880, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 110, 50, 190]] });
  } else { // E2 the fix (held to the end)
    furniture(t, cr, 'BLOCH · GOOGLE RESEARCH · 2006'); const a = 20.65; X.headline(['THE *FIX*'], W, 340, t, a, cr, 150);
    X.card(60, 560, 960, 720, cr, { u: pr(t, a, a + .35) });
    c.save(); c.font = `700 46px ${X.FONT.mono}`; c.textBaseline = 'middle'; c.textAlign = 'left';
    const old = 'mid = (low + high) / 2;', nw = 'mid = low + (high - low) / 2;', ou = pr(t, a + .2, a + .6); c.globalAlpha = ou; c.fillStyle = X.PAL.mute; c.fillText(old, 110, 760);
    const st = pr(t, a + .55, a + 1.0); if (st > 0) { c.strokeStyle = X.PAL.coral; c.lineWidth = 8; c.beginPath(); c.moveTo(100, 762); c.lineTo(100 + c.measureText(old).width * st, 762); c.stroke() }
    c.globalAlpha = 1; const ns = pr(t, a + 1.0, a + 1.5); if (ns > 0) { c.fillStyle = X.PAL.mint; c.beginPath(); c.roundRect(90, 920, 880, 120, 24); c.globalAlpha = .18 * ns; c.fill(); c.globalAlpha = ns; c.fillStyle = X.PAL.ink; c.fillText(nw.slice(0, Math.floor(nw.length * X.outCubic(pr(t, a + 1.0, a + 1.9)))), 110, 982); }
    c.restore(); const ck = pr(t, a + 1.9, a + 2.3); if (ck > 0) X.chip('NEVER OVERFLOWS', 540, 1160, { center: true, size: 44, fill: X.PAL.mint });
    puppet(KAL, kF({ mouth: 'smile', brow: .1, eye: .9, look: [-.3, .1] }), 880, 1640, .38, { arms: [[-60, 110, -50, 190], [60, 70, 80, 20]] });
  }
  X.caption(groups, t, /^(broken|proven|negative|reorder|bug)\b/i, W, 1760, who);
  c.restore();
}
export const cues = [];
