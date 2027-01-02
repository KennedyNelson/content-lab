// 2027-01-02 FunWithKen (YouTube Short), Type 1 funny knowledge with an emotional payoff (lane B taboo-but-normal, menopause, non-sexual): "Only 6 Mammals on Earth Go Through Menopause".
// Family F comic & illustration, NEW look "cinematic cel ocean": posterised (banded) deep-water gradients, two-tone cel shading with a cyan rim light, swaying god rays,
// drifting marine snow, no outlines. Own rigs: Granny (post-menopausal killer whale with round spectacles and a nicked dorsal fin), calves (orange-tinted patches, true of young orcas),
// other whale silhouettes, a human icon. NOT the stickman engine or looks.js. Boards: explain.js CLEAN (dark board for the lifespan bar).
// Sources (episodes/2027-01-02-orca/script.json): Ellis et al. 2024 Nature (Univ. of Exeter release via ScienceDaily/EurekAlert): "more than 5,000 mammal species, and only six are known to go through menopause":
// humans + short-finned pilot whale, false killer whale, killer whale, narwhal, beluga; female killer whales can live into their 80s. Exeter/York 2019 (Nattrass et al. PNAS): females stop reproducing
// in their 30s-40s; grandmothers lead foraging in salmon grounds, most important when salmon is scarce; 36 years of data. NatGeo 2019: grandcalf death risk rose for two years after the grandmother died; they share salmon with young relatives.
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
const AMB = '#F5B63A', CREAM = '#f4f1e6', INK = '#10141f', CORAL = '#E8553D', MINT = '#3fbf8f', CYAN = '#7fe3ff', ORC = '#151a27', ORC2 = '#2a3350', GRAN = '#232a3d', GRAN2 = '#3b4662', PATCH = '#f2f4f0', CALFP = '#f6c9a2';
const el = (x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); c.fill() };
const rr = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() };
const ln = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? c.quadraticCurveTo(...p) : p.length === 6 ? c.bezierCurveTo(...p) : c.lineTo(...p)) : c.moveTo(...p)); c.stroke() };
const path = (d, col) => { c.fillStyle = col; c.fill(new Path2D(d)) };
function halo(x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(.45, col + '66'); q.addColorStop(1, col + '00'); c.globalAlpha = Math.min(1, a); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; const out = o.t1 ? 1 - pr(t, o.t1, o.t1 + .15) : 1; if (out <= 0) return; c.save(); c.translate(o.x || W / 2, y); const z = lerp(1.25, 1, oc(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * out; const s = o.size || 140; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 960, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .12; c.strokeStyle = 'rgba(4,10,22,.92)'; c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = 'rgba(4,10,22,.85)'; c.strokeText(text, x, y) } c.fillStyle = o.col || CREAM; c.fillText(text, x, y); c.restore() };
const src = (text, a) => X.source(text, W, 92, 'dark', a);
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
// ---------------- cel ocean: banded (posterised) gradient, god rays, marine snow, sea floor ----------------
const BANDS = { deep: ['#0f5572', '#0c4763', '#0a3a55', '#082e46', '#062338', '#04192a'], warm: ['#1f6f86', '#1a5f78', '#154f68', '#104057', '#0b3046', '#072236'], dark: ['#0a2a3f', '#082335', '#061c2c', '#051624', '#04111c', '#030c15'], dawn: ['#f7c58f', '#e9a57f', '#c98a82', '#7f7b96', '#3e5f86', '#1d4468'] };
function ocean(t, k = 'deep', o = {}) {
  const b = BANDS[k]; const bh = (H + 800) / b.length; b.forEach((col, i) => { c.fillStyle = col; c.fillRect(-400, -400 + i * bh, W + 800, bh + 1) });
  // god rays from the surface (slow sway, screen blend)
  c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x0 = 80 + i * 190 + Math.sin(t * .35 + i) * 30, sw = 60 + hsh(i) * 70; const g = c.createLinearGradient(0, -400, 0, 1500); g.addColorStop(0, `rgba(170,240,255,${(o.ray || .16) * (.6 + .4 * Math.sin(t * .5 + i * 2))})`); g.addColorStop(1, 'rgba(170,240,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x0 - sw * .3, -400); c.lineTo(x0 + sw * .3, -400); c.lineTo(x0 + sw * 2.2 + 140, 1500); c.lineTo(x0 + sw * .4 + 140, 1500); c.closePath(); c.fill() } c.restore();
  // marine snow (drifts ~20 px/s)
  c.save(); for (let i = 0; i < 70; i++) { const x = (hsh(i) * (W + 200) + t * (8 + hsh(i * 5) * 10)) % (W + 200) - 100, y = (hsh(i * 3) * (H + 200) - t * (10 + hsh(i * 7) * 14) + 4000) % (H + 200) - 100; c.globalAlpha = .18 + .3 * hsh(i * 9); el(x, y, 2 + hsh(i * 11) * 3, 2 + hsh(i * 11) * 3, '#d8f6ff') } c.restore();
  if (o.floor) { c.fillStyle = '#05131f'; c.beginPath(); c.moveTo(-400, 1700); for (let x = -400; x <= W + 400; x += 60) c.lineTo(x, 1660 + Math.sin(x * .011) * 40 + Math.sin(x * .031) * 14); c.lineTo(W + 400, H + 400); c.lineTo(-400, H + 400); c.fill();
    for (let i = 0; i < 7; i++) { const x = 40 + i * 170 + hsh(i) * 60, hgt = 260 + hsh(i * 2) * 240; c.strokeStyle = '#0b3a3a'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1720); for (let k = 1; k <= 8; k++) c.lineTo(x + Math.sin(t * .8 + i + k * .6) * 16 * k / 8, 1720 - hgt * k / 8); c.stroke() } }
  const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(0,8,18,0)'); v.addColorStop(1, `rgba(0,8,18,${o.vig == null ? .5 : o.vig})`); c.fillStyle = v; c.fillRect(-400, -400, W + 800, H + 800) }
// ---------------- orca rig (origin = body centre, facing right; s=1 -> ~640 px long) ----------------
// o: granny (glasses, nicked fin, greyer), calf (orange patches, small fin), mood happy|smug|sad|shock|proud|calm, talk 0..1, swim phase, rot, flip
function orca(x, y, s, t, o = {}) {
  c.save(); c.translate(x, y + Math.sin(t * 1.6 + (o.ph || 0)) * 10); c.rotate(o.rot || 0); c.scale(s * (o.flip ? -1 : 1), s);
  const body = o.granny ? GRAN : ORC, hi = o.granny ? GRAN2 : ORC2, pat = o.calf ? CALFP : PATCH, m = o.mood || 'calm', sw = Math.sin(t * (o.fast ? 5 : 3) + (o.ph || 0));
  // tail flukes (wag)
  c.save(); c.translate(-320, 0); c.rotate(sw * .22); path('M0,0 C-30,-14 -70,-60 -118,-74 C-100,-40 -96,-14 -60,0 C-96,14 -100,40 -118,74 C-70,60 -30,14 0,0 Z', body); c.restore();
  const BODY = new Path2D('M305,8 C310,-60 200,-118 50,-118 C-110,-114 -250,-62 -330,-10 L-330,10 C-250,56 -110,100 40,102 C190,102 300,72 305,8 Z');
  // dorsal fin
  if (o.calf) path('M-10,-112 C-20,-160 -40,-190 -64,-204 C-56,-166 -70,-136 -100,-108 Z', body);
  else if (o.granny) path('M10,-112 C4,-180 -20,-238 -58,-266 C-50,-236 -56,-222 -44,-212 C-52,-190 -66,-150 -104,-106 Z', body);
  else path('M10,-112 C4,-200 -10,-280 -30,-330 C-50,-250 -70,-160 -104,-106 Z', body);
  c.fillStyle = body; c.fill(BODY);
  // cel highlight band + cyan rim light, clipped to the body
  c.save(); c.clip(BODY); path('M305,8 C310,-60 200,-118 50,-118 C-110,-114 -250,-62 -330,-10 L-330,-40 C-250,-96 -110,-140 50,-140 C200,-140 320,-80 320,-40 Z', hi); ln([[-300, -40], [-150, -96, 60, -114], [220, -110, 300, -30]], 8, 'rgba(127,227,255,.45)');
  // saddle patch, belly, flank patch, eye patch
  el(-90, -104, 80, 22, o.calf ? '#5a5f6e' : '#7b8196', -.05); path('M290,34 C230,92 100,104 -30,90 C80,66 200,46 290,34 Z', pat); el(-150, 58, 96, 28, pat, -.32); c.restore();
  el(150, -46, 52, 21, pat, -.12);
  // pectoral fin (paddle) waves
  c.save(); c.translate(90, 70); c.rotate(.9 + sw * .18); el(0, 46, 30, 62, body); c.restore();
  // face: cartoon eye in front of the patch
  const bl = Math.abs(Math.sin(t * .7 + (o.ph || 0) * 3)) > .987;
  const ex = 198, ey = -30;
  if (m === 'happy' || m === 'proud') ln([[ex - 20, ey + 6], [ex, ey - 14, ex + 20, ey + 6]], 8, '#f2f4f0');
  else if (bl) ln([[ex - 18, ey], [ex + 18, ey]], 7, '#f2f4f0');
  else { const big = m === 'shock' ? 1.25 : 1; el(ex, ey, 22 * big, 24 * big, '#f7f8f4'); el(ex + 5 + (o.look || 0) * 6, ey + 2, 11 * big, 12 * big, INK); el(ex + 1, ey - 4, 4, 4, '#fff');
    if (m === 'smug') { c.fillStyle = body; c.fillRect(ex - 26, ey - 30, 52, 24) } if (m === 'sad') { c.save(); c.translate(ex, ey - 22); c.rotate(.35); c.fillStyle = body; c.fillRect(-28, -14, 56, 16); c.restore() } }
  // brow
  const by = m === 'shock' ? -10 : m === 'sad' ? 6 : m === 'smug' ? 3 : 0; ln([[ex - 18, ey - 36 - (m === 'sad' ? -6 : 0)], [ex + 18, ey - 36 + by]], 6, '#c9ced9');
  if (o.granny) { c.save(); c.strokeStyle = '#f5b63a'; c.lineWidth = 5; c.beginPath(); c.arc(ex, ey, 34, 0, 7); c.stroke(); c.beginPath(); c.moveTo(ex - 34, ey - 4); c.lineTo(ex - 86, ey - 18); c.stroke(); c.globalAlpha = .18; el(ex, ey, 32, 32, '#bfefff'); c.restore() }
  // mouth along the jaw
  const tk = o.talk || 0;
  if (tk > .05 || m === 'shock') { path(`M300,18 C270,${30 + 30 * Math.max(tk, m === 'shock' ? .7 : 0)} 210,${36 + 34 * Math.max(tk, m === 'shock' ? .7 : 0)} 190,26 C230,30 270,26 300,18 Z`, '#8a2f3e'); }
  else if (m === 'sad') ln([[300, 30], [250, 18, 200, 30]], 6, '#0a0d16');
  else ln([[302, 16], [260, 40, 196, 24]], 6, '#0a0d16');
  if (o.blush) { c.save(); c.globalAlpha = .35 * o.blush; el(215, 14, 24, 11, '#ff8a8a'); c.restore() }
  c.restore() }
// ---------------- other whales (icons) and a human ----------------
function whaleIcon(kind, x, y, s, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y + Math.sin(t * 1.4 + x) * 5); c.scale(s, s);
  const sp = { pilot: ['#1c2230', 'M260,0 C270,-80 200,-110 60,-100 C-100,-95 -240,-50 -300,-8 L-300,8 C-240,46 -100,80 60,82 C200,84 262,60 260,0 Z', 'M-20,-98 C-40,-150 -80,-170 -120,-176 C-100,-140 -100,-110 -110,-90 Z'],
    false: ['#2a2f3b', 'M300,6 C300,-50 200,-84 50,-84 C-110,-82 -250,-44 -320,-8 L-320,8 C-250,40 -110,70 50,72 C200,72 300,48 300,6 Z', 'M-10,-82 C-20,-140 -40,-170 -64,-186 C-58,-140 -70,-110 -100,-78 Z'],
    beluga: ['#e8eef2', 'M250,4 C280,-60 240,-120 120,-116 C-60,-110 -230,-60 -300,-8 L-300,8 C-230,50 -60,90 80,92 C200,90 260,60 250,4 Z', ''],
    narwhal: ['#7d8794', 'M270,4 C280,-50 200,-96 60,-94 C-100,-90 -240,-48 -300,-8 L-300,8 C-240,44 -100,78 60,80 C200,80 270,54 270,4 Z', ''] }[kind];
  c.save(); c.translate(-300, 0); c.rotate(Math.sin(t * 3 + x) * .2); path('M0,0 C-30,-14 -60,-50 -100,-62 C-84,-30 -80,-12 -50,0 C-80,12 -84,30 -100,62 C-60,50 -30,14 0,0 Z', sp[0]); c.restore();
  if (sp[2]) path(sp[2], sp[0]); c.fillStyle = sp[0]; c.fill(new Path2D(sp[1]));
  if (kind === 'narwhal') { ln([[262, -6], [560, -40]], 12, '#efe6cf'); for (let i = 0; i < 9; i++) el(-200 + hsh(i) * 380, -60 + hsh(i * 3) * 100, 12, 8, '#59626e') }
  el(200, -26, 13, 14, kind === 'beluga' ? INK : '#f4f4f0'); el(204, -24, 6, 7, INK); ln([[262, 22], [230, 38, 200, 28]], 6, kind === 'beluga' ? '#8aa0ac' : '#0a0d16');
  c.restore() }
function human(x, y, s, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); el(0, -200, 58, 62, '#e9b18a'); path('M-60,-214 C-64,-290 60,-300 62,-214 C40,-250 -30,-252 -60,-214 Z', '#2b1d1a'); path('M-90,-120 C-110,20 -80,120 -70,140 L70,140 C80,120 110,20 90,-120 C60,-140 -60,-140 -90,-120 Z', '#e98a5b'); rr(-60, 140, 50, 110, 20, '#3a4a6e'); rr(10, 140, 50, 110, 20, '#3a4a6e'); el(-18, -200, 7, 8, INK); el(18, -200, 7, 8, INK); ln([[-16, -176], [0, -166, 16, -176]], 5, INK); c.restore() }
function salmon(x, y, s, t, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); const w = Math.sin(t * 9 + x) * .25; c.save(); c.translate(-60, 0); c.rotate(w); path('M0,0 L-40,-26 L-34,0 L-40,26 Z', '#d9735a'); c.restore(); path('M70,0 C60,-30 0,-34 -60,-10 L-60,10 C0,34 60,30 70,0 Z', '#e98a6a'); path('M70,0 C60,-30 0,-34 -60,-10 L-60,-2 C0,-14 50,-16 70,0 Z', '#c4cfd6'); el(46, -6, 5, 5, INK); c.restore() }
// bubble-burst wipe between scenes: a wall of rising bubbles reveals the next scene
function bubbleWipe(i, t) { const u = sm(pr(t, SC[i][0], SC[i][0] + .45)); SC[i - 1][1](Math.min(t, SC[i][0] - .01));
  const yTop = lerp(H + 200, -300, u); c.save(); c.beginPath(); c.rect(0, yTop, W, H + 400); c.clip(); SC[i][1](t); c.restore();
  c.save(); for (let k = 0; k < 46; k++) { const bx = hsh(k) * W, by = yTop + (hsh(k * 3) - .3) * 260, r = 14 + hsh(k * 7) * 46; c.globalAlpha = .55 * Math.sin(u * Math.PI); c.strokeStyle = '#d8f6ff'; c.lineWidth = 4; c.beginPath(); c.arc(bx, by, r, 0, 7); c.stroke(); el(bx - r * .35, by - r * .35, r * .18, r * .12, 'rgba(255,255,255,.7)') } c.restore() }
