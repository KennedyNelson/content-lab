// 2027-01-01 FunWithKen (YouTube Short), Type 2 relatable comedy with real facts (New Year's Day): "Your New Year's Resolution Is Worded Wrong".
// Family A flat cinematic 2D (outline-free flat vector, big faces, moving camera). NEW world: New Year's morning kitchen (peach wall, mint fridge, terracotta tiles,
// leftover party streamers) + midnight fridge glow + sunrise window. Own rigs: the Resolution (a yellow sticky note with a face, `note`) and Dev (`dev`). NOT the stickman engine or looks.js.
// Sources (episodes/2027-01-01-resolution/script.json): Oscarsson et al. 2020 PLOS ONE 15(12):e0234097 (N=1,066; approach 58.9% vs avoidance 47.1% successful at one year);
// Norcross & Vangarelli 1988 (77% one week, 55% one month, 40% six months, 19% two years; via PMC7725288 and APA Monitor Jan 2004).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920; let c, WORDS = [], G = []; const SC = [], WIPE = {};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = (u) => { u = clamp(u); return 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) };
const hsh = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .35 + .65 * Math.abs(Math.sin((t - w.s) * 13 + .7)) : 0 };
const AMB = '#F5B63A', CREAM = '#fff3dc', INK = '#2a1a22', CORAL = '#E8553D', MINT = '#3fbf8f', YEL = '#ffd84a', YELD = '#e9b92b', PEACH = '#f6c7a6', FRIDGE = '#9fd8c8', FRIDGED = '#7cc0ae', TERRA = '#c8674a', SKIN = '#8a5a3c', SKIND = '#6e452d', HOOD = '#3e6fd1', HOODD = '#2f58ad';
const el = (x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); c.fill() };
const rr = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() };
const ln = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? c.quadraticCurveTo(...p) : p.length === 6 ? c.bezierCurveTo(...p) : c.lineTo(...p)) : c.moveTo(...p)); c.stroke() };
const path = (d, col) => { c.fillStyle = col; c.fill(new Path2D(d)) };
const lg = (y0, y1, a, b) => { const q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q };
function halo(x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(.45, col + '66'); q.addColorStop(1, col + '00'); c.globalAlpha = Math.min(1, a); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; const out = o.t1 ? 1 - pr(t, o.t1, o.t1 + .15) : 1; if (out <= 0) return; c.save(); c.translate(o.x || W / 2, y); if (o.rot) c.rotate(o.rot); const z = lerp(1.28, 1, oc(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * out; const s = o.size || 150; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 950, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .12; c.strokeStyle = 'rgba(28,14,24,.9)'; c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || CREAM; c.fillText(text, x, y); c.restore() };
const src = (text, a, dark = 1) => X.source(text, W, 92, dark ? 'dark' : 'cream', a);
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .4, col = '30,12,20') => { const v = c.createRadialGradient(W / 2, H * .46, H * .28, W / 2, H * .5, H * .72); v.addColorStop(0, `rgba(${col},0)`); v.addColorStop(1, `rgba(${col},${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const bg = (a, b) => { c.fillStyle = lg(0, H, a, b); c.fillRect(-400, -400, W + 800, H + 800) };
const marker = (text, x, y, size, col = INK, k = 1, rot = 0) => { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width; c.beginPath(); c.rect(-w / 2 - 4, -size, (w + 8) * clamp(k), size * 2); c.clip(); c.fillStyle = col; c.fillText(text, 0, 0); c.restore(); return w };
// ---------------- the Resolution: a yellow sticky note (origin = centre of the note) ----------------
// mood: calm|panic|shock|sad|joy|smug ; lines: text written on it ; strike: 0..1 line through the first word ; peel: 0..1 bottom curl ; arms: down|up|cheek|point
function note(x, y, s, t, o = {}) {
  c.save(); c.translate(x, y + (o.hop || 0)); c.rotate(o.rot || 0); c.scale(s, s); const m = o.mood || 'calm', br = Math.sin(t * 2.4) * 3, sq = o.squash || 0; c.scale(1 + sq * .07, 1 - sq * .07);
  const col = o.col || YEL, cd = o.colD || YELD, glow = o.glow || 0;
  if (glow > 0) halo(0, 0, 420, '#fff2a8', glow);
  // arms (behind)
  const ar = o.arms || 'down', wv = Math.sin(t * 10) * 12;
  const LB = o.limb || INK, A = (d, hx, hy) => { ln([[d * 150, 30], [d * 200, (30 + hy) / 2, hx, hy]], 16, LB); el(hx, hy, 17, 17, LB) };
  if (ar === 'up') { A(-1, -250 - wv * .5, -200 + wv); A(1, 250 + wv * .5, -200 - wv) }
  else if (ar === 'cheek') { A(-1, -110, 10); A(1, 110, 10) }
  else if (ar === 'point') { A(-1, -230, 130 + br); A(1, 280, -40) }
  else { A(-1, -220, 160 + br); A(1, 220, 160 + br) }
  // legs
  if (!o.noLegs) [-1, 1].forEach(d => { ln([[d * 55, 160], [d * 65, 240]], 14, LB); el(d * 80, 246, 30, 14, LB) });
  // paper: shadow, body with curled corner
  c.fillStyle = 'rgba(40,20,10,.18)'; c.beginPath(); c.roundRect(-150 + 10, -160 + 14, 300, 320, 10); c.fill();
  const pe = o.peel || 0;
  c.fillStyle = col; c.beginPath(); c.moveTo(-150, -160); c.lineTo(150, -160); c.lineTo(150, 160 - 60 * pe); c.lineTo(150 - 70 - 60 * pe, 160); c.lineTo(-150, 160); c.closePath(); c.fill();
  c.fillStyle = cd; c.beginPath(); c.moveTo(150, 160 - 60 * pe); c.lineTo(150 - 70 - 60 * pe, 160); c.lineTo(150 - 60 - 40 * pe, 160 - 50 - 40 * pe); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-150, -160, 300, 34); // sticky strip
  // text written on it (above the face)
  const lines = o.lines || ['STOP', 'EATING JUNK'];
  lines.forEach((tx, i) => { const sz = i ? 40 : 66, yy = i ? -40 : -100; const k = o.write == null ? 1 : clamp(o.write * lines.length - i); const w = marker(tx, 0, yy, sz, i === 0 && o.firstCol ? o.firstCol : '#3b2a1e', k, -.03);
    if (i === 0 && o.strike) ln([[-w / 2 - 10, yy + 4], [-w / 2 - 10 + (w + 20) * clamp(o.strike), yy - 4]], 12, CORAL) });
  // face
  const lk = o.look || [0, 0], bl = Math.abs(Math.sin(t * .8 + 2)) > .985 && m !== 'joy';
  if (o.blush) { c.save(); c.globalAlpha = .45 * o.blush; el(-95, 80, 26, 14, '#ff7a6a'); el(95, 80, 26, 14, '#ff7a6a'); c.restore() }
  [-1, 1].forEach(d => { const ex = d * 52, ey = 40, big = (m === 'shock' || m === 'panic') ? 1.25 : 1;
    if (m === 'joy') ln([[ex - 20, ey + 6], [ex, ey - 16, ex + 20, ey + 6]], 9, INK);
    else if (bl) ln([[ex - 20, ey], [ex + 20, ey]], 8, INK);
    else { el(ex, ey, 24 * big, 28 * big, '#fffdf6'); el(ex + lk[0] * 8, ey + lk[1] * 9, 12 * big, 13 * big, INK); el(ex + lk[0] * 8 - 4, ey + lk[1] * 9 - 5, 4, 4, '#fff');
      if (m === 'sad') { c.save(); c.translate(ex, ey - 24); c.rotate(d * .4); c.fillStyle = col; c.fillRect(-32, -16, 64, 20); c.restore() }
      if (m === 'smug') { c.fillStyle = col; c.fillRect(ex - 30, ey - 34, 60, 30) } }
    const bw = m === 'panic' || m === 'shock' ? -14 : m === 'sad' ? 8 : m === 'smug' ? 4 : 0; ln([[ex - 18, ey - 42 + (m === 'sad' ? d * -6 : 0)], [ex + 18, ey - 42 + bw * .5 + (m === 'sad' ? d * 6 : 0)]], 7, INK) });
  const mo = o.mouth || 0;
  if (m === 'joy') { path('M-40,92 Q0,150 40,92 Z', INK); el(0, 116, 18, 9, '#ff7a6a') }
  else if (m === 'sad') ln([[-26, 112], [0, 96, 26, 112]], 8, INK);
  else if (m === 'panic' || m === 'shock' || mo > .05) { el(0, 104, 16 + 10 * mo, 10 + 24 * Math.max(mo, m === 'calm' ? 0 : .6), INK); el(0, 116 + 8 * mo, 10, 5, '#ff7a6a') }
  else if (m === 'smug') ln([[-24, 100], [10, 110, 30, 92]], 8, INK);
  else ln([[-22, 100], [0, 112, 22, 100]], 8, INK);
  if (m === 'panic') { c.save(); c.globalAlpha = .8; el(-120, -10 + (t * 80 % 60), 7, 11, '#7fd0ff'); el(125, 0 + ((t * 80 + 30) % 60), 7, 11, '#7fd0ff'); c.restore() }
  c.restore() }
// ---------------- Dev (origin = between the feet) ----------------
// mood: calm|guilty|shock|proud|joy ; arms: down|slice|write|fist|apple ; talk 0..1 ; look [x,y] ; night (fridge light from the front)
function dev(x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); const br = Math.sin(t * 2.2) * 4, m = o.mood || 'calm', lean = o.lean || 0;
  el(0, 6, 170, 22, 'rgba(30,12,20,.25)');
  // legs (striped pyjama) + slippers
  [-1, 1].forEach(d => { rr(d * 60 - 34, -330, 68, 330, 30, '#7a3b57'); for (let k = 0; k < 5; k++) rr(d * 60 - 34, -300 + k * 62, 68, 14, 0, '#8e4a69'); el(d * 66, -6, 62, 24, '#f3e3c8') });
  c.save(); c.rotate(lean); c.translate(0, br);
  // torso: oversized hoodie
  path('M-140,-300 C-160,-520 -130,-640 0,-650 C130,-640 160,-520 140,-300 Z', HOOD); rr(-90, -430, 180, 80, 30, HOODD); ln([[-30, -620], [-34, -540]], 8, '#f3e3c8'); ln([[30, -620], [34, -540]], 8, '#f3e3c8');
  // arms
  const ar = o.arms || 'down', A = (pts, hx, hy, col = HOOD) => { ln(pts, 46, col); el(hx, hy, 30, 30, SKIN) };
  if (ar === 'slice') { A([[120, -600], [210, -520, 170, -430]], 170, -430); A([[-120, -600], [-220, -520, -150, -470]], -150, -470); // slice near the mouth
    c.save(); c.translate(o.sx || -130, o.sy || -520); c.rotate(o.sr || -.5); path('M0,0 L120,-40 L110,40 Z', '#e9a23b'); path('M0,0 L112,-36 L104,-10 L6,4 Z', '#f6d36b'); el(70, -8, 11, 9, '#c2412f'); el(92, 10, 9, 8, '#c2412f'); c.restore() }
  else if (ar === 'write') { A([[-120, -600], [-200, -500, -150, -420]], -150, -420); A([[120, -600], [200, -620, o.px || 250, o.py || -700]], o.px || 250, o.py || -700);
    c.save(); c.translate((o.px || 250) + 10, (o.py || -700) - 10); c.rotate(.6); rr(-12, -70, 24, 90, 6, '#263238'); rr(-12, -70, 24, 24, 6, CORAL); c.restore() }
  else if (ar === 'fist') { A([[-120, -600], [-220, -560, -200, -430]], -200, -430); A([[120, -600], [230, -700, 210, -800 + Math.sin(t * 6) * 8]], 210, -800 + Math.sin(t * 6) * 8) }
  else if (ar === 'apple') { A([[-120, -600], [-200, -500, -150, -430]], -150, -430); A([[120, -600], [220, -560, 160, -690]], 160, -690); el(150, -730, 46, 42, '#d8343a'); ln([[150, -770], [158, -800]], 7, '#5b3a1e'); el(172, -792, 16, 8, MINT, -.5) }
  else { A([[-120, -600], [-190, -480, -160, -360 + br]], -160, -360 + br); A([[120, -600], [190, -480, 160, -360 + br]], 160, -360 + br) }
  // head
  c.save(); c.translate(0, -690); c.rotate(o.tilt || 0);
  rr(-34, -20, 68, 50, 20, SKIND); el(0, -130, 118, 128, SKIN); el(-116, -124, 22, 30, SKIND); el(116, -124, 22, 30, SKIND);
  // messy hair + leftover party hat
  path('M-120,-150 C-130,-250 -40,-290 20,-270 C90,-290 140,-230 122,-150 C100,-200 60,-215 20,-200 C-20,-220 -80,-200 -120,-150 Z', '#1d1216');
  [[-70, -250, .4], [0, -268, 0], [60, -252, -.5]].forEach(([hx, hy, r]) => el(hx, hy, 26, 40, '#1d1216', r));
  if (!o.noHat) { c.save(); c.translate(54, -258); c.rotate(.35); path('M-44,0 L0,-130 L44,0 Z', '#ff6fa5'); ln([[-30, -40], [30, -40]], 10, YEL); ln([[-16, -86], [16, -86]], 8, '#7fd0ff'); el(0, -134, 16, 16, YEL); c.restore() }
  // face
  const lk = o.look || [0, 0], bl = Math.abs(Math.sin(t * .7 + .4)) > .986;
  [-1, 1].forEach(d => { const ex = d * 44, ey = -140, big = m === 'shock' ? 1.2 : 1;
    if (m === 'joy' || m === 'proud') ln([[ex - 18, ey + 4], [ex, ey - 14, ex + 18, ey + 4]], 9, INK);
    else if (bl) ln([[ex - 18, ey], [ex + 18, ey]], 8, INK);
    else { el(ex, ey, 20 * big, 24 * big, '#fffaf2'); el(ex + lk[0] * 7, ey + lk[1] * 8, 10 * big, 11 * big, INK); el(ex + lk[0] * 7 - 3, ey + lk[1] * 8 - 4, 3.5, 3.5, '#fff') }
    const by = m === 'guilty' ? d * 6 : m === 'shock' ? -10 : m === 'proud' ? -4 : 0; ln([[ex - 18, ey - 36 - (m === 'guilty' ? d * -4 : 0)], [ex + 18, ey - 36 + by]], 8, '#1d1216') });
  el(0, -100, 14, 10, SKIND);
  const tk = o.talk || 0;
  if (m === 'joy' || m === 'proud') { path('M-38,-66 Q0,-10 38,-66 Z', INK); el(0, -46, 16, 8, '#e86a6a') }
  else if (tk > .05 || m === 'shock') { el(0, -60, 16 + 6 * tk, 6 + 22 * Math.max(tk, m === 'shock' ? .7 : 0), INK) }
  else if (m === 'guilty') ln([[-24, -60], [0, -66, 24, -56]], 8, INK);
  else ln([[-24, -64], [0, -52, 24, -64]], 8, INK);
  if (o.sweat) { c.save(); c.globalAlpha = o.sweat; path('M104,-190 Q116,-166 104,-156 Q92,-166 104,-190 Z', '#8fd3ff'); c.restore() }
  c.restore(); c.restore(); c.restore() }
// ---------------- world ----------------
function kitchen(t, night = 0) { // peach wall, tile floor, window, streamers
  bg(night ? '#2d2a55' : '#f9d7bd', night ? '#1d1b3a' : PEACH);
  c.fillStyle = night ? '#3b2a3e' : TERRA; c.fillRect(-300, 1380, W + 600, 700);
  c.save(); c.globalAlpha = .25; for (let i = -4; i < 16; i++) { ln([[i * 110, 1380], [i * 110 - 160, 1920]], 4, night ? '#1a1024' : '#a44f37') } ln([[-300, 1520], [W + 300, 1520]], 4, night ? '#1a1024' : '#a44f37'); ln([[-300, 1700], [W + 300, 1700]], 4, night ? '#1a1024' : '#a44f37'); c.restore();
  // counter left
  rr(-300, 1130, 440, 250, 0, night ? '#4a3650' : '#e7b48f'); rr(-300, 1110, 460, 36, 8, night ? '#5c4766' : '#fff1de');
  // window
  rr(640, 330, 340, 420, 20, night ? '#4b3f7a' : '#fff1de'); rr(660, 350, 300, 380, 12, night ? '#12143a' : '#bfe6ff');
  if (night) { el(880, 440, 36, 36, '#fff3c4'); el(896, 430, 32, 32, '#12143a'); for (let i = 0; i < 12; i++) el(680 + hsh(i) * 260, 370 + hsh(i * 3) * 330, 3, 3, '#fff') } else { el(760, 660, 120, 70, '#fff'); el(860, 650, 90, 60, '#fff') }
  rr(806, 350, 10, 380, 0, night ? '#4b3f7a' : '#fff1de'); rr(660, 535, 300, 10, 0, night ? '#4b3f7a' : '#fff1de');
  // party streamers left from last night
  [['#ff6fa5', 0], [YEL, 1], ['#7fd0ff', 2]].forEach(([col, i]) => ln([[-20, 120 + i * 40], [180, 240 + i * 30 + Math.sin(t + i) * 6, 380, 150 + i * 40], [560, 90 + i * 40, 760, 170 + i * 30 + Math.sin(t * 1.2 + i) * 6], [940, 260 + i * 30, 1120, 160 + i * 40]], 10, col));
  // calendar page
  rr(160, 360, 220, 250, 12, night ? '#d9d2e6' : '#fffdf6'); rr(160, 360, 220, 60, 12, CORAL); small('JANUARY', 270, 392, { size: 30, w: 900, col: '#fff' }); c.save(); c.font = '130px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('1', 270, 520); c.restore();
  if (night) vig(.55, '10,8,30') }
function fridge(x, y, w, h, open = 0, night = 0) { // y = top
  rr(x, y, w, h, 34, night ? '#5f8f86' : FRIDGE); rr(x, y + h * .36, w, 12, 0, night ? '#4d7770' : FRIDGED); rr(x + w - 70, y + 80, 20, 150, 10, '#e9f6f2'); rr(x + w - 70, y + h * .36 + 70, 20, 200, 10, '#e9f6f2');
  if (open > 0) { // open door: glowing inside on the left half
    const ow = w * .9 * open; rr(x - ow + 10, y + h * .36 + 12, ow, h * .64 - 12, 20, '#fff8df'); c.save(); c.globalAlpha = .9 * open; rr(x - ow + 40, y + h * .52, ow - 60, 14, 6, '#e6dcc0'); rr(x - ow + 40, y + h * .72, ow - 60, 14, 6, '#e6dcc0');
      el(x - ow * .5, y + h * .49, 60 * open, 40, '#e96b4e'); path(`M${x - ow * .7},${y + h * .7} l110,-40 l-10,60 z`, '#e9a23b'); c.restore(); halo(x - ow * .4, y + h * .62, 520, '#fff3c0', .65 * open) } }
function apples(x, y, s = 1) { el(x, y + 40 * s, 120 * s, 40 * s, '#e7d2b5'); [[-60, 0, '#d8343a'], [0, -14, '#e8553d'], [60, 0, '#d8343a'], [-30, -40, '#f08a3a'], [30, -44, '#d8343a']].forEach(([a, b, col]) => el(x + a * s, y + b * s, 38 * s, 34 * s, col)) }
// ---------------- scenes ----------------
function sHook(t) { // New Year's morning: the note on the fridge; 1 in 4 notes falls off within a week
  const z = 1 + .012 * t; cam(540, 960, z, () => { kitchen(t); fridge(380, 560, 420, 840, 0); });
  const tD = wt('dead', 0), tW = wt('week', 0), tO = wt('one', 0);
  // four notes on the fridge door; the 4th peels and drops on "dead"
  const pos = [[470, 760], [700, 760], [470, 1000], [700, 1000]];
  pos.forEach(([x, y], i) => { const drop = i === 3 ? sm(pr(t, tD - .1, tD + .9)) : 0; const a = 1;
    note(x - drop * 120, y + drop * 330, .62 * ob(a), t + i, { rot: drop * 1.2 + (i - 1.5) * .03, mood: i === 3 ? (t > tD - .1 ? 'panic' : 'calm') : (t > tD ? 'shock' : 'calm'), look: i === 3 ? [0, 0] : [i % 2 ? -1 : 1, .5], noLegs: 1, arms: i === 3 && t > tD ? 'up' : 'down', lines: [['STOP', 'SUGAR'], ['GYM', '5X A WEEK'], ['READ', 'MORE'], ['STOP', 'EATING JUNK']][i], peel: i === 3 ? sm(pr(t, tD - .5, tD)) : 0 }) });
  title('THE HARD TRUTH', 250, t, -1, { size: 140, col: CREAM, t1: tD - .15 });
  const u = pr(t, tO - .1, tO + .3); if (u > 0) { X.bubble('1 IN 4', 860, 560, { u, r: 100, color: 'amber' }) }
  if (t > tD - .1) title(t < tW - .05 ? 'DEAD IN A...' : 'DEAD IN A WEEK.', 250, t, tD - .1, { size: 140, col: CORAL });
  // 7-day strip at the bottom: JAN 1..7 ticks
  const ku = pr(t, tW - .4, tW + .3); if (ku > 0) { for (let i = 0; i < 7; i++) { const a = pr(ku, i / 9, i / 9 + .3); rr(95 + i * 130, 1460, 110, 110, 18, `rgba(255,248,230,${.92 * a})`); small(String(i + 1), 150 + i * 130, 1500, { size: 44, w: 900, col: i === 6 ? CORAL : INK, a }); small('JAN', 150 + i * 130, 1545, { size: 22, w: 800, col: INK, a }) } }
  src('77% STILL GOING AFTER 1 WEEK · NORCROSS 1988', pr(t, tO, tO + .5), 0) }
function sPanic(t) { // close-up: the note panics on the floor
  const t0 = T[1], lt = t - t0; cam(540, 960, 1.02 + .03 * Math.max(0, lt), () => { kitchen(t); fridge(380, 560, 420, 840, 0) });
  c.save(); c.fillStyle = 'rgba(40,20,30,.35)'; c.fillRect(0, 0, W, H); c.restore();
  const hop = -Math.abs(Math.sin(lt * 7)) * 24;
  note(540, 1100, 1.5, t, { mood: t > wt('born', 1) - .1 && t < wt('this', 1) - .1 ? 'sad' : 'panic', arms: t > wt('this', 1) - .1 ? 'up' : 'cheek', mouth: talk(t, 1), hop, lines: ['STOP', 'EATING JUNK'] });
  title('A WEEK?!', 330, t, t0, { size: 170, col: YEL });
  const tb = wt('this', 1); const u = pr(t, tb - .1, tb + .3); if (u > 0) X.stamp('BORN TODAY', 540, 520, { u, color: 'coral', size: 62, rot: -6 }) }
function sStats(t) { // dark board: survival line 77 -> 55 -> 40 -> 19 %
  const t0 = T[2]; X.board(W, H, 'dark', t); X.tint(W, H, 'warm', .06);
  title('HOW MANY KEEP IT?', 250, t, t0 - .1, { size: 104, col: CREAM });
  const pts = [['START', 100], ['1 WEEK', 77], ['1 MONTH', 55], ['6 MONTHS', 40], ['2 YEARS', 19]], x0 = 150, x1 = 900, y0 = 1380, yT = 560;
  const P = pts.map(([_, v], i) => [x0 + i * (x1 - x0) / 4, lerp(y0, yT, v / 100)]);
  c.save(); c.globalAlpha = .25; ln([[x0, y0], [x1, y0]], 4, CREAM); c.restore();
  const tTwo = wt('two', 2), tOne = wt('only', 2), k = sm(pr(t, t0 + .1, tTwo + .4));
  const upto = k * 4; c.save(); c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= 4; i++) { const f = clamp(upto - (i - 1)); if (f <= 0) break; c.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)) } c.strokeStyle = YEL; c.lineWidth = 14; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); c.restore();
  P.forEach(([x, y], i) => { const a = clamp(upto - i + 1); if (a <= 0) return; el(x, y, 16, 16, i === 4 ? AMB : YEL); small(pts[i][0], x, y0 + 50, { size: 28, w: 800, col: 'rgba(255,243,220,.7)', a }); small(pts[i][1] + '%', x, y - 52, { size: i === 4 ? 56 : 40, w: 900, col: i === 4 ? AMB : CREAM, a }) });
  // five little notes, four fade out on "one in five"
  const f5 = pr(t, tOne, tOne + .6); if (f5 > 0) for (let i = 0; i < 5; i++) { const fade = i < 4 ? 1 - .75 * pr(t, tOne + .3 + i * .12, tOne + .6 + i * .12) : 1; c.save(); c.globalAlpha = f5 * fade; note(220 + i * 160, 1520, .3, t + i, { noLegs: 1, mood: i === 4 ? 'smug' : 'sad', lines: ['', ''], arms: 'down' }); c.restore() }
  src('NORCROSS & VANGARELLI 1988 · APA MONITOR 2004', pr(t, t0 + .2, t0 + .7)) }
function sSlice(t) { // midnight: Dev at the open fridge with a slice; the note watches
  const t0 = T[3], lt = t - t0; cam(560 - lt * 8, 1000, 1.05 + .02 * lt, () => { kitchen(t, 1); fridge(560, 560, 420, 840, 1, 1);
    dev(360, 1560, .95, t, { mood: t > wt('does', 3) - .05 ? 'shock' : 'guilty', arms: 'slice', talk: talk(t, 3), look: [1, 0], sweat: pr(t, wt('count', 3) - .3, wt('count', 3)), lean: -.03 });
    note(810, 900, .55, t, { mood: 'shock', look: [-1, .3], noLegs: 1, lines: ['STOP', 'EATING JUNK'], arms: t > wt('count', 3) ? 'up' : 'cheek' }) });
  small('11:58 PM · JAN 1', 540, 210, { size: 44, w: 900, col: 'rgba(255,243,220,.85)', a: pr(lt, 0, .3) });
  const u = pr(t, wt('count', 3) - .1, wt('count', 3) + .3); if (u > 0) title("DOESN'T COUNT?", 330, t, wt('count', 3) - .1, { size: 120, col: YEL }) }
function sStudy(t) { // cream board: Stockholm study, 1,066 people, one year
  const t0 = T[4]; X.board(W, H, 'cream', t); X.tint(W, H, 'sky', .12);
  const tS = wt('swedish', 4), tTh = wt('thousand', 4), tY = wt('year', 4), tT = wt('trick', 4);
  c.save(); c.font = '96px Anton'; c.textAlign = 'center'; c.fillStyle = X.PAL.ink; c.globalAlpha = pr(t, tS - .2, tS + .2); c.fillText('STOCKHOLM UNIVERSITY', 540, 280); c.restore();
  // 1,066 dots filling a grid (26 x 41)
  const n = Math.round(1066 * oc(pr(t, tTh - .5, tTh + 1.2))); for (let i = 0; i < n; i++) { const cx = i % 26, cy = Math.floor(i / 26); el(150 + cx * 30.5, 420 + cy * 17, 6.5, 6.5, i % 9 === 0 ? '#5a74d8' : X.PAL.blue) }
  const cu = pr(t, tTh - .3, tTh + 1.2); if (cu > 0) { c.save(); c.font = '150px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; c.strokeStyle = X.PAL.cream; c.lineJoin = 'round'; const s = Math.round(1066 * oc(cu)).toLocaleString('en-US'); c.strokeText(s, 540, 1170); c.fillStyle = AMB; c.fillText(s, 540, 1170); c.restore(); small('PEOPLE WITH A RESOLUTION', 540, 1270, { size: 40, w: 900, col: X.PAL.ink, a: cu }) }
  const yu = pr(t, tY - .3, tY + .3); if (yu > 0) { small('TRACKED FOR 1 YEAR', 540, 1340, { size: 40, w: 900, col: X.PAL.blue, a: yu }) }
  X.poster('ONE TINY TRICK', 540, 1480, { u: pr(t, tT - .25, tT + .4), size: 130 });
  src('OSCARSSON ET AL. 2020 · PLOS ONE', pr(t, t0 + .2, t0 + .7), 0) }
function sSplit(t) { // split screen STOP vs START with bars 47 vs 59
  const t0 = T[5], tS1 = wt('stop', 5), tJ = wt('junk', 5), t47 = wt('fortyseven', 5), tS2 = wt('start', 5), tF = wt('fruit', 5), t59 = wt('fiftynine', 5);
  const sp = oc(pr(t, t0 - .1, t0 + .4)); c.fillStyle = '#3a1f28'; c.fillRect(0, 0, W / 2, H); c.fillStyle = '#173a33'; c.fillRect(W / 2, 0, W / 2, H);
  c.save(); c.globalAlpha = .12; for (let i = 0; i < 30; i++) el(hsh(i) * W, hsh(i * 7) * H, 3, 3, '#fff'); c.restore();
  rr(W / 2 - 3, 0, 6, H * sp, 0, 'rgba(255,243,220,.5)');
  title('STOP...', 270, t, tS1 - .15, { size: 120, col: CORAL, x: 270 }); title('START...', 270, t, tS2 - .15, { size: 120, col: MINT, x: 810 });
  // notes
  note(270, 640, .72, t, { mood: t > t47 ? 'sad' : 'calm', noLegs: 1, lines: ['STOP', 'EATING JUNK'], firstCol: '#b73a2a', write: pr(t, tS1 - .2, tJ + .2) });
  if (t > tS2 - .3) note(810, 640, .72, t, { col: '#c9f2a4', colD: '#a7d982', mood: t > t59 ? 'joy' : 'calm', noLegs: 1, lines: ['START', 'EATING FRUIT'], firstCol: '#1d7a52', write: pr(t, tS2 - .2, tF + .2) });
  // bars
  const b1 = sm(pr(t, t47 - .4, t47 + .6)), b2 = sm(pr(t, t59 - .6, t59 + .5)), base = 1480, hmax = 620;
  rr(170, base - hmax * .47 * b1, 200, hmax * .47 * b1, 16, CORAL); rr(710, base - hmax * .59 * b2, 200, hmax * .59 * b2, 16, MINT);
  if (b1 > .08) { c.save(); c.font = '120px Anton'; c.textAlign = 'center'; c.fillStyle = CREAM; c.fillText(Math.round(47 * b1) + '%', 270, base - hmax * .47 * b1 - 30); c.restore() }
  if (b2 > .08) { c.save(); c.font = '150px Anton'; c.textAlign = 'center'; c.lineWidth = 14; c.strokeStyle = '#0f2620'; c.lineJoin = 'round'; const s = Math.round(59 * b2) + '%'; c.strokeText(s, 810, base - hmax * .59 * b2 - 30); c.fillStyle = AMB; c.fillText(s, 810, base - hmax * .59 * b2 - 30); c.restore() }
  small('KEPT IT FOR A YEAR', 540, 1540, { size: 34, w: 800, col: 'rgba(255,243,220,.75)', a: b1 });
  src('OSCARSSON ET AL. 2020 · N=1,066', pr(t, t0, t0 + .5)) }
function sMe(t) { // the note realises: the problem was ME
  const t0 = T[6], lt = t - t0, tMe = wt('me', 6); cam(540, 980, 1.0 + .06 * sm(pr(t, tMe - 1.2, tMe)), () => { bg('#3b2350', '#21132f'); halo(540, 980, 700, '#e8553d', .35 * pr(t, tMe - .2, tMe + .3)) });
  note(540, 1000, 1.55, t, { mood: t > tMe - .1 ? 'shock' : 'calm', look: t < tMe - .5 ? [0, 1] : [0, 0], arms: t > tMe - .1 ? 'up' : 'cheek', mouth: talk(t, 6), lines: ['STOP', 'EATING JUNK'], limb: '#f3e3c8', firstCol: t > tMe - .1 ? '#c0392b' : undefined, hop: t > tMe ? -Math.sin(pr(t, tMe, tMe + .35) * Math.PI) * 40 : 0 });
  if (t > tMe - .1) { const k = pr(t, tMe - .1, tMe + .25); c.save(); c.globalAlpha = k; c.strokeStyle = CORAL; c.lineWidth = 10; c.beginPath(); c.arc(540, 845, 150 + 10 * Math.sin(t * 8), 0, 7); c.stroke(); c.restore() }
  title('THE PROBLEM...', 300, t, wt('problem', 6) - .2, { size: 130, col: CREAM, t1: tMe - .12 }); title('WAS ME?!', 300, t, tMe - .1, { size: 170, col: CORAL }) }
function sWord(t) { // kinetic: same goal, different FIRST word: STOP flips to START
  const t0 = T[7], tSy = wt('you', 7), tD = wt('different', 7), tF = wt('first', 7); X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .07);
  title('SAME GOAL.', 340, t, t0 - .05, { size: 130, col: CREAM }); small('SAME YOU.', 540, 470, { size: 56, w: 900, col: 'rgba(255,243,220,.75)', a: pr(t, tSy - .1, tSy + .2) });
  const fl = pr(t, tD, tF + .2), ang = fl * Math.PI; // word flip
  c.save(); c.translate(540, 900); c.scale(1, Math.abs(Math.cos(ang)) || .001); c.font = '240px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 18; c.strokeStyle = '#0c1020'; c.lineJoin = 'round';
  const wd = fl < .5 ? 'STOP' : 'START'; c.strokeText(wd, 0, 0); c.fillStyle = fl < .5 ? CORAL : MINT; c.fillText(wd, 0, 0); c.restore();
  small(fl < .5 ? 'eating junk' : 'eating fruit', 540, 1080, { size: 64, w: 800, col: CREAM, a: pr(t, t0 + .2, t0 + .5) });
  X.banner('ONE WORD', 540, 1300, { u: pr(t, tF - .1, tF + .3), kind: 'green', size: 90 }) }
function sWrite(t) { // morning: Dev writes the new note, apple bowl
  const t0 = T[8], lt = t - t0, tO = wt('okay', 8), tD = wt('do', 8); cam(520, 1000, 1.08 - .02 * lt, () => { kitchen(t); fridge(560, 560, 420, 840, 0); apples(120, 1080, .9);
    halo(800, 500, 600, '#fff2b0', .35);
    note(760, 900, .6, t, { col: '#c9f2a4', colD: '#a7d982', noLegs: 1, mood: 'calm', lines: ['START', 'EATING FRUIT'], firstCol: '#1d7a52', write: pr(t, t0 + .1, tO - .1), look: [-1, 0] });
    const wr = t < tO - .05; dev(360, 1560, .95, t, { mood: t > tD - .2 ? 'proud' : 'calm', arms: t > tD - .2 ? 'fist' : wr ? 'write' : 'down', px: 300 + 60 * Math.sin(lt * 7), py: -720 + 20 * Math.cos(lt * 5), talk: talk(t, 8), look: [1, -.3], noHat: 0 }) });
  small('9:00 AM · JAN 1', 540, 210, { size: 44, w: 900, col: INK, a: pr(lt, 0, .3) });
  const u = pr(t, tD - .15, tD + .3); if (u > 0) title('I CAN DO THAT!', 330, t, tD - .15, { size: 120, col: '#fff' }) }
function sAlive(t) { // the new note glows, reborn
  const t0 = T[9], lt = t - t0, tA = wt('alive', 9); bg('#ffe9a8', '#ffc46b');
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .5; for (let i = 0; i < 14; i++) { c.save(); c.translate(540, 900); c.rotate(i * Math.PI / 7 + lt * .3); c.fillStyle = '#fff6d0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(900, -70); c.lineTo(900, 70); c.closePath(); c.fill(); c.restore() } c.restore();
  // light-leak sweep
  const lk = pr(t, tA - .2, tA + .8); if (lk > 0 && lk < 1) { c.save(); c.globalCompositeOperation = 'screen'; const x = lerp(-400, W + 400, lk); const q = c.createLinearGradient(x - 300, 0, x + 300, 0); q.addColorStop(0, 'rgba(255,200,120,0)'); q.addColorStop(.5, 'rgba(255,230,170,.8)'); q.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore() }
  note(540, 950, 1.6, t, { col: '#c9f2a4', colD: '#a7d982', mood: t > tA - .1 ? 'joy' : 'shock', arms: t > tA - .1 ? 'up' : 'cheek', glow: .6 + .3 * Math.sin(t * 5), lines: ['START', 'EATING FRUIT'], firstCol: '#1d7a52', hop: t > tA ? -Math.abs(Math.sin(lt * 8)) * 40 : 0, mouth: talk(t, 9) });
  title('ALIVE!', 330, t, tA - .1, { size: 190, col: '#fff' }) }
function sPay(t) { // payoff: sunrise, Dev eats the apple next to the new note; DON'T STOP / START
  const t0 = T[10], lt = t - t0, tC = wt('change', 10), tN = wt('not', 10), tS = wt('start', 10), tS2 = wt('something', 10);
  cam(540 + 14 * lt, 1000, 1.0 + .022 * lt, () => { bg('#ffd1a1', '#ff9f80'); c.save(); c.globalAlpha = .18; for (let i = 0; i < 12; i++) { c.save(); c.translate(540, 760); c.rotate(i * Math.PI / 6 + lt * .12); c.fillStyle = '#fff6d0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(1100, -80); c.lineTo(1100, 80); c.closePath(); c.fill(); c.restore() } c.restore(); el(540, 760, 260, 260, '#fff0b3'); halo(540, 760, 700, '#ffe08a', .7);
    c.fillStyle = '#c8674a'; c.fillRect(-300, 1380, W + 600, 700); rr(-300, 1110, W + 600, 30, 8, '#fff1de');
    apples(880, 1060, .8); note(230, 1020, .55, t, { col: '#c9f2a4', colD: '#a7d982', mood: 'joy', lines: ['START', 'EATING FRUIT'], firstCol: '#1d7a52', arms: 'up', hop: -Math.abs(Math.sin(lt * 4)) * 22 });
    dev(560, 1560, .95, t, { mood: t > tS - .1 ? 'joy' : 'calm', arms: 'apple', look: [-1, 0], noHat: 1 }) });
  title('SO... TODAY?', 280, t, t0 - .05, { size: 120, col: '#fff', t1: tC - .15 });
  if (t > tC - .15) title('CHANGE ONE WORD.', 280, t, tC - .15, { size: 110, col: '#fff', t1: tN - .15 });
  if (t > tN - .15) { title("DON'T STOP...", 280, t, tN - .15, { size: 110, col: CORAL }) }
  X.poster('START SOMETHING.', 540, 430, { u: pr(t, tS - .15, tS + .5), size: 150 });
  void tS2 }
// ---------------- page-peel wipe (sticky-note corner peel) ----------------
function peelWipe(i, t) { const u = sm(pr(t, SC[i][0], SC[i][0] + .38)); SC[i - 1][1](Math.min(t, SC[i][0] - .01));
  const d = u * (W + H) * 1.05; c.save(); c.beginPath(); c.moveTo(W, H); c.lineTo(W - d, H); c.lineTo(W, H - d); c.closePath(); c.clip(); SC[i][1](t); c.restore();
  // the curled flap along the fold
  c.save(); c.fillStyle = 'rgba(255,230,120,.95)'; c.beginPath(); c.moveTo(W - d, H); c.lineTo(W, H - d); c.lineTo(W - d * .78, H - d * .78 + 40); c.closePath(); c.fill(); c.restore() }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  [[0, sHook], [T[1] - .08, sPanic], [T[2] - .05, sStats, 1], [T[3] - .05, sSlice, 1], [T[4] - .05, sStudy, 1], [T[5] - .06, sSplit, 1], [T[6] - .05, sMe], [T[7] - .05, sWord, 1], [T[8] - .05, sWrite, 1], [T[9] - .04, sAlive], [T[10] - .08, sPay, 1]].forEach(([a, f, w], i) => { SC.push([a, f]); if (w) WIPE[i] = 1 });
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(truth\.\.\.|dead|week\.|week\?!|morning!|whole|five|count\.\.\.|thousand|trick\.|forty-seven|fifty-nine!|me\?!|first|fruit\.|do|ALIVE!|START!)$/i;
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  c.save(); const bz = 1.01 + .008 * Math.sin(t * 1.1); c.translate(W / 2 + 3 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  const u = WIPE[i] ? pr(t, SC[i][0], SC[i][0] + .38) : 1;
  if (u < 1) peelWipe(i, t); else SC[i][1](t);
  c.restore();
  X.caption(G, t, KEY, W, 1700, 'n') }
export const cues = [];
