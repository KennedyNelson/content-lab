// 2026-12-22 FunWithKen (YouTube Short), Type 1 funny knowledge: "Your Earliest Sunset Already Happened"
// Family E data & charts (draw-on line charts, timeline strip, orbit diagram, count-up clock) on dusk/dark boards, plus one own character:
// the Sun as a tired office worker (own rig `sun()` below, NOT the stickman engine or looks.js).
// Sources (episodes/2026-12-22-sunset/script.json): USNO "Sunrise and Sunset Times Near the Solstices" (40N: earliest sunset ~Dec 8, latest sunrise ~Jan 5,
// sun times delayed up to half a minute a day, solar days up to ~30 s longer than 24 h); Scientific American "The Winter Solstice Has a Surprising Secret";
// timeanddate "Why Isn't the Year's Earliest Sunset on the Winter Solstice?" (orbit shape + axial tilt). Chart curves are schematic (shape at 40N), labelled as such.
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920; let c, WORDS = [], G = []; const SC = [], TR = {};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3), ob = (u) => { u = clamp(u); return 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) };
const hsh = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n) };
const nz = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const w = WORDS.filter(x => x.line === line && nz(x.w) === word)[k]; if (!w) { console.error('no word', word, line); return T[line] } return w.s };
const talk = (t, line) => { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .3 + .7 * Math.abs(Math.sin((t - w.s) * 12 + .7)) : 0 };
const AMB = '#F5B63A', CREAM = '#F6EFDF', CORAL = '#E8553D', MINT = '#2FA37A', BLUE = '#8FA3F0', INK = '#1B1E2E';
const el = (x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); c.fill() };
const rr = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() };
const ln = (pts, w, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? c.quadraticCurveTo(...p) : c.lineTo(...p)) : c.moveTo(...p)); c.stroke(); c.restore() };
const lg = (y0, y1, a, b) => { const q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q };
function halo(x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; c.save(); c.translate(o.x || W / 2, y); const z = lerp(1.25, 1, oc(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * (o.a == null ? 1 : o.a); const s = o.size || 130; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 960, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .12; c.strokeStyle = 'rgba(14,16,34,.92)'; c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || CREAM; c.fillText(text, x, y); c.restore() };
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .4) => { const v = c.createRadialGradient(W / 2, H * .46, H * .3, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(8,6,20,0)'); v.addColorStop(1, `rgba(8,6,20,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };

// ---------------- the Sun (own rig): glowing disc, slow rays, expressive brows/mouth, optional tie + lanyard badge ----------------
function sun(x, y, r, mood, t, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.tilt || 0); halo(0, 0, r * 2.1, '#FFB347', .5);
  c.save(); c.rotate(t * .25); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); const k = r * (1.22 + .06 * Math.sin(t * 3 + i)); c.fillStyle = i % 2 ? '#FFC94D' : '#FFB02E'; c.beginPath(); c.moveTo(-r * .16, -r * .92); c.lineTo(0, -k - r * .18); c.lineTo(r * .16, -r * .92); c.fill() } c.restore();
  const g = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#FFF1A8'); g.addColorStop(.6, '#FFC93C'); g.addColorStop(1, '#F59E1B'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  el(-r * .5, r * .22, r * .16, r * .1, 'rgba(240,110,70,.45)'); el(r * .5, r * .22, r * .16, r * .1, 'rgba(240,110,70,.45)');
  const s = r / 100, blink = (t % 3.3) > 3.18 ? .12 : 1, m = mood; c.fillStyle = INK; c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 8 * s;
  const eyeR = m === 'shock' ? 15 : m === 'hope' ? 13 : 11; const ey = m === 'tired' || m === 'smug' ? .45 : 1;
  [-1, 1].forEach(k => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(k * 34 * s, -14 * s, (eyeR + 7) * s, (eyeR + 9) * s * blink * ey, 0, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.ellipse(k * 34 * s + (o.look || 0) * 5 * s, -12 * s, eyeR * .62 * s, eyeR * .7 * s * blink * ey, 0, 0, 7); c.fill() });
  const br = { shock: [-48, -6], angry: [-36, 14], hope: [-44, -10], doubt: [-40, 6], tired: [-36, 0], smug: [-40, 8], sweat: [-40, -12] }[m] || [-38, 0];
  [-1, 1].forEach(k => { const lift = m === 'doubt' && k > 0 ? -10 : 0; ln([[k * 18 * s, (br[0] + (m === 'angry' ? br[1] : 0) + lift) * s], [k * 52 * s, (br[0] - (m === 'angry' ? 0 : br[1] * .4) + lift) * s]], 8 * s, INK) });
  const tk = o.talk || 0; c.fillStyle = '#7a2a1d';
  if (m === 'shock' || m === 'angry') { c.beginPath(); c.ellipse(0, 40 * s, (18 + 8 * tk) * s, (14 + 22 * tk) * s, 0, 0, 7); c.fill() }
  else if (m === 'smug' || m === 'hope') { c.beginPath(); c.arc(0, 26 * s, (28 + 4 * tk) * s, .1 * Math.PI, .9 * Math.PI); c.lineTo(-27 * s, 30 * s); c.fill(); if (tk > .2) el(0, 40 * s, 14 * s, 10 * s * tk, '#7a2a1d') }
  else { c.beginPath(); c.ellipse(0, 40 * s, (20 + 4 * tk) * s, (5 + 16 * tk) * s, 0, 0, 7); c.fill() }
  if (m === 'sweat' || o.sweat) { const v = (t * .9) % 1; c.globalAlpha = 1 - v; c.fillStyle = '#9fdcf5'; c.beginPath(); c.ellipse(r * .78, -r * .2 + v * r * .5, 9 * s, 14 * s, 0, 0, 7); c.fill(); c.globalAlpha = 1 }
  if (o.tie) { c.fillStyle = '#334FB4'; c.beginPath(); c.moveTo(-14 * s, r * .88); c.lineTo(14 * s, r * .88); c.lineTo(22 * s, r * 1.5); c.lineTo(0, r * 1.7); c.lineTo(-22 * s, r * 1.5); c.fill(); ln([[-30 * s, r * .7], [-46 * s, r * 1.25]], 5 * s, '#E8553D'); rr(-74 * s, r * 1.22, 56 * s, 70 * s, 8 * s, '#fff'); small('SUN', -46 * s, r * 1.22 + 26 * s, { size: 18 * s, col: INK }); rr(-66 * s, r * 1.22 + 42 * s, 40 * s, 8 * s, 3, '#bbb') }
  if (o.shades) { c.fillStyle = '#141a2c'; c.beginPath(); c.roundRect(-70 * s, -32 * s, 62 * s, 38 * s, 14 * s); c.roundRect(8 * s, -32 * s, 62 * s, 38 * s, 14 * s); c.fill(); ln([[-10 * s, -20 * s], [10 * s, -20 * s]], 6 * s, '#141a2c') }
  c.restore() }
