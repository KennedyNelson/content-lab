// 2026-12-06 FunWithKen (YouTube Short), Type 4 emotional + awe (real news): Voyager 1 reaches one light-day from Earth.
// Family C hand-drawn: styles-pack GLOW SKETCH (dotted light contours on near-black, one gold accent). Character-free.
// Sources (script.json): NASA/JPL release 2026-11-20 via ScienceDaily (light-day on Nov 18 2026, ~16.1 billion miles, 24 h each way,
// ~4 W lost per year, no data since Nov 14 but carrier signal, "silent ambassador to the stars"); NASA Golden Record pages (1977, sounds, 55 languages).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920, BG = '#07070c', PALE = 'rgba(220,230,255,.92)', DIM = 'rgba(220,230,255,.35)', GOLD = '#ffc85a', GOLDA = 'rgba(255,200,90,.95)';
let c, WORDS = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; buildCaptions() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const R = rng(1977), STARS = Array.from({ length: 260 }, () => [R() * 1600 - 260, R() * 2600 - 340, R() * 1.8 + .5, R()]);
// ---------- glow-sketch primitives ----------
function dotted(pts, k = 1, col = PALE, gap = 12, r = 2.6, guide = true) {
  if (k <= 0 || pts.length < 2) return; let total = 0; const Ls = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); Ls.push(d); total += d }
  const upto = total * clamp(k);
  if (guide) { c.save(); c.globalAlpha *= .28; c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); let acc = 0; c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { if (acc + Ls[i - 1] <= upto) { c.lineTo(pts[i][0], pts[i][1]); acc += Ls[i - 1] } else { const f = (upto - acc) / Ls[i - 1]; c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break } } c.stroke(); c.restore() }
  c.save(); c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 12; c.beginPath();
  let i = 0, a0 = 0; for (let s = 0; s <= upto; s += gap) { while (i < Ls.length && s > a0 + Ls[i]) { a0 += Ls[i]; i++ } if (i >= Ls.length) break; const f = (s - a0) / Ls[i];
    const x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f); c.moveTo(x + r, y); c.arc(x, y, r, 0, 7) }
  c.fill(); c.restore() }