// ---------------- scenes ----------------
function sHook(t) { // 5,000 mammals as a dot field; all but six dim on SIX
  const tF = wt('five', 0), tTh = wt('thousand', 0), tS = wt('six', 0), tM = wt('menopause', 0);
  cam(540, 960, 1 + .01 * t, () => ocean(t, 'deep', { ray: .12 }));
  const n = Math.round(lerp(400, 5000, oc(pr(t, 0, tTh + .9)))), keep = [611, 1377, 2204, 3068, 3790, 4555], GX = 70, GS = 13.9;
  const dim = pr(t, tS - .1, tS + .5);
  for (let i = 0; i < Math.max(n, t < tF ? 0 : 0); i++) { const cx = i % GX, cy = Math.floor(i / GX); const isK = keep.includes(i); const a = isK ? 1 : lerp(.85, .12, dim); c.globalAlpha = a; el(62 + cx * GS, 440 + cy * 14.6, isK && dim > 0 ? 4 + 6 * oc(dim) : 3.4, isK && dim > 0 ? 4 + 7 * oc(dim) : 3.4, isK && dim > 0 ? AMB : '#bfe9ff') } c.globalAlpha = 1;
  if (dim > 0) keep.forEach(i => halo(62 + (i % GX) * GS, 440 + Math.floor(i / GX) * 14.6, 70, '#ffcf6a', .8 * dim));
  title('5,000 MAMMALS...', 300, t, -1, { size: 130, col: CREAM, t1: tS - .12 });
  if (t < tS - .1) { c.save(); c.font = '150px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#04192a'; const s = n.toLocaleString('en-US'); c.strokeText(s, 540, 1620); c.fillStyle = '#bfe9ff'; c.fillText(s, 540, 1620); c.restore() }
  if (t > tS - .1) { title('ONLY 6', 300, t, tS - .1, { size: 190, col: AMB }); title('GO THROUGH MENOPAUSE', 1560, t, tM - .1, { size: 96, col: CREAM }) }
  src('ELLIS ET AL. 2024 · NATURE', pr(t, tTh, tTh + .5)) }