// ---------------- worlds ----------------
function skyline(t, sunY, sunMood, sunR = 120) { c.fillStyle = lg(0, 1500, '#2a2860', '#f28a52'); c.fillRect(-200, -200, W + 400, H + 400); halo(W / 2, sunY, 700, '#ff9a50', .55);
  if (sunMood) sun(W / 2, sunY, sunR, sunMood, t, { talk: 0 });
  for (let i = 0; i < 30; i++) el(hsh(i) * W, 80 + hsh(i * 3) * 420, 2.5, 2.5, 'rgba(255,255,255,' + (.3 + .5 * hsh(i * 7)) + ')');
  const bs = [[-40, 1080, 170], [120, 980, 140], [250, 1120, 120], [360, 900, 150], [500, 1040, 130], [620, 950, 170], [780, 1080, 120], [890, 920, 170], [1040, 1060, 120]];
  bs.forEach(([x, y, w], i) => { c.fillStyle = i % 2 ? '#2d2350' : '#241c44'; c.fillRect(x, y, w, H); for (let yy = y + 40; yy < 1500; yy += 70) for (let xx = x + 22; xx < x + w - 30; xx += 46) if (hsh(xx * 3 + yy) > .45) rr(xx, yy, 22, 32, 3, hsh(xx + yy * 7) > .5 ? '#ffd98a' : '#f7b267') });
  c.fillStyle = lg(1480, H, '#1c163a', '#100c26'); c.fillRect(-200, 1480, W + 400, H) }
