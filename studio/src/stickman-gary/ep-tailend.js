// 2026-12-10 FunWithKen (YouTube Short), Type 4 emotional (real data), lane A wow fact: "The Tail End" (Tim Urban, Wait But Why, 2015).
// Family E DATA & CHARTS (not in the last 3: B, D, F): character-free, dots-as-days grids, an age ruler, a draw-on line chart,
// a 10x10 waffle (93 used / 7 left), count-ups. Dark dusk board with a warm window glow; vertical rise transitions; slow push-ins;
// warm light leak on "still yours"; minimal phone + gold poster payoff. Narrator Ananya (n), the viewer's inner voice Yash (y).
// Captions: explain.js caption() (no box, 60 px, 1-2 amber key words). Sources: episodes/2026-12-10-tailend/script.json.
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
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
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; G = groupWords(WORDS) }
function groupWords(ws) {
  const o = []; let cur = []; const fl = () => { if (cur.length) { o.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e }); cur = [] } };
  ws.forEach(w => { if (cur.length && cur[0].line !== w.line) fl(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 15) fl() }); fl();
  for (let i = 0; i < o.length; i++) o[i].e = i < o.length - 1 ? Math.min(o[i + 1].s, o[i].e + .35) : o[i].e + .8; return o }
const CREAM = PAL.cream, MUTE = 'rgba(246,239,223,.55)', GREY = 'rgba(246,239,223,.22)', AMB = PAL.amber, SOFTBLUE = '#8FA3F0', ROSE = '#F2A7B5';
const txt = (s, x, y, size, col, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.font === 'body' ? '900 ' : o.font === 'mono' ? '700 ' : ''}${size}px ${o.font === 'body' ? 'Inter' : o.font === 'mono' ? 'DejaVu Sans Mono' : 'Anton'}`; c.fillStyle = col; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore() };
const pop = (s, x, y, size, col, t0, t, o = {}) => { const u = pr(t, t0, t0 + .35); if (u <= 0) return; c.save(); c.translate(x, y + (1 - oc(u)) * 30); const z = lerp(.8, 1, ob(u)); c.scale(z, z); txt(s, 0, 0, size, col, { ...o, a: u * 2.5 * (o.a == null ? 1 : o.a) }); c.restore() };
// dusk board: navy to plum, slow drifting star-dots, optional warm tint
function bg(t, warm = 0) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141A33'); g.addColorStop(.65, '#1E1A35'); g.addColorStop(1, '#2A1C33'); c.fillStyle = g; c.fillRect(-6, -6, W + 12, H + 12);
  if (warm > 0) { const r = c.createRadialGradient(W * .5, H * .62, 40, W * .5, H * .62, H * .7); r.addColorStop(0, `rgba(245,182,58,${.22 * warm})`); r.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = r; c.fillRect(-6, -6, W + 12, H + 12) }
  c.fillStyle = 'rgba(246,239,223,.06)'; const s = 60, ox = (t * 8) % s, oy = (t * 5) % s;
  for (let x = -s + ox; x < W + s; x += s) for (let y = -s + oy; y < H + s; y += s) { c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill() }
}
// a small house with one warm window and two silhouettes (Mom & Dad)
function house(x, y, s, t, glow = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const r = c.createRadialGradient(0, 40, 10, 0, 40, 330); r.addColorStop(0, `rgba(245,182,58,${.35 * glow})`); r.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = r; c.fillRect(-340, -300, 680, 680);
  c.fillStyle = '#0D1124'; c.beginPath(); c.moveTo(-230, -40); c.lineTo(0, -230); c.lineTo(230, -40); c.closePath(); c.fill(); c.fillRect(-190, -45, 380, 290);
  c.fillStyle = '#0D1124'; c.fillRect(110, -200, 44, 90);
  const fl = .92 + .08 * Math.sin(t * 2.1); c.fillStyle = `rgba(255,205,110,${fl * glow})`; c.beginPath(); c.roundRect(-120, 10, 240, 150, 8); c.fill();
  c.fillStyle = '#2A1C2E'; [[-45, 1], [45, .92]].forEach(([px, k], i) => { const bob = Math.sin(t * 1.3 + i * 2) * 2; c.beginPath(); c.arc(px, 62 + bob, 22 * k, 0, 7); c.fill(); c.beginPath(); c.roundRect(px - 34 * k, 90 + bob, 68 * k, 80, 26); c.fill() });
  c.strokeStyle = '#0D1124'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 10); c.lineTo(0, 160); c.moveTo(-120, 85); c.lineTo(120, 85); c.stroke();
  c.restore() }
// ---------- scenes ----------
function s0(t) { // HOOK
  const tsp = wt('spent', 0), tm = wt('most', 0), tp = wt('parents.', 0);
  X.headline(['TIME WITH', '*MOM & DAD*'], W, 300, t, -1, 'dark', 140);
  const f = .93 * oc(pr(t, tsp - .2, tm + .7)), x0 = 120, bw = 840, y = 760, h = 110;
  txt(t < tm ? 'HOW MUCH IS LEFT?' : '', 540, 660, 54, MUTE, { font: 'body' });
  c.save(); c.fillStyle = 'rgba(246,239,223,.10)'; c.beginPath(); c.roundRect(x0, y, bw, h, 28); c.fill();
  c.fillStyle = AMB; c.globalAlpha = .75 + .25 * Math.sin(t * 4); c.beginPath(); c.roundRect(x0 + bw * f, y, bw * (1 - f), h, 28); c.fill(); c.globalAlpha = 1;
  if (f > .01) { c.fillStyle = '#5C6079'; c.beginPath(); c.roundRect(x0, y, bw * f, h, 28); c.fill() } c.restore();
  const la = pr(t, tm + .4, tm + .9); txt('ALREADY USED', x0 + bw * .45, y + h + 60, 46, CREAM, { font: 'body', a: la }); txt('LEFT', x0 + bw * .965, y + h + 60, 46, AMB, { font: 'body', a: la, al: 'right' });
  house(540, 1290, 1.05, t, .6 + .4 * pr(t, tp - .4, tp + .4));
}
function s1(t) { // inner voice denial
  const tw = wt('WHAT?!', 1), tn = wt('No...', 1), ty = wt('YEARS', 1); const sh = t > tw && t < tw + .35 ? Math.sin(t * 70) * 3 : 0;
  c.save(); c.translate(sh, 0); txt('YOUR INNER VOICE', 90, 170, 30, SOFTBLUE, { font: 'mono', al: 'left', a: pr(t, T[1] - .2, T[1] + .2) });
  pop('WAIT,', 540, 520, 150, CREAM, T[1] - .05, t); pop('WHAT?!', 540, 690, 230, PAL.coral, tw - .05, t);
  pop('NO WAY...', 540, 930, 90, MUTE, tn - .05, t);
  // a stack of calendar pages fans out on YEARS
  const u = pr(t, ty - .15, ty + .6);
  for (let i = 0; i < 5; i++) { const k = oc(u); c.save(); c.translate(540 + (i - 2) * 150 * k, 1260 + Math.abs(i - 2) * 30 * k); c.rotate((i - 2) * .12 * k); c.globalAlpha = clamp(u * 3);
    c.fillStyle = '#F6EFDF'; c.beginPath(); c.roundRect(-95, -120, 190, 230, 16); c.fill(); c.fillStyle = PAL.coral; c.beginPath(); c.roundRect(-95, -120, 190, 56, [16, 16, 0, 0]); c.fill();
    txt(String(2026 + i), 0, 15, 50, PAL.ink); c.restore() }
  pop("I'VE GOT YEARS!", 540, 1530, 100, '#5FD3A5', ty - .1, t); c.restore();
}
const GC = 73, GR = 90; // 6,570 days = 18 x 365
function s2(t) { // do the math: 18 years of nearly daily days
  const tu = wt('Until', 2), td = wt('days!', 2), te = wt('eighteen,', 2), tsx = wt('six', 2);
  txt('DO THE MATH', 90, 170, 30, SOFTBLUE, { font: 'mono', al: 'left' });
  const f = oc(pr(t, tu, td + .3)), n = Math.floor(f * GC * GR);
  // age ruler
  const rx0 = 120, rx1 = 960, ry = 470, ru = pr(t, T[2], tu + .4);
  c.save(); c.strokeStyle = MUTE; c.lineWidth = 5; c.beginPath(); c.moveTo(rx0, ry); c.lineTo(lerp(rx0, rx1, oc(ru)), ry); c.stroke();
  for (let a = 0; a <= 18; a += 3) { const x = lerp(rx0, rx1, a / 18); if (oc(ru) * 18 + .01 < a) continue; c.beginPath(); c.moveTo(x, ry - 14); c.lineTo(x, ry + 14); c.stroke(); txt(a === 18 ? '18' : String(a), x, ry + 46, 34, a === 18 ? CREAM : MUTE, { font: 'body' }) }
  c.fillStyle = AMB; c.beginPath(); c.arc(lerp(rx0, rx1, f), ry, 14, 0, 7); c.fill(); c.restore();
  txt('AGE', rx0 - 10, ry - 50, 28, MUTE, { font: 'mono', al: 'left', a: ru });
  // dot grid
  const gx = 540 - (GC - 1) * 12 / 2, gy = 600; c.fillStyle = 'rgba(246,239,223,.025)'; c.fillRect(gx - 10, gy - 10, (GC - 1) * 12 + 20, (GR - 1) * 10.6 + 20);
  c.fillStyle = '#F2C46A'; for (let i = 0; i < n; i++) { const col = i % GC, row = Math.floor(i / GC); if (rnd(i) < .035) continue; c.fillRect(gx + col * 12 - 3.5, gy + row * 10.6 - 3.5, 7, 7) }
  // count-up
  if (t > tu) { const v = Math.round(6570 * f); c.save(); c.font = '170px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 14; c.strokeStyle = PAL.night; c.lineJoin = 'round'; const s = v.toLocaleString('en-US'); c.strokeText(s, 540, 290); c.fillStyle = AMB; c.fillText(s, 540, 290); c.restore();
    txt('DAYS TOGETHER', 540, 395, 44, CREAM, { font: 'body' }) }
  else pop('UNTIL 18...', 540, 300, 120, CREAM, T[2] + .3, t);
  pop('ALMOST EVERY DAY', 540, 1620, 64, MUTE, wt('almost', 2) - .05, t, { font: 'body' });
}
function s3(t) { // then life happens: line chart drops to 10 days a year
  const tc = wt('college.', 3), tj = wt('JOB!', 3), tn = wt('city!', 3), tt = wt('ten', 3);
  txt('DAYS WITH THEM, PER YEAR', 90, 170, 30, SOFTBLUE, { font: 'mono', al: 'left' });
  const x0 = 150, x1 = 950, y0 = 520, y1 = 1180, A = 35; const ax = (a) => lerp(x0, x1, a / A), ay = (d) => lerp(y1, y0, d / 365);
  c.save(); c.strokeStyle = MUTE; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0 - 20); c.lineTo(x0, y1); c.lineTo(x1, y1); c.stroke(); c.restore();
  txt('365', x0 - 16, ay(365), 34, MUTE, { font: 'body', al: 'right' }); txt('0', x0 - 16, y1, 34, MUTE, { font: 'body', al: 'right' });
  [0, 18, 22, 26, 35].forEach(a => txt(a === 35 ? 'AGE' : String(a), ax(a), y1 + 44, 32, MUTE, { font: 'body' }));
  // the curve: 360 until 18, college ~60, job ~25, new city 10
  const P = [[0, 355], [18, 355], [19, 70], [22, 60], [23, 25], [26, 22], [27, 10], [35, 10]];
  const keyT = [T[3] - .2, T[3] + .2, tc + .2, tj - .2, tj + .2, tn - .2, tn + .2, tt + .4];
  c.save(); c.strokeStyle = AMB; c.lineWidth = 10; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); c.moveTo(ax(P[0][0]), ay(P[0][1]));
  let hx = ax(0), hy = ay(355);
  for (let i = 1; i < P.length; i++) { const u = pr(t, keyT[i - 1], keyT[i]); if (u <= 0) break; const x = lerp(ax(P[i - 1][0]), ax(P[i][0]), u), y = lerp(ay(P[i - 1][1]), ay(P[i][1]), u); c.lineTo(x, y); hx = x; hy = y }
  c.stroke(); c.fillStyle = CREAM; c.beginPath(); c.arc(hx, hy, 14, 0, 7); c.fill(); c.restore();
  const lab = (s, a, d, t0) => { const u = pr(t, t0, t0 + .35); if (u <= 0) return; c.save(); c.globalAlpha = clamp(u * 3); c.strokeStyle = MUTE; c.lineWidth = 3; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(ax(a), ay(d) - 20); c.lineTo(ax(a), ay(d) - 20 - 60 * oc(u)); c.stroke(); c.restore(); pop(s, ax(a), ay(d) - 110, 50, CREAM, t0, t, { font: 'body' }) };
  lab('COLLEGE', 19, 330, tc - .1); lab('JOB', 23, 210, tj - .1); lab('NEW CITY', 27, 100, tn - .1);
  const nu = pr(t, tt - .05, tt + .8); if (nu > 0) { X.bigNumber(10, 540, 1420, 'dark', { u: nu, size: 220 }); pop('DAYS A YEAR', 540, 1570, 64, CREAM, tt + .2, t, { font: 'body' }) }
}
function waffle(t, f, fadeUsed, cx = 540, cy = 1000, gap = 78, rr = 26) { // 10x10: first 93 = used (grey), last 7 = left (amber)
  for (let i = 0; i < 100; i++) { const u = pr(t, f + i * .012, f + .25 + i * .012); if (u <= 0) continue; const col = i % 10, row = Math.floor(i / 10), x = cx + (col - 4.5) * gap, y = cy + (row - 4.5) * gap, used = i < 93;
    c.save(); c.globalAlpha = clamp(u * 3) * (used ? 1 - .75 * fadeUsed : 1); c.fillStyle = used ? '#5C6079' : AMB; c.beginPath(); c.arc(x, y, rr * ob(u), 0, 7); c.fill(); c.restore() } }
function s4(t) { // Tim Urban's math -> 93% -> inner voice panic -> 7 left
  const tw = wt('Writer', 4), tg = wt('Gone...', 5), ts = wt('seven', 5), tl = wt('left?', 5), tN = wt('NINETY-THREE', 5);
  txt('THE TAIL END', 90, 170, 30, SOFTBLUE, { font: 'mono', al: 'left' }); X.source('TIM URBAN · WAIT BUT WHY · 2015', W, 172, 'dark', pr(t, tw, tw + .5));
  pop('ONE WRITER DID THE MATH', 540, 290, 70, CREAM, tw - .05, t, { a: 1 - pr(t, E[4] - .1, E[4] + .2) });
  pop('FOR HIS OWN MOM & DAD', 540, 380, 56, MUTE, wt('own', 4) - .05, t, { font: 'body', a: 1 - pr(t, E[4] - .1, E[4] + .2) });
  const wf = tw + .25, fadeU = pr(t, ts - .1, ts + .5); waffle(t, wf, fadeU, 540, 1010);
  const nu = pr(t, E[4] - .1, E[4] + .9); if (nu > 0) { X.bigNumber(93, 540, 330, 'dark', { u: nu, size: 210, suffix: '%' }); txt('USED BY THE END OF HIGH SCHOOL', 540, 470, 44, CREAM, { font: 'body', a: pr(t, E[4] + .2, E[4] + .6) * (1 - fadeU) }) }
  X.banner('GONE BY HIGH SCHOOL', 540, 1520, { kind: 'red', size: 80, u: pr(t, tg - .05, tg + .35) * (1 - pr(t, ts - .2, ts + .1)) });
  const lu = pr(t, ts - .05, ts + .4); if (lu > 0) { pop('7% LEFT', 540, 1520, 110, AMB, ts - .05, t); }
  // ring around the 7 amber dots
  if (lu > 0) { c.save(); c.strokeStyle = AMB; c.globalAlpha = lu * (.6 + .4 * Math.sin(t * 5)); c.lineWidth = 6; c.beginPath(); c.roundRect(540 + (3 - 4.5) * 78 - 50, 1010 + (4.5) * 78 - 50, 7 * 78 + 22, 100, 50); c.stroke(); c.restore() }
}
function s5(t) { // only seven... but it's still yours
  const s = T[6], ty = wt("It's", 6), tb = wt('But', 6);
  const leak = pr(t, tb - .2, ty + 1.2); bgWarm = leak;
  const gather = oc(pr(t, s, s + 1.2));
  for (let i = 0; i < 7; i++) { const x0 = 540 + (i + 3 - 4.5) * 78, y0 = 1361, x1 = 540 + (i - 3) * 118, y1 = 1000 + Math.sin(t * 1.4 + i) * 8, r = lerp(26, 44, gather) * (1 + .06 * Math.sin(t * 3 + i));
    const g = c.createRadialGradient(lerp(x0, x1, gather), lerp(y0, y1, gather), 4, lerp(x0, x1, gather), lerp(y0, y1, gather), r * 2.6); g.addColorStop(0, 'rgba(245,182,58,.55)'); g.addColorStop(1, 'rgba(245,182,58,0)'); c.fillStyle = g; c.beginPath(); c.arc(lerp(x0, x1, gather), lerp(y0, y1, gather), r * 2.6, 0, 7); c.fill();
    c.fillStyle = AMB; c.beginPath(); c.arc(lerp(x0, x1, gather), lerp(y0, y1, gather), r, 0, 7); c.fill() }
  pop('ONLY 7%...', 540, 520, 110, MUTE, s + .2, t, { a: 1 - pr(t, ty - .3, ty) });
  pop("IT'S STILL", 540, 470, 120, CREAM, ty - .05, t); pop('YOURS.', 540, 620, 170, AMB, wt('yours.', 6) - .05, t);
  { const ga = .25 * (1 - pr(t, s - .1, s + .6)); if (ga > 0) { c.save(); c.globalAlpha = ga; c.fillStyle = '#5C6079'; for (let i = 0; i < 93; i++) { c.beginPath(); c.arc(540 + (i % 10 - 4.5) * 78, 1010 + (Math.floor(i / 10) - 4.5) * 78, 26, 0, 7); c.fill() } c.restore() } }
  { const hu = pr(t, s + 1.0, s + 1.8); if (hu > 0) { c.save(); c.globalAlpha = hu; house(540, 1440 + (1 - oc(hu)) * 40, .62, t, .9); c.restore() } }
}
let bgWarm = 0;
function phone(x, y, t, ring) {
  c.save(); c.translate(x, y); c.fillStyle = '#0D1124'; c.beginPath(); c.roundRect(-210, -400, 420, 800, 54); c.fill(); c.strokeStyle = 'rgba(246,239,223,.5)'; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#1A2140'; c.beginPath(); c.roundRect(-186, -372, 372, 744, 40); c.fill();
  c.fillStyle = '#F2A7B5'; c.beginPath(); c.arc(0, -170, 86, 0, 7); c.fill(); txt('M', 0, -166, 100, '#2A1C2E');
  txt('MOM', 0, -30, 76, CREAM); txt(ring ? 'calling...' : 'mobile', 0, 40, 36, MUTE, { font: 'body' });
  const pu = ring ? 1 + .08 * Math.sin(t * 9) : 1; if (ring) for (let k = 0; k < 2; k++) { const w = ((t * .9 + k * .5) % 1); c.strokeStyle = `rgba(47,163,122,${.6 * (1 - w)})`; c.lineWidth = 6; c.beginPath(); c.arc(0, 250, 62 + w * 90, 0, 7); c.stroke() }
  c.fillStyle = PAL.mint; c.beginPath(); c.arc(0, 250, 62 * pu, 0, 7); c.fill();
  c.strokeStyle = CREAM; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(0, 250, 26, .9 * Math.PI, 1.9 * Math.PI); c.stroke(); c.restore() }
function s6(t) { // payoff
  const s = T[7], tl = wt('later?', 7), tm = wt('Make', 7, wt('later?', 7)), tn = wt('TONIGHT!', 7); bgWarm = .5;
  const pu = pr(t, s, s + .5); c.save(); c.globalAlpha = clamp(pu * 2); c.translate(0, (1 - oc(pu)) * 120); phone(540, 1080, t, t > tn + .3); c.restore();
  // the snoozed "later" chip slides off when "Make it"
  const lu = pr(t, tl - .1, tl + .3) * (1 - pr(t, tm - .1, tm + .3)); if (lu > 0) { c.save(); c.globalAlpha = lu; c.translate((1 - lu) * 80, 0); txt('REMIND ME LATER', 540, 560, 64, MUTE, { font: 'body' }); c.strokeStyle = PAL.coral; c.lineWidth = 8; const su = pr(t, tl + .5, tl + .9); c.beginPath(); c.moveTo(250, 560); c.lineTo(250 + 580 * su, 560); c.stroke(); c.restore() }
  pop('THAT CALL...', 540, 430, 120, CREAM, s + .3, t, { a: 1 - pr(t, tl - .3, tl) });
  X.poster('MAKE IT TONIGHT', 540, 400, { size: 150, u: pr(t, tn - .05, tn + .55) });
}
const SCENE_OF = [0, 1, 2, 3, 4, 4, 5, 6], FN = [s0, s1, s2, s3, s4, s5, s6];
const KEYS = /^(most|parents\.|WHAT\?!|YEARS|THOUSAND|ten|NINETY-THREE|SCHOOL\?!|seven|yours\.|TONIGHT!)$/;
const sceneStart = (k) => { const i = SCENE_OF.indexOf(k); return i === 0 ? -9 : T[i] - .25 };
const sceneEnd = (k) => { const i = SCENE_OF.lastIndexOf(k); return i < 7 ? T[i + 1] - .25 : DUR };
function scene(k, t, oy) {
  const a = Math.max(0, sceneStart(k)), z = 1 + .04 * clamp((t - a) / Math.max(1, sceneEnd(k) - a)); // slow push-in
  bgWarm = 0; c.save(); c.translate(0, oy);
  // pre-compute warm leak per scene
  if (k === 5) bgWarm = pr(t, wt('But', 6) - .2, wt("It's", 6) + 1.2); if (k === 6) bgWarm = .5;
  bg(t, bgWarm); X.progress(W, 80, t / DUR, 'dark');
  c.translate(W / 2, 900); c.scale(z, z); c.translate(-W / 2, -900); FN[k](t); c.restore() }
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); bg(t, 0);
  let k = 0; for (let j = 1; j < 7; j++) if (t >= sceneStart(j)) k = j;
  const st = sceneStart(k), u = pr(t, st, st + .42);
  if (k > 0 && u < 1 && k !== 5) { const e = oc(u); scene(k - 1, t, -e * H * .35); c.save(); c.globalAlpha = clamp(e * 1.6); scene(k, t, (1 - e) * H * .5); c.restore() } // vertical rise transition
  else scene(k, t, 0);
  X.caption(G, t, KEYS, W, 1760, 'n'); c.restore();
}
export const cues = [];
