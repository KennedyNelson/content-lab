// 2026-12-31 Professor Kaalu EVERYDAY MYSTERY (Hindi voice + English captions): why champagne hits faster (New Year's Eve).
// Character-free: narrator (Vikram) + personified Bubble (Diya). Facts/sources: episodes/2026-12-31-champagne/script.json
import { W, H, INK, bind, setBoil } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const CAPJ = await (await fetch('/data/caps.json')).json();
export const DUR = META.dur;
export const cues = [];
const T = META.lines.map(l => l.start);
let c;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
const { pr, outBack, outCubic, sm, PAL, FONT } = X;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const GOLD = '#F5C65A', FLUTE = '#CFE6F5';
const circ = (x, y, r, fill, lw = 0, col = INK) => { c.beginPath(); c.arc(x, y, r, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 10; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function zoom(z, cx = W / 2, cy = H / 2) { c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy) }
const rr = (x, y, w, h, r, fill, lw = 0, col = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = col; c.stroke() } };
const line = (x1, y1, x2, y2, w, col) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke() };
// ---------- world: New Year's Eve night ----------
function nye(t) { c.save(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1030'); g.addColorStop(1, '#2A1B4D'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 26; i++) { const x = (i * 197) % W, y = ((i * 263) + t * 14 * (1 + i % 3)) % (H + 80) - 40; c.globalAlpha = .25 + .35 * Math.abs(Math.sin(t * .9 + i)); circ(x, y, 3 + (i % 3) * 2, i % 3 ? GOLD : '#F6EFDF') }
  c.globalAlpha = .5; for (let i = 0; i < 9; i++) { const x = 60 + i * 120; line(x, 0, x + 40, 36 + 14 * Math.sin(t + i), 5, '#6B5A3A'); circ(x + 40, 40 + 14 * Math.sin(t + i), 11, i % 2 ? '#FFD27A' : '#FF8FA3') } c.restore() }
function flute(x, y, s, t, o = {}) { // champagne flute; o.fill 0..1, o.rate bubble speed, o.spill none
  const fill = o.fill == null ? .8 : o.fill; c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-70, -260); c.lineTo(70, -260); c.bezierCurveTo(78, -80, 40, 40, 8, 90); c.lineTo(8, 230); c.lineTo(58, 252); c.lineTo(-58, 252); c.lineTo(-8, 230); c.lineTo(-8, 90); c.bezierCurveTo(-40, 40, -78, -80, -70, -260); c.closePath(); c.fillStyle = 'rgba(207,230,245,.22)'; c.fill();
  c.save(); c.clip(); const ly = lerp(90, -230, fill); c.fillStyle = GOLD; c.fillRect(-100, ly, 200, 400); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-100, ly, 200, 10);
  const rate = o.rate == null ? .42 : o.rate; for (let i = 0; i < 16; i++) { const u = ((t * rate + i * .137) % 1), bx = Math.sin(i * 2.3) * 36 * (1 - u * .2), by = lerp(80, ly, u * u * .5 + u * .5); if (by > ly + 4) circ(bx, by, 5 + (i % 4) * 2.6, 'rgba(255,255,255,.75)') } c.restore();
  c.beginPath(); c.moveTo(-70, -260); c.lineTo(70, -260); c.bezierCurveTo(78, -80, 40, 40, 8, 90); c.lineTo(8, 230); c.lineTo(58, 252); c.lineTo(-58, 252); c.lineTo(-8, 230); c.lineTo(-8, 90); c.bezierCurveTo(-40, 40, -78, -80, -70, -260); c.closePath(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.restore() }