function sSix(t) { // the six: a human and five toothed whales; push-in on the killer whale
  const t0 = T[1], tHu = wt('humans', 1), tWh = wt('whales', 1), tHer = wt('her', 1); const zi = sm(pr(t, tHer - .5, tHer + .5));
  cam(lerp(540, 380, zi), lerp(1000, 1130, zi), lerp(1, 1.55, zi), () => { ocean(t, 'deep', { ray: .14 });
    human(540, 820, .62 * ob(pr(t, tHu - .1, tHu + .3)), pr(t, tHu - .1, tHu + .1) * (1 - zi)); small('HUMANS', 540, 1010, { size: 30, a: pr(t, tHu, tHu + .2) * (1 - zi), stroke: 1 });
    const kinds = [['orca', 330, 1130, 'KILLER WHALE'], ['pilot', 800, 1010, 'PILOT WHALE'], ['false', 760, 1300, 'FALSE KILLER WHALE'], ['beluga', 290, 1480, 'BELUGA'], ['narwhal', 740, 1590, 'NARWHAL']];
    kinds.forEach(([k, x, y, nm], i) => { const u = pr(t, tWh - .25 + i * .11, tWh + .1 + i * .11); if (u <= 0) return; const a = k === 'orca' ? 1 : lerp(1, .35, zi); if (k === 'orca') { c.save(); c.globalAlpha = clamp(u * 3); orca(x, y, .34 * ob(u), t, { granny: 1, mood: t > tHer ? 'happy' : 'calm', look: -1 }); c.restore() } else whaleIcon(k, x, y, .34 * ob(u), t, clamp(u * 3) * a); small(nm, x, y + 110, { size: 28, a: clamp(u * 3) * (k === 'orca' ? 1 : a), stroke: 1 }) }) });
  if (zi < .5) title('THE SIX', 280, t, t0 - .05, { size: 120, col: CREAM, t1: tHer - .2 });
  src('HUMANS + 5 TOOTHED WHALES', pr(t, t0, t0 + .4) * (1 - zi)) }
