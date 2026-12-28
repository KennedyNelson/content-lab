// 2026-12-28 FunWithKen (YouTube Short), Type 2 relatable comedy with real facts (lane C everyday mystery, the week between Christmas and New Year): "Blursday"
// Family F comic & illustration: styles-pack Comic Art in a NEW "Sunday newspaper strip" look (yellowed newsprint, heavy brush ink, Ben-Day halftone shading,
// 2-3 px print misregistration, panel slides with ink gutters). Own comic rigs: Kalu (dark brown skin, NEW look: curly top with a sleep-flattened side,
// mustard hoodie, teal striped pyjamas, odd socks, red plaid blanket) and personified tear-off day cards (MON grumpy, TUE sad, WED blank, FRI party). NOT the stickman engine or looks.js.
// Sources (episodes/2026-12-28-blursday/script.json): Ellis, Wiseman & Jenkins 2015, PLoS ONE 10(8):e0134555 "Mental Representations of Weekdays";
// HuffPost UK (Ali Ross, UKCP: losing track of the day "a sign of switching off").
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
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .35 + .65 * Math.abs(Math.sin((t - w.s) * 13 + .7)) : 0 };
// newsprint palette
const INK = '#16121c', PAPER = '#f4e9cf', PAPER2 = '#eadcb8', RED = '#e2483d', BLUE = '#2f6fd6', YEL = '#ffd23f', AMB = '#F5B63A', CREAM = '#fff6e2', TEAL = '#2aa39a', MUST = '#e8a93a', MUSTD = '#c4841f', SKIN = '#6b4026', SKIND = '#55311c', HAIR = '#1a1210', GREY = '#b9b2a3', LAV = '#b9a6f0', MINT = '#4cc59a';
function layer(w, h, fn) { const k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d'); fn(g, w, h); return k }
const el = (x, y, rx, ry, col, rot = 0, g = c) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); g.fill() };
const ln = (pts, w, col, g = c) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? g.quadraticCurveTo(...p) : p.length === 6 ? g.bezierCurveTo(...p) : g.lineTo(...p)) : g.moveTo(...p)); g.stroke() };
// ink line: dark outline under a coloured stroke (brush-pen limb)
const iln = (pts, w, col, g = c) => { ln(pts, w + 12, INK, g); ln(pts, w, col, g) };
// inked shape: misregistered colour ghost, flat fill, heavy ink outline
function ink(build, fill, o = {}) { const g = o.g || c; g.save(); if (!o.noGhost) { g.save(); g.translate(3, 2); build(g); g.fillStyle = 'rgba(226,72,61,.22)'; g.fill(); g.restore() } build(g); g.fillStyle = fill; g.fill(); if (o.dots) { g.save(); g.clip(); dots(g, o.dots, o.step || 16, o.r || 5, o.dir || [.3, .9]); g.restore() } g.lineWidth = o.lw || 9; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); g.restore() }
const E2 = (x, y, rx, ry, rot = 0) => (g) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7) };
const RR = (x, y, w, h, r) => (g) => { g.beginPath(); g.roundRect(x, y, w, h, r) };
const PT = (d) => (g) => { g.beginPath(); const p = new Path2D(d); g.__p = p; g.rect(0, 0, 0, 0); g.closePath(); g.__d = d };
function inkP(d, fill, o = {}) { const g = o.g || c, p = new Path2D(d); g.save(); if (!o.noGhost) { g.save(); g.translate(3, 2); g.fillStyle = 'rgba(226,72,61,.22)'; g.fill(p); g.restore() } g.fillStyle = fill; g.fill(p); if (o.dots) { g.save(); g.clip(p); dots(g, o.dots, o.step || 16, o.r || 5, o.dir || [.3, .9]); g.restore() } g.lineWidth = o.lw || 9; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(p); g.restore() }
// Ben-Day halftone dots inside the current clip (bigger dots further along dir)
function dots(g, col, step, maxR, dir) { g.fillStyle = col; const b = g.getTransform(); g.setTransform(1, 0, 0, 1, 0, 0); for (let y = -step; y < H + step; y += step) for (let x = (Math.round(y / step) % 2 ? step / 2 : 0) - step; x < W + step; x += step) { const k = clamp((x * dir[0] + y * dir[1]) / (W * dir[0] + H * dir[1])); const r = maxR * (.25 + .75 * k); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.setTransform(b) }
function paper(g, w, h, tone = PAPER) { g.fillStyle = tone; g.fillRect(0, 0, w, h); g.save(); g.globalAlpha = .12; for (let i = 0; i < 2600; i++) { g.fillStyle = hsh(i) > .5 ? '#8a7a55' : '#fffaf0'; g.fillRect(hsh(i * 3) * w, hsh(i * 7) * h, 2 + hsh(i * 9) * 3, 1.5) } g.restore(); g.save(); g.globalAlpha = .07; g.fillStyle = '#6b5a35'; for (let y = 0; y < h; y += 18) for (let x = (y / 18) % 2 ? 9 : 0; x < w; x += 18) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill() } g.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .22); if (u <= 0) return; const out = o.t1 ? 1 - pr(t, o.t1, o.t1 + .14) : 1; if (out <= 0) return; c.save(); c.translate(o.x || W / 2, y); c.rotate(o.rot == null ? -.025 : o.rot); const z = lerp(1.3, 1, ob(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * out; const s = o.size || 140; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 960, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .16; c.strokeStyle = INK; c.strokeText(text, 4, 6); c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px ${o.font || 'Inter'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; if (o.st) { c.lineJoin = 'round'; c.lineWidth = o.st; c.strokeStyle = INK; c.strokeText(text, x, y) } c.fillStyle = o.col || INK; c.fillText(text, x, y); c.restore() };
const letter = (text, x, y, o = {}) => small(text, x, y, { font: 'Comic Relief', w: 700, ...o });
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .35) => { const v = c.createRadialGradient(W / 2, H * .46, H * .3, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(40,24,10,0)'); v.addColorStop(1, `rgba(40,24,10,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
const src = (text, a) => { c.save(); c.globalAlpha = clamp(a); c.font = '700 24px "DejaVu Sans Mono"'; c.textAlign = 'right'; c.fillStyle = 'rgba(22,18,28,.62)'; c.fillText(text, W - 60, 102); c.restore() };
const tagP = (text, a) => { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.font = '900 30px Inter'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = BLUE; c.fillText(text, 64, 152); c.fillRect(64, 176, c.measureText(text).width * clamp(a * 1.4), 5); c.restore() };
// comic speech/thought bubble (story device, not a caption)
function speech(text, x, y, tx, ty, u, o = {}) { if (u <= 0) return; c.save(); c.translate(x, y); const z = ob(u); c.scale(z, z); c.globalAlpha = clamp(u * 3); c.font = `700 ${o.size || 56}px "Comic Relief"`; const lines = text.split('|'); const w = Math.max(...lines.map(s => c.measureText(s).width)) + 90, h = lines.length * (o.size || 56) * 1.2 + 60;
  const d = `M${-w / 2},${-h / 2 + 40}Q${-w / 2},${-h / 2} ${-w / 2 + 40},${-h / 2}L${w / 2 - 40},${-h / 2}Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 40}L${w / 2},${h / 2 - 40}Q${w / 2},${h / 2} ${w / 2 - 40},${h / 2}L${(tx - x) * .25 + 40},${h / 2}L${tx - x},${ty - y}L${(tx - x) * .25 - 30},${h / 2}L${-w / 2 + 40},${h / 2}Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 40}Z`;
  inkP(d, '#fffdf6', { lw: 8 }); c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((s, i) => { const yy = (i - (lines.length - 1) / 2) * (o.size || 56) * 1.2; if (o.key && s.includes(o.key)) { const [a, b] = s.split(o.key); const wa = c.measureText(a).width, wk = c.measureText(o.key).width, wb = c.measureText(b).width, x0 = -(wa + wk + wb) / 2; c.textAlign = 'left'; c.fillStyle = INK; c.fillText(a, x0, yy); c.fillStyle = RED; c.fillText(o.key, x0 + wa, yy); c.fillStyle = INK; c.fillText(b, x0 + wa + wk, yy); c.textAlign = 'center' } else { c.fillStyle = INK; c.fillText(s, 0, yy) } }); c.restore() }
// ---------------- Kalu (origin = neck base; seated pose) ----------------
// mood: sleepy|confused|panic|pity|deadpan|horror|shout|asleep|happy ; arms: cake|down|hair|pat|shrug|blanket ; look [x,y]
function kalu(x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); const br = Math.sin(t * 2.2) * 4, m = o.mood || 'sleepy', mo = o.mouth || 0;
  // hood behind the neck
  ink(E2(0, 10, 150, 60), MUSTD);
  // torso (hoodie)
  inkP('M-190,20C-230,120,-240,300,-230,430L230,430C240,300,230,120,190,20C110,-10,-110,-10,-190,20Z', MUST, { dots: 'rgba(160,96,20,.55)', step: 15, r: 5, dir: [.9, .3] });
  // hoodie pocket + strings
  ln([[-110, 300], [-90, 250], [90, 250], [110, 300]], 7, INK); ln([[-40, 40], [-46, 150]], 6, '#fff6e2'); ln([[40, 40], [46, 150]], 6, '#fff6e2'); el(-46, 154, 8, 10, '#fff6e2'); el(46, 154, 8, 10, '#fff6e2');
  // arms
  const ar = o.arms || 'down', wv = Math.sin(t * 9) * 10;
  const arm = (pts, hx, hy) => { iln(pts, 62, MUST); ink(E2(hx, hy, 40, 36), SKIN, { lw: 7 }) };
  if (ar === 'down') { arm([[-180, 80], [-230, 260], [-160, 380]], -150, 390); arm([[180, 80], [230, 260], [160, 380]], 150, 390) }
  else if (ar === 'cake') { arm([[-180, 80], [-220, 260], [-60, 330]], -40, 335); arm([[180, 80], [240, 240], [190, 120]], 186, 110);
    // plate + cake slice in the left hand, fork in the right
    ink(E2(-30, 318, 110, 26), '#fffdf6', { lw: 7 }); inkP('M-80,300L-10,250L20,300Z', '#8a4b2c', { lw: 6 }); ln([[-75, 296], [12, 296]], 8, '#fff6e2'); ln([[190, 100], [210, 20]], 8, '#cfd6dc'); }
  else if (ar === 'hair') { arm([[-180, 80], [-290, -60], [-170, -230 + wv]], -160, -240 + wv); arm([[180, 80], [290, -60], [170, -230 - wv]], 160, -240 - wv) }
  else if (ar === 'pat') { arm([[-180, 80], [-230, 260], [-160, 380]], -150, 390); const p = Math.sin(t * 8) * 16; arm([[180, 80], [300, 120], [400, 40 + p]], 410, 30 + p) }
  else if (ar === 'shrug') { arm([[-180, 80], [-300, 140], [-330, 10 + wv * .3]], -335, 0); arm([[180, 80], [300, 140], [330, 10 - wv * .3]], 335, 0) }
  else if (ar === 'blanket') { }
  // neck + head
  c.save(); c.translate(0, br * .4 + (o.headY || 0)); c.rotate(o.tilt || 0);
  ink(RR(-44, -70, 88, 90, 30), SKIND, { lw: 7 });
  ink(E2(-142, -190, 30, 40), SKIN, { lw: 7 }); ink(E2(142, -190, 30, 40), SKIN, { lw: 7 });
  ink(E2(0, -200, 140, 160), SKIN, { dots: 'rgba(40,20,10,.35)', step: 13, r: 4, dir: [-.8, .5] });
  // hair: curly top, sleep-flattened left side, cowlick
  c.save(); const curls = [[-110, -300, 46], [-60, -340, 52], [0, -352, 56], [60, -340, 52], [112, -305, 48], [140, -250, 34], [-130, -262, 26], [20, -310, 40], [-30, -305, 40], [80, -300, 40]];
  curls.forEach(([a, b, r]) => ink(E2(a, b, r, r * .9), HAIR, { lw: 7, noGhost: 1 })); curls.forEach(([a, b, r]) => el(a, b, r - 6, r * .9 - 6, HAIR));
  ln([[0, -390], [30, -440, 10, -470]], 12, HAIR); ln([[-150, -280], [-120, -300, -80, -300]], 10, HAIR); c.restore();
  // face
  const lk = o.look || [0, 0], bl = Math.abs(Math.sin(t * .8 + 2)) > .987 && !o.noBlink;
  [-1, 1].forEach(d => { const ex = d * 56, ey = -200; const big = m === 'panic' || m === 'horror' || m === 'shout' ? 1.22 : 1;
    if (m === 'asleep' || m === 'happy') ln([[ex - 26, ey + 4], [ex, ey + (m === 'happy' ? -18 : 16), ex + 26, ey + 4]], 9, INK);
    else if (bl) ln([[ex - 26, ey], [ex + 26, ey]], 8, INK);
    else { ink(E2(ex, ey, 34 * big, 38 * big), '#fffdf6', { lw: 6, noGhost: 1 }); el(ex + lk[0] * 12, ey + lk[1] * 14, 14 * big, 16 * big, INK); el(ex + lk[0] * 12 - 5, ey + lk[1] * 14 - 6, 5, 5, '#fff');
      if (m === 'sleepy' || m === 'deadpan') { c.fillStyle = SKIN; c.fillRect(ex - 40, ey - 46, 80, m === 'sleepy' ? 44 : 36); ln([[ex - 36, ey - (m === 'sleepy' ? 2 : 10)], [ex + 36, ey - (m === 'sleepy' ? 2 : 10)]], 7, INK) }
      if (m === 'pity') { c.save(); c.translate(ex, ey - 30); c.rotate(d * .3); c.fillStyle = SKIN; c.fillRect(-42, -26, 84, 26); c.restore() } }
    // brows
    c.save(); c.translate(ex, ey - 62 - (m === 'panic' || m === 'horror' ? 16 : 0)); const rot = { pity: d * .4, confused: d === -1 ? -.3 : .15, shout: d * -.4, deadpan: 0, horror: d * .25, panic: d * .2 }[m] || 0; c.rotate(rot); ln([[-28, 0], [28, 0]], 12, HAIR); c.restore() });
  // nose
  ln([[-6, -170], [-18, -130, 4, -128]], 7, SKIND);
  c.save(); c.translate(0, -88);
  if (m === 'panic' || m === 'horror' || m === 'shout') { const k = Math.max(mo, m === 'shout' ? .7 : .45); ink(E2(0, 4, 30 + 10 * k, 16 + 34 * k), '#5a1a24', { lw: 7, noGhost: 1 }); el(0, 16 + 18 * k, 16, 8, '#ff8a8a') }
  else if (mo > .06) { ink(E2(0, 2, 32, 8 + 22 * mo), '#5a1a24', { lw: 6, noGhost: 1 }) }
  else if (m === 'asleep' || m === 'happy') ln([[-30, -4], [0, 22, 30, -4]], 8, INK);
  else if (m === 'pity') ln([[-28, 14], [0, -4, 28, 14]], 8, INK);
  else if (m === 'confused') ln([[-28, 4], [-6, -6, 10, 6], [20, 12, 30, 0]], 7, INK);
  else if (m === 'deadpan') ln([[-26, 4], [26, 4]], 8, INK);
  else ln([[-24, 0], [0, 8, 24, 0]], 7, INK);
  c.restore();
  if (m === 'asleep') { [0, 1, 2].forEach(k => { const v = (t * .45 + k / 3) % 1; letter('z', 150 + v * 80, -330 - v * 160, { size: 40 + 30 * v, a: Math.sin(Math.PI * v), col: INK }) }) }
  if (o.sweat) { const v = (t * 1.3) % 1; inkP(`M${150},${-300 + v * 40}C${165},${-270 + v * 40},${170},${-255 + v * 40},${150},${-245 + v * 40}C${130},${-255 + v * 40},${135},${-270 + v * 40},${150},${-300 + v * 40}Z`, '#bfe6ff', { lw: 5, noGhost: 1 }) }
  c.restore(); c.restore() }
// ---------------- day cards (tear-off calendar pages with faces) ----------------
// mood: grumpy|sad|blank|party|plain|wed ; col header colour
function day(x, y, s, label, mood, col, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.globalAlpha = o.a == null ? 1 : clamp(o.a);
  const blank = mood === 'blank';
  if (blank) { c.save(); c.setLineDash([22, 16]); c.lineWidth = 8; c.strokeStyle = 'rgba(22,18,28,.45)'; c.beginPath(); c.roundRect(-110, -140, 220, 280, 20); c.stroke(); c.restore(); small(label, 0, -100, { font: 'Anton', w: 400, size: 54, col: 'rgba(22,18,28,.35)' }); c.restore(); return }
  ink(RR(-110, -140, 220, 280, 20), '#fffdf6', { lw: 8 }); c.save(); c.beginPath(); c.roundRect(-110, -140, 220, 280, 20); c.clip(); c.fillStyle = col; c.fillRect(-110, -140, 220, 80); c.restore(); ln([[-110, -60], [110, -60]], 7, INK);
  [-60, 0, 60].forEach(k => { el(k, -140, 10, 10, '#fffdf6'); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.arc(k, -140, 10, 0, 7); c.stroke() });
  small(label, 0, -98, { font: 'Anton', w: 400, size: 54, col: '#fffdf6', st: 8 });
  if (mood === 'wed') { small('?', 0, 40, { font: 'Anton', w: 400, size: 120, col: 'rgba(22,18,28,.25)' }); c.restore(); return }
  const fy = 30, b = Math.sin(t * 3 + x) * 3;
  if (mood === 'grumpy') { [-1, 1].forEach(d => { el(d * 40, fy - 10 + b, 13, 15, INK); ln([[d * 62, fy - 40], [d * 20, fy - 30]], 9, INK) }); ln([[-34, fy + 52], [0, fy + 30, 34, fy + 52]], 9, INK) }
  else if (mood === 'sad') { [-1, 1].forEach(d => { el(d * 40, fy - 8 + b, 13, 15, INK); ln([[d * 60, fy - 46], [d * 22, fy - 36]], 8, INK) }); ln([[-30, fy + 54], [0, fy + 36, 30, fy + 54]], 8, INK); const v = (t * 1.1) % 1; inkP(`M${48},${fy + 6 + v * 50}c8,14 10,22 0,26c-10,-4 -8,-12 0,-26z`, '#9fd6ff', { lw: 4, noGhost: 1 }) }
  else if (mood === 'party') { [-1, 1].forEach(d => ln([[d * 40 - 16, fy - 4], [d * 40, fy - 22, d * 40 + 16, fy - 4]], 9, INK)); ink(E2(0, fy + 40, 40, 26 + 6 * Math.abs(Math.sin(t * 6))), '#5a1a24', { lw: 6, noGhost: 1 }); inkP('M-60,-170L0,-270L60,-170Z', RED, { lw: 7, dots: 'rgba(255,210,63,.9)', step: 14, r: 5 }) }
  else { [-1, 1].forEach(d => el(d * 40, fy - 6 + b, 12, 14, INK)); ln([[-26, fy + 44], [26, fy + 44]], 8, INK) }
  c.restore() }
const rain = (x, y, s, t, a = 1) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); ink(E2(-50, 0, 60, 44), '#8d93a8'); ink(E2(30, -14, 70, 54), '#8d93a8'); ink(E2(90, 10, 50, 38), '#8d93a8'); c.restore(); for (let i = 0; i < 7; i++) { const v = (t * 1.6 + hsh(i)) % 1; c.save(); c.globalAlpha = a * (1 - v); ln([[x - 90 * s + i * 30 * s, y + 50 * s + v * 140 * s], [x - 96 * s + i * 30 * s, y + 80 * s + v * 140 * s]], 6, '#6aa8e8'); c.restore() } };
const confetti = (x, y, t, a = 1, n = 16) => { if (a <= 0) return; for (let i = 0; i < n; i++) { const v = (t * .5 + hsh(i)) % 1, px = x + (hsh(i * 3) - .5) * 420 + Math.sin(t * 2 + i) * 20, py = y - 220 + v * 380; c.save(); c.globalAlpha = a * Math.sin(Math.PI * v); c.translate(px, py); c.rotate(t * 3 + i); c.fillStyle = [RED, YEL, BLUE, MINT][i % 4]; c.fillRect(-9, -5, 18, 10); c.restore() } };
// ---------------- living room (comic) ----------------
function setRoom(g, w) { paper(g, w, H, '#f6dfa0');
  // halftone wall shading
  g.save(); g.beginPath(); g.rect(0, 0, w, 1180); g.clip(); dots(g, 'rgba(214,150,60,.35)', 22, 8, [.2, .9]); g.restore();
  // window: flat grey winter sky (time of day? who knows)
  inkP('M640,230L1000,230L1000,720L640,720Z', '#c9d3dc', { g, dots: 'rgba(120,140,160,.4)', step: 18, r: 6, dir: [0, 1] }); ln([[820, 230], [820, 720]], 10, INK, g); ln([[640, 475], [1000, 475]], 10, INK, g);
  inkP('M610,200L1030,200L1030,230L610,230Z', '#b35a3a', { g, lw: 7 });
  // wall calendar (December, days crossed out in a mess)
  inkP('M120,250L440,250L440,660L120,660Z', '#fffdf6', { g }); g.fillStyle = RED; g.fillRect(124, 254, 312, 84); g.font = '64px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = INK; g.strokeText('DEC', 280, 298); g.fillStyle = '#fffdf6'; g.fillText('DEC', 280, 298); g.lineWidth = 7; g.strokeRect(120, 250, 320, 410);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const x = 146 + k * 42, y = 370 + r * 56, n = r * 7 + k - 1; if (n < 1 || n > 31) continue; g.font = '700 22px Inter'; g.fillStyle = INK; g.fillText(String(n), x + 8, y + 10); if (n >= 24 && n <= 27) { g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 6, y - 6); g.lineTo(x + 22, y + 24); g.moveTo(x + 22, y - 6); g.lineTo(x - 6, y + 24); g.stroke() } if (n >= 28) { g.fillStyle = '#2f6fd6'; g.font = '900 26px Inter'; g.fillText('?', x + 9, y + 10) } }
  // floor lamp + tinsel + small tree
  ln([[560, 1180], [560, 520]], 12, INK, g); inkP('M490,520L630,520L600,430L520,430Z', YEL, { g, lw: 8 });
  g.save(); g.strokeStyle = '#e2483d'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 170); for (let x = 0; x <= w; x += 20) g.lineTo(x, 170 + 40 * Math.sin(x / w * Math.PI)); g.stroke(); g.restore();
  // floor
  g.fillStyle = '#b97a4a'; g.fillRect(0, 1180, w, H - 1180); g.save(); g.beginPath(); g.rect(0, 1180, w, H - 1180); g.clip(); dots(g, 'rgba(90,45,20,.4)', 20, 7, [0, 1]); g.restore(); ln([[0, 1180], [w, 1180]], 9, INK, g);
  // rug
  inkP('M80,1560C80,1500,1000,1500,1000,1560C1000,1640,80,1640,80,1560Z', '#2aa39a', { g, dots: 'rgba(20,90,80,.5)', step: 16, r: 5 });
  // sofa
  inkP('M40,820C40,760,1040,760,1040,820L1040,1240L40,1240Z', RED, { g, dots: 'rgba(130,25,20,.45)', step: 16, r: 6, dir: [.2, .9] });
  inkP('M0,940C0,900,120,900,120,940L120,1300L0,1300Z', '#c63a30', { g }); inkP('M960,940C960,900,1080,900,1080,940L1080,1300L960,1300Z', '#c63a30', { g });
  inkP('M110,1080L970,1080L970,1250L110,1250Z', '#d4433a', { g }); ln([[540, 1080], [540, 1250]], 7, INK, g);
  // side table with leftovers
  inkP('M820,1300L1040,1300L1040,1330L820,1330Z', '#7a4a2a', { g, lw: 7 }); ln([[840, 1330], [840, 1480]], 10, INK, g); ln([[1020, 1330], [1020, 1480]], 10, INK, g);
  inkP('M850,1300L850,1250L940,1250L940,1300Z', '#2f6fd6', { g, lw: 6 }); inkP('M960,1300L960,1230L1010,1230L1010,1300Z', '#fffdf6', { g, lw: 6 }) }