function office(t) { c.fillStyle = lg(0, H, '#3b3466', '#26214a'); c.fillRect(-200, -200, W + 400, H + 400);
  rr(140, 230, 800, 640, 18, '#d9cfe8'); c.save(); c.beginPath(); c.roundRect(170, 260, 740, 580, 8); c.clip(); c.fillStyle = lg(260, 840, '#232560', '#ef8a55'); c.fillRect(170, 260, 740, 580); [[180, 640, 120], [320, 560, 110], [450, 680, 90], [560, 600, 130], [720, 660, 100], [820, 580, 100]].forEach(([x, y, w]) => { c.fillStyle = '#2a2150'; c.fillRect(x, y, w, 300); for (let yy = y + 30; yy < 840; yy += 52) for (let xx = x + 16; xx < x + w - 20; xx += 34) if (hsh(xx + yy) > .5) rr(xx, yy, 14, 22, 2, '#ffd98a') }); c.restore();
  rr(530, 230, 20, 640, 0, '#d9cfe8'); rr(140, 540, 800, 18, 0, '#d9cfe8');
  // wall clock
  c.save(); c.translate(880, 1000); el(0, 0, 92, 92, '#f3efe6'); c.lineWidth = 8; c.strokeStyle = '#1b1e2e'; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ln([[Math.cos(a) * 74, Math.sin(a) * 74], [Math.cos(a) * 84, Math.sin(a) * 84]], 5, INK) } const mA = -Math.PI / 2 + (t * .2) % (Math.PI * 2); ln([[0, 0], [Math.cos(mA) * 64, Math.sin(mA) * 64]], 7, INK); ln([[0, 0], [Math.cos(-Math.PI / 2 + 4.5 * Math.PI / 6) * 44, Math.sin(-Math.PI / 2 + 4.5 * Math.PI / 6) * 44]], 9, INK); el(0, 0, 9, 9, CORAL); c.restore();
  // desk
  rr(-100, 1360, W + 200, 60, 10, '#a8714c'); c.fillStyle = '#7d5038'; c.fillRect(-100, 1420, W + 200, H); rr(120, 1220, 240, 150, 10, '#1b1e2e'); rr(134, 1232, 212, 120, 6, '#5d7bd8'); rr(220, 1370, 40, 0, 0, '#000'); rr(700, 1290, 90, 80, 10, '#f3efe6'); ln([[790, 1310], [820, 1312, 818, 1340], [790, 1352]], 9, '#f3efe6'); for (let k = 0; k < 3; k++) { const v = (t * .6 + k / 3) % 1; c.globalAlpha = .35 * (1 - v); ln([[730 + k * 14, 1280 - v * 90], [722 + k * 14, 1250 - v * 90]], 6, '#fff'); c.globalAlpha = 1 } }
function darkBoard(t, tintName) { X.board(W, H, 'dark', t); if (tintName) X.tint(W, H, tintName, .07) }
// ---------------- chart (schematic, 40N): x = days from Dec 1 (0..45) ----------------
const CX0 = 120, CX1 = 960; const dx = (d) => lerp(CX0, CX1, d / 45);
const sunsetY = (d, y0, h) => y0 + h - h * (.05 + .95 * Math.pow((d - 7) / 38, 2) * (d < 7 ? 2.4 : 1));   // low point (earliest) ~Dec 8
const sunriseY = (d, y0, h) => y0 + h * (.05 + .9 * Math.pow((d - 35) / 35, 2) * (d > 35 ? 3 : 1));   // high point (latest) ~Jan 5
function axis(y0, h, lab, a = 1) { c.save(); c.globalAlpha = a; ln([[CX0, y0 + h + 20], [CX1, y0 + h + 20]], 4, 'rgba(246,239,223,.5)'); [[0, 'DEC 1'], [20, 'DEC 21'], [31, 'JAN 1'], [45, 'JAN 15']].forEach(([d, s]) => { ln([[dx(d), y0 + h + 12], [dx(d), y0 + h + 28]], 4, 'rgba(246,239,223,.5)'); small(s, dx(d), y0 + h + 58, { size: 28, col: 'rgba(246,239,223,.65)' }) }); small(lab, CX0, y0 - 30, { size: 34, align: 'left', col: CREAM }); small('LATER', CX1, y0 - 30, { size: 26, align: 'right', col: 'rgba(246,239,223,.5)' }); small('EARLIER', CX1, y0 + h + 92, { size: 26, align: 'right', col: 'rgba(246,239,223,.0)' }); c.restore() }
function curve(fy, y0, h, u, col, w = 10) { if (u <= 0) return; const n = Math.floor(45 * clamp(u)); const pts = []; for (let d = 0; d <= n; d += .5) pts.push([dx(d), fy(d, y0, h)]); if (pts.length < 2) return; halo(pts[pts.length - 1][0], pts[pts.length - 1][1], 60, col, .5); ln(pts, w, col); el(pts[pts.length - 1][0], pts[pts.length - 1][1], 12, 12, col) }
function solsticeLine(y0, h, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; ln([[dx(20), y0 - 10], [dx(20), y0 + h + 20]], 4, 'rgba(143,163,240,.8)', [14, 12]); c.restore() }