function sGranny(t) { // meet Granny: 62 and done with babies for 20 years
  const t0 = T[2], lt = t - t0, t62 = wt('sixtytwo', 2), tD = wt('done', 2), tTw = wt('twenty', 2);
  cam(540 + lt * 10, 1000, 1.04 + .012 * lt, () => { ocean(t, 'warm', { floor: 1, ray: .2 });
    const spin = sm(pr(t, t0, t0 + .8)); orca(560, 1020, 1.25, t, { granny: 1, mood: t > tTw - .1 ? 'proud' : t > tD ? 'smug' : 'happy', talk: talk(t, 2), rot: Math.sin(spin * Math.PI * 2) * .12 - .04, blush: .6 }) });
  X.bubble('62', 840, 560, { u: pr(t, t62 - .1, t62 + .3), r: 96, color: 'amber' }); small('YEARS OLD', 840, 690, { size: 30, a: pr(t, t62, t62 + .3), stroke: 1 });
  if (t > tD - .1) title('NO BABIES...', 300, t, tD - .1, { size: 120, col: CREAM, t1: tTw - .15 });
  if (t > tTw - .15) title('FOR 20 YEARS!', 300, t, tTw - .15, { size: 140, col: AMB }) }
function sEvo(t) { // clean cream board: evolution's one rule, babies multiply
  const t0 = T[3], tS = wt('sense', 3), tE = wt('evolution', 3), tB = wt('babies', 3), tM = wt('more', 3); X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .1);
  c.save(); c.font = '84px Anton'; c.textAlign = 'center'; c.fillStyle = X.PAL.ink; c.globalAlpha = pr(t, t0, t0 + .3) * (1 - pr(t, tE - .2, tE)); c.fillText('EVERY OTHER ANIMAL?', 540, 330); c.restore();
  // the "makes no sense" question mark over a whale silhouette
  c.save(); c.globalAlpha = 1 - pr(t, tE - .2, tE); whaleIcon('false', 540, 860, .8, t); c.font = '260px Anton'; c.textAlign = 'center'; c.fillStyle = X.PAL.blue; c.globalAlpha *= pr(t, tS - .3, tS); c.fillText('?', 540, 700); c.restore();
  if (t > tE - .2) { X.headline(['EVOLUTION WANTS', '*BABIES*'], W, 330, t, tE - .2, 'cream', 112);
    const nB = t < tM - .1 ? Math.floor(clamp((t - tB) / .1, 0, 6)) : 6 + Math.floor(clamp((t - tM) / .05, 0, 30));
    for (let i = 0; i < nB; i++) { const cx = i % 6, cy = Math.floor(i / 6), u = clamp((t - (i < 6 ? tB + i * .1 : tM + (i - 6) * .05)) / .25); orca(190 + cx * 140, 700 + cy * 150, .17 * ob(u), t, { calf: 1, mood: 'happy', ph: i }) } }
  X.banner('MORE BABIES!', 540, 1520, { u: pr(t, tM - .1, tM + .3), kind: 'red', size: 100 }) }