const room = (t, lamp = .6) => { c.drawImage(LAY.room, 0, 0); c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(560, 470, 10, 560, 470, 420); q.addColorStop(0, `rgba(255,220,120,${.55 * lamp})`); q.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore() };
const blanket = (y = 1180, a = 1) => { c.save(); c.globalAlpha = a; inkP(`M150,${y}C300,${y - 60},780,${y - 60},930,${y}L960,${y + 200}L120,${y + 200}Z`, '#b8322c', { dots: 'rgba(255,214,120,.35)', step: 18, r: 5, dir: [.5, .5] }); c.save(); c.globalAlpha = .5 * a; [0, 1, 2].forEach(k => ln([[200 + k * 260, y - 30], [220 + k * 260, y + 190]], 10, '#ffd23f')); ln([[150, y + 80], [940, y + 70]], 10, '#ffd23f'); c.restore(); c.restore() };
const legs = () => { iln([[420, 1180], [380, 1420]], 70, TEAL); iln([[660, 1180], [700, 1420]], 70, TEAL); c.save(); c.globalAlpha = .5; [0, 1, 2].forEach(k => { ln([[410 - k * 10, 1220 + k * 60], [450 - k * 10, 1225 + k * 60]], 8, '#16525c'); ln([[650 + k * 10, 1220 + k * 60], [690 + k * 10, 1225 + k * 60]], 8, '#16525c') }); c.restore(); ink(E2(370, 1440, 62, 34), '#ffd23f', { lw: 7 }); ink(E2(712, 1440, 62, 34), '#2f6fd6', { lw: 7 }) };
// comic board (newsprint page)
function board(t, tone = PAPER) { c.drawImage(tone === PAPER ? LAY.paper : LAY.paperB, 0, 0) }
// panel frame: thick ink border with a small white gutter (comic page look)
function frame() { c.save(); c.lineWidth = 16; c.strokeStyle = INK; c.strokeRect(24, 24, W - 48, H - 48); c.lineWidth = 24; c.strokeStyle = '#fffaf0'; c.strokeRect(0, 0, W, H); c.restore() }
// ---------------- scenes ----------------
function sHook(t) { const nb = wt('nobody', 0) - .12, u = sm(pr(t, 0, E[0]));
  cam(540, lerp(980, 930, u), lerp(1.0, 1.07, u), () => { room(t); legs(); kalu(540, 820, 1.0, t, { mood: t > nb ? 'confused' : 'sleepy', arms: 'cake', look: [-.3, -.4], mouth: 0 }); blanket(1190) });
  // the calendar's question marks pop on NOBODY
  if (t > nb) { [0, 1, 2].forEach(k => { const a = pr(t, nb + k * .12, nb + k * .12 + .25); c.save(); c.translate(lerp(160, 470, k / 2), 760 - 60 * k); c.rotate((k - 1) * .25); c.scale(ob(a), ob(a)); small('?', 0, 0, { font: 'Anton', w: 400, size: 120, col: YEL, st: 14, a }); c.restore() }) }
  vig(.3); frame();
  title('NOBODY KNOWS', 250, t, -1, { size: 150 }); title('WHAT DAY IT IS', 410, t, -1, { size: 150, col: AMB }) }
