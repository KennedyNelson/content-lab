// 2026-12-29 FunWithKen (YouTube Short), Type 1 funny knowledge (lane A wow fact, history/geography; anniversary: 15 years ago tonight): "Samoa deleted Friday"
// Family E data & maps: a NEW "night Pacific chart" look (deep navy ocean, faint lat/long grid, slow swell lines, sand-and-jungle islands with ripple rings,
// glowing amber International Date Line, draw-on routes, clocks). Own character: FRIDAY, a personified tear-off calendar page (red header, big 30, face, stick arms),
// plus MONDAY (smug, July 1892) and THU/SAT pages. Sepia 1892 chart for the flashback. NOT the stickman engine or looks.js.
// Sources (episodes/2026-12-29-samoa/script.json): Wikipedia "Time in Samoa"; RNZ 30 Dec 2011; EarthSky; R. H. van Gent (Utrecht) IDL history page; LiveScience.
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920; let c, WORDS = [], G = [], LAY = {}; const SC = [];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = (u) => { u = clamp(u); return 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) };
const hsh = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .3 + .7 * Math.abs(Math.sin((t - w.s) * 13 + .7)) : 0 };
const NAVY = '#0b1c3d', NAVY2 = '#12325f', SEA = '#1b4a80', INK = '#0a1226', CREAM = '#f6efdf', AMB = '#F5B63A', CORAL = '#ff6b5e', MINT = '#4cd6a0', SAND = '#f1d49a', JUNGLE = '#2f9e6a', JUNGLE2 = '#23805a', SKY = '#9cc4f5', RED = '#e2483d', SEPIA = '#e9d6ad', BROWN = '#6b4a26';
function layer(w, h, fn) { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); fn(g, w, h); return k }
const el = (x, y, rx, ry, col, rot = 0, g = c) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); g.fill() };
const ln = (pts, w, col, g = c) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p)) : g.moveTo(...p)); g.stroke() };
const rr = (x, y, w, h, r, col, g = c) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() };
function txt(s, x, y, o = {}) { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 40}px ${o.font || 'Inter'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.st) { c.lineJoin = 'round'; c.lineWidth = o.st; c.strokeStyle = o.stc || INK; c.strokeText(s, x, y) } c.fillStyle = o.col || CREAM; c.fillText(s, x, y); c.restore() }
function title(s, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; const out = o.t1 ? 1 - pr(t, o.t1, o.t1 + .15) : 1; if (out <= 0) return; c.save(); c.translate(o.x || W / 2, y + (1 - oc(u)) * 30); c.globalAlpha = clamp(u * 3) * out; const z = lerp(1.15, 1, ob(u)); c.scale(z, z); const sz = o.size || 130; c.font = `${sz}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(s).width, f = w > 960 ? 960 / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = sz * .13; c.strokeStyle = 'rgba(8,14,32,.92)'; c.strokeText(s, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(s, 0, 0); c.restore() }
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .45) => { const v = c.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .5, H * .8); v.addColorStop(0, 'rgba(4,8,20,0)'); v.addColorStop(1, `rgba(4,8,20,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const srcL = (s, a) => txt(s, W - 60, 110, { size: 24, w: 700, font: '"DejaVu Sans Mono"', align: 'right', col: 'rgba(246,239,223,.6)', a });
const tagL = (s, a) => { if (a <= 0) return; txt(s, 64, 160, { size: 30, w: 900, align: 'left', col: SKY, a }); c.save(); c.globalAlpha = clamp(a); c.font = '900 30px Inter'; c.fillStyle = SKY; c.fillRect(64, 184, c.measureText(s).width * clamp(a * 1.4), 5); c.restore() };
// ---------- the chart ----------
function setOcean(g, w, h, sep) { const gr = g.createLinearGradient(0, 0, 0, h); if (sep) { gr.addColorStop(0, '#e6d3a8'); gr.addColorStop(1, '#e6d3a8') } else { gr.addColorStop(0, '#10295a'); gr.addColorStop(1, '#10295a') } g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = sep ? 'rgba(107,74,38,.22)' : 'rgba(156,196,245,.09)'; g.lineWidth = 2; for (let x = -40; x < w + 40; x += 135) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 40, h); g.stroke() } for (let y = 60; y < h; y += 135) { g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(w / 2, y - 30, w, y); g.stroke() }
  g.globalAlpha = sep ? .1 : .06; for (let i = 0; i < 1800; i++) { g.fillStyle = hsh(i) > .5 ? (sep ? '#6b4a26' : '#9cc4f5') : '#fff'; g.fillRect(hsh(i * 3) * w, hsh(i * 7) * h, 2, 2) } g.globalAlpha = 1 }