function bub(x, y, r, mood, t, o = {}) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 3) * .03 * (o.wob || 0)); circ(0, 0, r, 'rgba(207,235,255,.88)', 9); c.beginPath(); c.arc(-r * .35, -r * .38, r * .22, Math.PI, Math.PI * 1.6); c.lineWidth = 8; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.stroke(); c.restore(); X.faceOn(x, y + r * .08, r / 100 * 1.15, mood, t, { ink: INK }) }
function head_(lines, t, t0, mode, size = 108, y = 350) { X.headline(lines, W, y, t, t0, mode, size) }
function hud(t, mode, part, src) { X.progress(W, 150, t / DUR, mode); if (part) X.tag(part, 56, 186, mode); if (src) X.source(src, W, 262, mode) }
// stomach + intestine cutaway (cartoon, abstract): stomach ellipse + winding tube
const PATH = [[560, 1150], [820, 1150], [820, 1250], [320, 1250], [320, 1350], [820, 1350], [820, 1450], [420, 1450]];
function pathPt(u) { const segs = [], L = []; let tot = 0; for (let i = 0; i < PATH.length - 1; i++) { const d = Math.hypot(PATH[i + 1][0] - PATH[i][0], PATH[i + 1][1] - PATH[i][1]); L.push(d); tot += d } let a = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (a <= L[i]) { const k = a / L[i]; return [lerp(PATH[i][0], PATH[i + 1][0], k), lerp(PATH[i][1], PATH[i + 1][1], k)] } a -= L[i] } return PATH[PATH.length - 1] }
function tube(draw = 1) { c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; const n = Math.max(2, Math.ceil(draw * PATH.length)); for (const [w, col] of [[66, INK], [48, '#F6B08A']]) { c.beginPath(); for (let i = 0; i < n; i++) { const p = i === n - 1 && draw < 1 ? pathPt(draw) : PATH[i]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]) } c.lineWidth = w; c.strokeStyle = col; c.stroke() } c.restore() }
function stomach(x, y, s, fillc = '#F2A7B5') { c.save(); c.translate(x, y); c.rotate(-.25); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 200, 135, 0, 0, 7); c.fillStyle = fillc; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.restore() }
// ---------- scenes ----------
function sHook(t) { // l1
  nye(t); c.save(); zoom(1 + t * .005, 540, 1100); flute(540, 1130, 1.9, t, { rate: .5 }); c.restore(); X.tint(W, H, 'lavender', .05); hud(t, 'dark', '', '');
  head_(t < 3.6 ? ['WHY DOES', '*CHAMPAGNE* HIT', 'SO FAST?!'] : ['SAME DRINK?', 'NEW *SPEED*'], t, t < 3.6 ? -.7 : 3.6, 'dark', 100, 400);
  X.stamp('NEW YEAR 2027', 790, 700, { u: pr(t, 3.9, 4.3), color: 'amber', size: 54, rot: 6, mode: 'dark' });
}
function sBub(t) { // l2
  const t0 = T[1]; nye(t); c.save(); zoom(1 + (t - t0) * .01, 540, 1100); const hop = Math.abs(Math.sin((t - t0) * 6)) * 30 * (1 - pr(t, t0 + 2.8, t0 + 3.2)); bub(540, 1140 - hop, 250, t < t0 + 2.8 ? 'shock' : 'sad', t, { wob: 1 });
  const k = outBack(pr(t, t0 + .5, t0 + 1)); c.save(); c.translate(540, 720); c.scale(k, k); rr(-330, -75, 660, 140, 40, '#F6EFDF', 8); c.beginPath(); c.moveTo(-40, 65); c.lineTo(0, 115); c.lineTo(30, 65); c.fillStyle = '#F6EFDF'; c.fill(); txt("DON'T BLAME ME!", 0, -6, 54, INK, { font: FONT.body, w: 900 }); c.restore();
  c.restore(); hud(t, 'dark', 'MEET THE BUBBLE', ''); head_(["I'M JUST", 'A *BUBBLE*'], t, t0, 'dark', 108, 400);
  X.stamp('NOT MY FAULT!', 780, 1480, { u: pr(t, t0 + 3.2, t0 + 3.6), color: 'coral', size: 66, rot: -7, mode: 'dark' });
}
function sReframe(t) { // l3
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .1); c.save(); zoom(1 + (t - t0) * .008, 540, 1100);
  const f = t < t0 + 3 ? .25 : .88; X.gauge(540, 1220, 360, lerp(.25, .9, sm(pr(t, t0 + 3.0, t0 + 4.6))) * (t < t0 + 3 ? 1 : 1) , 'dark', { u: pr(t, t0 + .2, t0 + 1.2), left: 'SLOW', right: 'FAST', value: t > t0 + 4.6 ? 'SPEED' : '' });
  flute(190, 1500, .55, t, { rate: .5 }); const u = pr(t, t0 + 4.8, t0 + 5.4); if (u > 0) { c.save(); c.globalAlpha = u; txt('SAME DRINK  =  SAME AMOUNT', 540, 1560, 38, PAL.cream, { font: FONT.body, w: 900, x: 0 }); c.restore() }
  c.restore(); hud(t, 'dark', 'THE TRUTH', ''); head_(t < t0 + 2.4 ? ['NOT *STRENGTH*'] : ['IT IS *SPEED*'], t, t < t0 + 2.4 ? t0 : t0 + 2.4, 'dark', 124, 400);
}
function sClue1(t) { // l4
  const t0 = T[3]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .22); c.save(); zoom(1 + (t - t0) * .006, 540, 1250);
  line(540, 1128, 570, 1150, 52, INK); line(540, 1128, 570, 1150, 34, '#F6B08A'); stomach(400, 1060, 1, '#F2A7B5'); X.leader(330, 1040, 160, 880, 'STOMACH: SLOW ROAD', 'cream', { u: pr(t, t0 + 3.4, t0 + 4.4), size: 28 });
  tube(pr(t, t0 + .5, t0 + 1.6)); const du = pr(t, t0 + 1.6, t0 + 4.8); for (let i = 0; i < 6; i++) { const u = (du * 1.2 - i * .12); if (u > 0 && u < 1) { const p = pathPt(u); circ(p[0], p[1], 17, PAL.amber, 5, INK) } }
  X.leader(560, 1450, 880, 1540, 'MAIN ENTRY TO BLOOD', 'cream', { u: pr(t, t0 + 2.0, t0 + 3.0), size: 28, side: 'left' });
  c.restore(); hud(t, 'cream', 'CLUE #1', 'NPR · LIVE SCIENCE'); head_(['WHERE IT *ENTERS*', 'YOUR BLOOD'], t, t0, 'cream', 100, 400);
}
function sClue2(t) { // l5
  const t0 = T[4]; X.board(W, H, 'dark', t); X.tint(W, H, 'lavender', .14); c.save(); zoom(1 + (t - t0) * .006, 540, 1150);
  stomach(450, 1050, 1.15, '#8A5C7A'); const open = sm(pr(t, t0 + 3.4, t0 + 4.6)) * 1.15; c.save(); c.translate(700, 1170); c.rotate(-open - .05); rr(-12, -10, 24, 120, 8, PAL.amber, 6); c.restore();
  const tt = t - t0; for (let i = 0; i < 9; i++) { const u = (tt * .45 + i * .11) % 1; circ(300 + (i % 4) * 85 + Math.sin(tt * 2 + i) * 12, 1150 - u * 160, 14 + (i % 3) * 5, 'rgba(255,255,255,.7)') }
  const lb = pr(t, t0 + 1.2, t0 + 2.2); X.leader(700, 1210, 850, 1330, 'THE DOOR', 'dark', { u: lb, size: 30, side: 'left' });
  txt('?', 700, 1080, 90, PAL.amber, { stroke: '#0F1322', sw: 12, a: pr(t, t0 + 2.4, t0 + 2.9) * (1 - pr(t, t0 + 3.4, t0 + 3.8)) });
  c.restore(); hud(t, 'dark', 'CLUE #2 · HYPOTHESIS', 'NPR · LIVE SCIENCE'); head_(['BUBBLES OPEN', 'THE *DOOR*?'], t, t0, 'dark', 108, 400);
  X.stamp('GENIUS!', 800, 1600, { u: pr(t, t0 + 5.2, t0 + 5.6), color: 'mint', size: 76, rot: -8, mode: 'dark' });
}
function sPush(t) { // l6
  const t0 = T[5]; X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .2); c.save(); zoom(1 + (t - t0) * .008, 540, 1150);
  const u = sm(pr(t, t0 + .3, t0 + 2.6)); const bx = lerp(150, 760, u); rr(60, 1235, 960, 36, 18, 'rgba(27,30,46,.2)');
  for (let i = 0; i < 8; i++) { const base = 330 + i * 78; const x = Math.max(base, bx + 120 + i * 78 * 0) + (base < bx + 120 ? 0 : 0); const px = base > bx + 130 ? base : lerp(base, Math.min(1000, bx + 130 + i * 40), 1); circ(Math.min(1000, Math.max(base, bx + 130 + i * 18 * u)), 1190 + Math.sin(t * 8 + i) * 6 * u, 24, PAL.amber, 6, INK) }
  bub(bx, 1170, 120, t < t0 + 2.8 ? 'proud' : 'happy', t, { wob: 1 }); const g = pr(t, t0 + 2.6, t0 + 3.4); if (g > 0) { c.save(); c.globalAlpha = g; txt('IN A HURRY!', 540, 1000, 64, PAL.coral, { stroke: '#FFFBF1', sw: 14 }); c.restore() }
  c.restore(); hud(t, 'cream', 'THE PUSH', ''); head_(['BUBBLES', '*SHOVE* IT IN'], t, t0, 'cream', 112, 400);
}
function sStudy(t) { // l7
  const t0 = T[6]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .12); c.save(); zoom(1 + (t - t0) * .006, 540, 1100);
  const base = 1500, a = sm(pr(t, t0 + 2.0, t0 + 4.2)), b = sm(pr(t, t0 + 4.6, t0 + 6.0));
  line(150, base, 930, base, 8, PAL.muteDark); const hB = 520 * a, hD = 330 * a; rr(260, base - hB, 230, hB, 14, PAL.coral, 8); rr(590, base - hD, 230, hD, 14, PAL.blueSoft, 8);
  txt('BUBBLY', 375, base + 50, 38, PAL.cream, { font: FONT.body, w: 900 }); txt('NO BUBBLES', 705, base + 50, 38, PAL.cream, { font: FONT.body, w: 900 });
  X.bubble('12', 880, 960, { u: pr(t, t0 + .3, t0 + .9), color: 'amber', size: 96 }); txt('PEOPLE', 880, 1060, 34, PAL.amber, { font: FONT.body, w: 900, a: pr(t, t0 + .6, t0 + 1.2) });
  txt('ILLUSTRATION · NOT MEASURED DATA', 540, 1620, 28, PAL.muteDark, { font: FONT.body, w: 800, a: pr(t, t0 + 2, t0 + 2.6) });
  c.restore(); hud(t, 'dark', 'THE STUDY', 'ALCOHOL & ALCOHOLISM 2003'); head_(['*HIGHER* WITH', 'BUBBLES'], t, t0, 'dark', 112, 400);
}
function sHonest(t) { // l8
  const t0 = T[7]; X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .18); c.save(); zoom(1 + (t - t0) * .006, 540, 1050);
  X.checkRows([{ text: 'Small study: 12 people', kind: 'warn' }], 80, 860, 920, t, t0 + 1.0, 'cream', { h: 130 });
  X.checkRows([{ text: 'Effect is short-lived', kind: 'warn' }], 80, 1030, 920, t, t0 + 2.8, 'cream', { h: 130 });
  X.checkRows([{ text: 'Then it evens out', kind: 'info' }], 80, 1200, 920, t, t0 + 4.2, 'cream', { h: 130 });
  c.restore(); hud(t, 'cream', 'HONEST NOTE', 'NPR · LIVE SCIENCE'); head_(['*SMALL* STUDY'], t, t0, 'cream', 120, 400);
}
function sEnd(t) { // l9
  const t0 = T[8]; nye(t); c.save(); zoom(1 + (t - t0) * .006, 540, 1150); const slow = pr(t, t0 + 3.0, t0 + 3.6);
  flute(540, 1180, 1.7, t, { rate: lerp(.6, .12, slow) }); const a = pr(t, t0 + 1.4, t0 + 2.2); if (a > 0 && slow < 1) { c.save(); c.globalAlpha = a * (1 - slow); line(250, 1330, lerp(250, 820, outCubic(a)), 1330, 14, PAL.amber); txt('FAST LANE', 540, 1420, 52, PAL.amber, { stroke: '#0F1322', sw: 12 }); c.restore() }
  c.restore(); hud(t, 'dark', '', ''); head_(t < t0 + 3.0 ? ['BUBBLES =', '*FAST LANE*'] : ['SIP *SLOWLY*'], t, t < t0 + 3.0 ? t0 : t0 + 3.0, 'dark', 118, 400);
}
const SC = [sHook, sBub, sReframe, sClue1, sClue2, sPush, sStudy, sHonest, sEnd];
const ST = [0, ...T.slice(1).map(v => v - .06)];
const CAPS = CAPJ.map(([s, e, t]) => ({ s, e, txt: t }));
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  c.save(); c.translate(Math.sin(t * 1.3) * 3, Math.sin(t * 1.9) * 3); zoom(1 + .01 * Math.sin(t * 1.7), 540, 1000); SC[i](t); c.restore();
  X.caption(CAPS, t, /^["']?([A-Z]{3,}(-[A-Z]+)?|[0-9][0-9,~]*)[!?.,:…"']*$/, W, 1700);
  c.restore();
}