// ---------------- scenes ----------------
function sHook(t) { const lt = t; cam(W / 2, 960 + 30 * sm(lt / 5.5), 1 + .05 * sm(lt / 5.5), () => skyline(t, 880 + lt * 12, 'tired', 140));
  vig(.35); title('YOUR EVENINGS', 300, t, -1, { size: 132 });
  const g = wt('longer', 0); title('ARE GETTING', 440, t, -1, { size: 104, a: 1 }); title(t < g - .1 ? '...SHORTER?' : 'LONGER!', 590, t, t < g - .1 ? -1 : g - .05, { size: 170, col: t < g - .1 ? BLUE : AMB });
  const u = pr(t, wt('two', 0) - .05, wt('two', 0) + .3); if (u > 0) X.banner('SINCE ~DEC 8', W / 2, 1300, { u, kind: 'blue', size: 80 });
  X.source('USNO · AT 40°N', W, 92, 'dark', pr(t, .4, 1) * .9) }
function sShock(t) { const lt = t - T[1], hit = wt('what', 1); const z = 1 + .1 * oc(pr(t, hit - .05, hit + .15)) - .03 * sm(pr(lt, 1.2, 4));
  cam(W / 2, 980, z, () => { office(t); const bob = Math.sin(t * 7) * 6 * talk(t, 1); sun(W / 2, 900 + bob, 230, t < wt('clocked', 1) ? 'shock' : 'angry', t, { talk: talk(t, 1), tie: 1 });
    // calendar page held up
    const cu = oc(pr(t, wt('yesterday', 1) - .1, wt('yesterday', 1) + .25)); if (cu > 0) { c.save(); c.translate(250, 1330 - 120 * cu); c.rotate(-.12); rr(-120, -150, 240, 280, 16, '#fffaf0'); rr(-120, -150, 240, 70, 16, CORAL); small('DECEMBER', 0, -114, { size: 30, col: '#fff' }); c.font = '150px Anton'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('21', 0, 30); small('SHORTEST DAY', 0, 106, { size: 24, col: INK }); c.restore() }
    const bu = oc(pr(t, wt('clocked', 1) - .1, wt('clocked', 1) + .3)); if (bu > 0) { c.save(); c.translate(850 + 200 * (1 - bu), 1290); rr(-90, -60, 180, 120, 14, '#6b3a2a'); rr(-40, -86, 80, 30, 10, '#4a2618'); rr(-90, -10, 180, 10, 0, '#4a2618'); c.restore() } });
  vig(.3) }
function sChart(t) { const lt = t - T[2]; darkBoard(t, 'warm'); const y0 = 640, h = 640; X.tag('SUNSET TIME', 70, 150, 'dark', pr(lt, 0, .3)); X.source('USNO · SHAPE AT 40°N', W, 92, 'dark', .9);
  axis(y0, h, 'SUNSET', pr(lt, 0, .4)); const s0 = wt('shortest', 2), dU = sm(pr(t, s0 - .2, wt('earliest', 2)));
  solsticeLine(y0, h, pr(t, s0, s0 + .3)); if (t > s0) { small('SHORTEST DAY', dx(20) + 16, y0 + 30, { size: 30, align: 'left', col: BLUE, a: pr(t, s0, s0 + .3) }) }
  const e = wt('earliest', 2), sc = wt('since', 2); curve(sunsetY, y0, h, lerp(0, 7 / 45, sm(pr(t, T[2] + .1, wt('december', 2)))) + (45 - 7) / 45 * sm(pr(t, sc - .1, E[2] - .2)), AMB);
  const mu = pr(t, wt('december', 2) - .1, wt('december', 2) + .3); if (mu > 0) { X.leader(dx(7), sunsetY(7, y0, h) + 14, dx(7) + 60, y0 + h + 150, 'EARLIEST SUNSET ~DEC 8', 'dark', { u: mu, fill: '#B5761A', size: 40 }) }
  title(t < sc ? 'DARKEST EVENING?' : 'LATER EVERY DAY', 420, t, t < sc ? .02 + T[2] : sc - .05, { size: 108, col: t < sc ? CREAM : AMB }) }
