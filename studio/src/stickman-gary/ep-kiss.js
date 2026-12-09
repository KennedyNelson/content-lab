// 2026-12-09 FunWithKen (YouTube Short), Type 1 funny knowledge, lane B taboo-but-normal (mild, relationship science): a 10-second kiss moves ~80 million bacteria.
// Family B CLEAN KINETIC BOARD (explain.js clean mode: text straight on the board, key word coloured, no outline boxes) + two personified
// round "blob" partners with faces (faceOn) instead of the stickman engine. Narrator Manav (off screen), boyfriend blob Naksh, girlfriend blob Simran.
// Effects: horizontal slide transitions with ghost trail between scenes, slow push-ins, kinetic type pops, count-ups (80,000,000 / 700+),
// draw-on timer ring, particle stream (bacteria hopping across), icon array (21 couples), bars, one stamp-free gold poster per beat.
// Captions: explain.js caption() (no box, 60 px, 1-2 amber key words). Sources: episodes/2026-12-09-kiss/script.json
// (Kort et al., Microbiome 2014, TNO + Micropia: 21 couples, 10-s intimate kiss ~80 million bacteria (calculated estimate), probiotic tracer
// in the receiver's saliva rose threefold, >= 9 intimate kisses a day -> significantly shared salivary microbiota, >700 kinds of oral bacteria,
// men reported ~10 kisses/day, women ~5; 74% of men reported higher frequency than their partner).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920;
let c, WORDS = [], G = [];
const { PAL } = X;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = X.outBack;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const nz = (s) => s.replace(/[^A-Za-z0-9'-]/g, '').toLowerCase();
const wt = (w, line, after = 0) => { const x = WORDS.find(o => o.line === line && o.s >= after - .001 && nz(o.w) === nz(w)); if (!x) console.error('wt miss', w, line); return x ? x.s : T[line] };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; G = groupWords(WORDS) }
function groupWords(ws) {
  const o = []; let cur = []; const fl = () => { if (cur.length) { o.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e }); cur = [] } };
  ws.forEach(w => { if (cur.length && cur[0].line !== w.line) fl(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 15) fl() }); fl();
  for (let i = 0; i < o.length; i++) o[i].e = i < o.length - 1 ? Math.min(o[i + 1].s, o[i].e + .35) : o[i].e + .6; return o }