const circ = (cx, cy, r, a0 = 0, a1 = Math.PI * 2, n = 90, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * ry] });
const seg = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]];
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
function glowDot(x, y, r, col = GOLD, a = 1) { c.save(); c.globalAlpha *= a; const g = c.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, col); g.addColorStop(.25, 'rgba(255,200,90,.35)'); g.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 5, 0, 7); c.fill(); c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function ring(x, y, u, rmax = 160, col = GOLD) { if (u <= 0 || u >= 1) return; c.save(); c.globalAlpha *= (1 - u) * .8; c.strokeStyle = col; c.lineWidth = 3; c.shadowColor = col; c.shadowBlur = 14; c.beginPath(); c.arc(x, y, rmax * oc(u), 0, 7); c.stroke(); c.restore() }
function txt(s, x, y, size, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0) return; c.save(); c.globalAlpha *= a; c.font = `${o.w || 300} ${size}px ${o.font || 'DejaVu Sans, Liberation Sans, sans-serif'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.spacing) c.letterSpacing = o.spacing + 'px'; c.fillStyle = o.col || PALE; c.shadowColor = o.col || PALE; c.shadowBlur = o.glow == null ? 10 : o.glow; c.translate(x, y + (1 - oc(clamp(a * 1.2))) * 18); c.fillText(s, 0, 0); c.restore() }
// kinetic type: words rise in one by one, gold words given in `gold`
function kinetic(words, x, y, size, t, t0, gap = .16, gold = []) { c.save(); c.font = `300 ${size}px DejaVu Sans, sans-serif`; const ws = words.map(w => c.measureText(w).width), sp = size * .32, tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); c.restore();
  let xx = x - tw / 2; words.forEach((w, i) => { const u = pr(t, t0 + i * gap, t0 + i * gap + .35); txt(w, xx + ws[i] / 2, y, size, { a: u, col: gold.includes(i) ? GOLD : PALE, w: gold.includes(i) ? 400 : 300 }); xx += ws[i] + sp }) }
function bg(t, px = 0, py = 0, dim = 1) {
  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  c.save(); for (const [x, y, r, p] of STARS) { const xx = x + px * (.3 + p * .7), yy = y + py * (.3 + p * .7); if (xx < -10 || xx > W + 10 || yy < -10 || yy > H + 10) continue;
    c.globalAlpha = dim * (.25 + .55 * p) * (.75 + .25 * Math.sin(t * (1 + p * 2) + x)); c.fillStyle = '#dfe8ff'; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill() } c.restore();
}
function vignette() { const g = c.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .45, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.7)'); c.fillStyle = g; c.fillRect(0, 0, W, H) }
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
// ---------- subjects ----------
function earth(x, y, r, k = 1, t = 0) {
  dotted(circ(x, y, r, -Math.PI / 2, Math.PI * 1.5, 120), k, 'rgba(150,200,255,.95)', 11, 2.6);
  // continents hint: a few interior arcs
  dotted(circ(x - r * .2, y - r * .1, r * .45, -2.4, -.6, 30, r * .3), k * 1.2 - .2, 'rgba(150,200,255,.55)', 13, 2);
  dotted(circ(x + r * .25, y + r * .3, r * .35, .3, 2.6, 26, r * .22), k * 1.2 - .2, 'rgba(150,200,255,.55)', 13, 2);
  dotted(circ(x, y, r * 1.0, -1.3, 1.3, 40, r * .35).map(([a, b]) => [a, b]), 0, PALE);
}
function probe(x, y, s, k = 1, gold = 1, a = 1, rot = 0) {
  // Voyager: big high-gain dish, bus, magnetometer boom, RTG boom with 3 cylinders, science boom
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const g = gold ? GOLDA : PALE;
  dotted(circ(0, -40, 120, Math.PI * .02, Math.PI * .98, 60, 46).map(([px, py]) => [px, -40 - (py + 40)]), k, g, 12, 3);   // dish rim (bowl)
  dotted(seg(-118, -40, 118, -40), k, g, 12, 3);
  dotted([[0, -40], [0, -118]], k, g, 12, 2.6); dotted(circ(0, -124, 7, 0, 7, 12), k, g, 6, 2.4);                                // feed
  dotted(rect(-52, -30, 104, 52), k, PALE, 12, 2.6);                                                                                  // bus
  dotted([[52, -6], [330, 40]], k, PALE, 14, 2.2);                                                                                    // magnetometer boom
  dotted([[-52, 4], [-170, 58]], k, PALE, 12, 2.4); [0, 1, 2].forEach(i => dotted(rect(-190 - i * 40, 46 + i * 18, 34, 22), k, PALE, 10, 2.2)); // RTGs
  dotted([[30, 22], [70, 120], [150, 130]], k, PALE, 12, 2.4); dotted(rect(150, 112, 46, 34), k, PALE, 10, 2.2);                   // science boom + platform
  c.restore();
}
function dish(x, y, s, k = 1) { // Deep Space Network antenna on the ground
  c.save(); c.translate(x, y); c.scale(s, s);
  dotted(circ(0, -150, 150, Math.PI * .85, Math.PI * 2.15, 60, 70), k, PALE, 12, 2.8);
  dotted([[-60, -70], [0, -150], [60, -70]], k, PALE, 12, 2.4); dotted([[0, -150], [0, -230]], k, PALE, 12, 2.4);
  dotted([[-40, -70], [-80, 60]], k, PALE, 12, 2.6); dotted([[40, -70], [80, 60]], k, PALE, 12, 2.6); dotted([[-120, 60], [120, 60]], k, PALE, 12, 2.6);
  c.restore();
}
// ---------- scenes (one per line) ----------
function s1(t) { // hook: a message leaves Earth; reply in 48 h
  const z = 1 + .035 * t; bg(t, -t * 6, t * 4); c.save(); cam(540, 960, z);
  const k = .55 + .45 * pr(t, 0, 1.0); earth(250, 1250, 120, k, t);
  const path = [[330, 1170], [520, 900], [720, 640], [880, 430]]; dotted(path, pr(t, .2, 2.4), DIM, 18, 2);
  probe(880, 410, .32, .4 + .6 * pr(t, 0, 1.6), 1, 1, -.3);
  const u = sm(pr(t, .2, 3.6)); const px = lerp(330, 880, u), py = lerp(1170, 430, u); if (t < 4.3) glowDot(px, py, 8); ring(330, 1170, pr(t, 0, 1.1), 140);
  ring(880, 410, pr(t, 3.5, 4.4), 120);
  c.restore();
  txt('SEND: "hello"', 540, 300, 72, { a: (t < .01 ? 1 : pr(t, 0, .3)) * (1 - pr(t, 2.9, 3.2)), spacing: 4 });
  txt('REPLY:', 540, 300, 64, { a: pr(t, 3.1, 3.4), spacing: 4 }); kinetic(['the', 'day', 'after', 'tomorrow'], 540, 400, 76, t, 3.35, .18, [3]);
  vignette();
}
function s2(t0, t) { // Nov 18: first machine one light-day from home
  const lt = t - t0; bg(t, -lt * 10, 0); c.save(); cam(540, 900, 1.02 + .03 * lt);
  probe(540, 900, 1.15, pr(lt, 0, 2.6), pr(lt, 2.8, 3.4), 1, -.08 + .02 * Math.sin(lt * .6));
  ring(540, 860, pr(lt, 3.1, 4.4), 420); c.restore();
  txt('NOV 18, 2026', 540, 330, 54, { a: pr(lt, .2, .6), spacing: 8, col: DIM });
  kinetic(['ONE', 'LIGHT-DAY'], 540, 1360, 96, t, t0 + 3.0, .25, [1]); txt('from home', 540, 1460, 50, { a: pr(lt, 3.6, 4.0), col: DIM });
  vignette();
}
function s3(t0, t) { // 16 billion miles; light needs 24 h
  const lt = t - t0; bg(t, -lt * 12, 0);
  earth(170, 980, 70, pr(lt, 0, .8)); probe(930, 960, .3, pr(lt, .1, 1), 1, 1, -.2);
  dotted([[250, 980], [880, 980]], pr(lt, .2, 1.2), DIM, 16, 2);
  const u = sm(pr(lt, 1.6, 3.8)); if (lt > 1.5) glowDot(lerp(250, 880, u), 980, 6, '#fff6dc');
  // ruler ticks
  for (let i = 0; i <= 6; i++) { const x = 250 + i * 105; dotted([[x, 1010], [x, 1040]], pr(lt, .4 + i * .08, .6 + i * .08), DIM, 8, 2, false) }
  c.save(); c.globalAlpha = pr(lt, .05, .4); c.font = '400 150px DejaVu Sans, sans-serif'; c.textAlign = 'center'; c.fillStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 18;
  c.fillText(String(Math.round(16 * oc(pr(lt, .05, 1.1)))), 540, 560); c.restore();
  txt('BILLION MILES', 540, 680, 60, { a: pr(lt, .4, .8), spacing: 6 });
  const h = Math.round(24 * sm(pr(lt, 1.6, 3.8))); txt(`light travel time: ${h} h`, 540, 1180, 50, { a: pr(lt, 1.5, 1.9), col: h >= 24 ? GOLD : PALE });
  txt('~16.1 billion mi · NASA/JPL', 540, 1290, 30, { a: pr(lt, 1, 1.4) * .7, col: DIM });
  vignette();
}
function record(x, y, r, k, t, spin = 0) {
  c.save(); c.translate(x, y); c.rotate(spin);
  for (let i = 0; i < 7; i++) dotted(circ(0, 0, r - i * r * .1, 0, Math.PI * 2, 80), k * 1.4 - i * .06, i ? 'rgba(255,200,90,.6)' : GOLDA, 12 - i * .4, i ? 2 : 3);
  dotted(circ(0, 0, r * .26, 0, Math.PI * 2, 40), k, GOLDA, 9, 2.4); glowDot(0, 0, 5, GOLD, k);
  c.restore();
}
function s4(t0, t) { // since 1977, golden record of us
  const lt = t - t0; bg(t, 0, -lt * 8);
  txt('1977', 540, 340, 120, { a: pr(lt, .1, .5) , col: PALE, w: 200, spacing: 10 });
  probe(540, 700, .45, pr(lt, .2, 1.4), 0, 1 - pr(lt, 2.0, 2.6), -.05);
  const k = pr(lt, 2.0, 3.4); c.save(); c.translate(540, 980); c.scale(lerp(.6, 1, oc(k)), lerp(.6, 1, oc(k))); record(0, 0, 300, k, t, lt * .25); c.restore();
  txt('THE GOLDEN RECORD', 540, 1380, 48, { a: pr(lt, 2.6, 3.0), col: GOLD, spacing: 6 });
  vignette();
}
function s5(t0, t) { // rain, heartbeat, laughter, hello in 55 languages
  const lt = t - t0, P = L[4].ph.map(p => p - t0); bg(t, 0, -lt * 6, .8);
  c.save(); c.globalAlpha = .35; record(540, 980, 300, 1, t, lt * .25 + 1); c.restore();
  // rain (left), heartbeat (center), smile (right)
  const a1 = pr(lt, 0, .5), a2 = pr(lt, P[1] || 1, (P[1] || 1) + .5), a3 = pr(lt, P[2] || 2, (P[2] || 2) + .5);
  for (let i = 0; i < 5; i++) { const x = 170 + i * 34, y = 600 + ((lt * 120 + i * 47) % 160); dotted([[x, y], [x - 8, y + 36]], a1, 'rgba(150,200,255,.9)', 9, 2.2, false) }
  txt('rain', 230, 820, 40, { a: a1, col: DIM });
  const ecg = [[420, 700], [470, 700], [495, 650], [520, 760], [545, 600], [570, 720], [600, 700], [660, 700]]; dotted(ecg, a2 * 1.2, GOLDA, 9, 2.6); txt('heartbeat', 540, 820, 40, { a: a2, col: DIM });
  dotted(circ(860, 690, 70, 0, Math.PI * 2, 50), a3, PALE, 11, 2.4); dotted(circ(860, 700, 40, .3, Math.PI - .3, 20), a3, PALE, 9, 2.4); glowDot(836, 670, 3, PALE, a3); glowDot(884, 670, 3, PALE, a3); txt('laughter', 860, 820, 40, { a: a3, col: DIM });
  const ph = P[3] || 3; const HELLOS = [['Hello', 540, 1200, 74], ['Namaste', 300, 1110, 46], ['Hola', 800, 1110, 46], ['Bonjour', 260, 1300, 44], ['Salaam', 820, 1300, 44], ['Ciao', 420, 1400, 40], ['Konnichiwa', 680, 1410, 40]];
  HELLOS.forEach(([w, x, y, s], i) => txt(w, x, y, s, { a: pr(lt, ph + i * .12, ph + i * .12 + .35), col: i ? PALE : GOLD, w: i ? 300 : 400 }));
  txt('55 languages', 540, 1500, 46, { a: pr(lt, ph + 1, ph + 1.4), col: GOLD, spacing: 3 });
  vignette();
}
function s6(t0, t) { // power drops ~4 W a year
  const lt = t - t0; bg(t, -lt * 5, 0, .8);
  probe(540, 520, .5, 1, 0, 1, -.05);
  const bx = 300, by = 820, bw = 480, bh = 220; dotted(rect(bx, by, bw, bh), pr(lt, 0, .9), PALE, 12, 2.6); dotted(rect(bx + bw, by + 70, 26, 80), pr(lt, .6, .9), PALE, 8, 2.4);
  const lvl = lerp(.62, .24, sm(pr(lt, 1.1, 3.6))); const cols = 12, fill = Math.round(cols * lvl);
  for (let i = 0; i < cols; i++) { const on = i < fill; for (let j = 0; j < 5; j++) { c.save(); c.globalAlpha = pr(lt, .4, .9) * (on ? .95 : .12); c.fillStyle = on ? (lvl < .35 ? '#ff8a6a' : GOLD) : PALE; c.shadowColor = c.fillStyle; c.shadowBlur = on ? 10 : 0; c.beginPath(); c.arc(bx + 30 + i * 38, by + 34 + j * 38, 6, 0, 7); c.fill(); c.restore() } }
  kinetic(['−4', 'watts'], 540, 1200, 92, t, t0 + (L[5].ph[2] || t0 + 1.8) - t0 + 0 * 1, .2, [0]);
  txt('every year', 540, 1300, 48, { a: pr(t, (L[5].ph[3] || t0 + 2.6), (L[5].ph[3] || t0 + 2.6) + .4), col: DIM });
  vignette();
}
function s7(t0, t) { // since Nov 14: faint tone, no data
  const lt = t - t0; bg(t, 0, 0, .55);
  probe(820, 420, .22, 1, 0, .5, -.3);
  const x0 = 140, x1 = 940, y0 = 980; dotted(rect(x0 - 20, y0 - 220, x1 - x0 + 40, 440), pr(lt, 0, .8), DIM, 14, 2);
  const amp = 22 + 6 * Math.sin(lt * 2); const pts = Array.from({ length: 81 }, (_, i) => [lerp(x0, x1, i / 80), y0 + Math.sin(i * .5 - lt * 6) * amp * (.6 + .4 * Math.sin(i * .07))]);
  dotted(pts, pr(lt, .3, 1.3), 'rgba(150,200,255,.8)', 9, 2.2, false);
  txt('SINCE NOV 14', 540, 680, 46, { a: pr(lt, .1, .5), col: DIM, spacing: 4 });
  txt('carrier tone only', 540, 1280, 44, { a: pr(lt, .9, 1.3), col: PALE });
  txt('DATA:  —', 540, 1380, 64, { a: pr(t, L[6].ph[2] || t0 + 2.6, (L[6].ph[2] || t0 + 2.6) + .4), col: '#ff8a6a', w: 400, spacing: 6 });
  vignette();
}
function s8(t0, t) { // engineers keep calling, every week
  const lt = t - t0; bg(t, 0, lt * 6, .9); c.save(); cam(540, 1000, 1 + .03 * lt);
  dotted([[60, 1380], [1020, 1380]], pr(lt, 0, .6), DIM, 16, 2); dish(540, 1320, 1.2, pr(lt, 0, 1.2));
  const shout = L[7].ph[1] || t0 + 1.4; for (let i = 0; i < 4; i++) { const u = pr(t, shout + i * .45, shout + i * .45 + 1.4); ring(540, 1140, u, 520) }
  glowDot(540, 300, 5, GOLD, pr(lt, .3, .9)); c.restore();
  kinetic(['every', 'single', 'week'], 540, 360, 74, t, shout + .5, .22, [2]);
  vignette();
}
function s9(t0, t) { // one day it goes quiet; silent ambassador to the stars
  const lt = t - t0, D = E[8] - t0; bg(t, -lt * 14, -lt * 4, 1);
  const k = 1 - .6 * pr(lt, 1, 2.6); const s = lerp(.7, .28, sm(pr(lt, 0, D))), x = lerp(540, 760, sm(pr(lt, 0, D))), y = lerp(900, 640, sm(pr(lt, 0, D)));
  c.save(); c.globalAlpha = lerp(1, .55, pr(lt, 1, 2.6)); probe(x, y, s, 1, 0, 1, -.1 - lt * .02); c.restore();
  const st = L[8].ph; glowDot(x, y - 60 * s, 5, GOLD, pr(t, st[st.length - 2] || t0 + 4.5, (st[st.length - 2] || t0 + 4.5) + .8));
  txt('silent ambassador', 540, 1260, 60, { a: pr(lt, 2.6, 3.1), col: PALE });
  txt('to the stars', 540, 1350, 60, { a: pr(t, st[st.length - 2] || t0 + 4.5, (st[st.length - 2] || t0 + 4.5) + .5), col: GOLD, w: 400 });
  vignette();
}
function s10(t0, t) { // look up tonight: it's still out there, carrying all of us
  const lt = t - t0, tilt = sm(pr(lt, 0, 2.2)); bg(t, 0, tilt * 220, 1);
  c.save(); c.translate(0, tilt * 700);
  // horizon hill + a tiny person looking up
  const hill = Array.from({ length: 41 }, (_, i) => [i * 27, 1500 - Math.sin(i / 40 * Math.PI) * 90]); dotted(hill, 1, DIM, 14, 2.2);
  const px = 560, py = 1418; dotted(circ(px, py - 70, 14, 0, Math.PI * 2, 16), 1, PALE, 6, 2.2); dotted([[px, py - 56], [px, py - 10]], 1, PALE, 7, 2.2);
  dotted([[px, py - 10], [px - 14, py + 22]], 1, PALE, 7, 2.2); dotted([[px, py - 10], [px + 14, py + 22]], 1, PALE, 7, 2.2); dotted([[px, py - 46], [px + 26, py - 80]], 1, PALE, 7, 2.2); dotted([[px, py - 46], [px - 22, py - 30]], 1, PALE, 7, 2.2);
  c.restore();
  const yes = L[9].ph[2] || t0 + 2.2; const gx = 700, gy = 420 + tilt * 60; glowDot(gx, gy, 7 + 2 * Math.sin(lt * 3), GOLD, pr(t, t0 + .1, t0 + .8)); ring(gx, gy, pr(t, yes, yes + 1.2), 140);
  txt('VOYAGER 1', gx, gy + 80, 46, { a: pr(t, yes, yes + .4), col: GOLD, spacing: 6 });
  txt('still flying', 540, 1060, 58, { a: pr(t, yes + .4, yes + .9), col: PALE }); txt('16+ billion miles from home', 540, 1150, 40, { a: pr(t, yes + .7, yes + 1.2), col: DIM });
  vignette();
}
// ---------- captions (word timing from asm.py, grouped 1-3 words, box-free explain.js caption) ----------
let G = [];
const KEYS = [/^TOMORROW/i, /^light-day/i, /^(BILLION|24)/i, /^GOLDEN/i, /^55/, /^DROPS/i, /^Nothing/i, /^(CALLING|WEEK)/i, /^STARS/i, /^YES/i];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 4 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((L[G[i].line].end || G[i].e) + .25, nx ? nx.s : DUR) }
}
const SCENES = [(t) => s1(t), s2, s3, s4, s5, s6, s7, s8, s9, s10];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < 10; k++) if (t >= T[k] - .14) i = k;
  const t0 = i ? T[i] - .14 : 0;
  c.save(); i ? SCENES[i](t0, t) : s1(t); c.restore();
  const fade = i ? pr(t, t0, t0 + .22) : 1; if (fade < 1) { c.fillStyle = `rgba(7,7,12,${1 - fade})`; c.fillRect(0, 0, W, H) }
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1640, 'n');
  // thin progress line (calm)
  c.fillStyle = 'rgba(220,230,255,.18)'; c.fillRect(0, 0, W * t / DUR, 5);
  c.restore();
}
export const cues = [];