function sGroggy(t) { const sa = wt('saturday', 1) - .1, su = wt('sunday', 1) - .1, de = wt('december', 1) - .15, pan = t > de, sh = pan && t < de + .25 ? 4 * Math.sin(t * 80) : 0;
  const z = lerp(1.75, 1.85, pr(t, T[1], de)) - .35 * oc(pr(t, de, de + .35));
  cam(540 + sh, lerp(600, 680, pr(t, de, de + .35)), z, () => { room(t); legs(); kalu(540, 820, 1.0, t, { mood: pan ? 'panic' : t > su ? 'confused' : 'sleepy', arms: pan ? 'hair' : 'cake', look: pan ? [0, 0] : [.4, -.5], mouth: talk(t, 1), sweat: pan }); blanket(1190) });
  // pages fly off the wall calendar when he panics
  if (pan) for (let i = 0; i < 8; i++) { const v = pr(t, de + i * .08, de + i * .08 + 1.6); if (v <= 0 || v >= 1) continue; c.save(); c.globalAlpha = 1 - v; c.translate(lerp(160, 140 + 900 * hsh(i), v), lerp(560, -100 + 400 * hsh(i * 5), oc(v))); c.rotate(v * 6 * (hsh(i) - .5)); inkP('M-60,-70L60,-70L60,70L-60,70Z', '#fffdf6', { lw: 6 }); c.fillStyle = RED; c.fillRect(-56, -66, 112, 28); small(String(26 + (i % 6)), 0, 15, { font: 'Anton', w: 400, size: 64, col: INK }); c.restore() }
  if (t > sa && !pan) speech('SATURDAY?', 300, 330, 430, 520, pr(t, sa, sa + .2), { size: 52 });
  if (t > su && !pan) speech('SUNDAY?', 790, 300, 640, 520, pr(t, su, su + .2), { size: 52 });
  vig(.3); frame();
  if (pan) title('STILL DECEMBER?!', 300, t, de, { size: 160, col: AMB }) }