function sLife(t) { // dark board: a female killer whale's life bar, breeding stops ~30s-40s, lives into the 80s
  const t0 = T[4], tSt = wt('stop', 4), tF = wt('forties', 4), tTh = wt('then', 4), tEi = wt('eighties', 4); X.board(W, H, 'dark', t); X.tint(W, H, 'sky', .05);
  X.headline(['A FEMALE ORCA\'S *LIFE*'], W, 330, t, t0 - .05, 'dark', 104);
  orca(540, 720, .78, t, { granny: 1, mood: t > tEi - .1 ? 'proud' : 'calm' });
  const x0 = 110, x1 = 970, y = 1060, yr = (a) => x0 + (x1 - x0) * a / 90;
  c.save(); c.globalAlpha = pr(t, t0, t0 + .3); rr(x0, y, x1 - x0, 80, 40, 'rgba(246,239,223,.12)'); [0, 20, 40, 60, 80].forEach(a => small(String(a), yr(a), y + 120, { size: 40, col: 'rgba(246,239,223,.6)' })); small('AGE', x0 + 20, y - 46, { size: 34, col: 'rgba(246,239,223,.6)', align: 'left' }); c.restore();
  const b1 = sm(pr(t, tSt - .6, tF + .2)); if (b1 > 0) { rr(yr(12), y, (yr(40) - yr(12)) * b1, 80, 40, X.PAL.blue); small('BABIES', lerp(yr(12), yr(40), .5), y + 40, { size: 36, a: b1 }) }
  const b2 = sm(pr(t, tTh, tEi + .4)); if (b2 > 0) { rr(yr(40), y, (yr(85) - yr(40)) * b2, 80, 40, AMB); small('NO MORE BABIES', lerp(yr(40), yr(85), .5), y + 40, { size: 36, col: INK, a: b2 }) }
  const bu = pr(t, tEi - .1, tEi + .4); if (bu > 0) { X.bigNumber(80, 540, 1440, 'dark', { u: bu, suffix: 's', size: 220 }); small('THEY LIVE INTO THEIR', 540, 1290, { size: 40, a: bu }) }
  src('UNIV. OF EXETER · NATURE 2024', pr(t, t0 + .2, t0 + .6)) }