function sHope(t) { const lt = t - T[3]; darkBoard(t, 'warm'); const y0 = 900, h = 420; axis(y0, h, 'SUNSET', 1); curve(sunsetY, y0, h, 1, AMB, 8); solsticeLine(y0, h, .6);
  axis(330, 300, 'SUNRISE', pr(lt, .2, .6)); small('?', W / 2, 480, { size: 160, col: BLUE, a: pr(lt, .3, .6), w: 900 });
  const r = wt('right', 3, 1); const doubt = t > r - .1; sun(860 + 10 * Math.sin(t * 2), 1430 - 40 * oc(pr(lt, 0, .4)), 120, doubt ? 'doubt' : 'hope', t, { talk: talk(t, 3), look: doubt ? -1 : 0 }) }
function sSunrise(t) { const lt = t - T[4]; darkBoard(t, 'lavender'); const y0 = 330, h = 330; X.tag('SUNRISE TIME', 70, 150, 'dark', 1); X.source('USNO · SHAPE AT 40°N', W, 92, 'dark', .9);
  axis(y0, h, 'SUNRISE', 1); const l8 = wt('later', 4); curve(sunriseY, y0, h, sm(pr(t, T[4] + .3, wt('january', 4) + .3)), CORAL);
  const mu = pr(t, wt('january', 4) - .1, wt('january', 4) + .4); if (mu > 0) X.leader(dx(35), sunriseY(35, y0, h) + 14, dx(35) - 30, y0 + h + 110, 'LATEST SUNRISE ~JAN 5', 'dark', { u: mu, fill: '#B53F2C', side: 'left', size: 40 });
  axis(1000, 380, 'SUNSET', .7); curve(sunsetY, 1000, 380, 1, AMB, 7); solsticeLine(y0, h, .6); solsticeLine(1000, 380, .6);
  title('NOPE.', 905, t, T[4] + .02, { size: 120, col: BLUE, a: 1 - pr(t, l8 - .2, l8) }); if (t > l8 - .1) title('MORNINGS: STILL LATER', 905, t, l8 - .1, { size: 96, col: CORAL }) }
function sZero(t) { const lt = t - T[5]; darkBoard(t, 'rose'); // split: two clocks, both hands pushed later
  const ck = (x, y, col, lab, a0) => { c.save(); c.translate(x, y); el(0, 0, 170, 170, 'rgba(246,239,223,.08)'); c.lineWidth = 10; c.strokeStyle = col; c.beginPath(); c.arc(0, 0, 170, 0, 7); c.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ln([[Math.cos(a) * 140, Math.sin(a) * 140], [Math.cos(a) * 156, Math.sin(a) * 156]], 6, 'rgba(246,239,223,.6)') } const sp = oc(pr(lt, .2, 2.2)) * .9; const a = -Math.PI / 2 + a0 + sp; ln([[0, 0], [Math.cos(a) * 120, Math.sin(a) * 120]], 12, CREAM); el(0, 0, 14, 14, col);
    c.lineWidth = 8; c.strokeStyle = col; c.beginPath(); c.arc(0, 0, 196, -Math.PI / 2 + a0, -Math.PI / 2 + a0 + sp); c.stroke(); c.restore(); small(lab, x, y + 240, { size: 44, col }); small('LATER  ➜', x, y + 296, { size: 34, col: 'rgba(246,239,223,.7)' }) };
  ck(290, 560, CORAL, 'SUNRISE', 1.2); ck(790, 560, AMB, 'SUNSET', 4.3);
  sun(W / 2, 1210, 180, 'angry', t, { talk: talk(t, 5), tie: 1 }); const z0 = wt('zero', 5); X.stamp('ZERO SENSE?!', W / 2, 920, { u: pr(t, z0 - .05, z0 + .45), rot: -6, size: 70, mode: 'dark' }) }
