// 2026-12-27 FunWithKen (YouTube Short), Type 1 funny knowledge + warm payoff (lane B taboo-but-normal: relationship/attraction science, non-explicit): "Your Crush Is Basically a Chemical Obsession"
// Family A flat cinematic 2D (outline-free flat vector, big faces, moving camera). Own rigs: the Brain (`brain`), Mira (`mira`), sunrise couple (back view). NOT the stickman engine or looks.js.
// Sources (episodes/2026-12-27-crush/script.json): Marazziti et al. 1999, Psychological Medicine 29(3):741-745 (20 people in love <6 months, platelet serotonin transporter lower than controls, similar to unmedicated OCD; 6 retested 12-18 months later, back to normal);
// Aron, Fisher et al. 2005, J Neurophysiol 94:327-337 (VTA / caudate reward activity in early romantic love); APA Monitor Feb 2007 (same dopamine reward areas as cocaine).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920; let c, WORDS = [], G = [], LAY = {}; const SC = [], WIPE = {};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = (u) => { u = clamp(u); return 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) };
const hsh = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .35 + .65 * Math.abs(Math.sin((t - w.s) * 13 + .7)) : 0 };
const AMB = '#F5B63A', CREAM = '#fff3dc', PINK = '#f49ab4', PINKD = '#dc7293', PINKL = '#ffc4d4', INK = '#2a1630', BLUE = '#8FA3F0', CORAL = '#E8553D', MINT = '#4cc59a', LAV = '#b9a6f0';
function layer(w, h, fn) { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); fn(g, w, h); return k }
const el = (x, y, rx, ry, col, rot = 0, g = c) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); g.fill() };
const rr = (x, y, w, h, r, col, g = c) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() };
const ln = (pts, w, col, g = c) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? g.quadraticCurveTo(...p) : p.length === 6 ? g.bezierCurveTo(...p) : g.lineTo(...p)) : g.moveTo(...p)); g.stroke() };
const path = (d, col, g = c) => { g.fillStyle = col; g.fill(new Path2D(d)) };
const lg = (y0, y1, a, b, g = c) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q };
function halo(x, y, r, col, a, g = c) { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(.45, col + '66'); q.addColorStop(1, col + '00'); g.globalAlpha = Math.min(1, a); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; const out = o.t1 ? 1 - pr(t, o.t1, o.t1 + .15) : 1; if (out <= 0) return; c.save(); c.translate(o.x || W / 2, y); if (o.rot) c.rotate(o.rot); const z = lerp(1.28, 1, oc(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * out; const s = o.size || 150; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 950, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .12; c.strokeStyle = 'rgba(28,14,34,.9)'; if (!o.noSt) c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || CREAM; c.fillText(text, x, y); c.restore() };
const src = (text, a, dark = 1) => X.source(text, W, 92, dark ? 'dark' : 'cream', a);
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .4, col = '20,8,30') => { const v = c.createRadialGradient(W / 2, H * .46, H * .28, W / 2, H * .5, H * .72); v.addColorStop(0, `rgba(${col},0)`); v.addColorStop(1, `rgba(${col},${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const HP = 'M0,34C-60,-6,-44,-52,-18,-46C-6,-44,0,-34,0,-28C0,-34,6,-44,18,-46C44,-52,60,-6,0,34Z';
const heart = (x, y, s, col, rot = 0, a = 1) => { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.translate(x, y); c.rotate(rot); c.scale(s, s); path(HP, col); c.restore() };
const bg = (a, b) => { c.fillStyle = lg(0, H, a, b); c.fillRect(0, 0, W, H) };
const motes = (t, n, col, a = .5) => { c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const x = (hsh(i) * W + Math.sin(t * .5 + i) * 40), y = H - ((hsh(i * 3) * H + t * (24 + 30 * hsh(i * 7))) % H); c.globalAlpha = a * (.3 + .7 * Math.abs(Math.sin(t * .9 + i * 2))); el(x, y, 4 + 6 * hsh(i * 5), 4 + 6 * hsh(i * 5), col) } c.restore() };
const floatHearts = (t, n, a, cols = ['#ff9cb6', '#ffd98a', '#ff7d9a']) => { for (let i = 0; i < n; i++) { const v = (t * .12 + hsh(i)) % 1; heart(120 + 840 * hsh(i * 3) + 30 * Math.sin(t + i), 1500 - 1200 * v, .5 + .7 * hsh(i * 5), cols[i % 3], .3 * Math.sin(t + i), a * Math.sin(Math.PI * v)) } };
// ---------------- the Brain (origin = centre of the brain) ----------------
// mood: shock|angry|smug|sheep|awe|sad|joy|calm ; look [x,y]; mouth 0..1 ; arms: 'down'|'up'|'cross'|'phone'|'hips' ; blush 0..1
function brain(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const br = Math.sin(t * 2.6) * 5, m = o.mood || 'calm', sq = o.squash || 0; c.scale(1 + sq * .06, 1 - sq * .06);
  if (!o.noShadow) el(0, 300, 210, 26, 'rgba(30,8,30,.28)');
  // legs + feet
  [-1, 1].forEach(d => { ln([[d * 60, 160], [d * 70, 270]], 30, PINKD); el(d * 84, 282, 44, 22, '#7b3d6a') });
  // arms
  const A = (d, ex, ey, hx, hy) => { ln([[d * 230, 40], [ex, ey, hx, hy]], 28, PINKD); el(hx, hy, 28, 28, PINK) }; const wv = Math.sin(t * 9) * 14;
  const ar = o.arms || 'down';
  if (ar === 'up') { A(-1, -330, -60, -310 - wv * .4, -200 + wv); A(1, 330, -60, 310 + wv * .4, -200 - wv) }
  else if (ar === 'hips') { A(-1, -310, 120, -200, 170); A(1, 310, 120, 200, 170) }
  else if (ar !== 'cross' && ar !== 'phone') { A(-1, -290, 160, -250, 230 + br); A(1, 290, 160, 250, 230 + br) }
  // body (brain mass)
  c.save(); c.translate(0, br * .5);
  const lob = [[-170, -40, 120, 110], [-80, -110, 130, 110], [60, -115, 135, 112], [170, -30, 118, 112], [110, 70, 140, 100], [-110, 70, 140, 100], [0, 10, 200, 150]];
  lob.forEach(([a, b, rx, ry]) => el(a, b, rx, ry, PINK));
  el(-60, -150, 70, 30, PINKL, -.2); // highlight
  c.save(); c.globalAlpha = .9; [[[-230, -40], [-180, -90, -130, -40], [-90, 10, -40, -50]], [[-20, -200], [10, -140, -20, -90]], [[60, -190], [120, -150, 90, -90], [70, -50, 130, -20]], [[200, -110], [240, -50, 200, 10]], [[-200, 70], [-150, 40, -110, 90], [-70, 130, -20, 100]], [[60, 120], [110, 90, 160, 130], [200, 150, 230, 100]]].forEach(p => ln(p, 12, PINKD)); c.restore();
  // face
  const lk = o.look || [0, 0], bl = Math.abs(Math.sin(t * .7 + 1)) > .985 && !o.noBlink;
  if (o.blush) { c.save(); c.globalAlpha = .55 * o.blush; el(-125, 70, 38, 22, '#ff6d8a'); el(125, 70, 38, 22, '#ff6d8a'); c.restore() }
  [-1, 1].forEach(d => { const ex = d * 70, ey = -10; const big = m === 'shock' || m === 'awe' ? 1.18 : 1;
    if (m === 'joy' || m === 'smugc') ln([[ex - 30, ey + 6], [ex, ey - 26, ex + 30, ey + 6]], 13, INK);
    else if (bl) ln([[ex - 30, ey], [ex + 30, ey]], 10, INK);
    else { el(ex, ey, 44 * big, 52 * big, '#fffaf4'); const py = m === 'smug' ? 10 : 0; el(ex + lk[0] * 16, ey + lk[1] * 18 + py, 20 * big, 22 * big, INK); el(ex + lk[0] * 16 - 7, ey + lk[1] * 18 - 8 + py, 7, 7, '#fff');
      if (m === 'smug' || m === 'sheep') { c.fillStyle = PINK; c.fillRect(ex - 50, ey - 60, 100, m === 'smug' ? 50 : 34) }
      if (m === 'sad') { c.fillStyle = PINK; c.save(); c.translate(ex, ey - 40); c.rotate(d * .35); c.fillRect(-55, -30, 110, 36); c.restore() } }
    // brows
    const by = ey - 72; c.save(); c.translate(ex, by); const rot = { angry: d * -.45, sad: d * .4, sheep: d * .25, shock: 0, awe: d * .1, smug: d * -.15 }[m] || 0; c.rotate(rot); ln([[-30, m === 'shock' ? -14 : 0], [30, m === 'shock' ? -14 : 0]], 12, '#7b3d6a'); c.restore() });
  const mo = o.mouth || 0; c.save(); c.translate(0, 82);
  if (m === 'shock' || m === 'awe' || mo > .1 && (m === 'angry')) { el(0, 6, 30 + 8 * mo, 22 + 30 * Math.max(mo, m === 'shock' ? .6 : .3), '#6a1f3d'); el(0, 22 + 10 * mo, 18, 9, '#ff8fa6') }
  else if (mo > .05) { el(0, 4, 34, 10 + 26 * mo, '#6a1f3d'); el(0, 14 + 8 * mo, 16, 6, '#ff8fa6') }
  else if (m === 'sad') ln([[-34, 20], [0, -6, 34, 20]], 10, '#6a1f3d');
  else if (m === 'smug') ln([[-34, 4], [10, 14, 40, -10]], 10, '#6a1f3d');
  else if (m === 'sheep') ln([[-26, 8], [0, 0, 26, 10]], 9, '#6a1f3d');
  else ln([[-36, 0], [0, 30, 36, 0]], 10, '#6a1f3d');
  c.restore(); c.restore();
  if (ar === 'cross') { ln([[-230, 40], [-120, 150], [130, 120]], 28, PINKD); ln([[230, 40], [120, 170], [-120, 140]], 28, PINKD); el(140, 118, 26, 26, PINK); el(-130, 140, 26, 26, PINK) }
  if (ar === 'phone') { ln([[-230, 40], [-200, 190], [-70, 170]], 28, PINKD); ln([[230, 40], [200, 190], [70, 170]], 28, PINKD); c.save(); c.translate(0, 150); c.rotate(-.05); rr(-70, -110, 140, 220, 22, '#2b2440'); rr(-58, -96, 116, 192, 14, o.screen || '#9fd0ff'); if (o.onScreen) o.onScreen(); c.restore(); el(-74, 172, 28, 28, PINK); el(74, 172, 28, 28, PINK) }
  o.over && o.over(); c.restore() }
// ---------------- Mira (origin = chin centre) ----------------
const MI = { sk: '#9c5f3c', skS: '#7e4a2e', hair: '#24141c', hood: '#e9a238', hoodS: '#c47f22' };
function mira(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const b = Math.sin(t * 1.8) * 3;
  path(`M-250,${600}C-250,330,-170,170,0,170C170,170,250,330,250,600Z`, MI.hood); path('M80,180C190,230,250,380,250,600L160,600C160,420,130,290,60,200Z', MI.hoodS); path('M-110,176C-60,230,60,230,110,176C90,260,-90,260,-110,176Z', MI.hoodS);
  ln([[-40, 230], [-50, 330]], 8, '#f6e3c4'); ln([[40, 230], [50, 330]], 8, '#f6e3c4');
  rr(-46, 60, 92, 130, 30, MI.skS);
  c.save(); c.translate(0, b); el(0, -60, 150, 170, MI.sk); el(-148, -40, 22, 34, MI.skS); el(148, -40, 22, 34, MI.skS);
  path('M-160,-60C-170,-200,-90,-250,0,-250C90,-250,170,-200,160,-60C140,-150,80,-170,20,-176C-40,-160,-120,-140,-160,-60Z', MI.hair); el(0, -260, 74, 64, MI.hair);
  const lit = o.lit || 0; if (lit) { c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .38 * lit; const q = c.createRadialGradient(0, 60, 20, 0, -40, 220); q.addColorStop(0, '#7fc2ff'); q.addColorStop(1, '#7fc2ff00'); c.fillStyle = q; c.fillRect(-170, -240, 340, 340); c.restore() }
  const m = o.mood || 'dreamy'; [-1, 1].forEach(d => { const ex = d * 56, ey = -50; if (m === 'dreamy') ln([[ex - 22, ey], [ex, ey + 14, ex + 22, ey]], 9, INK); else { el(ex, ey, 14, 18, INK); el(ex - 4, ey - 6, 5, 5, '#fff') } ln([[ex - 26, ey - 46], [ex, ey - 58, ex + 26, ey - 46]], 9, MI.hair); c.save(); c.globalAlpha = .5 + .3 * (o.blush || 0); el(d * 92, 12, 26, 15, '#e0605a'); c.restore() });
  ln([[-28, 40], [0, 62, 28, 40]], 9, '#6a2430'); c.restore();
  if (o.phone) { c.save(); c.translate(0, 330); c.rotate(.08); ln([[-200, 240], [-110, 130], [-60, 70]], 64, MI.hood); ln([[200, 240], [110, 130], [60, 70]], 64, MI.hoodS); rr(-80, -130, 160, 250, 24, '#2b2440'); rr(-68, -116, 136, 222, 16, '#bfe2ff'); o.onScreen && o.onScreen(); el(-70, 70, 32, 30, MI.sk); el(70, 70, 32, 30, MI.sk); c.restore() }
  c.restore() }
// chat bubble on a phone screen (local coords of the screen centre)
const bub = (txt, x, y, mine, a = 1, sz = 26) => { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = `800 ${sz}px Inter`; const w = c.measureText(txt).width + 30; rr(mine ? x - w : x, y - 22, w, 44, 18, mine ? '#4b7bff' : '#ffffff'); c.fillStyle = mine ? '#fff' : INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(txt, (mine ? x - w : x) + 15, y + 1); c.restore() };
// ---------------- sets ----------------
function setRoom(g, w) { g.fillStyle = lg(0, 1300, '#1d1a44', '#3a2a5e', g); g.fillRect(0, 0, w, H);
  // window
  rr(620, 240, 400, 560, 18, '#4a3a73', g); g.fillStyle = lg(260, 780, '#0e1230', '#2c3a78', g); g.fillRect(644, 264, 352, 512); el(900, 380, 44, 44, '#fdf3cf', 0, g); el(918, 368, 40, 40, '#2a3470', 0, g);
  for (let i = 0; i < 40; i++) el(650 + hsh(i) * 340, 270 + hsh(i * 3) * 250, 2.5, 2.5, '#dfe6ff', 0, g);
  [[644, 620, 80, 156], [724, 560, 70, 216], [794, 640, 90, 136], [884, 590, 112, 186]].forEach(([a, b, d, e], i) => { g.fillStyle = '#151a3c'; g.fillRect(a, b, d, e); g.fillStyle = '#ffd98a'; for (let k = 0; k < 6; k++) if (hsh(i * 9 + k) > .45) g.fillRect(a + 12 + (k % 2) * (d / 2 - 6), b + 20 + Math.floor(k / 2) * 40, 14, 18) });
  g.fillStyle = '#4a3a73'; g.fillRect(814, 264, 12, 512); g.fillRect(644, 514, 352, 12);
  // shelf + plant + poster
  rr(60, 520, 330, 22, 8, '#5b3f6f', g); rr(90, 430, 60, 90, 10, '#c86a7a', g); path('M120,430C90,360,60,350,50,330C90,330,120,370,120,430ZM120,430C140,350,170,330,200,320C190,360,150,390,120,430Z', '#3e8f74', g); rr(200, 450, 140, 70, 8, '#e9b44c', g); rr(214, 462, 112, 46, 4, '#f6e3c4', g);
  rr(110, 220, 200, 240, 6, '#e98aa6', g); rr(124, 234, 172, 212, 4, '#2a2350', g); g.save(); g.translate(210, 340); g.scale(1.6, 1.6); g.fillStyle = '#ff9cb6'; g.fill(new Path2D(HP)); g.restore();
  // bed
  g.fillStyle = '#2c2050'; g.fillRect(0, 1180, w, 740); rr(-40, 1040, w + 80, 160, 40, '#5d4a8c', g); rr(-40, 1150, w + 80, 120, 30, '#7a62b0', g);
  g.fillStyle = lg(1240, H, '#8f74c9', '#5e4a92', g); g.beginPath(); g.moveTo(-40, 1300); g.quadraticCurveTo(540, 1220, w + 40, 1300); g.lineTo(w + 40, H); g.lineTo(-40, H); g.fill();
  g.globalAlpha = .25; for (let i = 0; i < 6; i++) { g.strokeStyle = '#d9c9ff'; g.lineWidth = 6; g.beginPath(); g.moveTo(-40, 1380 + i * 90); g.quadraticCurveTo(540, 1320 + i * 90, w + 40, 1380 + i * 90); g.stroke() } g.globalAlpha = 1 }
const lightsRow = (t, a = 1) => { for (let i = 0; i < 11; i++) { const x = 30 + i * 100, y = 170 + 30 * Math.sin(i * .9); el(x, y, 9, 13, ['#ffd98a', '#ff9cb6', '#9fe0ff'][i % 3]); halo(x, y, 60, '#ffd98a', a * (.25 + .2 * Math.sin(t * 2 + i * 1.3))) } c.save(); c.strokeStyle = 'rgba(20,10,30,.8)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 110; i++) { const x = i * 10, y = 162 + 30 * Math.sin(i / 10 * .9); i ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke(); c.restore() };
const room = (t) => { c.drawImage(LAY.room, -60, 0); lightsRow(t) };
function setSun(g, w) { g.fillStyle = lg(0, 1300, '#ff9a7a', '#ffd9a0', g); g.fillRect(0, 0, w, H); el(540, 1010, 190, 190, '#fff0c4', 0, g);
  [[0, 980, 120, 330], [120, 900, 90, 410], [210, 1010, 150, 300], [360, 940, 80, 370], [660, 960, 110, 350], [770, 880, 100, 430], [870, 990, 140, 320], [1010, 930, 120, 380]].forEach(([a, b, d, e]) => { g.fillStyle = '#c86a7a'; g.fillRect(a, b, d, e) });
  g.fillStyle = '#7a3f5e'; g.fillRect(0, 1240, w, 700); g.fillStyle = '#5e2f4c'; g.fillRect(0, 1240, w, 22);
  // railing
  g.fillStyle = '#4a2440'; g.fillRect(0, 1180, w, 14); for (let x = 20; x < w; x += 70) g.fillRect(x, 1180, 10, 70) }
const sunset = (t) => { c.drawImage(LAY.sun, 0, 0); halo(540, 1010, 700, '#fff0c4', .55 + .05 * Math.sin(t * 1.5)); motes(t, 18, '#fff4d6', .45) };
// ---------------- scenes ----------------
function sHook(t) { const mk = wt('makes', 0) - .15, oc0 = wt('ocd', 0) - .06, u = sm(pr(t, mk, mk + .6));
  const z = lerp(1.0, 1.08, pr(t, 0, mk)) + 1.05 * u, ox = lerp(540, 540, u), oy = lerp(1020, 760, u);
  const scr = () => { c.save(); c.fillStyle = '#eaf4ff'; c.fillRect(-68, -116, 136, 222); small('Aarav', 0, -92, { size: 20, col: INK }); bub('hey :)', -58, -40, 0, pr(t, .3, .5), 24); bub('hii!!', 58, 10, 1, pr(t, 1.2, 1.4), 24); heart(0, 66, .9 + .12 * Math.sin(t * 8), '#ff5d86'); c.restore() };
  cam(ox, oy, z, () => { room(t); mira(540, 760, 1.12, t, { phone: 1, lit: 1, blush: .6 + .3 * Math.sin(t * 3), onScreen: scr }); floatHearts(t, 7, .7 * (1 - u)) });
  vig(.45);
  if (u > 0) { // x-ray reveal: dark, the head becomes a window onto the Brain
    c.save(); c.globalAlpha = .82 * u; c.fillStyle = '#0d0b22'; c.fillRect(0, 0, W, H); c.restore(); const r = lerp(30, 360, oc(pr(t, mk, mk + .5)));
    c.save(); c.beginPath(); c.arc(540, 820, r, 0, 7); c.clip(); c.fillStyle = lg(460, 1180, '#3a2a6e', '#1a1440'); c.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) { c.globalAlpha = .18; el(540, 820, 60 + i * 34, 60 + i * 34, 'rgba(0,0,0,0)') } c.globalAlpha = 1;
      const sh = t > oc0 && t < oc0 + .18 ? 4 * Math.sin(t * 90) : 0; brain(540 + sh, 800, .78, t, { mood: t > oc0 ? 'shock' : 'awe', look: [0, -.2], arms: t > oc0 ? 'up' : 'down', blush: .8, noShadow: 1 }); c.restore();
    c.save(); c.strokeStyle = '#ff9cb6'; c.globalAlpha = .7 * u; c.lineWidth = 8; c.setLineDash([22, 16]); c.lineDashOffset = -t * 40; c.beginPath(); c.arc(540, 820, r + 16, 0, 7); c.stroke(); c.restore() }
  title('YOUR BRAIN', 250, t, -1, { size: 150, t1: mk }); title('ON A CRUSH...', 410, t, -1, { size: 130, col: '#ffb3c6', t1: mk });
  title('LOOKS LIKE...', 300, t, mk + .1, { size: 130, t1: oc0 }); title('OCD?!', 300, t, oc0, { size: 230, col: AMB }); }
function sNot(t) { const nt = wt('not', 1) - .1, ju = wt('just', 1) - .15, ev = wt('every', 1) - .1, sheep = t > ju;
  bg(sheep ? '#3b2a5c' : '#5a2244', sheep ? '#1d1636' : '#2c1230'); halo(540, 900, 900, sheep ? '#7fb0ff' : '#ff6d8a', .3);
  const z = lerp(1.0, 1.06, pr(t, T[1], E[1])), sh = t > T[1] && t < T[1] + .25 ? 3 * Math.sin(t * 80) : 0;
  cam(540 + sh, 960, z, () => { brain(540, 960, 1.15, t, sheep ? { mood: 'sheep', arms: 'phone', look: [0, .5], mouth: talk(t, 1) * .5, blush: 1, onScreen: () => { small('Aarav', 0, -60, { size: 22, col: INK }); small('online', 0, -28, { size: 16, col: '#2f9a6a', w: 700 }); const k = Math.floor(pr(t, ev, E[1]) * 6); for (let i = 0; i < 3; i++) el(-30 + i * 30, 30, 9, 9, i === k % 3 ? '#4b7bff' : '#b9c7e6') } } : { mood: 'angry', arms: 'hips', mouth: talk(t, 1), look: [0, 0] }) });
  vig(.4);
  if (t > ev) { const cx = 860, cy = 560, r = 90, a = pr(t, ev, ev + .2); c.save(); c.globalAlpha = a; el(cx, cy, r + 10, r + 10, '#fffaf0'); el(cx, cy, r - 4, r - 4, '#f2e9ff'); const ang = (t - ev) * 9; ln([[cx, cy], [cx + Math.sin(ang) * r * .75, cy - Math.cos(ang) * r * .75]], 9, CORAL); ln([[cx, cy], [cx, cy - r * .45]], 12, INK); el(cx, cy, 10, 10, INK); c.restore() }
  title('NOT OBSESSED!', 260, t, nt, { size: 170, t1: ev - .14 }); title('EVERY 10 MINUTES', 260, t, ev, { size: 140, col: AMB }) }
function sStudy(t) { const tw = wt('twenty', 2) - .1, fo = wt('four', 2) - .1, dy = wt('day', 2) - .1;
  X.board(W, H, 'dark', t); X.tint(W, H, 'rose', .12); X.tag('ITALY · 1999 STUDY', 70, 150, 'dark', pr(t, T[2], T[2] + .3)); src('MARAZZITI ET AL. · PSYCHOL MED 1999', pr(t, T[2], T[2] + .3));
  const g = sm(pr(t, fo - .75, fo - .2)); // grid moves up and shrinks when the clock arrives
  for (let i = 0; i < 20; i++) { const cx = i % 5, cy = Math.floor(i / 5), a = pr(t, tw + i * .04, tw + i * .04 + .2); const x = lerp(540 + (cx - 2) * 170, 540 + (cx - 2) * 80, g), y = lerp(760 + (cy - 1.5) * 170, 440 + (cy - 1.5) * 76, g); heart(x, y, lerp(2.2, 1.05, g) * ob(a), ['#ff8fab', '#ffb3c6', '#ff6d8a'][i % 3], 0, a) }
  title('SCIENTISTS IN ITALY...', 330, t, T[2] + .1, { size: 130, t1: tw - .22 }); if (g < .5) { title('20 PEOPLE', 330, t, tw, { size: 150, col: CREAM, t1: fo - .2 }); small('who had fallen in love in the last 6 months', 540, 1160, { size: 36, a: pr(t, tw + .5, tw + .9) * (1 - g * 2) }) }
  if (t > fo - .2) { const cx = 540, cy = 1040, r = 270, a = pr(t, fo - .2, fo + .2), f = 4 / 24 * oc(pr(t, fo, dy + .3)); c.save(); c.globalAlpha = a; c.lineWidth = 34; c.strokeStyle = 'rgba(246,239,223,.14)'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.strokeStyle = AMB; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); c.stroke();
    for (let i = 0; i < 24; i++) { const q = i / 24 * Math.PI * 2 - Math.PI / 2; ln([[cx + Math.cos(q) * (r - 46), cy + Math.sin(q) * (r - 46)], [cx + Math.cos(q) * (r - 62), cy + Math.sin(q) * (r - 62)]], i % 6 ? 4 : 8, 'rgba(246,239,223,.5)') }
    const n = Math.round(4 * oc(pr(t, fo, fo + .6))); c.font = '230px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = AMB; c.fillText(String(n), cx, cy - 30); small('HOURS A DAY', cx, cy + 110, { size: 50, w: 900, a: pr(t, fo + .3, fo + .6) }); c.restore();
    small('thinking about their person', 540, 1400, { size: 36, a: pr(t, fo + .4, fo + .8) * .8 }) } }
function sAmateur(t) { const am = wt('amateurs', 3) - .1, u = pr(t, am, am + .3);
  bg('#4a1f4f', '#22102c'); motes(t, 20, '#ffb3c6', .4); halo(540, 960, 800, '#ffb45e', .25 + .2 * u);
  cam(540, 960, 1.02 + .04 * ob(u), () => { brain(540, 1000, 1.18, t, { mood: t > am ? 'smug' : 'shock', arms: t > am ? 'cross' : 'up', mouth: talk(t, 3), look: [-.3, 0], squash: t > am ? .4 * Math.max(0, 1 - (t - am) * 3) : 0 }) });
  vig(.4); title('ONLY FOUR?!', 270, t, T[3], { size: 180, t1: am - .1 }); title('AMATEURS!', 270, t, am, { size: 210, col: AMB }) }
function sBlood(t) { const bl = wt('blood', 4) - .2, se = wt('serotonin', 4) - .15, dr = wt('dropped', 4) - .1, ri = wt('right', 4) - .1, ocd = wt('ocd', 4) - .1;
  X.board(W, H, 'cream', t); X.tag('THE BLOOD TEST', 70, 150, 'cream', pr(t, T[4], T[4] + .3)); src('PLATELET SEROTONIN TRANSPORTER', 1, 0);
  const g = sm(pr(t, se - .2, se + .3));
  // blood drop: big first, then a small icon top-left of the chart
  const dx = lerp(540, 170, g), dy = lerp(860, 420, g), ds = lerp(3.2, 1.0, g) * ob(pr(t, bl, bl + .3)); c.save(); c.translate(dx, dy); c.scale(ds, ds); path('M0,-60C34,-14,46,8,46,30C46,58,24,76,0,76C-24,76,-46,58,-46,30C-46,8,-34,-14,0,-60Z', '#d6334a'); el(-16, 22, 9, 16, 'rgba(255,255,255,.5)', -.3); c.restore();
  if (g < .6) title('BLOOD TEST', 340, t, bl, { size: 150, col: '#1B1E2E', noSt: 1, t1: se - .2 });
  if (t > se - .2) { const base = 1300, top = 560, full = base - top, cols = [['NORMAL', 260, '#334FB4', 1, se], ['IN LOVE', 540, CORAL, 1, se + .1], ['OCD', 820, '#7b62c9', .6, ocd]];
    cols.forEach(([lab, x, col, lvl, t0], i) => { const a = pr(t, t0, t0 + .3); if (a <= 0) return; let f = lvl * oc(a); if (i === 1) f = lerp(1, .6, ob(pr(t, dr, dr + .5))) * oc(a); c.save(); c.globalAlpha = clamp(a * 2); rr(x - 95, base - full * f, 190, full * f, 26, col); small(lab, x, base + 60, { size: 46, w: 900, col: '#1B1E2E' }); c.restore() });
    if (t > dr) { const a = pr(t, dr, dr + .3); c.save(); c.globalAlpha = a; c.translate(540, base - full - 40); path('M0,40L-40,-10L-14,-10L-14,-60L14,-60L14,-10L40,-10Z', CORAL); c.restore() }
    if (t > ocd) { const a = pr(t, ocd, ocd + .35), y = base - full * .6; c.save(); c.globalAlpha = a; c.setLineDash([18, 14]); ln([[420, y - 30], [420 + 520 * oc(a), y - 30]], 6, '#1B1E2E'); c.restore(); X.stamp('SAME LEVEL', 680, y - 120, { u: pr(t, ocd + .1, ocd + .6), color: 'coral', size: 54 }) }
    small('serotonin carrier', 760, 430, { size: 40, col: '#334FB4', a: pr(t, se, se + .3) }); small('illustration, not exact amounts · one small study · a pattern, not a diagnosis', 540, 1440, { size: 25, w: 700, col: 'rgba(27,30,46,.6)', a: pr(t, se + .4, se + .8) }) } }
function sReplay(t) { const fo = wt('forty', 5) - .1, iv = wt('i', 5) - .15, u = pr(t, fo, fo + .25);
  bg('#1c1838', '#0e0b22'); halo(540, 980, 700, '#7fc2ff', .35);
  const n = t < iv ? 1 : Math.min(40, Math.max(1, Math.round(1 + 39 * Math.pow(pr(t, iv + .2, fo + .1), 1.6))));
  cam(540, 960, 1.0 + .05 * pr(t, T[5], E[5]), () => { brain(540, 1000, 1.12, t, { mood: t < iv ? 'shock' : 'sheep', arms: 'phone', look: [0, .55], blush: .9, mouth: talk(t, 5) * .6, onScreen: () => { small('Aarav', 0, -66, { size: 22, col: INK }); bub('hey', -54, -10, 0, 1, 30); c.save(); c.translate(0, 56); c.strokeStyle = '#4b7bff'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 22, -.2 + t * 6, 4.9 + t * 6); c.stroke(); c.restore() } }) });
  // blanket over the Brain's legs
  path('M-60,1260C200,1200,880,1200,1140,1260L1140,1920L-60,1920Z', '#5e4a92'); c.save(); c.globalAlpha = .3; for (let i = 0; i < 4; i++) ln([[-60, 1330 + i * 90], [540, 1280 + i * 90, 1140, 1330 + i * 90]], 6, '#d9c9ff'); c.restore();
  vig(.5); c.save(); c.translate(820, 640); const z = 1 + .25 * ob(u) - .25 * u; c.scale(z, z); c.font = '150px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; c.lineJoin = 'round'; c.strokeStyle = 'rgba(14,10,30,.9)'; const s = '×' + n; c.strokeText(s, 0, 0); c.fillStyle = n >= 40 ? AMB : CREAM; c.fillText(s, 0, 0); c.restore();
  small('replays', 820, 740, { size: 36, a: pr(t, iv, iv + .3) }); title('SO THAT\'S WHY!', 250, t, T[5], { size: 160, t1: fo - .1 }); title('40 TIMES!', 250, t, fo, { size: 200, col: AMB }) }
function head2(x, y, s, glow, col, t) { c.save(); c.translate(x, y); c.scale(s, s); path('M-170,-260C-60,-330,120,-320,190,-210C250,-120,240,-20,230,40L280,130L230,150L240,240C240,290,200,310,150,300L110,300L110,420L-160,420L-150,250C-230,170,-260,-120,-170,-260Z', 'rgba(150,200,255,.16)');
  c.save(); c.globalAlpha = .9; c.translate(-10, -110); c.scale(.62, .58); const lob = [[-170, -40, 120, 110], [-80, -110, 130, 110], [60, -115, 135, 112], [170, -30, 118, 112], [110, 70, 140, 100], [-110, 70, 140, 100], [0, 10, 200, 150]]; lob.forEach(([a, b, rx, ry]) => el(a, b, rx, ry, 'rgba(244,154,180,.45)')); c.restore();
  if (glow > 0) { halo(0, -70, 260 * glow, col, .9 * glow); const p = 1 + .12 * Math.sin(t * 8); el(0, -70, 30 * glow * p, 30 * glow * p, '#fff4d6') } c.restore() }
function sScan(t) { const rw = wt('reward', 6) - .1, sa = wt('same', 6) - .15, co = wt('cocaine', 6) - .1, sp = sm(pr(t, sa, sa + .5));
  bg('#0c1d2c', '#06101c'); c.save(); c.globalAlpha = .12; for (let y = 0; y < H; y += 8) { c.fillStyle = '#9fe0ff'; c.fillRect(0, y + (t * 30) % 8, W, 1) } c.restore(); X.tag('BRAIN SCANS · fMRI', 70, 150, 'dark', pr(t, T[6], T[6] + .3)); src('ARON, FISHER ET AL. 2005', pr(t, T[6], T[6] + .3));
  const g1 = pr(t, rw, rw + .5); head2(lerp(560, 330, sp), 980, lerp(1.6, .95, sp), g1, '#ff7d9a', t);
  if (sp > 0) head2(790, 980, .95 * oc(sp), pr(t, co, co + .4), '#ffd98a', t);
  if (sp < .5 && t > rw) X.leader(560, 870, 660, 560, 'REWARD SYSTEM', 'dark', { u: pr(t, rw + .1, rw + .5) });
  if (sp > 0) { small('NEW LOVE', 330, 1460, { size: 52, w: 900, col: '#ff9cb6', a: sp }); small('COCAINE', 790, 1460, { size: 52, w: 900, col: AMB, a: pr(t, co, co + .3) }) }
  // light-leak sweep on the wow word
  const lk = pr(t, co - .05, co + .7); if (lk > 0 && lk < 1) { c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .45 * Math.sin(Math.PI * lk); const q = c.createLinearGradient(lerp(-400, 1400, lk) - 300, 0, lerp(-400, 1400, lk) + 300, 0); q.addColorStop(0, '#ff9a5a00'); q.addColorStop(.5, '#ffc58a'); q.addColorStop(1, '#ff9a5a00'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore() }
  vig(.5, '0,6,14'); title('NEW LOVE LIGHTS UP...', 300, t, wt('new', 6) - .1, { size: 120, t1: sa - .1 }); title('THE SAME SYSTEM', 300, t, sa, { size: 140, col: AMB }) }
function sDrugs(t) { const dg = wt('drugs', 7) - .1, fr = wt('free', 7) - .1, j = t > dg ? Math.abs(Math.sin((t - dg) * 7)) * 90 : 0;
  bg(t > fr ? '#5a2a14' : '#4a1238', '#1c0c22'); halo(540, 900, 950, t > fr ? '#ffd98a' : '#ff6d8a', .35); floatHearts(t, 9, .6 * pr(t, fr, fr + .3), ['#ffd98a', '#ffe9a8', '#ffb45e']);
  cam(540, 960, 1.04, () => { brain(540, 1000 - j, 1.15, t, { mood: t > fr ? 'joy' : 'shock', arms: t > dg ? 'up' : 'down', mouth: talk(t, 7), look: [0, -.2], blush: 1, over: t > fr ? () => { for (let i = 0; i < 5; i++) { const a = t * 2 + i * 1.256; heart(Math.cos(a) * 330, -260 + Math.sin(a) * 70, .9, '#ffd98a', 0, .9) } } : null }) });
  vig(.4); title('WAIT...', 260, t, T[7], { size: 150, t1: dg - .1 }); title("I'M ON DRUGS?!", 260, t, dg, { size: 170, t1: fr - .1 }); title('FREE ONES?!', 260, t, fr, { size: 200, col: AMB }) }
function sTwist(t) { const tw = wt('twist', 8) - .1, wh = wt('when', 8) - .1, le = wt('levels', 8) - .1, bk = wt('back', 8) - .1;
  X.board(W, H, 'dark', t); X.tint(W, H, 'mint', .1); X.tag('THE TWIST', 70, 150, 'dark', pr(t, T[8], T[8] + .3)); src('6 OF THE 20 RETESTED', pr(t, wh, wh + .3));
  const x0 = 140, x1 = 960, yN = 640, yL = 1080, yB = 1240; c.save(); c.globalAlpha = pr(t, T[8], T[8] + .4); ln([[x0, 520], [x0, yB], [x1, yB]], 6, 'rgba(246,239,223,.5)'); c.setLineDash([16, 14]); ln([[x0, yN], [x1, yN]], 5, 'rgba(143,163,240,.7)'); c.restore(); small('NORMAL', x1 - 70, yN - 40, { size: 34, col: BLUE, a: pr(t, T[8], T[8] + .4) }); small('serotonin carrier', x0 + 10, 480, { size: 32, align: 'left', a: .7 * pr(t, T[8], T[8] + .4) });
  el(x0 + 30, yL, 22, 22, CORAL); small('IN LOVE', x0 + 130, yL + 70, { size: 38, col: CORAL, a: pr(t, T[8] + .2, T[8] + .5) });
  const f = sm(pr(t, wh, bk + .2)); if (f > 0) { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60 * f, x = lerp(x0 + 30, x1 - 40, u), y = lerp(yL, yN, sm(u)); pts.push([x, y]) } ln(pts, 12, MINT); const [hx, hy] = pts[pts.length - 1]; el(hx, hy, 18, 18, MINT) }
  const m = Math.round(lerp(0, 12, oc(pr(t, wh, le)))); if (t > wh) { c.save(); c.globalAlpha = pr(t, wh, wh + .3); c.font = '120px Anton'; c.textAlign = 'center'; c.fillStyle = AMB; c.fillText(t > le ? '12–18' : String(m), 540, 1460); c.restore(); small('MONTHS LATER', 540, 1530, { size: 44, w: 900, a: pr(t, wh, wh + .3) }) }
  title("HERE'S THE TWIST", 330, t, T[8], { size: 140, t1: wh - .1 }); title('BACK TO NORMAL', 330, t, bk, { size: 150, col: MINT }) }
function sGone(t) { const go = wt('gone', 9) - .1, u = pr(t, go, go + .6);
  bg('#2d2a3e', '#15131f'); c.save(); c.globalAlpha = .4; for (let i = 0; i < 40; i++) { const x = (hsh(i) * W + t * 30) % W, y = (hsh(i * 3) * H + t * 380) % H; ln([[x, y], [x - 6, y + 34]], 3, '#9aa3c4') } c.restore();
  cam(540, 960, 1.03 + .05 * pr(t, T[9], E[9]), () => { brain(540, 1020 + 20 * u, 1.12, t, { mood: t > go ? 'sad' : 'awe', arms: 'down', mouth: talk(t, 9) * .7, look: [0, t > go ? .6 : -.5], noBlink: 1 }); const hy = lerp(520, 760, oc(u)); c.save(); c.translate(760, hy); c.rotate(.3 * u); ln([[0, 30], [50, 180, 30, 330]], 3, 'rgba(230,220,255,.6)'); const s = lerp(1.6, .8, u); heart(0, 0, s, mixc(u)); c.restore() });
  vig(.55); title('THE MAGIC?', 260, t, T[9] + .2, { size: 150, t1: go - .1 }); title('GONE?!', 260, t, go, { size: 220, col: '#c9c3e6' }) }
const mixc = (u) => u > .5 ? '#a98a9a' : '#ff6d8a';
function sChoice(t) { const no = wt('no', 10) - .1, dr = wt('drug', 10) - .1, ch = wt('choice', 10) - .12, st = wt('starts', 10) - .1;
  if (t < dr) { // the Brain looks up: the sad rain stops
    bg('#5a3a5e', '#2a1a33'); halo(540, 700, 900, '#ffcf87', .5 * pr(t, T[10], no + .5)); cam(540, 960, 1.05, () => { brain(540, 1020, 1.12, t, { mood: 'awe', arms: 'down', look: [0, -.8], mouth: 0, noBlink: 1, blush: .6 }) }); vig(.45); title('NO.', 260, t, no, { size: 220, col: CREAM }); return }
  const z = lerp(1.08, 1.0, pr(t, dr, DUR)); cam(540, 1040, z, () => { sunset(t); // the couple from behind on a rooftop, leaning together
    const lean = sm(pr(t, st, ch + .3)) * 18;
    c.save(); c.translate(400 + lean, 1260); path('M-150,300C-150,120,-100,20,0,20C100,20,150,120,150,300Z', '#3a6f8f'); el(0, -60, 96, 106, '#24141c'); el(0, -150, 52, 46, '#24141c'); c.restore();
    c.save(); c.translate(680 - lean, 1250); path('M-160,310C-160,110,-110,10,0,10C110,10,160,110,160,310Z', MI.hood); el(0, -76, 96, 108, '#3a2026'); el(-60, -80, 40, 60, '#3a2026'); c.restore();
    rr(160, 1500, 760, 40, 12, '#4a2440'); rr(190, 1540, 26, 200, 6, '#4a2440'); rr(864, 1540, 26, 200, 6, '#4a2440');
    const hu = pr(t, ch, ch + .5); if (hu > 0) heart(540, 1080 - 60 * oc(hu), 2.4 * ob(hu), '#ff6d8a', 0, .95) });
  vig(.3, '60,20,40'); c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .18 * pr(t, ch, ch + 1); c.fillStyle = '#ffb45e'; c.fillRect(0, 0, W, H); c.restore();
  title('NOT A DRUG...', 270, t, dr, { size: 150, t1: ch - .12 }); X.poster('A CHOICE.', 540, 300, { u: pr(t, ch, ch + .5), size: 220 }) }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; LAY.room = layer(1200, H, g => setRoom(g, 1200)); LAY.sun = layer(W, H, g => setSun(g, W));
  [[0, sHook], [T[1] - .08, sNot, 1], [T[2] - .05, sStudy, 1], [T[3] - .04, sAmateur], [T[4] - .05, sBlood, 1], [T[5] - .05, sReplay], [T[6] - .05, sScan, 1], [T[7] - .04, sDrugs], [T[8] - .05, sTwist, 1], [T[9] - .05, sGone], [T[10] - .08, sChoice, 1]].forEach(([a, f, w], i) => { SC.push([a, f]); if (w) WIPE[i] = 1 });
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(crush\?|OCD!|NOT|ten|twenty|four|day!|FOUR\?!|Amateurs!|dropped\.\.\.|OCD\.|FORTY|cocaine|DRUGS\?!|twist\.|normal\.|GONE\?!|choice\.)$/;
export const cues = [];
export const groups = () => G;
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  c.save(); const bz = 1.014 + .012 * Math.sin(t * 1.1); c.translate(W / 2 + 4 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  const u = WIPE[i] ? pr(t, SC[i][0], SC[i][0] + .34) : 1;
  if (u < 1) { SC[i - 1][1](Math.min(t, SC[i][0] - .01)); c.save(); const s = oc(u) * 40; c.translate(W / 2, 980); c.save(); c.scale(s * 1.04, s * 1.04); path(HP, '#ff8fab'); c.restore(); c.scale(s, s); c.clip(new Path2D(HP)); c.scale(1 / s, 1 / s); c.translate(-W / 2, -980); SC[i][1](t); c.restore() } else SC[i][1](t);
  c.restore();
  X.caption(G, t, KEY, W, 1650, 'n') }
