// 2026-12-06 Professor Kaalu: GEMINIDS (space wow fact, English voice). Character-free night-sky glow board, personified asteroid Phaethon.
// Sources: Space.com 2026-12-04 "The Geminid meteor shower has begun" (peak Dec 13-14, 16% waxing crescent Moon sets shortly after sunset, up to 150/hr per AMS, up to 79,000 mph per NASA, parent 3200 Phaethon = asteroid, debris trail; highest around 2 am local).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), P = L.map(l => l.ph);
const W = 1080, H = 1920, CR = '#F6EFDF', AMB = X.PAL.amber;
let c, WORDS = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; buildGroups() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
function ell(x, y, rx, ry, fill, lw = 0, st = CR, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = st; c.stroke() } }
function glow(x, y, r, col, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore() }
// ---------- night sky ----------
function sky(t, tintA = 0, hue = '#334FB4') {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070A1A'); g.addColorStop(.6, '#0E1430'); g.addColorStop(1, '#1A1F44'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (tintA) { c.save(); c.globalAlpha = tintA; c.fillStyle = hue; c.fillRect(0, 0, W, H); c.restore() }
  for (let i = 0; i < 110; i++) { const x = (rnd(i) * (W + 80) + t * (6 + rnd(i + 9) * 14)) % (W + 80) - 40, y = rnd(i + 50) * H, tw = .45 + .55 * Math.abs(Math.sin(t * (.8 + rnd(i + 3) * 1.4) + i)); c.fillStyle = `rgba(246,239,223,${.25 + .6 * tw * rnd(i + 20)})`; c.beginPath(); c.arc(x, y, 1.4 + rnd(i + 7) * 2.4, 0, 7); c.fill() }
}
function header(t, tg, src) { X.tag(tg, 56, 96, 'dark'); X.source(src, W, 205, 'dark'); X.progress(W, 245, t / DUR, 'dark') }
function head(lines, t, t0, y = 400, size = 118) { X.headline(lines, W, y, t, t0, 'dark', size) }
// meteor streak: head travels from (x,y) along angle over len px as u 0..1, tail fades
function streak(x, y, len, ang, u, w = 7, col = '255,236,190') { if (u <= 0 || u >= 1) return; const hx = x + Math.cos(ang) * len * u, hy = y + Math.sin(ang) * len * u, tl = len * .45 * Math.min(1, u * 3), tx = hx - Math.cos(ang) * tl, ty = hy - Math.sin(ang) * tl;
  const g = c.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${Math.sin(u * Math.PI)})`); c.save(); c.lineCap = 'round'; c.strokeStyle = g; c.lineWidth = w; c.beginPath(); c.moveTo(tx, ty); c.lineTo(hx, hy); c.stroke(); glow(hx, hy, 34, `rgba(${col},.9)`, Math.sin(u * Math.PI)); c.restore() }
// ---------- objects ----------
const ROCK = Array.from({ length: 13 }, (_, i) => { const a = i / 13 * Math.PI * 2, r = .82 + rnd(i + 4) * .36; return [Math.cos(a) * r, Math.sin(a) * r * .86] });
function rock(x, y, s, t, mood = 'happy', o = {}) {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * .8) * .05); c.scale(s, s);
  if (o.heat) glow(0, 0, 150, 'rgba(232,85,61,.55)', o.heat);
  c.beginPath(); ROCK.forEach((p, i) => i ? c.lineTo(p[0] * 100, p[1] * 100) : c.moveTo(p[0] * 100, p[1] * 100)); c.closePath(); c.fillStyle = '#7A7062'; c.fill(); c.lineWidth = 6; c.strokeStyle = CR; c.lineJoin = 'round'; c.stroke();
  ell(-48, -42, 20, 14, 'rgba(0,0,0,.22)'); ell(52, 40, 26, 17, 'rgba(0,0,0,.22)'); ell(34, -58, 12, 9, 'rgba(0,0,0,.2)'); ell(-30, 56, 14, 10, 'rgba(0,0,0,.18)');
  X.faceOn(0, -4, 1.15, mood, t, { ink: '#16192B' }); c.restore() }
function comet(x, y, s, u) { c.save(); c.translate(x, y); c.globalAlpha = u; const g = c.createLinearGradient(0, 0, 420 * s, -240 * s); g.addColorStop(0, 'rgba(160,215,255,.9)'); g.addColorStop(1, 'rgba(160,215,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -46 * s); c.lineTo(440 * s, -270 * s); c.lineTo(400 * s, -110 * s); c.lineTo(0, 46 * s); c.closePath(); c.fill(); glow(0, 0, 130 * s, 'rgba(200,235,255,.8)'); ell(0, 0, 50 * s, 50 * s, '#EAF6FF'); c.restore() }
function earth(cx, cy, r) { const g = c.createRadialGradient(cx - r * .25, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, '#5FA6E8'); g.addColorStop(.7, '#2C62B8'); g.addColorStop(1, '#16316F'); glow(cx, cy, r * 1.18, 'rgba(120,180,255,.35)'); ell(cx, cy, r, r, g); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); ell(cx - r * .3, cy - r * .86, r * .22, r * .1, '#4FA06A'); ell(cx + r * .28, cy - r * .8, r * .18, r * .08, '#4FA06A'); c.restore() }
function moon(x, y, r, lit) { ell(x, y, r, r, 'rgba(246,239,223,.10)', 3, 'rgba(246,239,223,.3)'); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = '#F6EFDF'; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false); c.ellipse(x, y, r * (1 - 2 * lit), r, 0, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fill(); c.restore() }
// ---------- scenes ----------
function s1(t) { // hook 0 - T[1]
  sky(t); header(t, 'SPACE', 'SPACE.COM 2026');
  const a = P[0][1], b = P[0][4];
  if (t < a) { head(['NOBODY TELLS', '*YOU THIS*'], t, -.4, 520, 132); streak(120, 1000, 380, .36, pr(t, .2, 1.4)); streak(700, 1250, 340, .5, pr(t, .6, 1.5), 5) }
  else if (t < b) { const u = pr(t, a, a + .5); head(['DECEMBER\'S SHOWER', '= *COMET?*'], t, a, 410, 108); const cx = lerp(240, 380, pr(t, a, b)); comet(cx, 1010, 1.1, clamp(u * 2)); X.stamp('NOPE!', 610, 1010, { u: pr(t, P[0][3] + .2, P[0][3] + .8), color: 'coral', size: 120, rot: -10, mode: 'dark' }) }
  else { const u = pr(t, b, b + .45), du = pr(t, b, b + .9); head(['*A ROCK!*'], t, b, 420, 160); c.save(); c.translate(540, lerp(1500, 1010, X.outCubic(du))); c.scale(lerp(.7, 1, X.outBack(u)), lerp(.7, 1, X.outBack(u))); rock(0, 0, 2.0, t, 'shock'); c.restore() }
}
function s2(t) { // asteroid, name, trail, Earth - T[1]..T[2]
  sky(t, .05); header(t, 'THE SOURCE', 'SPACE.COM · NASA');
  const t0 = T[1], ph = P[1]; const cam = lerp(1, 1.05, pr(t, t0, T[2]));
  c.save(); c.translate(W / 2, 900); c.scale(cam, cam); c.translate(-W / 2, -900);
  // dust trail: arc of dots from the rock to the right
  const trailU = pr(t, ph[3] - .2, ph[3] + 1.2); const N = 150;
  for (let i = 0; i < N; i++) { const f = i / N; if (f > trailU) break; const x = 330 + f * 760, y = 880 + Math.sin(f * 2.4) * 120 + f * f * 520 + (rnd(i) - .5) * 60 * f; const nearE = pr(t, ph[2], ph[2] + 1.0); const hot = nearE > 0 && f > .62; c.fillStyle = hot ? `rgba(245,182,58,${.5 + .5 * rnd(i + 2)})` : `rgba(246,239,223,${.25 + .5 * rnd(i + 2)})`; c.beginPath(); c.arc(x, y, 3 + rnd(i + 5) * 5, 0, 7); c.fill() }
  const ru = pr(t, t0, t0 + .5); c.save(); c.translate(330, 880); c.scale(lerp(.6, 1, X.outBack(ru)), lerp(.6, 1, X.outBack(ru))); rock(0, 0, 1.55, t, t > ph[4] ? 'proud' : 'angry'); c.restore();
  X.leader(330, 1010, 220, 1170, 'PHAETHON', 'dark', { u: pr(t, ph[1], ph[1] + .7), size: 38 });
  const eu = pr(t, ph[2] - .2, ph[2] + 1.1); earth(lerp(1250, 900, X.outCubic(eu)), lerp(1500, 1190, X.outCubic(eu)), 330);
  c.restore();
  if (t < ph[1]) head(['IT IS AN', '*ASTEROID*'], t, t0 + .05, 400, 124); else if (t < ph[2]) head(['3200', '*PHAETHON*'], t, ph[1], 400, 124); else head(['EVERY *DECEMBER*', 'EARTH CROSSES IT'], t, ph[2], 400, 98);
}
function s3(t) { // 79,000 mph - T[2]..T[3]
  sky(t, .06, '#6B3FA0'); header(t, 'SPEED', 'NASA VIA SPACE.COM'); const t0 = T[2], ph = P[2];
  head(['TINY *DUST*', 'GRAINS'], t, t0, 400, 120);
  X.bigNumber(79000, 540, 880, 'dark', { u: pr(t, ph[1] - .1, ph[1] + 1.1), size: 250 });
  X.label('MILES PER HOUR', 540, 1030, 'dark', { size: 56, align: 'center', color: CR, a: pr(t, ph[1] + .8, ph[1] + 1.3) });
  X.label('(about 126,000 km/h)', 540, 1100, 'dark', { size: 34, align: 'center', color: 'rgba(246,239,223,.55)', a: pr(t, ph[2], ph[2] + .5), weight: 700 });
  const sU = pr(t, ph[2] - .2, ph[2] + 1.0); streak(120, 1260, 760, -.2, sU, 9); const w = pr(t, ph[3], ph[3] + .6); if (w > 0) head(['*INSANE*'], t, ph[3], 1230, 130);
}
function s4(t) { // 150 an hour - T[3]..T[4]
  sky(t, .04); header(t, 'THE SHOW', 'AMERICAN METEOR SOCIETY'); const t0 = T[3], ph = P[3];
  head(['HOW *MANY?*'], t, t0, 400, 130);
  const nu = pr(t, ph[1] - .1, ph[1] + 1.0); X.bigNumber(150, 540, 860, 'dark', { u: nu, size: 280 });
  X.label('AN HOUR', 540, 1040, 'dark', { size: 70, align: 'center', color: CR, a: pr(t, ph[1] + .8, ph[1] + 1.3) });
  for (let k = 0; k < 6; k++) { const s0 = ph[1] + .1 + k * .28; streak(90 + k * 170, 1200 + (k % 3) * 90, 330, .3 + (k % 2) * .25, pr(t, s0, s0 + 1.0), 6) }
  X.label('UNDER DARK SKIES', 540, 1090, 'dark', { size: 36, align: 'center', color: 'rgba(246,239,223,.6)', weight: 700, a: pr(t, ph[2], ph[2] + .5) });
}
function s5(t) { // Moon 16% sets early, sky is yours - T[4]..T[5]
  sky(t, .03); header(t, 'THIS YEAR', 'SPACE.COM · DEC 13-14'); const t0 = T[4], ph = P[4];
  const setU = X.outCubic(pr(t, ph[3] - .1, ph[4] + .5)); const my = lerp(900, 1390, setU);
  head(['THE MOON?', '*BARELY THERE*'], t, t0, 380, 98);
  c.save(); const hz = c.createLinearGradient(0, 1380, 0, 1560); hz.addColorStop(0, 'rgba(90,70,120,0)'); hz.addColorStop(1, 'rgba(255,170,90,.18)'); c.fillStyle = hz; c.fillRect(0, 1380, W, 200); c.restore();
  moon(540, my, 200, .16);
  c.fillStyle = '#05070F'; c.beginPath(); c.moveTo(0, 1500); for (let x = 0; x <= W; x += 60) c.lineTo(x, 1500 - 40 * Math.abs(Math.sin(x * .013)) - rnd(x) * 18); c.lineTo(W, 1700); c.lineTo(0, 1700); c.closePath(); c.fill();
  X.bubble('16%', 800, 700, { u: pr(t, ph[1], ph[1] + .5), color: 'blue', r: 96 });
  if (t > ph[3]) X.label('SETS EARLY', 540, 1000, 'dark', { size: 64, align: 'center', color: AMB, font: X.FONT.head, weight: 400, a: pr(t, ph[3], ph[3] + .4) });
  if (t > ph[6]) { c.save(); c.globalAlpha = pr(t, ph[6], ph[6] + .8) * .9; for (let k = 0; k < 3; k++) { const s0 = ph[6] + .2 + k * .55; streak(180 + k * 300, 560 + k * 80, 300, .4, pr(t, s0, s0 + 1.0), 6) } c.restore() }
}
function s6(t) { // date + look up - T[5]..end
  sky(t, .05, '#334FB4'); header(t, 'MARK THE DATE', 'SPACE.COM'); const t0 = T[5], ph = P[5];
  X.poster('DEC 13-14', 540, 520, { u: pr(t, t0 + .02, t0 + .6), size: 190 });
  X.label('PEAK NIGHT · BEST AROUND 2 AM', 540, 650, 'dark', { size: 36, align: 'center', color: 'rgba(246,239,223,.7)', weight: 800, a: pr(t, t0 + .6, t0 + 1.1) });
  const up = pr(t, ph[1] - .1, ph[1] + .5); if (up > 0) head(['*LOOK UP*'], t, ph[1], 860, 170);
  for (let k = 0; k < 5; k++) { const s0 = ph[1] + .2 + k * .4; streak(110 + k * 190, 1050 + (k % 2) * 110, 330, .35 + (k % 3) * .12, pr(t, s0, s0 + 1.0), 6) }
  const ru = pr(t, ph[2], ph[2] + .6); c.save(); c.globalAlpha = clamp(ru * 2); c.translate(540, lerp(1500, 1330, X.outCubic(ru))); rock(0, 0, 1.55, t, t > ph[4] ? 'proud' : 'happy', { heat: .5 + .3 * Math.sin(t * 3) }); c.restore();
}
// ---------- captions (grouped from measured word timings) ----------
let G = [];
function buildGroups() { G = []; let cur = []; const flush = () => { if (!cur.length) return; G.push({ s: cur[0].s, e: cur[cur.length - 1].e, txt: cur.map(w => w.w).join(' ') }); cur = [] };
  WORDS.forEach((w, i) => { const nl = i && w.line !== WORDS[i - 1].line; if (nl || cur.length >= 3) flush(); cur.push(w); if (/[.?!,]$/.test(w.w)) flush() }); flush();
  G.forEach((g, i) => { const nx = G[i + 1]; g.e = nx && nx.s - g.e < .5 ? nx.s : g.e + .18 }) }
const KEY = { test: (w) => /^(ROCK|comet|ASTEROID|Phaethon|dust|79,000|150|16|early|dark|LOOK|burning|13th|insane|Insane)/i.test(w) };
const SCENES = [s1, s2, s3, s4, s5, s6];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < 6; k++) if (t >= T[k] - .1) i = k;
  c.save(); const z = 1 + .018 * (t - T[i]); c.translate(540, 900); c.scale(z, z); c.translate(-540, -900); SCENES[i](t); c.restore();
  X.caption(G, t, KEY, W, 1610, 'n');
  c.restore();
}
export const cues = [];