function sTrick(t) { const lt = t - T[6]; darkBoard(t, 'sky'); X.tag('ONE SOLAR DAY', 70, 150, 'dark', 1); X.source('USNO · SCI AM', W, 92, 'dark', .9);
  // sky arc with the sun crossing noon twice
  const cx = W / 2, cy = 820, R = 380; ln([[cx - R, cy], [cx + R, cy]], 4, 'rgba(246,239,223,.4)'); c.save(); c.lineWidth = 5; c.strokeStyle = 'rgba(246,239,223,.35)'; c.setLineDash([10, 14]); c.beginPath(); c.arc(cx, cy, R, Math.PI, 2 * Math.PI); c.stroke(); c.restore();
  ln([[cx, cy - R - 40], [cx, cy + 10]], 4, 'rgba(143,163,240,.8)', [8, 10]); small('NOON', cx, cy - R - 70, { size: 34, col: BLUE });
  const n1 = wt('noon', 6), n2 = wt('noon', 6, 1); const p = t < n1 ? lerp(.15, .5, sm(pr(t, T[6], n1))) : t < n2 ? .5 + sm(pr(t, n1 + .05, n2)) * 1 : .5 + Math.min(1.08, 1 + .08 * sm(pr(t, wt('thirty', 6) - .3, wt('thirty', 6) + .3)));
  const ang = Math.PI + (p % 1) * Math.PI; sun(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R, 70, 'tired', t, {});
  const hu = pr(t, wt('twentyfour', 6) - .1, wt('twentyfour', 6) + .5), su = pr(t, wt('thirty', 6) - .1, wt('thirty', 6) + 1.1);
  if (hu > 0) { c.save(); c.font = '190px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = clamp(hu * 3); c.lineWidth = 14; c.strokeStyle = '#0F1322'; const sec = Math.round(30 * oc(su)); const a = '24:00:', b = String(sec).padStart(2, '0'); const wa = c.measureText(a).width, wb = c.measureText('00').width; c.strokeText(a, W / 2 - wb / 2, 1180); c.fillStyle = CREAM; c.fillText(a, W / 2 - wb / 2, 1180); c.strokeText(b, W / 2 + wa / 2, 1180); c.fillStyle = su > 0 ? AMB : CREAM; c.fillText(b, W / 2 + wa / 2, 1180); c.restore(); small('HOURS : MIN : SEC', W / 2, 1300, { size: 32, col: 'rgba(246,239,223,.6)', a: hu }) }
  if (su > .3) small('ABOUT 30 S MORE THAN 24 H', W / 2, 1390, { size: 40, col: AMB, a: pr(su, .3, .6) });
  title(t < n1 - .1 ? "HERE'S THE TRICK" : 'NOON  ➜  NOON', 340, t, t < n1 - .1 ? T[6] + .02 : n1 - .1, { size: 100 }) }
function sOvertime(t) { const lt = t - T[7]; cam(W / 2, 1000, 1.04 + .04 * sm(pr(lt, 0, 2.5)), () => { office(t); sun(W / 2, 930, 220, t < wt('im', 7) ? 'shock' : 'sweat', t, { talk: talk(t, 7), tie: 1, sweat: 1 });
    // punch card
    c.save(); c.translate(270, 1300); c.rotate(.08); rr(-110, -90, 220, 180, 10, '#fff7e2'); small('TIME CARD', 0, -56, { size: 26, col: INK }); small('IN 7:17', 0, -12, { size: 30, col: INK, w: 700 }); small('OUT 4:32', 0, 30, { size: 30, col: INK, w: 700 }); c.restore() });
  vig(.3); const o = wt('overtime', 7); X.stamp('OVERTIME  +30 S', W / 2, 400, { u: pr(t, o - .05, o + .45), rot: -5, size: 78 }) }
function sOrbit(t) { const lt = t - T[8]; darkBoard(t, 'lavender'); X.tag('TWO REASONS', 70, 150, 'dark', 1); X.source('TIMEANDDATE · SCI AM', W, 92, 'dark', .9);
  const cx = 560, cy = 900, a = 380, b = 300, fx = cx - 150; c.save(); c.lineWidth = 5; c.strokeStyle = 'rgba(246,239,223,.35)'; c.setLineDash([12, 12]); c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 7); c.stroke(); c.restore();
  sun(fx, cy, 95, t > wt('you', 8) ? 'smug' : 'tired', t, {});
  // Earth position: approaches the near side (left) speeding up
  const sp = wt('speeding', 8); const base = 1.0 + lt * .18 + 1.1 * sm(pr(t, sp - .2, wt('closer', 8) + .5)); const th = Math.PI - .9 + Math.min(base, 1.7) * .55; const ex = cx + Math.cos(th) * a, ey = cy + Math.sin(th) * b;
  for (let k = 1; k < 7; k++) { const tt = th - k * .07 * (1 + 2 * sm(pr(t, sp - .2, sp + .6))); c.globalAlpha = .12 * (7 - k) / 6 + .05; el(cx + Math.cos(tt) * a, cy + Math.sin(tt) * b, 34, 34, '#5aa0f0') } c.globalAlpha = 1;
  c.save(); c.translate(ex, ey); const tu = pr(t, wt('earths', 8) - .1, wt('earths', 8) + .4); c.rotate(-.41 * oc(tu)); el(0, 0, 54, 54, '#3f7fd6'); el(-14, -10, 22, 16, '#5fbf73'); el(18, 16, 16, 12, '#5fbf73'); ln([[0, -92], [0, 92]], 5, CREAM); const spin = t * 2.5; ln([[Math.cos(spin) * 40, -6 + Math.sin(spin) * 8], [Math.cos(spin + .6) * 40, -6 + Math.sin(spin + .6) * 8]], 4, AMB); c.restore();
  if (tu > 0) small('TILT 23.4°', ex - 40, ey - 150, { size: 38, col: BLUE, a: tu, align: 'left' });
  const su = pr(t, sp - .1, sp + .4); if (su > 0) { X.bubble('FASTER', ex + 20, ey + 200, { u: su, r: 80, color: 'amber' }) }
  const xu = pr(t, wt('spin', 8) - .2, wt('spin', 8) + .4); if (xu > 0) { title('+ A LITTLE EXTRA SPIN', 1450, t, wt('spin', 8) - .2, { size: 88, col: AMB }) }
  title(t < wt('earths', 8) - .1 ? 'TWO REASONS' : t < sp - .1 ? '1. THE TILT' : '2. SPEED NEAR THE SUN', 380, t, t < wt('earths', 8) - .1 ? T[8] + .02 : t < sp - .1 ? wt('earths', 8) - .1 : sp - .1, { size: 96 }) }