const ink = (m) => m === 'dark' ? PAL.cream : PAL.ink;
const HI = (m) => m === 'dark' ? '#7C95FF' : PAL.blue;
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.font === 'body' ? '900 ' : ''}${size}px ${o.font === 'body' ? 'Inter' : 'Anton'}`; c.fillStyle = col; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore() };
// kinetic pop text: rises 30 px and overshoots in over .35 s
const pop = (s, x, y, size, col, t0, t, o = {}) => { const u = pr(t, t0, t0 + .35); if (u <= 0) return; c.save(); c.translate(x, y + (1 - oc(u)) * 30); const z = lerp(.8, 1, ob(u)); c.scale(z, z); txt(s, 0, 0, size, col, { ...o, a: u * 2.5 }); c.restore() };
// ---------- backgrounds (drawn in local coords so slide transitions can move them) ----------
function bg(m, t, tintCol) {
  const d = m === 'dark', g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, d ? '#131931' : '#F9F3E6'); g.addColorStop(1, d ? '#0B0F1E' : '#EFE5CF'); c.fillStyle = g; c.fillRect(-4, -4, W + 8, H + 8);
  if (tintCol) { c.save(); c.globalAlpha = .16; c.fillStyle = tintCol; c.fillRect(-4, -4, W + 8, H + 8); c.restore() }
  c.fillStyle = d ? 'rgba(246,239,223,.07)' : 'rgba(27,30,46,.08)'; const s = 54, ox = (t * 10) % s, oy = (t * 6) % s;
  for (let x = -s + ox; x < W + s; x += s) for (let y = -s + oy; y < H + s; y += s) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill() }
}
// ---------- the two partners: round blobs with faces ----------
const BOY = { body: '#5B78E6', dark: '#3A54B8', cheek: 'rgba(255,140,150,.55)' }, GIRL = { body: '#F07A8E', dark: '#C9566B', cheek: 'rgba(255,200,120,.6)' };
function blob(x, y, r, P, mood, t, o = {}) {
  const sq = 1 + (o.talk || 0) * .05 * Math.sin(t * 30), lean = o.lean || 0, z = o.z == null ? 1 : o.z; if (z <= 0) return;
  c.save(); c.translate(x, y); c.scale(z, z); c.rotate(lean);
  c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(0, r * 1.02, r * .8, r * .14, 0, 0, 7); c.fill();
  c.fillStyle = P.dark; [-.38, .38].forEach(fx => { c.beginPath(); c.ellipse(fx * r, r * .95, r * .2, r * .1, 0, 0, 7); c.fill() });
  c.scale(1 / sq, sq); const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05); g.addColorStop(0, '#fff'); g.addColorStop(.18, P.body); g.addColorStop(1, P.dark);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, r, r * .98, 0, 0, 7); c.fill();
  if (o.hair === 'boy') { c.fillStyle = '#2A2140'; c.beginPath(); c.ellipse(-r * .15, -r * .9, r * .5, r * .2, -.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(r * .25, -r * .88, r * .35, r * .16, .3, 0, 7); c.fill() }
  if (o.hair === 'girl') { c.fillStyle = '#3B1F2E'; c.beginPath(); c.arc(r * .55, -r * .72, r * .26, 0, 7); c.fill(); c.fillStyle = '#F5B63A'; c.beginPath(); c.arc(r * .38, -r * .62, r * .08, 0, 7); c.fill() }
  c.fillStyle = P.cheek; [-1, 1].forEach(s => { c.beginPath(); c.ellipse(s * r * .5, r * .2, r * .14, r * .08, 0, 0, 7); c.fill() });
  const look = o.look || 0; X.faceOn(look * r * .18, -r * .05, r / 120, mood, t + (o.ph || 0));
  if (o.side) { c.strokeStyle = PAL.ink; c.lineWidth = r * .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .38, -r * .32); c.lineTo(-r * .1, -r * .26); c.moveTo(r * .38, -r * .32); c.lineTo(r * .1, -r * .26); c.stroke() }
  c.restore() }
// a single bacterium (capsule) with optional tiny face
function bug(x, y, s, col, t, ph = 0, face = false, mood = 'happy') {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2 + ph) * .3); c.fillStyle = col; c.beginPath(); c.roundRect(-s, -s * .6, s * 2, s * 1.2, s * .6); c.fill();
  c.strokeStyle = col; c.lineWidth = Math.max(1.5, s * .12); c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-s * .6 + k * s * .6, s * .55); c.lineTo(-s * .6 + k * s * .6 + Math.sin(t * 9 + k + ph) * s * .2, s * .95); c.stroke() }
  if (face) X.faceOn(0, -s * .05, s / 90, mood, t + ph); c.restore() }
const BUGC = ['#2FA37A', '#7C95FF', '#F5B63A', '#E8553D', '#B9A6F0'];
function heart(x, y, s, col = PAL.coral, a = 1) { if (s <= 0) return; c.save(); c.globalAlpha = clamp(a); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-60, -10, -30, -55, 0, -25); c.bezierCurveTo(30, -55, 60, -10, 0, 30); c.fill(); c.restore() }
// ---------- scenes (each draws in local coords; m = board mode) ----------
const SC = [
  { m: 'dark' }, { m: 'cream', tint: '#F5B63A' }, { m: 'cream' }, { m: 'dark' }, { m: 'cream', tint: '#B9A6F0' }, { m: 'cream', tint: '#9CC4F5' }, { m: 'cream', tint: '#9CC4F5' }, { m: 'dark' }];
function s0(t) { // HOOK: frame 1 already readable
  const m = 'dark', tk = wt('kiss...', 0), te = wt('EIGHTY', 0);
  X.headline(['ONE *10-SECOND* KISS'], W, 300, t, -1, m, 120);
  const lean = Math.min(1, pr(t, tk - .9, tk - .2)), gap = lerp(0, 70, oc(lean));
  blob(330 + gap, 1120, 170, BOY, t > te ? 'shock' : 'happy', t, { hair: 'boy', lean: lean * .12, look: 1, talk: 0 });
  blob(750 - gap, 1120, 160, GIRL, t > te ? 'shock' : 'happy', t, { hair: 'girl', lean: -lean * .12, look: -1, ph: .7 });
  const hu = pr(t, tk - .2, tk + .3); if (hu > 0) heart(540, 930 - oc(hu) * 60, ob(hu) * 1.2 * (1 - pr(t, tk + 1.6, tk + 2.2)), PAL.coral);
  // bacteria stream hopping across (both directions), starts on frame 1 lightly, grows on 'moves'
  const dens = 6 + Math.floor(30 * pr(t, wt('moves', 0) - .2, te + .8));
  for (let i = 0; i < dens; i++) { const sp = .55 + rnd(i) * .5, u = ((t * sp + rnd(i + 3)) % 1), dir = i % 2 ? 1 : -1, x0 = dir > 0 ? 400 : 680, x1 = dir > 0 ? 690 : 390;
    bug(lerp(x0, x1, u), 1040 - Math.sin(u * Math.PI) * (90 + rnd(i + 7) * 120) + rnd(i) * 60, 9 + rnd(i + 1) * 5, BUGC[i % 5], t, i) }
  { const qa = 1 - pr(t, te - .3, te); if (qa > 0) txt('= HOW MANY BACTERIA?', 540, 600, 84, PAL.muteDark, { a: qa }) }
  const nu = pr(t, te - .05, te + 1.4); if (nu > 0) { X.bigNumber(80000000, 540, 560, m, { u: nu, size: 170 }); pop('BACTERIA', 540, 690, 84, PAL.cream, te + .2, t) }
}
function s1(t) { // MOVING DAY
  const m = 'cream', tm = wt('MOVING', 1), s = T[1];
  pop('80 MILLION', 540, 300, 130, PAL.blue, s - .1, t); pop('IN 10 SECONDS', 540, 430, 80, PAL.ink, wt('In', 1) - .05, t);
  blob(60, 1180, 200, BOY, 'happy', t, { hair: 'boy', look: 1 }); blob(1020, 1180, 190, GIRL, 'shock', t, { hair: 'girl', look: -1, ph: .4 });
  // arc bridge + bacteria marching with moving boxes
  c.save(); c.strokeStyle = 'rgba(27,30,46,.25)'; c.lineWidth = 6; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(220, 1060); c.quadraticCurveTo(540, 760, 860, 1060); c.stroke(); c.restore();
  for (let i = 0; i < 7; i++) { const u = ((t - s) * .22 + i / 7) % 1, x = lerp(220, 860, u), y = (1 - u) * (1 - u) * 1060 + 2 * (1 - u) * u * 760 + u * u * 1060 - 40;
    bug(x, y, 22, BUGC[i % 5], t, i, true, 'happy'); c.save(); c.translate(x, y - 46); c.rotate(Math.sin(t * 3 + i) * .08); c.fillStyle = '#C98F55'; c.fillRect(-24, -20, 48, 36); c.strokeStyle = '#8A5E33'; c.lineWidth = 3; c.beginPath(); c.moveTo(-24, -6); c.lineTo(24, -6); c.stroke(); c.restore() }
  X.poster('MOVING DAY', 540, 1480, { size: 170, u: pr(t, tm - .05, tm + .55) });
}
function s2(t) { // EXPERIMENT
  const m = 'cream', s = T[2], tc = wt('twenty-one', 2), tp = wt('probiotic', 2), tk = wt('kissed.', 2), tl = wt('Ten', 2), tt = wt('TRIPLED', 2);
  X.tag('THE EXPERIMENT · 2014', 70, 150, m);
  const pz = 1 - pr(t, tc - .35, tc - .05); if (pz > 0) { c.save(); c.globalAlpha = pz; pop('A STUDY IN THE', 540, 620, 80, PAL.ink, s - .1, t); pop('NETHERLANDS', 540, 760, 150, PAL.blue, wt('Netherlands', 2) - .1, t);
    for (let i = 0; i < 6; i++) bug(240 + i * 120, 1060 + Math.sin(t * 2 + i) * 14, 26, BUGC[i % 5], t, i, true, i % 2 ? 'happy' : 'shock'); c.restore() }
  const pa = 1 - pr(t, tp - .5, tp - .2); // phase A: 21 couples icon array
  if (pa > 0) { c.save(); c.globalAlpha = pa; for (let i = 0; i < 21; i++) { const u = pr(t, tc - .1 + i * .04, tc + .25 + i * .04); if (u <= 0) continue; const x = 190 + (i % 7) * 117, y = 720 + Math.floor(i / 7) * 190, z = ob(u) * .32;
    blob(x - 22, y, 70, BOY, 'happy', t, { z, ph: i }); blob(x + 22, y, 66, GIRL, 'happy', t, { z, ph: i + .5 }) } c.restore();
    pop('21', 540 - 120, 420, 220, PAL.blue, tc - .1, t, { a: pa }); pop('COUPLES', 540 + 110, 440, 100, PAL.ink, tc + .1, t) }
  const pb = pr(t, tp - .3, tp + .2) * (1 - pr(t, tl - .4, tl - .1)); // phase B: drink + kiss
  if (pb > 0) { c.save(); c.globalAlpha = pb;
    c.fillStyle = '#FFFBF1'; c.beginPath(); c.moveTo(250, 640); c.lineTo(390, 640); c.lineTo(370, 880); c.lineTo(270, 880); c.closePath(); c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#F7E3B5'; c.beginPath(); c.moveTo(258, 700); c.lineTo(382, 700); c.lineTo(370, 876); c.lineTo(270, 876); c.closePath(); c.fill();
    for (let i = 0; i < 9; i++) { c.fillStyle = PAL.amber; c.beginPath(); c.arc(285 + rnd(i) * 70, 730 + rnd(i + 5) * 130 + Math.sin(t * 3 + i) * 6, 8, 0, 7); c.fill() }
    X.leader(320, 640, 320, 520, 'Probiotic drink', m, { u: pr(t, tp, tp + .6) });
    const kl = pr(t, tk - .6, tk); blob(460 + oc(kl) * 40, 1150, 130, BOY, 'happy', t, { hair: 'boy', lean: kl * .14, look: 1 }); blob(800 - oc(kl) * 40, 1150, 124, GIRL, 'happy', t, { hair: 'girl', lean: -kl * .14, look: -1, ph: .3 });
    heart(630, 980 - oc(pr(t, tk, tk + .5)) * 50, ob(pr(t, tk, tk + .4)) * .9, PAL.coral, 1 - pr(t, tk + 1.2, tk + 1.6));
    // tracer bacteria hop from the drinker to the partner
    for (let i = 0; i < 8; i++) { const u = pr(t, tk + i * .1, tk + .7 + i * .1); if (u <= 0 || u >= 1) continue; c.fillStyle = PAL.amber; c.beginPath(); c.arc(lerp(520, 760, u), 1080 - Math.sin(u * Math.PI) * 120, 9, 0, 7); c.fill() }
    c.restore() }
  const pc = pr(t, tl - .3, tl + .1); // phase C: 10 s timer, then bars x3
  if (pc > 0) { c.save(); c.globalAlpha = pc; const ru = pr(t, tl, tl + 1.0);
    c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = 'rgba(27,30,46,.12)'; c.beginPath(); c.arc(540, 560, 150, 0, 7); c.stroke(); c.strokeStyle = PAL.blue; c.beginPath(); c.arc(540, 560, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * oc(ru)); c.stroke();
    txt(Math.round(10 * oc(ru)) + ' s', 540, 565, 110, PAL.ink); c.restore();
    const bu = pr(t, tt - .3, tt + .6); txt('PROBIOTIC BACTERIA IN PARTNER\'S SALIVA', 540, 860, 38, PAL.mute, { font: 'body', a: pr(t, tl + .4, tl + .8) });
    const bx = [330, 750], hs = [150, 450]; [0, 1].forEach(k => { const hh = k ? hs[1] * oc(bu) : hs[0] * oc(pr(t, tl + .5, tl + 1)); c.fillStyle = k ? PAL.blue : 'rgba(27,30,46,.35)'; c.beginPath(); c.roundRect(bx[k] - 90, 1450 - hh, 180, hh, 18); c.fill(); txt(k ? 'AFTER' : 'BEFORE', bx[k], 1500, 54, PAL.ink, { a: pr(t, tl + .5, tl + .9) }) });
    X.bubble('x3', 900, 1000, { u: pr(t, tt, tt + .45), color: 'amber', r: 86 }) }
}
function s3(t) { // 700 kinds + 9 a day + MATCHING
  const m = 'dark', s = T[3], ts = wt('seven', 3), tn = wt('nine', 3), tm = wt('MATCHING', 3);
  const pa = 1 - pr(t, tn - .5, tn - .2);
  if (pa > 0) { c.save(); c.globalAlpha = pa; for (let i = 0; i < 90; i++) { const a = rnd(i) * 7 + t * (.08 + rnd(i + 2) * .1) * (i % 2 ? 1 : -1), r = 120 + rnd(i + 4) * 330; bug(540 + Math.cos(a) * r, 1080 + Math.sin(a) * r * .8, 8 + rnd(i + 9) * 8, BUGC[i % 5], t, i, false) }
    const nu = pr(t, ts - .05, ts + 1.1); if (nu > 0) X.bigNumber(700, 540, 520, m, { u: nu, size: 240, suffix: '+' }); pop('KINDS OF BACTERIA', 540, 680, 74, PAL.cream, ts + .3, t); pop('IN YOUR MOUTH', 540, 770, 58, '#7C95FF', ts + .55, t); c.restore() }
  const pb = pr(t, tn - .3, tn);
  if (pb > 0) { c.save(); c.globalAlpha = pb;
    for (let i = 0; i < 9; i++) { const u = pr(t, tn + i * .07, tn + .3 + i * .07); heart(160 + i * 95, 380, ob(u) * .7, PAL.coral) }
    pop('KISSES A DAY', 540, 500, 70, PAL.cream, tn + .5, t);
    const mu = pr(t, tm - .2, tm + 1.4); // the two mouths' bacteria mix to the same palette
    [[330, BOY, 'boy', 0], [750, GIRL, 'girl', 1]].forEach(([x, P, hair, k]) => { blob(x, 1100, 165, P, mu > .6 ? 'proud' : 'happy', t, { hair, look: k ? -1 : 1, ph: k });
      for (let i = 0; i < 14; i++) { const own = k ? BUGC[3] : BUGC[1], mixed = BUGC[(i * 3) % 5], col = rnd(i + k * 30) < oc(mu) ? mixed : own; const a = i / 14 * 7 + t * .4; bug(x + Math.cos(a) * 230, 1100 + Math.sin(a) * 205, 12, col, t, i + k * 20) } });
    X.banner('MATCHING SALIVA BACTERIA', 540, 690, { kind: 'green', size: 74, u: pr(t, tm - .05, tm + .35) }); c.restore() }
}
function s4(t) { // the survey
  const m = 'cream', s = T[4], ta = wt('asked', 4);
  X.tag('THE SURVEY', 70, 150, m); pop('BUT THE BEST PART?', 540, 360, 96, PAL.ink, s, t);
  const u = pr(t, ta - .4, ta + .1); if (u > 0) { c.save(); c.globalAlpha = u; c.translate(540, 860 + (1 - oc(u)) * 80); c.rotate(-.03);
    c.fillStyle = '#FFFBF1'; c.beginPath(); c.roundRect(-300, -260, 600, 520, 24); c.fill(); c.fillStyle = '#8A5E33'; c.beginPath(); c.roundRect(-90, -290, 180, 60, 14); c.fill();
    const q = 'HOW OFTEN DO YOU KISS?', n = Math.floor(Math.max(0, t - ta) * 22); c.font = '64px Anton'; c.fillStyle = PAL.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
    const sh = q.slice(0, n); const [a1, a2] = [sh.slice(0, 12), sh.slice(12)]; c.fillText(a1, 0, -150); c.fillText(a2, 0, -60);
    ['PER DAY: ____'].forEach((ln, i) => { c.font = '800 44px Inter'; c.fillStyle = PAL.mute; c.fillText(ln, 0, 80 + i * 70) }); c.restore() }
  blob(200, 1430, 120, BOY, 'shock', t, { hair: 'boy', look: 1, z: ob(pr(t, s + .3, s + .7)) }); blob(880, 1430, 114, GIRL, 'shock', t, { hair: 'girl', look: -1, ph: .5, z: ob(pr(t, s + .4, s + .8)) });
}
function bars(t, tb, tg) { // men vs women answers
  const bu = pr(t, tb, tb + .7), gu = pr(t, tg, tg + .6), base = 1460;
  [[300, 10, bu, BOY.body, 'MEN SAID'], [780, 5, gu, GIRL.body, 'WOMEN SAID']].forEach(([x, v, u, col, lab]) => { if (u <= 0) return; const hh = v * 60 * oc(u) + Math.sin(t * 8) * (v === 10 && t > tg + .7 ? 4 : 0);
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 100, base - hh, 200, hh, 20); c.fill(); txt(String(Math.round(v * oc(u))), x, base - hh - 70, 120, v === 10 ? PAL.blue : PAL.coral); txt(lab, x, base + 50, 46, PAL.ink, { a: u * 2 }) });
  txt('KISSES A DAY (AVERAGE ANSWER)', 540, 1600, 36, PAL.mute, { font: 'body', a: pr(t, tb + .3, tb + .8) });
}
function s5(t) { // "TEN!"
  const s = T[5], tt = wt('TEN!', 5); const puff = 1 + .08 * env('m', t);
  blob(300, 520, 150 * puff, BOY, 'proud', t, { hair: 'boy', look: .5, talk: env('m', t) }); blob(780, 540, 140, GIRL, 'happy', t, { hair: 'girl', look: -1, ph: .2 });
  bars(t, tt - .05, 99);
}
function s6(t) { // "Five. ...Maybe."
  const tf = wt('Five.', 6), tm = wt('...Maybe.', 6), shrink = 1 - .12 * pr(t, tm, tm + .4);
  blob(300, 520, 150 * shrink, BOY, t > tm ? 'sad' : 'proud', t, { hair: 'boy', look: .5 }); blob(780, 540, 140, GIRL, 'happy', t, { hair: 'girl', look: -1, ph: .2, side: true, talk: env('f', t) });
  bars(t, T[5] - 9, tf - .05);
}
function s7(t) { // payoff
  const m = 'dark', s = T[7], tb = wt('same', 7, T[7] + .5), tv = wt('VERY', 7);
  blob(300, 1120, 150, BOY, t > tv ? 'sad' : 'happy', t, { hair: 'boy', look: 1 }); blob(780, 1120, 142, GIRL, t > tv ? 'proud' : 'happy', t, { hair: 'girl', look: -1, ph: .3, side: t > tv });
  heart(540, 1060, .7 * ob(pr(t, s, s + .4)), PAL.coral, 1 - pr(t, tv - .2, tv));
  pop('SAME KISS', 540, 330, 110, PAL.cream, s - .05, t); pop('SAME BACTERIA', 540, 470, 110, '#5FD3A5', tb - .05, t);
  X.poster('VERY DIFFERENT MATH', 540, 690, { size: 130, u: pr(t, tv - .05, tv + .5) });
  if (t > tv + .2) { txt('10', 300, 870, 110, '#7C95FF', { a: pr(t, tv + .2, tv + .5) }); { const a = pr(t, tv + .35, tv + .65); txt('=', 540, 870, 110, PAL.cream, { a }); c.save(); c.globalAlpha = a; c.strokeStyle = PAL.coral; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(565, 820); c.lineTo(515, 920); c.stroke(); c.restore() } txt('5', 780, 870, 110, GIRL.body, { a: pr(t, tv + .5, tv + .8) }) }
  X.source('KORT ET AL. · MICROBIOME 2014 · TNO / MICROPIA', W, 1560, m, pr(t, s + .3, s + .9));
}
const FN = [s0, s1, s2, s3, s4, s5, s6, s7];
const KEYS = /^(EIGHTY|MILLION|MOVING|DAY!|TRIPLED|MATCHING|TEN!|Five\.|MATH!)$/;
function scene(i, t, ox) {
  const L0 = i === 0 ? 0 : (i === 6 ? T[5] : T[i]) - .25, Lend = i === 5 ? T[7] : (i < 7 ? T[i + 1] : DUR), z = 1 + .035 * clamp((t - L0) / Math.max(1, Lend - L0)); // slow push-in
  c.save(); c.translate(ox, 0); bg(SC[i].m, t, SC[i].tint); X.progress(W, 80, t / DUR, SC[i].m);
  c.translate(W / 2, 900); c.scale(z, z); c.translate(-W / 2, -900); FN[i](t); c.restore() }
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < T.length; k++) if (t >= T[k] - .25) i = k;
  const st = i === 0 ? -9 : T[i] - .25, u = pr(t, st, st + .38);
  if (i > 0 && u < 1 && !(i === 6)) { // slide transition with a light ghost trail (s5 -> s6 is one continuous board, no slide)
    const e = oc(u); scene(i - 1, t, -e * W); c.save(); c.globalAlpha = .18 * (1 - u); scene(i, t, (1 - e) * W + 60); c.restore(); scene(i, t, (1 - e) * W) }
  else scene(i, t, 0);
  X.caption(G, t, KEYS, W, 1730, 'n'); c.restore();
}
export const cues = [];