function sBoss(t) { // Granny leads the pod, a whip-pan in
  const t0 = T[5], lt = t - t0, tB = wt('boss', 5); const whip = 1 - oc(pr(t, t0, t0 + .35));
  cam(540 + whip * 500 + lt * 14, 1000, 1.02, () => { ocean(t, 'deep', { floor: 1 });
    [[240, 1240, .45, 1, 0], [160, 940, .4, 1, 1], [60, 1180, .3, 0, 2], [330, 1400, .28, 0, 3]].forEach(([x, y, s, adult, i]) => orca(x - 40, y, s, t, { calf: !adult, ph: i, mood: 'calm' }));
    orca(690, 1060, .95, t, { granny: 1, mood: t > tB - .15 ? 'smug' : 'calm', talk: talk(t, 5), rot: t > tB ? -.06 : 0 }) });
  if (t > tB - .15) X.poster('THE BOSS', 540, 380, { u: pr(t, tB - .15, tB + .4), size: 190 });
  else small('SO WHAT DOES SHE DO ALL DAY?', 540, 360, { size: 46, a: pr(lt, 0, .3), stroke: 1 }) }
function sSalmon(t) { // dark water: Granny leads the family along a draw-on route to a thin salmon shoal
  const t0 = T[6], lt = t - t0, tF = wt('family', 6), tSc = wt('scarce', 6);
  cam(540, 1000, 1 + .015 * lt, () => { ocean(t, 'dark', { ray: .08, vig: .65 });
    const route = [[120, 1500], [300, 1300], [540, 1240], [720, 1050], [880, 760]], k = sm(pr(t, t0 + .2, tSc));
    c.save(); c.setLineDash([2, 26]); c.lineCap = 'round'; c.strokeStyle = 'rgba(245,182,58,.9)'; c.lineWidth = 14; c.beginPath(); const tot = route.length - 1, up = k * tot; c.moveTo(...route[0]); for (let i = 1; i <= tot; i++) { const f = clamp(up - (i - 1)); if (f <= 0) break; c.lineTo(lerp(route[i - 1][0], route[i][0], f), lerp(route[i - 1][1], route[i][1], f)) } c.stroke(); c.restore();
    // shoal: only a few fish (scarce)
    const nF = t > tSc - .1 ? 3 : 9; for (let i = 0; i < nF; i++) salmon(820 + hsh(i) * 180 + Math.sin(t * 2 + i) * 10, 640 + hsh(i * 4) * 220, .8, t, 1); halo(880, 740, 260, '#ffcf6a', .25);
    const seg = Math.min(tot - 1, Math.floor(up)), f = up - seg, gx = lerp(route[seg][0], route[seg + 1][0], f), gy = lerp(route[seg][1], route[seg + 1][1], f);
    const ang = Math.atan2(route[seg + 1][1] - route[seg][1], route[seg + 1][0] - route[seg][0]);
    const fam = pr(t, tF - .3, tF + .2); [1, 2, 3].forEach(i => { c.save(); c.globalAlpha = fam; orca(gx - i * 150, gy + i * 110, .26 - i * .02, t, { calf: i > 1, ph: i, rot: ang, fast: 1 }); c.restore() });
    halo(gx, gy, 200, '#7fe3ff', .35); orca(gx, gy, .42, t, { granny: 1, rot: ang, fast: 1, mood: 'calm' }) });
  title('SHE KNOWS WHERE', 280, t, t0 - .05, { size: 110, col: CREAM }); title('THE SALMON HIDE', 400, t, wt('salmon', 6) - .1, { size: 110, col: AMB });
  if (t > tSc - .1) X.banner('FISH ARE SCARCE', 540, 1560, { u: pr(t, tSc - .1, tSc + .3), kind: 'blue', size: 80 });
  src('EXETER & YORK 2019 · PNAS', pr(t, t0 + .2, t0 + .6)) }