function sSlide(t) { const lt = t - T[9]; darkBoard(t, 'warm'); X.source('USNO', W, 92, 'dark', .9); X.tag('EACH DAY', 70, 150, 'dark', 1);
  const y = 820, x0 = 90, x1 = 990; rr(x0, y - 20, x1 - x0, 40, 20, 'rgba(246,239,223,.12)'); const ev = wt('every', 9); const day = Math.floor(Math.max(0, (t - ev + .3)) * 5); const step = sm(pr(t, wt('slide', 9) - .2, wt('later', 9) + .2)) * 40 + day * 18;
  [['SUNRISE', 300, CORAL, wt('sunrise', 9)], ['NOON', 540, BLUE, wt('noon', 9)], ['SUNSET', 780, AMB, wt('sunset', 9)]].forEach(([s, x, col, w0]) => { const u = oc(pr(t, w0 - .1, w0 + .3)); if (u <= 0) return; const xx = x + step; c.save(); c.globalAlpha = clamp(u * 2); ln([[xx, y - 70], [xx, y + 70]], 10, col); el(xx, y, 22, 22, col); c.restore(); small(s, xx, y - 120, { size: 40, col, a: u }) });
  const au = pr(t, wt('half', 9) - .1, wt('half', 9) + .3); if (au > 0) { ln([[380, 1010], [380 + 300 * oc(au), 1010]], 10, CREAM); c.save(); c.translate(380 + 300 * oc(au), 1010); c.fillStyle = CREAM; c.beginPath(); c.moveTo(24, 0); c.lineTo(-14, -20); c.lineTo(-14, 20); c.fill(); c.restore(); small('ABOUT ½ MINUTE LATER', W / 2, 1100, { size: 50, col: AMB, a: au }) }
  if (t > ev - .1) { title('EVERY. SINGLE. DAY.', 1300, t, ev - .1, { size: 104 }); small('DAY ' + (1 + day), W / 2, 1420, { size: 44, col: 'rgba(246,239,223,.7)', w: 800 }) }
  title('THE WHOLE DAY SLIDES', 420, t, T[9] + .02, { size: 100 }) }