function swell(t, sep) { c.save(); c.strokeStyle = sep ? 'rgba(107,74,38,.18)' : 'rgba(156,196,245,.13)'; c.lineWidth = 3; for (let k = 0; k < 9; k++) { const y = 260 + k * 190, ph = t * .5 + k; c.beginPath(); for (let x = -W; x <= 2 * W; x += 30) { const yy = y + Math.sin(x * .012 + ph) * 10; x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy) } c.stroke() } c.restore() }
function ocean(t, sep) { const im = sep ? LAY.sep : LAY.ocean; for (const dy of [-H, 0, H]) for (const dx of [-W, 0, W]) c.drawImage(im, dx, dy); swell(t, sep) }
// island: sand ring + jungle + ripple rings (slow)
function island(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const sep = o.sep;
  for (let k = 0; k < 3; k++) { const q = ((t * .35 + k / 3) % 1); c.strokeStyle = `rgba(${sep ? '107,74,38' : '156,196,245'},${.35 * (1 - q)})`; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 120 + 110 * q, 70 + 70 * q, -.2, 0, 7); c.stroke() }
  const pts = o.shape || [[-110, 0], [-70, -50], [10, -62], [90, -40], [118, 6], [70, 48], [-20, 56], [-90, 36]];
  const blob = (sc, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([a, b], i) => { const p = [a * sc, b * sc], n = pts[(i + 1) % pts.length], m = [(a + n[0]) / 2 * sc, (b + n[1]) / 2 * sc]; i ? c.quadraticCurveTo(p[0], p[1], m[0], m[1]) : c.moveTo(m[0], m[1]) }); const p0 = pts[0], n0 = pts[1]; c.quadraticCurveTo(p0[0] * sc, p0[1] * sc, (p0[0] + n0[0]) / 2 * sc, (p0[1] + n0[1]) / 2 * sc); c.fill() };
  blob(1.12, sep ? '#cdb27a' : 'rgba(246,239,223,.22)'); blob(1, sep ? '#d9bd84' : SAND); blob(.78, sep ? '#8a7a45' : JUNGLE); blob(.45, sep ? '#6f6236' : JUNGLE2);
  if (o.palms) for (const [a, b] of [[-40, -20], [30, -10], [5, 20]]) { ln([[a, b], [a + 6, b - 34]], 6, sep ? BROWN : '#7a5532'); for (let k = 0; k < 4; k++) { const q = k * 1.57 + .4 + Math.sin(t * 1.5 + a) * .06; ln([[a + 6, b - 34], [a + 6 + Math.cos(q) * 26, b - 34 + Math.sin(q) * 12 - 4]], 6, sep ? '#5a5a2a' : '#4fd68f') } }
  c.restore(); if (o.name) txt(o.name, x + (o.nx || 0), y + (o.ny || 95 * s), { size: o.ns || 40, w: 900, col: sep ? BROWN : CREAM, st: sep ? 0 : 8, stc: 'rgba(8,14,32,.85)', a: o.na == null ? 1 : o.na }) }
// glowing International Date Line (polyline), drawn on by f
function dateLine(pts, f = 1, a = 1, o = {}) { if (f <= 0 || a <= 0) return; let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d } let left = tot * clamp(f); const out = [pts[0]];
  for (let i = 1; i < pts.length && left > 0; i++) { const u = Math.min(1, left / seg[i - 1]); out.push([lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]); left -= seg[i - 1] }
  c.save(); c.globalAlpha = a * .35; ln(out, 26, o.col || AMB); c.globalAlpha = a; c.setLineDash([26, 18]); c.lineDashOffset = -(o.t || 0) * 30; ln(out, 8, o.col || AMB); c.restore() }
// clock face
function clock(x, y, r, h, m, o = {}) { c.save(); c.translate(x, y); c.globalAlpha = o.a == null ? 1 : clamp(o.a); const z = o.z == null ? 1 : o.z; c.scale(z, z); el(0, 6, r, r, 'rgba(0,0,0,.25)'); el(0, 0, r, r, o.fill || CREAM); c.lineWidth = 8; c.strokeStyle = o.ring || INK; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  for (let k = 0; k < 12; k++) { const q = k / 12 * Math.PI * 2; ln([[Math.sin(q) * r * .78, -Math.cos(q) * r * .78], [Math.sin(q) * r * .88, -Math.cos(q) * r * .88]], 5, INK) }
  const hq = (h % 12 + m / 60) / 12 * Math.PI * 2, mq = m / 60 * Math.PI * 2; ln([[0, 0], [Math.sin(hq) * r * .5, -Math.cos(hq) * r * .5]], 10, INK); ln([[0, 0], [Math.sin(mq) * r * .74, -Math.cos(mq) * r * .74]], 7, INK); el(0, 0, 9, 9, CORAL); c.restore() }