function sShare(t) { // Granny shares her salmon with a grandcalf, warm light
  const t0 = T[7], lt = t - t0, tG = wt('grandbabies', 7), tA = wt('always', 7); const give = sm(pr(t, tG - .6, tG + .3));
  cam(540, 1000, 1.08 - .015 * lt, () => { ocean(t, 'warm', { ray: .26, floor: 1 }); halo(540, 900, 700, '#ffd58a', .28 + .15 * give);
    orca(400, 980, .95, t, { granny: 1, mood: t > tG - .2 ? 'happy' : 'calm', talk: talk(t, 7), look: 1 });
    orca(840, 1340, .45, t, { calf: 1, flip: 1, mood: give > .8 ? 'happy' : 'shock', ph: 2 });
    salmon(lerp(720, 770, give), lerp(1010, 1290, give), .9, t) });
  title('AND HER SALMON?', 300, t, t0 - .05, { size: 120, col: CREAM, t1: tG - .3 });
  if (t > tG - .3) title('SHARED WITH THE GRANDKIDS', 300, t, tG - .3, { size: 96, col: AMB, max: 980 });
  if (t > tA - .15) X.stamp('ALWAYS', 540, 1560, { u: pr(t, tA - .15, tA + .3), color: 'amber', size: 70, rot: -5, mode: 'dark' }) }