function sWins(t) { const lt = t - T[10]; darkBoard(t, 'mint'); X.source('USNO', W, 92, 'dark', .9);
  const sh = wt('shrinks', 10), wn = wt('wins', 10);
  small('DAYLIGHT', 150, 560, { size: 46, align: 'left' }); X.bar(150, 600, 780, 70, 1 - .012 * sm(pr(t, wt('daylight', 10), sh + .4)), 'dark', { color: '#5d7bd8' }); small('barely shrinks near the solstice', 150, 720, { size: 34, align: 'left', col: 'rgba(246,239,223,.7)', w: 700, a: pr(t, sh - .1, sh + .3) });
  small('THE SLIDE', 150, 900, { size: 46, align: 'left', a: pr(t, wt('so', 10) - .1, wt('so', 10) + .2) }); X.bar(150, 940, 780, 70, sm(pr(t, wt('so', 10), wn + .2)), 'dark', { color: AMB });
  X.banner('THE SLIDE WINS', W / 2, 1250, { u: pr(t, wn - .05, wn + .35), kind: 'green', size: 110 });
  title('WHY IT FEELS WRONG', 380, t, T[10] + .02, { size: 100 }) }
function sPayoff(t) { const lt = t - T[11]; const l = wt('late', 11); cam(W / 2, 980, 1.02 + .05 * sm(pr(lt, 0, 4)), () => { office(t); const m = t < wt('not', 11) - .2 ? 'shock' : t < l - .3 ? 'hope' : 'smug'; sun(W / 2, 960 + Math.sin(t * 2) * 8, 230, m, t, { talk: talk(t, 11), tie: 1, shades: t > l - .05 }) });
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .18 * sm(pr(t, l - .1, l + .8)); c.fillStyle = '#ffb45e'; c.fillRect(0, 0, W, H); c.restore(); vig(.3);
  X.poster('FASHIONABLY LATE', W / 2, 330, { u: pr(t, l - .1, l + .6), size: 150 }); if (t > wt('until', 11) - .1) small('UNTIL ~JANUARY 5', W / 2, 460, { size: 52, col: CREAM, a: pr(t, wt('until', 11) - .1, wt('until', 11) + .3) }) }
// ---------------- assembly ----------------
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  [[0, sHook], [T[1] - .06, sShock, 'slide'], [T[2] - .05, sChart, 'rise'], [T[3] - .05, sHope], [T[4] - .05, sSunrise, 'slide'], [T[5] - .05, sZero, 'rise'], [T[6] - .06, sTrick, 'slide'], [T[7] - .05, sOvertime, 'rise'], [T[8] - .05, sOrbit, 'slide'], [T[9] - .06, sSlide, 'rise'], [T[10] - .05, sWins, 'slide'], [T[11] - .08, sPayoff, 'rise']].forEach(([a, f, tr], i) => { SC.push([a, f]); if (tr) TR[i] = tr });
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(LONGER!|WHAT\?!|SHORTEST|earliest|eighth\.|LATER\.|LATER!|fifth\.|ZERO|THIRTY|seconds!|OVERTIME\?!|tilt\.\.\.|UP|ALL|half|WINS\.|NOT|LATE!)$/;
export const cues = [];
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  c.save(); const bz = 1.012 + .01 * Math.sin(t * 1.1); c.translate(W / 2 + 4 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2); /* slow breathing camera */
  const tr = TR[i], u = tr ? pr(t, SC[i][0], SC[i][0] + .3) : 1;
  if (u < 1) { const k = oc(u); c.save(); if (tr === 'slide') c.translate(-W * k, 0); else c.translate(0, -H * k * .35); c.globalAlpha = tr === 'rise' ? 1 - k : 1; SC[i - 1][1](Math.min(t, SC[i][0] - .01)); c.restore(); c.save(); if (tr === 'slide') c.translate(W * (1 - k), 0); else { c.translate(0, H * (1 - k) * .35); c.globalAlpha = k } SC[i][1](t); c.restore() } else SC[i][1](t);
  c.restore(); X.caption(G, t, KEY, W, 1660, 'n') }