function sAsked(t) { const th = wt('thousand', 2) - .2, sn = wt('sneaky', 2) - .15, fe = wt('feel', 2) - .1, g = sm(pr(t, sn - .2, sn + .4));
  board(t); tagP('THE STUDY · 2009', pr(t, T[2], T[2] + .3)); src('ELLIS, WISEMAN & JENKINS · PLOS ONE 2015', pr(t, T[2], T[2] + .3));
  title('SCIENTISTS TESTED IT', 330, t, T[2] + .05, { size: 120, col: CREAM, t1: th - .1 });
  // 1,115 people: a grid of little heads drawing in
  const n = Math.round(1115 * oc(pr(t, th, th + 1.0))), sh = lerp(0, -260, g);
  if (t > th - .1) { c.save(); c.translate(0, sh); c.globalAlpha = 1 - .55 * g; for (let i = 0; i < 120; i++) { const a = pr(t, th + i * .008, th + i * .008 + .2), cx = 150 + (i % 12) * 71, cy = 640 + Math.floor(i / 12) * 64; if (a <= 0) continue; c.save(); c.translate(cx, cy); c.scale(ob(a), ob(a)); el(0, -12, 16, 16, [SKIN, '#c98b5a', '#8a5a3a', '#e0b08a'][i % 4]); el(0, 18, 22, 14, [BLUE, RED, TEAL, MUST][i % 4]); c.restore() } c.restore();
    c.save(); c.translate(540, 1390 + sh * .6); c.font = '210px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 28; c.strokeStyle = INK; const s = n.toLocaleString('en-US'); c.globalAlpha = 1 - g; c.strokeText(s, 0, 0); c.fillStyle = AMB; c.fillText(s, 0, 0); c.restore(); small('PEOPLE', 540, 1520 + sh * .6, { size: 52, w: 900, a: pr(t, th + .3, th + .6) * (1 - g) }) }
  if (t > sn - .2) speech('WHAT DAY DOES IT|FEEL LIKE?', 540, 1080, 420, 1350, pr(t, sn - .1, sn + .2), { size: 72, key: t > fe ? 'FEEL' : '@@' });
  frame() }
const WEEK = [['MON', BLUE], ['TUE', TEAL], ['WED', MUST], ['THU', '#8a5ac9'], ['FRI', RED]];
function sTuesday(t) { const tu = wt('tuesday', 3) - .1, sx = wt('sixtyfive', 3) - .1, di = wt('different', 3) - .1, lift = sm(pr(t, tu, tu + .4));
  board(t); tagP('A NORMAL WEEK', pr(t, T[3], T[3] + .3)); src('1,115 PEOPLE · MAY 2009', pr(t, T[3], T[3] + .3));
  WEEK.forEach(([d, col], i) => { const a = pr(t, T[3] + i * .06, T[3] + i * .06 + .25), isT = i === 1; day(150 + i * 195, 470 - (isT ? 60 * lift : 0), (isT ? lerp(.72, .9, lift) : .72) * ob(a), d, isT && t > di ? 'sad' : 'plain', col, t, { a: isT ? 1 : lerp(1, .45, lift) }) });
  // 100 dots, 65 turn red
  const f = Math.round(65 * oc(pr(t, sx, sx + .9)));
  for (let i = 0; i < 100; i++) { const x = 225 + (i % 10) * 70, y = 730 + Math.floor(i / 10) * 60, a = pr(t, sx - .4 + i * .003, sx - .2 + i * .003); if (a <= 0) continue; ink(E2(x, y, 22 * ob(a), 22 * ob(a)), i < f ? RED : '#fffdf6', { lw: 5, noGhost: 1 }) }
  if (t > sx) { c.save(); c.translate(540, 1525); const z = lerp(1.2, 1, oc(pr(t, sx, sx + .3))); c.scale(z, z); c.font = '200px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 28; c.strokeStyle = INK; c.strokeText(f + '%', 0, 0); c.fillStyle = AMB; c.fillText(f + '%', 0, 0); c.restore() }
  small('felt like it was a different day', 540, 1350, { size: 38, w: 800, col: 'rgba(22,18,28,.7)', a: pr(t, di, di + .3) });
  frame() }
function sCousin(t) { const po = wt('poor', 4) - .1, mo = wt('mondays', 4) - .1, co = wt('cousin', 4) - .1;
  board(t, 'b'); c.save(); c.globalAlpha = .9; c.restore();
  cam(540, 960, lerp(1.0, 1.05, pr(t, T[4], E[4])), () => {
    inkP('M-40,1250L1120,1250L1120,1960L-40,1960Z', '#a8683c', { dots: 'rgba(80,40,15,.4)', step: 18, r: 6, dir: [0, 1] });
    kalu(300, 1010, .9, t, { mood: t > mo ? 'deadpan' : 'pity', arms: 'pat', look: [.6, .3], mouth: talk(t, 4) }); c.save(); c.fillStyle = '#e9d9b0'; c.restore();
    day(690, 1100, 1.05, 'TUE', 'sad', TEAL, t); rain(700, 760, .9, t, 1);
    const ma = pr(t, mo, mo + .35); if (ma > 0) day(920, 1160 - 40 * oc(ma), .7 * ob(ma), 'MON', 'grumpy', BLUE, t, { rot: .12 }) });
  vig(.25); frame();
  title('POOR TUESDAY!', 270, t, po, { size: 150, t1: mo - .1 }); title("MONDAY'S SAD", 230, t, mo, { size: 130 }); title('LITTLE COUSIN', 380, t, mo + .15, { size: 130, col: AMB }) }
function sLab(t) { const tw = wt('twice', 5) - .1, we = wt('wednesday', 5) - .1, mo = wt('monday', 5) - .1;
  board(t); tagP('THE LAB TEST', pr(t, T[5], T[5] + .3)); src('STUDY 2 · 65 STUDENTS · TIME TO ANSWER', pr(t, T[5], T[5] + .3));
  title('"WHAT DAY IS IT TODAY?"', 330, t, T[5] + .05, { size: 100, col: CREAM });
  const rows = [['MON', 612, BLUE, T[5] + .35], ['WED', 1422, MUST, T[5] + .55], ['FRI', 593, RED, T[5] + .75]];
  rows.forEach(([d, ms, col, t0], i) => { const y = 620 + i * 260, a = pr(t, t0, t0 + .25); if (a <= 0) return; day(150, y, .52 * ob(a), d, i === 1 ? 'plain' : i === 0 ? 'grumpy' : 'party', col, t);
    const f = oc(pr(t, t0, t0 + .3 + ms / 1422 * 1.6)), wpx = 540 * ms / 1422 * f; ink(RR(280, y - 40, Math.max(10, wpx), 80, 40), col, { lw: 7, dots: 'rgba(22,18,28,.25)', step: 14, r: 4, dir: [1, 0] }); small((ms * f / 1000).toFixed(1) + ' s', 300 + Math.max(10, wpx) + 20, y, { size: 54, w: 900, align: 'left', font: 'Anton' }) });
  X.stamp('2x SLOWER', 790, 760, { u: pr(t, Math.max(tw, we), Math.max(tw, we) + .5), color: 'coral', size: 60 });
  small('mean answer times, Monday 0.61 s · Wednesday 1.42 s · Friday 0.59 s', 540, 1450, { size: 26, w: 700, col: 'rgba(22,18,28,.6)', a: pr(t, we, we + .4) });
  frame() }
function sFeeling(t) { const mo = wt('monday', 6) - .1, fr = wt('friday', 6) - .1, mi = wt('middle', 6) - .15, al = wt('almost', 6) - .1, fade = sm(pr(t, mi, al + .3));
  board(t, 'b');
  const ma = pr(t, mo, mo + .3), fa = pr(t, fr, fr + .3);
  if (ma > 0) { day(250, 820, 1.0 * ob(ma), 'MON', 'grumpy', BLUE, t); rain(250, 520, .8, t, ma) }
  if (fa > 0) { day(830, 820, 1.0 * ob(fa), 'FRI', 'party', RED, t); confetti(830, 760, t, fa) }
  if (t > mi - .1) { ['TUE', 'WED', 'THU'].forEach((d, i) => { const a = pr(t, mi - .1 + i * .1, mi + .15 + i * .1); day(330 + i * 210, 1250, .72 * ob(a), d, fade > .5 ? 'blank' : 'plain', [TEAL, MUST, '#8a5ac9'][i], t, { a: lerp(1, .9, fade) }) });
    small('fewest associations', 540, 1470, { size: 40, w: 800, col: 'rgba(22,18,28,.6)', a: pr(t, al, al + .3) }) }
  if (ma > 0) small('dread', 250, 1040, { font: 'Comic Relief', w: 700, size: 46, col: BLUE, a: pr(t, mo + .3, mo + .6) });
  if (fa > 0) small('joy!', 830, 1040, { font: 'Comic Relief', w: 700, size: 46, col: RED, a: pr(t, fr + .3, fr + .6) });
  title('WHY?', 300, t, T[6], { size: 200, t1: mi - .1 }); title('THE MIDDLE DAYS?', 300, t, mi, { size: 130, col: AMB });
  frame() }
function sBlank(t) { const wa = wt('wait', 7) - .1, we = wt('wednesday', 7) - .1, bk = wt('blank', 7) - .1, hz = t > bk, sh = hz && t < bk + .25 ? 4 * Math.sin(t * 80) : 0;
  c.fillStyle = '#2d3a66'; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); dots(c, 'rgba(120,150,230,.25)', 24, 9, [.4, .9]); c.restore();
  cam(540 + sh, 960, lerp(1.02, 1.08, pr(t, T[7], E[7])), () => { kalu(540, 1420, 1.2, t, { mood: hz ? 'horror' : 'confused', arms: hz ? 'hair' : 'down', look: [0, -.8], mouth: talk(t, 7), sweat: hz }) });
  // computer-style folder window above his head
  const a = pr(t, we, we + .3); if (a > 0) { c.save(); c.translate(540, 650); const z = ob(a); c.scale(z, z);
    ink(RR(-380, -230, 760, 460, 26), '#fffdf6', { lw: 9 }); c.save(); c.beginPath(); c.roundRect(-380, -230, 760, 460, 26); c.clip(); c.fillStyle = BLUE; c.fillRect(-380, -230, 760, 80); c.restore(); ln([[-380, -150], [380, -150]], 7, INK);
    small('WEDNESDAY', -340, -190, { font: 'Anton', w: 400, size: 50, col: '#fffdf6', align: 'left', st: 7 }); [0, 1, 2].forEach(k => el(300 - k * 46, -190, 14, 14, ['#ff6b5e', '#ffd23f', '#58d68d'][k]));
    if (hz) { small('This folder is empty.', 0, 10, { font: 'Comic Relief', w: 700, size: 54, col: 'rgba(22,18,28,.55)' }); small('0 items', 0, 110, { size: 36, w: 800, col: 'rgba(22,18,28,.45)' }) }
    else { const k = Math.floor((t - we) * 6) % 4; small('loading' + '.'.repeat(k), 0, 30, { size: 46, w: 800, col: 'rgba(22,18,28,.5)' }) }
    c.restore() }
  vig(.35); frame(); if (hz) title('BLANK FILE?!', 290, t, bk, { size: 170, col: AMB }) }
function sHoliday(t) { const ho = wt('holiday', 8) - .1, bh = wt('bankholiday', 8) - .1, ha = wt('half', 8) - .1;
  board(t); tagP('THE HOLIDAY WEEK', pr(t, T[8], T[8] + .3)); src('STUDY 1 · BANK HOLIDAY WEEK, MAY 2009', pr(t, T[8], T[8] + .3));
  title('HOLIDAYS MAKE IT WORSE', 330, t, ho, { size: 110, col: CREAM });
  const base = 1300, top = 560, full = base - top, bars = [['NORMAL|WEEK', 37.5, BLUE, ho + .3], ['HOLIDAY|WEEK', 52.2, RED, bh]];
  // 50% line
  const y50 = base - full * .5 / .6; c.save(); c.globalAlpha = pr(t, ho + .2, ho + .5); c.setLineDash([20, 14]); ln([[150, y50], [930, y50]], 6, INK); c.restore(); small('HALF', 960, y50 - 34, { font: 'Anton', w: 400, size: 46, align: 'right', a: pr(t, ho + .2, ho + .5) });
  bars.forEach(([lab, v, col, t0], i) => { const a = pr(t, t0, t0 + .7); if (a <= 0) return; const x = 330 + i * 420, h = full * v / 60 * oc(a); ink(RR(x - 120, base - h, 240, h, 24), col, { lw: 8, dots: 'rgba(22,18,28,.25)', step: 15, r: 5 }); lab.split('|').forEach((s, k) => small(s, x, base + 56 + k * 50, { font: 'Anton', w: 400, size: 46 })); small(Math.round(v * oc(a)) + '%', x, base - h - 54, { font: 'Anton', w: 400, size: 78 }) });
  X.stamp('OVER HALF!', 720, 600, { u: pr(t, ha, ha + .5), color: 'coral', size: 58 });
  small('felt like a different day', 540, 1490, { size: 34, w: 800, col: 'rgba(22,18,28,.6)', a: pr(t, bh, bh + .4) });
  frame() }
function sWed(t) { const al = wt('alarm', 9) - .1, of = wt('office', 9) - .1, sc = wt('school', 9) - .1, ev = wt('every', 9) - .1, lo = wt('long', 9) - .1;
  c.fillStyle = '#d9cdf3'; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); dots(c, 'rgba(120,90,200,.25)', 22, 8, [.3, .9]); c.restore();
  // three routine icons appear, get crossed and float away
  const icon = (k, t0, x, fn) => { const a = pr(t, t0, t0 + .25), gone = pr(t, ev, ev + .8); if (a <= 0 || gone >= 1) return; c.save(); c.translate(x, 600 - 500 * sm(gone) + 10 * Math.sin(t * 2 + k)); c.rotate(gone * (k - 1) * .6); c.globalAlpha = 1 - gone; c.scale(ob(a), ob(a)); fn(); const xa = pr(t, t0 + .3, t0 + .5); if (xa > 0) { ln([[-80, -80], [-80 + 160 * xa, -80 + 160 * xa]], 16, RED); if (xa > .5) ln([[80, -80], [80 - 160 * (xa - .5) * 2, -80 + 160 * (xa - .5) * 2]], 16, RED) } c.restore() };
  icon(0, al, 220, () => { ink(E2(0, 10, 80, 80), YEL); ink(E2(-60, -66, 26, 22), YEL, { lw: 7 }); ink(E2(60, -66, 26, 22), YEL, { lw: 7 }); ink(E2(0, 10, 58, 58), '#fffdf6', { lw: 6, noGhost: 1 }); ln([[0, 10], [0, -30]], 8, INK); ln([[0, 10], [28, 20]], 8, INK) });
  icon(1, of, 540, () => { ink(RR(-70, -100, 140, 200, 8), '#8d93a8'); for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) ink(RR(-48 + k * 58, -80 + r * 44, 38, 28, 4), YEL, { lw: 4, noGhost: 1 }) });
  icon(2, sc, 860, () => { ink(RR(-100, -60, 200, 110, 18), YEL); ink(RR(-80, -44, 50, 36, 6), '#bfe6ff', { lw: 5, noGhost: 1 }); ink(RR(-14, -44, 50, 36, 6), '#bfe6ff', { lw: 5, noGhost: 1 }); ink(E2(-55, 56, 22, 22), INK, { lw: 4 }); ink(E2(55, 56, 22, 22), INK, { lw: 4 }) });
  // the week strip: every card turns into WED
  if (t > ev - .2) WEEK.forEach(([d, col], i) => { const a = pr(t, ev - .2 + i * .05, ev + i * .05), fl = pr(t, ev + .3 + i * .16, ev + .5 + i * .16); const sx = Math.abs(Math.cos(fl * Math.PI)); c.save(); c.translate(150 + i * 195, 1030); c.scale(Math.max(.02, sx), 1); day(0, 0, .72 * ob(a), fl > .5 ? 'WED' : d, fl > .5 ? 'wed' : 'plain', fl > .5 ? MUST : col, t); c.restore() });
  // Kalu slides down the sofa, half asleep
  inkP('M60,1640C60,1600,1020,1600,1020,1640L1020,1960L60,1960Z', RED, { dots: 'rgba(130,25,20,.45)', step: 16, r: 6 }); c.save(); const sl = sm(pr(t, ev, E[9])); c.translate(0, 60 * sl); kalu(540, 1430, .6, t, { mood: 'sleepy', arms: 'down', look: [0, .3], tilt: -.15 * sl }); c.restore();
  vig(.2); frame(); title('ONE LONG', 260, t, lo - .05, { size: 140 }); title('WEDNESDAY', 410, t, lo + .1, { size: 160, col: AMB }) }