function sLoss(t) { // Granny drifts up into the light and fades; the calf alone; risk rises
  const t0 = T[8], lt = t - t0, tD = wt('dies', 8), tG = wt('grandcalves', 8), tFar = wt('far', 8), tY = wt('years', 8); const gone = sm(pr(t, tD - .2, tD + 1.6));
  cam(540, 1000, 1 + .01 * lt, () => { ocean(t, 'dark', { ray: .2 * (1 - gone) + .06, vig: .7 });
    halo(540, 200, 700, '#cfefff', .3 * gone); c.save(); c.globalAlpha = 1 - gone; orca(560, lerp(900, 380, gone), .8, t, { granny: 1, mood: 'calm', rot: -.15 * gone }); c.restore();
    orca(520, 1330, .42, t, { calf: 1, mood: t > tG ? 'sad' : 'calm', ph: 1, look: 0 }) });
  // risk line (qualitative: rises, for two years)
  const ru = pr(t, tFar - .2, tY); if (ru > 0) { c.save(); c.globalAlpha = clamp(ru * 3); const x0 = 180, x1 = 900, y0 = 1620; ln([[x0, y0], [x1, y0]], 4, 'rgba(244,241,230,.35)'); c.beginPath(); c.moveTo(x0, y0 - 40); for (let k = 0; k <= 40; k++) { const u = k / 40; if (u > ru) break; c.lineTo(lerp(x0, x1, u), y0 - 40 - 200 * Math.sin(Math.min(1, u * 1.3) * Math.PI / 2)) } c.strokeStyle = CORAL; c.lineWidth = 12; c.lineCap = 'round'; c.stroke(); small('CALF\'S RISK OF DEATH', 540, y0 + 44, { size: 30, col: 'rgba(244,241,230,.75)' }); c.restore() }
  if (t > tY - .2) X.bubble('2 YRS', 900, 1340, { u: pr(t, tY - .2, tY + .2), r: 90, color: 'blue' });
  if (t > tD - .1) title('WHEN GRANDMA IS GONE...', 280, t, tD - .1, { size: 100, col: CREAM });
  src('36 YEARS OF DATA · PNAS 2019', pr(t, t0 + .2, t0 + .6)) }
function sPay(t) { // payoff: dawn at the surface, the family together; GRANDMAS.
  const t0 = T[9], lt = t - t0, tEnd = wt('end', 9), tIn = wt('invented', 9), tG = wt('grandmas', 9);
  cam(540 + 10 * lt, 1000, 1 + .02 * lt, () => { ocean(t, 'dawn', { ray: .3, vig: .3 }); el(540, 200, 220, 220, '#fff0c4'); halo(540, 200, 700, '#ffe08a', .6);
    // surface line
    c.fillStyle = 'rgba(255,240,210,.35)'; c.beginPath(); c.moveTo(-400, 420); for (let x = -400; x <= W + 400; x += 40) c.lineTo(x, 420 + Math.sin(x * .02 + t * 1.5) * 10); c.lineTo(W + 400, 440); c.lineTo(-400, 440); c.fill();
    [[250, 1380, .4, 0], [880, 1250, .34, 1], [760, 1560, .3, 2]].forEach(([x, y, s, i]) => orca(x, y, s, t, { calf: i > 0, ph: i, mood: 'happy', flip: i === 1 }));
    orca(540, 1000, .9, t, { granny: 1, mood: t > tG - .1 ? 'happy' : 'calm', rot: -.04 }) });
  // light-leak sweep on GRANDMAS
  const lk = pr(t, tG - .2, tG + .9); if (lk > 0 && lk < 1) { c.save(); c.globalCompositeOperation = 'screen'; const x = lerp(-400, W + 400, lk); const q = c.createLinearGradient(x - 300, 0, x + 300, 0); q.addColorStop(0, 'rgba(255,200,120,0)'); q.addColorStop(.5, 'rgba(255,230,170,.7)'); q.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore() }
  title('NOT THE END', 560, t, t0 - .05, { size: 130, col: '#fff', t1: tIn - .2 }); if (t < tIn - .2) small('OF THE STORY...', 540, 680, { size: 50, a: pr(t, tEnd, tEnd + .3), stroke: 1 });
  if (t > tIn - .2) title('HOW NATURE INVENTED...', 560, t, tIn - .2, { size: 96, col: '#fff', t1: tG - .1 });
  X.poster('GRANDMAS.', 540, 600, { u: pr(t, tG - .1, tG + .5), size: 200 }) }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  [[0, sHook], [T[1] - .3, sSix, 1], [T[2] - .06, sGranny, 1], [T[3] - .06, sEvo, 1], [T[4] - .06, sLife, 1], [T[5] - .04, sBoss], [T[6] - .06, sSalmon, 1], [T[7] - .06, sShare, 1], [T[8] - .08, sLoss, 1], [T[9] - .1, sPay, 1]].forEach(([a, f, w], i) => { SC.push([a, f]); if (w) WIPE[i] = 1 });
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(thousand|SIX|menopause!|WHALES\.|sixty-two\.\.\.|years!|MORE|eighties!|BOSS!|scarce!|grandbabies\.\.\.|always\.|dies\.|two|grandmas!)$/i;
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  c.save(); const bz = 1.01 + .008 * Math.sin(t * 1.1); c.translate(W / 2 + 3 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  const u = WIPE[i] ? pr(t, SC[i][0], SC[i][0] + .45) : 1;
  if (u < 1) bubbleWipe(i, t); else SC[i][1](t);
  c.restore();
  X.caption(G, t, KEY, W, 1760, 'n') }
export const cues = [];