// ---------- calendar page character ----------
// mood: plain|panic|shock|angry|sob|smug|happy|sleep ; arms: none|up|hips|point|wipe
function page(x, y, s, day, num, col, t, o = {}) { const a = o.a == null ? 1 : clamp(o.a); if (a <= 0 || s <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.globalAlpha = a; const m = o.mood || 'plain', b = o.bob == null ? Math.sin(t * 3 + x) * 4 : o.bob; c.translate(0, b);
  const wv = Math.sin(t * 10) * 12, arm = o.arms || 'none', sk = o.sep ? BROWN : INK;
  const limb = (pts) => ln(pts, 12, sk);
  if (arm === 'up') { limb([[-150, 40], [-230, -60 + wv], [-250, -150 + wv]]); limb([[150, 40], [230, -60 - wv], [250, -150 - wv]]) }
  else if (arm === 'hips') { limb([[-150, 60], [-220, 120], [-150, 170]]); limb([[150, 60], [220, 120], [150, 170]]) }
  else if (arm === 'point') { limb([[-150, 60], [-220, 140], [-200, 220]]); limb([[150, 30], [250, -20], [330, -70 + wv * .3]]) }
  else if (arm === 'wipe') { limb([[-150, 60], [-210, 40], [-70, -10 + wv * .4]]); limb([[150, 60], [220, 140], [200, 220]]) }
  else if (arm === 'down') { limb([[-150, 60], [-210, 160], [-190, 250]]); limb([[150, 60], [210, 160], [190, 250]]) }
  if (!o.noLegs) { limb([[-60, 200], [-70, 300]]); limb([[60, 200], [70, 300]]); ln([[-70, 300], [-100, 304]], 12, sk); ln([[70, 300], [100, 304]], 12, sk) }
  // the page
  rr(-150 + 8, -200 + 12, 300, 400, 26, 'rgba(0,0,0,.28)'); rr(-150, -200, 300, 400, 26, o.sep ? '#f4e6c4' : '#fffdf6'); c.save(); c.beginPath(); c.roundRect(-150, -200, 300, 400, 26); c.clip(); c.fillStyle = col; c.fillRect(-150, -200, 300, 104); c.restore();
  for (let k = 0; k < 5; k++) el(-100 + k * 50, -200, 9, 9, o.sep ? '#cdb27a' : '#c9cfdb');
  c.font = '60px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fffdf6'; c.fillText(day, 0, -146);
  c.font = '150px Anton'; c.fillStyle = o.numCol || (o.sep ? BROWN : INK); c.fillText(num, 0, 10);
  // face (lower part of the page)
  const ey = 120, lk = o.look || [0, 0], bl = Math.abs(Math.sin(t * .9 + x)) > .985;
  [-1, 1].forEach(d => { const ex = d * 50; const big = m === 'panic' || m === 'shock' ? 1.3 : 1;
    if (m === 'happy' || m === 'sleep' || m === 'smug') { ln([[ex - 18, ey + 2], [ex, ey + (m === 'sleep' ? 10 : -12), ex + 18, ey + 2]], 7, sk) }
    else if (bl) ln([[ex - 18, ey], [ex + 18, ey]], 7, sk);
    else { el(ex, ey, 20 * big, 22 * big, '#fff'); c.lineWidth = 5; c.strokeStyle = sk; c.beginPath(); c.ellipse(ex, ey, 20 * big, 22 * big, 0, 0, 7); c.stroke(); el(ex + lk[0] * 7, ey + lk[1] * 8, 9 * big, 10 * big, sk) }
    // brows
    const by = ey - 36, bq = m === 'angry' ? .45 : m === 'sob' || m === 'panic' ? -.4 : m === 'smug' ? .15 : m === 'shock' ? -.1 : 0; c.save(); c.translate(ex, by - (m === 'shock' || m === 'panic' ? 10 : 0)); c.rotate(d * bq); ln([[-20, 0], [20, 0]], 7, sk); c.restore() });
  // mouth
  const mo = o.mouth || 0, my = ey + 50;
  if (m === 'panic' || m === 'shock' || m === 'angry') { el(0, my, 24 + 6 * mo, 12 + 20 * mo + (m === 'shock' ? 10 : 0), sk); el(0, my + 8 + 10 * mo, 12, 5 + 5 * mo, CORAL) }
  else if (m === 'sob') { ln([[-26, my + 10], [0, my - 8 - 8 * mo, 26, my + 10]], 7, sk); const tq = (t * 1.4) % 1; el(-50, ey + 30 + 60 * tq, 7, 11, SKY); el(50, ey + 30 + 60 * ((tq + .5) % 1), 7, 11, SKY) }
  else if (m === 'smug') ln([[-26, my - 4], [10, my + 6, 30, my - 12]], 7, sk);
  else if (m === 'happy') { el(0, my - 4, 26, 6 + 14 * Math.max(.4, mo), sk) }
  else ln([[-20, my], [0, my + 4 + 8 * mo, 20, my]], 7, sk);
  if (m === 'angry') { c.globalAlpha = a * (.5 + .3 * Math.sin(t * 12)); el(-80, ey + 30, 22, 12, 'rgba(255,107,94,.6)'); el(80, ey + 30, 22, 12, 'rgba(255,107,94,.6)') }
  c.restore() }
// ---------- fixed geography (stylised, not to scale) ----------
const SAM = [640, 860], AMS = [950, 935], NZ = [470, 1420], SYD = [175, 1330];
const LINE_OLD = [[560, 180], [560, 640], [540, 760], [560, 1000], [600, 1260], [600, 1700]];
const lineNow = (u) => [[560, 180], [560, 640], [lerp(540, 830, u), 760], [lerp(560, 840, u), 1010], [600, 1260], [600, 1700]];
function aus(g) { g.fillStyle = SAND; g.beginPath(); g.moveTo(-60, 1080); g.quadraticCurveTo(120, 1020, 200, 1120); g.quadraticCurveTo(270, 1240, 230, 1400); g.quadraticCurveTo(180, 1520, 60, 1560); g.lineTo(-60, 1580); g.fill(); g.fillStyle = '#c99a4e'; g.beginPath(); g.ellipse(40, 1300, 120, 170, .2, 0, 7); g.fill() }
function nzl(g) { g.fillStyle = JUNGLE; g.beginPath(); g.ellipse(470, 1390, 30, 80, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(420, 1520, 32, 90, .6, 0, 7); g.fill() }
function chart(t, o = {}) { ocean(t, o.sep); if (o.lands) { c.save(); c.globalAlpha = o.lands; aus(c); nzl(c); c.restore() }
  const ss = o.ss || .55; if (!o.sep && o.others !== 0) { island(300, 990, .22, t, { name: 'FIJI', ny: 50, ns: 26, na: .55 }); island(470, 1150, .18, t, { name: 'TONGA', ny: 46, ns: 26, na: .55 }) } if (!o.sep) compass(930, 330, 0);
  if (!o.noSam) { island(SAM[0] - 95 * ss / .55, SAM[1] - 18 * ss / .55, ss * .9, t, { palms: 1, sep: o.sep, shape: [[-110, -10], [-60, -60], [40, -60], [110, -20], [100, 30], [20, 55], [-80, 40]] }); island(SAM[0] + 70 * ss / .55, SAM[1] + 22 * ss / .55, ss * .72, t, { palms: 1, sep: o.sep, shape: [[-120, 0], [-60, -36], [40, -40], [120, -6], [80, 30], [-30, 36], [-100, 24]] });
    if (!o.noName) txt('SAMOA', SAM[0] - 50, SAM[1] + 105 * ss / .55, { size: 44, w: 900, col: o.sep ? BROWN : CREAM, st: o.sep ? 0 : 8, stc: 'rgba(8,14,32,.85)', a: o.na == null ? 1 : o.na }) } if (o.ams) island(AMS[0], AMS[1], .42, t, { shape: [[-100, 0], [-30, -40], [80, -20], [100, 10], [20, 40], [-70, 30]], name: 'AMERICAN SAMOA', ny: 70, ns: 32, na: o.ams }) }
// fireworks (soft, slow)
function compass(x, y, sep) { c.save(); c.translate(x, y); c.globalAlpha = .5; const col = sep ? BROWN : SKY; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.stroke(); c.fillStyle = col; for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, -95); c.lineTo(14, 0); c.lineTo(-14, 0); c.fill() } c.restore(); txt('N', x, y - 120, { size: 28, w: 900, col, a: .6 }) }
function fw(x, y, t, t0, col, s = 1) { const u = pr(t, t0, t0 + 1.6); if (u <= 0 || u >= 1) return; c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 22; k++) { const q = k / 22 * Math.PI * 2, r = 230 * s * oc(u); c.globalAlpha = (1 - u) * .9; el(x + Math.cos(q) * r, y + Math.sin(q) * r + 40 * u * u, 10 * s, 10 * s, col); c.globalAlpha = (1 - u) * .35; ln([[x + Math.cos(q) * r * .6, y + Math.sin(q) * r * .6], [x + Math.cos(q) * r, y + Math.sin(q) * r + 40 * u * u]], 4 * s, col) } c.restore() }
// flip-calendar card (date display)
function flipCard(x, y, w, h, top, big, col, flip, nTop, nBig, nCol) { const f = clamp(flip); const sx = Math.abs(Math.cos(f * Math.PI)); const late = f > .5; c.save(); c.translate(x, y); c.scale(Math.max(.02, sx), 1); rr(-w / 2 + 8, -h / 2 + 12, w, h, 24, 'rgba(0,0,0,.3)'); rr(-w / 2, -h / 2, w, h, 24, '#fffdf6'); c.save(); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 24); c.clip(); c.fillStyle = late ? nCol : col; c.fillRect(-w / 2, -h / 2, w, h * .28); c.restore();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${h * .17}px Anton`; c.fillStyle = '#fffdf6'; c.fillText(late ? nTop : top, 0, -h / 2 + h * .14); c.font = `${h * .5}px Anton`; c.fillStyle = INK; c.fillText(late ? nBig : big, 0, h * .12); c.restore() }
// ---------- scenes ----------
function sHook(t) { const sa = wt('saturday', 0) - .15, on = wt('one', 0) - .1, z = lerp(1.0, 1.12, sm(pr(t, 0, E[0] + .6)));
  cam(SAM[0] - 40, SAM[1] - 360, z, () => { chart(t, { ss: .8 }); dateLine(LINE_OLD, 1, .7, { t }) });
  vig(.5);
  const fl = pr(t, sa, sa + .45); flipCard(540, 640, 380, 440, 'THU · DEC', '29', '#2f6fd6', fl, 'SAT · DEC', '31', CORAL);
  // tiny midnight clock under the card
  const mm = t < sa ? 59 : 0, hh = t < sa ? 11 : 12; clock(840, 470, 70, hh, mm, { a: pr(t, .3, .7) });
  title('A WHOLE COUNTRY', 230, t, .02, { size: 120 });
  if (t > on) title('IN ONE SECOND', 1120, t, on, { size: 120, col: AMB }) }
function sFriday(t) { const fr = wt('friday', 1) - .1, u = pr(t, T[1], T[1] + .35), sh = t > fr && t < fr + .3 ? 4 * Math.sin(t * 80) : 0;
  cam(540 + sh, 960, lerp(1.04, 1.1, pr(t, T[1], E[1])), () => { chart(t, { noSam: 1, others: 0 }); dateLine(LINE_OLD, 1, .35, { t }) }); vig(.6);
  page(250, 900, .62, 'THU', '29', '#2f6fd6', t, { mood: 'plain', look: [.7, 0], a: 1 }); page(830, 900, .62, 'SAT', '31', CORAL, t, { mood: 'plain', look: [-.7, 0] });
  page(540, 1080 - 260 * ob(u) + 260, 1.0, 'FRI', '30', '#8a5ac9', t, { mood: t > fr ? 'angry' : 'panic', arms: 'up', mouth: talk(t, 1), a: clamp(u * 3) });
  if (t > fr) title("I'M FRIDAY!", 330, t, fr, { size: 150, col: AMB }) }
function sTonight(t) { const to = wt('tonight', 2) - .1, ju = wt('jumped', 2) - .1, th = wt('thirtyfirst', 2) - .2;
  chart(t, { lands: 0, ss: .7 }); dateLine(LINE_OLD, 1, .9, { t }); txt('INTERNATIONAL DATE LINE', 540, 580, { size: 28, w: 900, col: AMB, align: 'right', a: pr(t, T[2] + .2, T[2] + .6) });
  tagL('29 DECEMBER 2011', pr(t, T[2], T[2] + .3)); srcL('Wikipedia · RNZ 30 Dec 2011', pr(t, T[2], T[2] + .3));
  title('15 YEARS AGO', 300, t, wt('fifteen', 2) - .1, { size: 120 }); title('TONIGHT', 430, t, to, { size: 110, col: AMB });
  // calendar strip: 29 [30] 31, 30 gets crossed out on "jumped"
  const days = [['THU', '29', '#2f6fd6'], ['FRI', '30', '#8a5ac9'], ['SAT', '31', CORAL]];
  days.forEach(([d, n, col], i) => { const a = pr(t, T[2] + 1.2 + i * .12, T[2] + 1.5 + i * .12); page(250 + i * 290, 1300, .5 * ob(a), d, n, col, t, { mood: i === 1 && t > ju ? 'shock' : 'plain', noLegs: 1, a, rot: i === 1 && t > ju ? .08 * sm(pr(t, ju, ju + .4)) : 0 }) });
  const xa = pr(t, ju, ju + .35); if (xa > 0) { ln([[460, 1180], [lerp(460, 620, xa), lerp(1180, 1420, xa)]], 18, CORAL); if (xa > .5) ln([[620, 1180], [lerp(620, 460, (xa - .5) * 2), lerp(1180, 1420, (xa - .5) * 2)]], 18, CORAL) }
  // skip arrow 29 -> 31
  const aa = pr(t, th, th + .4); if (aa > 0) { c.save(); c.globalAlpha = aa; ln([[250, 1110], [540, 1000 - 60 * oc(aa), lerp(250, 830, oc(aa)), 1110]], 10, AMB); c.restore() } }
function sDeleted(t) { const de = wt('deleted', 3) - .1, pl = wt('plans', 3) - .1, sh = t > de && t < de + .25 ? 4 * Math.sin(t * 90) : 0;
  c.fillStyle = '#3a1630'; c.fillRect(0, 0, W, H); X.tint(W, H, 'rose', .18);
  cam(540 + sh, 980, lerp(1.0, 1.06, pr(t, T[3], E[3])), () => {
    page(540, 980, 1.35, 'FRI', '30', '#8a5ac9', t, { mood: t > de ? 'angry' : 'shock', arms: t > pl ? 'point' : 'hips', mouth: talk(t, 3) });
    // little plans floating around: party hat, cake, ticket
    const pa = pr(t, pl, pl + .4); if (pa > 0) { c.save(); c.globalAlpha = pa; const yy = (k) => 520 + 14 * Math.sin(t * 2 + k);
      c.fillStyle = AMB; c.beginPath(); c.moveTo(180, yy(0) + 60); c.lineTo(230, yy(0) - 60); c.lineTo(280, yy(0) + 60); c.fill(); el(230, yy(0) - 64, 14, 14, CORAL);
      rr(780, yy(1) - 20, 150, 90, 14, '#fff3e0'); rr(780, yy(1) - 20, 150, 28, 10, CORAL); for (let k = 0; k < 3; k++) ln([[805 + k * 50, yy(1) - 20], [805 + k * 50, yy(1) - 60]], 6, AMB);
      rr(170, yy(2) + 860, 190, 90, 12, MINT); txt('TICKET', 265, yy(2) + 905, { size: 30, w: 900, col: INK }); c.restore() } });
  X.stamp('DELETED', 540, 640, { u: pr(t, de, de + .5), color: 'coral', size: 80, rot: -10 });
  if (t > pl) title('PEOPLE HAD PLANS!', 300, t, pl, { size: 120, col: AMB }) }
function sBusiness(t) { const bu = wt('business', 4) - .1, al = wt('almost', 4) - .1, nzt = wt('new', 4) - .1, au = wt('australia', 4) - .1;
  const z = lerp(1.0, .96, pr(t, T[4], E[4])); cam(540, 1000, z, () => { chart(t, { lands: pr(t, T[4] + .2, T[4] + .8), ss: .5 }); dateLine(LINE_OLD, 1, .8, { t });
    // routes draw on
    const r1 = pr(t, nzt - .9, nzt - .1), r2 = pr(t, nzt - .3, nzt + .5);
    c.save(); c.setLineDash([14, 14]); if (r1 > 0) ln([[SAM[0], SAM[1] + 40], ...[[lerp(SAM[0], NZ[0], r1 * .5) + 40, lerp(SAM[1], NZ[1], r1 * .5)], [lerp(SAM[0], NZ[0], r1), lerp(SAM[1] + 40, NZ[1], r1)]]], 7, CREAM);
    if (r2 > 0) ln([[SAM[0] - 40, SAM[1] + 20], [lerp(SAM[0] - 40, SYD[0], r2), lerp(SAM[1] + 20, SYD[1], r2)]], 7, CREAM); c.restore();
    if (r1 > .9) { txt('NEW ZEALAND', NZ[0] + 40, NZ[1] + 210, { size: 34, w: 900, st: 8, stc: 'rgba(8,14,32,.85)' }); txt('23 h ahead', NZ[0] + 160, NZ[1] - 60, { size: 40, w: 900, col: AMB, st: 8, stc: 'rgba(8,14,32,.85)', a: pr(t, nzt - .1, nzt + .2) }) }
    if (r2 > .9) { el(SYD[0], SYD[1], 12, 12, CORAL); txt('SYDNEY', SYD[0] + 20, SYD[1] + 50, { size: 34, w: 900, st: 8, stc: 'rgba(8,14,32,.85)' }); txt('21 h ahead', SYD[0] + 60, SYD[1] - 260, { size: 40, w: 900, col: AMB, st: 8, stc: 'rgba(8,14,32,.85)', a: pr(t, nzt + .5, nzt + .8) }) } });
  vig(.35); srcL('EarthSky · Dec 2011 (with summer time)', pr(t, T[4], T[4] + .3));
  title('THE REASON?', 300, t, T[4], { size: 130, t1: bu - .1 }); title('BUSINESS.', 300, t, bu, { size: 170, col: AMB, t1: al - .1 }); title('ALMOST A FULL DAY BEHIND', 300, t, al, { size: 100 }) }
function sSplit(t) { const fr = wt('friday', 5) - .1, we = wt('weekend', 5) - .1, su = wt('sunday', 5) - .1, mo = wt('monday', 5) - .1;
  // split screen: SAMOA left (navy), SYDNEY right (teal)
  const sl = oc(pr(t, T[5], T[5] + .4)); c.fillStyle = NAVY2; c.fillRect(0, 0, W, H); c.fillStyle = '#0f4a4a'; c.fillRect(lerp(W, W / 2, sl), 0, W / 2, H); c.fillStyle = AMB; c.fillRect(lerp(W, W / 2, sl) - 4, 0, 8, H);
  txt('SAMOA', 270, 520, { size: 64, w: 900, font: 'Anton', a: sl }); txt('SYDNEY', 810, 520, { size: 64, w: 900, font: 'Anton', a: sl });
  const row = (y, t0, l, ln_, lc, r, rn, rc, rmood) => { const a = pr(t, t0, t0 + .3); if (a <= 0) return; page(270, y, .62 * ob(a), l, ln_, lc, t, { mood: 'plain', noLegs: 1 }); const b = pr(t, t0 + .25, t0 + .55); page(810, y, .62 * ob(b), r, rn, rc, t, { mood: rmood, noLegs: 1, a: b }); c.save(); c.globalAlpha = b; ln([[440, y], [640, y]], 8, AMB); ln([[615, y - 20], [640, y], [615, y + 20]], 8, AMB); c.restore() };
  row(830, fr, 'FRI', '30', '#8a5ac9', 'SAT', '31', CORAL, 'sleep'); row(1270, su, 'SUN', '1', '#2f6fd6', 'MON', '2', '#2a8f8f', 'plain');
  // labels instead of numbers: office open / weekend
  if (t > fr + .1) txt('WORK DAY', 270, 1010, { size: 40, w: 900, col: CREAM, a: pr(t, fr + .1, fr + .4) });
  if (t > we) txt('WEEKEND', 810, 1010, { size: 40, w: 900, col: CORAL, a: pr(t, we, we + .3) });
  if (t > su + .2) txt('DAY OFF', 270, 1450, { size: 40, w: 900, col: CREAM, a: pr(t, su + .2, su + .5) });
  if (t > mo) txt('WORK DAY', 810, 1450, { size: 40, w: 900, col: MINT, a: pr(t, mo, mo + .3) });
  if (t > mo) X.bubble('-2', 540, 1530, { u: pr(t, mo + .3, mo + .7), color: 'amber', r: 80 });
  if (t > mo + .3) txt('shared working days lost every week', 540, 1440 + 180, { size: 32, w: 800, col: 'rgba(246,239,223,.75)', a: pr(t, mo + .5, mo + .9) });
  title('SAME MOMENT', 300, t, T[5] + .1, { size: 120 }) }
function sHop(t) { const ho = wt('hopped', 6) - .1, cr = wt('crazy', 6) - .1, yr = wt('1892', 6) - .25, op = wt('opposite', 6) - .1;
  const rw = pr(t, cr + .2, yr); // rewind into the sepia chart
  if (t < cr + .45) { cam(SAM[0] + 60, SAM[1], 1.15, () => { chart(t, { ss: .7, ams: 1 }); const u = sm(pr(t, ho, ho + .9)); dateLine(lineNow(u), 1, .95, { t }); txt('DATE LINE', lerp(470, 950, u), 700, { size: 30, w: 900, col: AMB, st: 6, stc: 'rgba(8,14,32,.85)' }) }); vig(.4);
    title('SO THEY HOPPED', 300, t, T[6], { size: 130, t1: cr - .1 }); txt('Samoa moves to the west side of the line', 540, 1460, { size: 32, w: 800, col: 'rgba(246,239,223,.75)', a: pr(t, ho + .4, ho + .8) * (1 - pr(t, cr - .2, cr)) }) }
  else { cam(SAM[0], SAM[1], 1.05, () => { chart(t, { sep: 1, ss: .7, na: 1 }); dateLine(LINE_OLD.map(([x, y]) => [x + 260, y]), 1, .7, { t, col: BROWN }) }); c.save(); c.globalAlpha = .12; c.fillStyle = '#7a5a2a'; c.fillRect(0, 0, W, H); c.restore(); vig(.35);
    const yu = pr(t, yr, yr + .4); c.save(); c.globalAlpha = yu; c.font = '260px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 18; c.strokeStyle = 'rgba(60,40,20,.8)'; c.strokeText('1892', 540, 420); c.fillStyle = SEPIA; c.fillText('1892', 540, 420); c.restore();
    title('THE OPPOSITE!', 1300, t, op, { size: 150, col: AMB }) }
  if (t > cr && t < cr + .9) X.rewind(W, H, pr(t, cr, cr + .9), 'dark');
  if (t < cr + .45) title("THE CRAZY PART...", 300, t, cr, { size: 120, col: AMB }) }
function sTwice(t) { const am = wt('american', 7) - .1, mo = wt('monday', 7) - .1, tw = wt('twice', 7) - .1;
  ocean(t, 1); c.save(); c.globalAlpha = .1; c.fillStyle = '#7a5a2a'; c.fillRect(0, 0, W, H); c.restore();
  txt('JULY 1892', 64, 160, { size: 34, w: 900, align: 'left', col: BROWN, a: pr(t, T[7], T[7] + .3) }); c.save(); c.globalAlpha = .8; c.restore(); txt('van Gent (Utrecht) · LiveScience', W - 60, 110, { size: 24, w: 700, font: '"DejaVu Sans Mono"', align: 'right', col: 'rgba(107,74,38,.75)', a: pr(t, T[7], T[7] + .3) });
  // trading ship sails in slowly
  const sx = lerp(-200, 260, sm(pr(t, T[7], am + 1))); c.save(); c.translate(sx, 700 + 6 * Math.sin(t * 2)); c.scale(1.5, 1.5); c.fillStyle = BROWN; c.beginPath(); c.moveTo(-150, 0); c.lineTo(150, 0); c.lineTo(110, 60); c.lineTo(-110, 60); c.fill(); ln([[0, 0], [0, -230]], 10, BROWN); c.fillStyle = '#fbf3df'; c.beginPath(); c.moveTo(8, -220); c.quadraticCurveTo(120, -130, 8, -30); c.fill(); c.beginPath(); c.moveTo(-8, -200); c.quadraticCurveTo(-90, -120, -8, -40); c.fill();
  for (let k = 0; k < 5; k++) { c.fillStyle = k % 2 ? '#fbf3df' : '#b8433a'; c.fillRect(0, -260 + k * 8, 60, 8) } c.fillStyle = '#3c4f86'; c.fillRect(0, -260, 24, 24); c.restore();
  txt('AMERICAN TRADERS', 300, 860, { size: 36, w: 900, col: BROWN, a: pr(t, am, am + .3) });
  const a1 = pr(t, mo, mo + .3), a2 = pr(t, tw, tw + .35);
  page(lerp(540, 370, sm(a2)), 1230, .9 * ob(a1), 'MON', '4', '#b8433a', t, { sep: 1, mood: t > tw ? 'happy' : 'plain', arms: t > tw ? 'up' : 'down', a: a1, numCol: BROWN });
  if (a2 > 0) page(lerp(540, 710, sm(a2)), 1230, .9 * ob(a2), 'MON', '4', '#b8433a', t, { sep: 1, mood: 'happy', arms: 'up', a: a2, numCol: BROWN });
  if (a1 > 0) txt('JULY', 540, 1570, { size: 46, w: 900, col: BROWN, a: a1 });
  X.stamp('TWICE!', 760, 900, { u: pr(t, tw, tw + .5), color: 'coral', size: 80, rot: 8 }) }
function sZero(t) { const mo = wt('monday', 8) - .1, tw = wt('two', 8) - .1, ze = wt('zero', 8) - .1, sh = t > ze && t < ze + .25 ? 4 * Math.sin(t * 90) : 0;
  c.fillStyle = '#2b2350'; c.fillRect(0, 0, W, H); X.tint(W, H, 'lavender', .14);
  cam(540 + sh, 960, lerp(1.0, 1.06, pr(t, T[8], E[8])), () => {
    page(300, 940, .7, 'MON', '4', '#b8433a', t, { sep: 1, mood: 'smug', arms: 'hips', a: pr(t, mo, mo + .3) }); if (t > tw) page(330, 960, .7, 'MON', '4', '#b8433a', t, { sep: 1, mood: 'smug', arms: 'hips', a: pr(t, tw, tw + .3), rot: .1 });
    page(780, 1000, .95, 'FRI', '30', '#8a5ac9', t, { mood: t > ze ? 'sob' : 'angry', arms: t > ze ? 'wipe' : 'point', mouth: talk(t, 8) }) });
  X.bubble('2', 470, 600, { u: pr(t, tw, tw + .4), color: 'blue', r: 80 }); X.bubble('0', 820, 560, { u: pr(t, ze, ze + .4), color: 'amber', r: 90 });
  if (t > ze) title('ZERO?!', 300, t, ze, { size: 170, col: AMB }) }
function sApart(t) { const ne = wt('next', 9) - .1, nv = wt('never', 9) - .1, tw = wt('two', 9) - .1, ei = wt('eighty', 9) - .1, da = wt('day', 9) - .15;
  const z = lerp(1.2, 1.32, sm(pr(t, T[9], E[9]))); cam(750, 900, z, () => { chart(t, { ss: .62, ams: pr(t, ne, ne + .4) }); dateLine(lineNow(1), 1, .9, { t });
    // ruler between the islands
    const ru = pr(t, ei, ei + .5); if (ru > 0) { const x0 = SAM[0] + 60, x1 = lerp(x0, AMS[0] - 30, oc(ru)); ln([[x0, 760], [x1, 760]], 6, CREAM); ln([[x0, 745], [x0, 775]], 6, CREAM); if (ru > .9) { ln([[AMS[0] - 30, 745], [AMS[0] - 30, 775]], 6, CREAM); txt('80 MILES', (x0 + AMS[0] - 30) / 2, 720, { size: 30, w: 900, st: 6, stc: 'rgba(8,14,32,.85)' }) } } });
  vig(.4);
  // the two dates
  const d1 = pr(t, tw, tw + .35), d2 = pr(t, tw + .25, tw + .6);
  if (d1 > 0) { c.save(); c.globalAlpha = d1; flipCard(300, 1330, 260, 300, 'SAMOA', 'TUE', MINT, 0); c.restore() }
  if (d2 > 0) { c.save(); c.globalAlpha = d2; flipCard(780, 1330, 260, 300, 'AM. SAMOA', 'MON', '#2f6fd6', 0); c.restore() }
  if (d2 > 0) txt('same moment', 540, 1520, { size: 34, w: 800, col: 'rgba(246,239,223,.8)', a: d2 });
  title('NEXT DOOR...', 300, t, T[9], { size: 130, t1: tw - .1 }); if (t > tw - .05) title('A WHOLE DAY APART', 300, t, da, { size: 120, col: AMB }) }
function sLast(t) { const fi = wt('first', 10) - .1, mi = wt('midnight', 10) - .1, ne = wt('neighbour', 10) - .1, la = wt('last', 10) - .1, u = sm(pr(t, T[10], DUR));
  cam(lerp(700, 760, u), 900, lerp(1.1, 1.0, u), () => { chart(t, { ss: .62, ams: 1 }); dateLine(lineNow(1), 1, .9, { t });
    for (let k = 0; k < 7; k++) fw(SAM[0] - 160 + hsh(k) * 260, SAM[1] - 300 - hsh(k * 5) * 260, t, fi + .4 + k * .6, [AMB, CORAL, MINT, SKY][k % 4], .8 + hsh(k * 3) * .4);
    fw(SAM[0] - 40, SAM[1] - 330, t, fi, AMB, 1); fw(SAM[0] + 90, SAM[1] - 420, t, fi + .5, CORAL, .8); fw(SAM[0] - 120, SAM[1] - 450, t, mi, MINT, .9); fw(SAM[0] + 30, SAM[1] - 350, t, mi + .7, SKY, 1);
    // American Samoa still waiting: a small dim clock
    const wa = pr(t, ne, ne + .4); if (wa > 0) { clock(AMS[0] + 10, AMS[1] - 230, 75, 11, 59, { a: wa }); txt('still waiting...', AMS[0] + 10, AMS[1] - 120, { size: 28, w: 800, col: 'rgba(246,239,223,.8)', a: wa }) } });
  // warm glow on FIRST
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .18 * pr(t, fi, fi + .6) * (1 - pr(t, ne, ne + .5)); c.fillStyle = '#ffb45e'; c.fillRect(0, 0, W, H); c.restore(); vig(.4);
  title('NEW YEAR\'S EVE', 260, t, T[10], { size: 120, t1: fi - .1 }); if (t > fi) X.poster('ONE OF THE FIRST', 540, 260, { u: pr(t, fi, fi + .4), size: 120 });
  if (t > la) X.poster('...AND THE VERY LAST', 540, 1330, { u: pr(t, la, la + .45), size: 110 }) }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; LAY.ocean = layer(W, H, g => setOcean(g, W, H, 0)); LAY.sep = layer(W, H, g => setOcean(g, W, H, 1));
  [[0, sHook], [T[1] - .05, sFriday], [T[2] - .06, sTonight], [T[3] - .05, sDeleted], [T[4] - .06, sBusiness], [T[5] - .06, sSplit], [T[6] - .06, sHop], [T[7] - .06, sTwice], [T[8] - .05, sZero], [T[9] - .06, sApart], [T[10] - .08, sLast]].forEach(a => SC.push(a));
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(SATURDAY\.\.\.|second!|FRIDAY!|tonight,|thirty-first\.|DELETED|PLANS!|Business\.|day|Monday!|OPPOSITE!|TWICE!|ZERO\?!|DAY|first|last\.)$/;
export const cues = [];
// transition: a glowing "date line" sweeps across the frame and reveals the next scene behind it
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  const u = i > 0 ? pr(t, SC[i][0], SC[i][0] + .32) : 1;
  c.save(); const bz = 1.01 + .008 * Math.sin(t * 1.1); c.translate(W / 2, H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  if (u < 1) { SC[i - 1][1](Math.min(t, SC[i][0] - .01)); const x = lerp(W + 40, -40, oc(u)); c.save(); c.beginPath(); c.rect(x, 0, W, H); c.clip(); SC[i][1](t); c.restore(); c.save(); c.globalAlpha = .4; c.fillStyle = AMB; c.fillRect(x - 14, 0, 28, H); c.globalAlpha = 1; c.fillRect(x - 4, 0, 8, H); c.restore() } else SC[i][1](t);
  c.restore();
  X.caption(G, t, KEY, W, 1660, 'n') }