function sShout(t) { const wh = wt('what', 10) - .1, u = pr(t, wh, wh + .3), sh = t > wh && t < wh + .3 ? 4 * Math.sin(t * 80) : 0;
  cam(540 + sh, lerp(760, 700, u), lerp(1.3, 1.45, oc(u)), () => { room(t); legs(); kalu(540, 820, 1.0, t, { mood: t > wh ? 'shout' : 'confused', arms: 'hair', look: [0, -.2], mouth: talk(t, 10), headY: -10 * ob(u) }); blanket(1190) });
  // speed lines (comic motion lines, slow)
  if (u > 0) { c.save(); c.globalAlpha = .35 * (1 - pr(t, wh + .5, wh + 1.2)); for (let i = 0; i < 18; i++) { const q = i / 18 * Math.PI * 2; ln([[540 + Math.cos(q) * 520, 700 + Math.sin(q) * 620], [540 + Math.cos(q) * 760, 700 + Math.sin(q) * 900]], 8, INK) } c.restore() }
  vig(.3); frame(); title('WHAT DAY IS IT?!', 300, t, wh, { size: 160, col: AMB }) }
function sOff(t) { const ho = wt('honestly', 11) - .1, kn = wt('know', 11) - .1, fi = wt('finally', 11) - .15, sw = wt('switched', 11) - .1, u = sm(pr(t, T[11], DUR));
  cam(540, lerp(960, 1000, u), lerp(1.08, 1.0, u), () => { room(t, 1); kalu(540, 900, .95, t, { mood: 'asleep', arms: 'blanket', look: [0, 0], tilt: -.22, headY: 40 }); blanket(1080);
    // phone face down on the table
    ink(RR(850, 1278, 120, 22, 8), '#2b2440', { lw: 6 });
    // calendar pages drift away gently
    for (let i = 0; i < 5; i++) { const v = pr(t, T[11] + i * .5, T[11] + i * .5 + 3.2); if (v <= 0 || v >= 1) continue; c.save(); c.globalAlpha = .9 * (1 - v); c.translate(lerp(200, 300 + 600 * hsh(i * 2), v), lerp(520, 60, sm(v))); c.rotate(Math.sin(v * 5 + i) * .4); inkP('M-50,-60L50,-60L50,60L-50,60Z', '#fffdf6', { lw: 5 }); c.fillStyle = RED; c.fillRect(-46, -56, 92, 22); small('?', 0, 14, { font: 'Anton', w: 400, size: 60, col: BLUE }); c.restore() } });
  // warm glow finale
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .22 * pr(t, sw, sw + 1); c.fillStyle = '#ffb45e'; c.fillRect(0, 0, W, H); c.restore();
  vig(.3); frame(); title('HONESTLY?', 280, t, ho, { size: 150, t1: fi - .12 }); if (t > fi) { X.poster('YOU FINALLY', 540, 240, { u: pr(t, fi, fi + .4), size: 140 }); X.poster('SWITCHED OFF.', 540, 400, { u: pr(t, sw, sw + .45), size: 170 }) } }
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; LAY.room = layer(W, H, g => setRoom(g, W)); LAY.paper = layer(W, H, g => paper(g, W, H)); LAY.paperB = layer(W, H, g => paper(g, W, H, '#f2dca8'));
  [[0, sHook], [T[1] - .05, sGroggy], [T[2] - .06, sAsked], [T[3] - .05, sTuesday], [T[4] - .06, sCousin], [T[5] - .06, sLab], [T[6] - .06, sFeeling], [T[7] - .05, sBlank], [T[8] - .06, sHoliday], [T[9] - .06, sWed], [T[10] - .06, sShout], [T[11] - .1, sOff]].forEach(a => SC.push(a));
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(NOBODY|DECEMBER\?!|FEEL|sixty-five|DIFFERENT|cousin\.|TWICE|Wednesday\.\.\.|nothing\.|BLANK|FILE\?!|HALF|Wednesday\.|IS|switched|off\.)$/;
export const cues = [];
// panel slide transition: the new panel slides in from the right over the old one with an ink gutter
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  const u = i > 0 ? pr(t, SC[i][0], SC[i][0] + .3) : 1;
  c.save(); const bz = 1.012 + .01 * Math.sin(t * 1.1); c.translate(W / 2 + 3 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  if (u < 1) { SC[i - 1][1](Math.min(t, SC[i][0] - .01)); const x = lerp(W, 0, oc(u)); c.save(); c.fillStyle = INK; c.fillRect(x - 18, 0, 18, H); c.beginPath(); c.rect(x, 0, W, H); c.clip(); c.translate(x, 0); SC[i][1](t); c.restore() } else SC[i][1](t);
  c.restore();
  X.caption(G, t, KEY, W, 1660, 'n') }
