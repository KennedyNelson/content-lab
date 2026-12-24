// 2026-12-24 FunWithKen (YouTube Short), Type 1 funny knowledge, lane B taboo-but-normal (mild, non-explicit): "Why So Many Birthdays Are in September"
// Family B clean kinetic board (explain.js CLEAN: dark boards with section tints, no outlined boxes) + one own character:
// SEPTEMBER, a personified wall-calendar page (own rig `cal()` below, NOT the stickman engine or looks.js), and a silent DECEMBER page in a Santa hat.
// Sources (episodes/2026-12-24-xmasbabies/script.json): Time 2017 (Matt Stiles / FiveThirtyEight, NCHS + SSA births 1994-2014: Sept 9 most common,
// 9 of the top 10 between Sept 9-20, Dec 25 and Jan 1 least popular, ~38 weeks); Popular Science 2026 (Sept 9 <- ~Dec 17, scheduled inductions and
// C-sections avoided on holidays, short days/hormones hypotheses); Time/Health 2017 (Scientific Reports, Indiana University: Google + Twitter, nearly
// 130 countries, interest in sex peaks around Christmas, births rise nine months later); UK ONS 2015 (Sept 26 top in England & Wales, bank holidays).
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
const AMB = '#F5B63A', CREAM = '#F6EFDF', CORAL = '#E8553D', MINT = '#2FA37A', BLUE = '#8FA3F0', INK = '#1B1E2E', XGREEN = '#2E8B57';
const el = (x, y, rx, ry, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); c.fill() };
const rr = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill() };
const ln = (pts, w, col, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? (p.length === 4 ? c.quadraticCurveTo(...p) : c.lineTo(...p)) : c.moveTo(...p)); c.stroke(); c.restore() };
const lg = (y0, y1, a, b) => { const q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q };
function halo(x, y, r, col, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore() }
function title(text, y, t, t0, o = {}) { const u = pr(t, t0, t0 + .24); if (u <= 0) return; c.save(); c.translate(o.x || W / 2, y); const z = lerp(1.25, 1, oc(u)); c.scale(z, z); c.globalAlpha = clamp(u * 3) * (o.a == null ? 1 : o.a); const s = o.size || 130; c.font = `${s}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(text).width, mx = o.max || 960, f = w > mx ? mx / w : 1; c.scale(f, f); c.lineJoin = 'round'; c.lineWidth = s * .12; c.strokeStyle = 'rgba(14,16,34,.92)'; c.strokeText(text, 0, 0); c.fillStyle = o.col || CREAM; c.fillText(text, 0, 0); c.restore() }
const small = (text, x, y, o = {}) => { c.save(); c.globalAlpha = o.a == null ? 1 : clamp(o.a); c.font = `${o.w || 800} ${o.size || 38}px ${o.font || 'Inter'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || CREAM; c.fillText(text, x, y); c.restore() };
function cam(x, y, z, fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); fn(); c.restore() }
const vig = (a = .4) => { const v = c.createRadialGradient(W / 2, H * .46, H * .3, W / 2, H * .5, H * .75); v.addColorStop(0, 'rgba(8,6,20,0)'); v.addColorStop(1, `rgba(8,6,20,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H) };
function snow(t, n = 70, a = .8, sp = 1) { for (let i = 0; i < n; i++) { const z = .4 + hsh(i * 5) * .8; const x = (hsh(i) * W + Math.sin(t * .6 + i) * 18 + 2000) % W, y = ((hsh(i * 3) * H + t * 55 * z * sp) % (H + 40)) - 20; c.globalAlpha = a * (.35 + .5 * z); el(x, y, 3 + 4 * z, 3 + 4 * z, '#fff') } c.globalAlpha = 1 }
function fairy(t, y, a = 1) { // string of warm bulbs across the top, slow twinkle
  c.save(); c.globalAlpha = a; ln([[-20, y], [W / 2, y + 70, W + 20, y]], 3, 'rgba(30,26,40,.9)'); const cols = ['#FFD36E', '#FF7A6B', '#8FD6B8', '#9CC4F5', '#F5B63A'];
  for (let i = 0; i < 13; i++) { const u = (i + .5) / 13, x = lerp(-20, W + 20, u), yy = y + 4 * 70 * u * (1 - u) * .5 * 2; const tw = .65 + .35 * Math.sin(t * 2.2 + i * 1.7); halo(x, yy + 18, 60, cols[i % 5], .35 * tw); el(x, yy + 18, 11, 15, cols[i % 5]) } c.restore() }
function darkBoard(t, tintName) { X.board(W, H, 'dark', t); if (tintName) X.tint(W, H, tintName, .07) }

// ---------------- the calendar page (own rig) ----------------
// month text, header colour, mood: shock | panic | angry | smug | dread | despair | neutral | whistle ; o.arms: 'up'|'cross'|'face'|'hip'|'down'
function cal(x, y, s, month, col, mood, t, o = {}) {
  c.save(); c.translate(x, y + (o.bob == null ? Math.sin(t * 2.2) * 6 : o.bob)); c.rotate(o.tilt || 0); c.scale(s, s);
  const tk = o.talk || 0, sh = o.shake ? Math.sin(t * 40) * 3 : 0; c.translate(sh, 0);
  // legs + shoes
  ln([[-50, 170], [-56, 250]], 9, INK); ln([[50, 170], [56, 250]], 9, INK); el(-66, 254, 26, 12, INK); el(66, 254, 26, 12, INK);
  // arms (behind/in front)
  const arm = o.arms || 'down', A = { down: [[-150, 20], [-176, 120]], up: [[-150, 0], [-210, -130]], hip: [[-150, 30], [-196, 70]], cross: [[-150, 30], [40, 70]], face: [[-150, 10], [-50, -10]] }[arm];
  const sw = arm === 'up' ? Math.sin(t * 14) * 14 : 0;
  // page body
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.roundRect(-142, -172, 300, 356, 22); c.fill();
  rr(-150, -180, 300, 356, 22, '#FFFBF1'); c.save(); c.beginPath(); c.roundRect(-150, -180, 300, 356, 22); c.clip(); rr(-150, -180, 300, 86, 0, col); c.restore();
  c.font = '54px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; const mw = c.measureText(month).width; c.save(); c.translate(0, -136); if (mw > 260) c.scale(260 / mw, 1); c.fillText(month, 0, 2); c.restore();
  for (let k = -1; k <= 1; k += 2) { el(k * 70, -180, 16, 16, '#9aa0b5'); el(k * 70, -180, 8, 8, '#555b70') }
  for (let r = 0; r < 5; r++) for (let q = 0; q < 7; q++) { const gx = -126 + q * 37, gy = -78 + r * 48; const hi = o.mark && o.mark(r * 7 + q + 1); rr(gx, gy, 30, 36, 5, hi ? hi : 'rgba(27,30,46,.07)') }
  if (o.hat) { c.save(); c.translate(70, -236); c.rotate(.3); c.scale(.8, .8); c.fillStyle = '#D93A3A'; c.beginPath(); c.moveTo(-90, 18); c.quadraticCurveTo(10, -120, 90, 18); c.fill(); rr(-98, 6, 196, 34, 17, '#fff'); el(64, -86, 22, 22, '#fff'); c.restore() }
  // face (on a soft white patch so it reads over the grid)
  el(0, 18, 112, 86, 'rgba(255,251,241,.93)');
  const blink = (t % 3.4) > 3.27 ? .12 : 1, big = mood === 'shock' || mood === 'panic' ? 1.25 : 1, sq = mood === 'smug' || mood === 'angry' ? .55 : mood === 'dread' ? .8 : 1;
  [-1, 1].forEach(k => { el(k * 42, 0, 26 * big, 30 * big * blink * sq, '#fff'); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.ellipse(k * 42, 0, 26 * big, Math.max(1, 30 * big * blink * sq), 0, 0, 7); c.stroke(); el(k * 42 + (o.look || 0) * 9, 3, 11 * big, 13 * big * blink * sq, INK) });
  const br = { shock: [-48, -10], panic: [-44, 10], angry: [-34, 14], smug: [-40, 6], dread: [-40, 10], despair: [-38, 12], whistle: [-46, -4] }[mood] || [-40, 0];
  [-1, 1].forEach(k => { const inner = mood === 'angry' ? br[0] + br[1] : br[0] + (mood === 'panic' || mood === 'dread' || mood === 'despair' ? -br[1] : 0); const outer = mood === 'angry' ? br[0] : br[0] + (mood === 'panic' || mood === 'dread' || mood === 'despair' ? br[1] * .6 : 0); ln([[k * 22, inner], [k * 62, outer]], 7, INK) });
  c.fillStyle = '#7a2a1d';
  if (mood === 'whistle') { el(0, 58, 10, 10, '#7a2a1d'); for (let k = 0; k < 2; k++) { const v = (t * .8 + k / 2) % 1; small('♪', 70 + v * 60, 40 - v * 90, { size: 40, col: INK, a: 1 - v, w: 900 }) } }
  else if (mood === 'shock' || mood === 'panic' || mood === 'despair') { el(0, 60, 22 + 8 * tk, 16 + 24 * tk + (mood === 'shock' ? 8 : 0), '#7a2a1d') }
  else if (mood === 'smug') { c.beginPath(); c.arc(4, 44, 30, .15 * Math.PI, .8 * Math.PI); c.lineTo(-20, 50); c.fill() }
  else if (mood === 'angry' || mood === 'dread') { ln([[-28, 64 - 6 * tk], [0, 56 - 10 * tk], [28, 64 - 6 * tk]], 7, '#7a2a1d'); if (tk > .3) el(0, 62, 14, 10 * tk, '#7a2a1d') }
  else el(0, 60, 18 + 4 * tk, 5 + 16 * tk, '#7a2a1d');
  el(-80, 40, 18, 10, 'rgba(240,110,90,.35)'); el(80, 40, 18, 10, 'rgba(240,110,90,.35)');
  if (o.sweat || mood === 'dread') { const v = (t * .9) % 1; c.globalAlpha = 1 - v; el(120, -30 + v * 60, 10, 15, '#9fdcf5'); c.globalAlpha = 1 }
  // arms in front
  const drawArm = (k) => { const [p0, p1] = A; const ex = k * Math.abs(p1[0]) * (arm === 'cross' ? -.3 : 1), ey = p1[1] + (k > 0 ? -sw : sw); if (arm === 'cross') { ln([[k * 150, 110], [-k * 50, 150]], 11, INK); el(-k * 50, 150, 16, 16, INK) } else if (arm === 'face') { ln([[k * 150, 10], [k * 60, 30]], 11, INK); el(k * 58, 30, 20, 22, INK) } else { ln([[k * 150, p0[1]], [k * Math.abs(p1[0]), ey]], 11, INK); el(k * Math.abs(p1[0]), ey, 16, 16, INK) } };
  drawArm(-1); drawArm(1);
  if (arm === 'face') { c.globalAlpha = .9; el(-58, 30, 26, 30, '#FFFBF1'); el(58, 30, 26, 30, '#FFFBF1'); c.globalAlpha = 1; ln([[-150, 10], [-80, 28]], 11, INK); ln([[150, 10], [80, 28]], 11, INK); el(-70, 30, 24, 26, INK); el(70, 30, 24, 26, INK) }
  c.restore() }
const SEPC = '#E07A2F', DECC = '#2E8B57';
// ---------------- worlds ----------------
function nightRoom(t, z = 1) { // cosy night window: snow outside, fairy lights inside
  c.fillStyle = lg(0, H, '#1d1838', '#120f26'); c.fillRect(-200, -200, W + 400, H + 400);
  c.save(); c.beginPath(); c.roundRect(110, 420, 860, 900, 30); c.clip(); c.fillStyle = lg(420, 1320, '#1a2a55', '#3a3f78'); c.fillRect(110, 420, 860, 900); el(780, 560, 70, 70, '#f3efe0'); halo(780, 560, 220, '#cfd8ff', .25);
  c.fillStyle = '#e9eef8'; c.beginPath(); c.moveTo(110, 1180); c.quadraticCurveTo(400, 1110, 970, 1190); c.lineTo(970, 1320); c.lineTo(110, 1320); c.fill();
  [[260, 1120, 1], [700, 1150, .8]].forEach(([x, y, k]) => { c.fillStyle = '#18324a'; c.beginPath(); c.moveTo(x, y - 230 * k); c.lineTo(x - 90 * k, y); c.lineTo(x + 90 * k, y); c.fill() });
  snow(t, 45, .9, .8); c.restore();
  rr(100, 410, 880, 24, 8, '#d9cfe8'); rr(100, 1310, 880, 34, 8, '#d9cfe8'); rr(526, 420, 26, 900, 0, '#d9cfe8'); rr(110, 850, 860, 22, 0, '#d9cfe8');
  fairy(t, 300); c.fillStyle = lg(1340, H, '#3a2a4a', '#24192e'); c.fillRect(-200, 1344, W + 400, H) }
function house(t, winOn) { // exterior: snowy street at night, one house with warm windows
  c.fillStyle = lg(0, 1400, '#10163a', '#2c2f6a'); c.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 40; i++) el(hsh(i) * W, 60 + hsh(i * 3) * 600, 2.5, 2.5, 'rgba(255,255,255,' + (.3 + .5 * hsh(i * 7)) + ')'); el(860, 280, 64, 64, '#f3efe0'); halo(860, 280, 260, '#cfd8ff', .22);
  c.fillStyle = '#2a2350'; c.fillRect(140, 820, 800, 560); c.fillStyle = '#3a2f66'; c.beginPath(); c.moveTo(100, 840); c.lineTo(540, 520); c.lineTo(980, 840); c.fill();
  c.fillStyle = '#eef2fb'; c.beginPath(); c.moveTo(90, 846); c.lineTo(540, 512); c.lineTo(990, 846); c.lineTo(960, 862); c.lineTo(540, 552); c.lineTo(120, 862); c.fill();
  rr(700, 600, 70, 160, 0, '#3a2f66'); rr(690, 590, 90, 22, 6, '#eef2fb');
  const wins = [[230, 920], [640, 920], [230, 1120], [640, 1120]]; wins.forEach(([x, y], i) => { const on = winOn ? winOn(i) : 1; rr(x, y, 210, 150, 10, on > .5 ? '#ffd98a' : '#1b1838'); if (on > .5) halo(x + 105, y + 75, 200, '#ffb45e', .35 * on); ln([[x + 105, y], [x + 105, y + 150]], 6, '#2a2350'); ln([[x, y + 75], [x + 210, y + 75]], 6, '#2a2350') });
  rr(470, 1180, 140, 200, 10, '#7d3b2c'); el(590, 1290, 8, 8, AMB); // door + wreath
  c.lineWidth = 16; c.strokeStyle = '#2E8B57'; c.beginPath(); c.arc(540, 1230, 34, 0, 7); c.stroke(); el(540, 1262, 9, 9, '#D93A3A');
  for (let i = 0; i < 14; i++) { const x = 150 + i * 56, tw = .6 + .4 * Math.sin(t * 2 + i); el(x, 860 + (i % 2) * 4, 8, 11, ['#FFD36E', '#FF7A6B', '#8FD6B8', '#9CC4F5'][i % 4]); halo(x, 864, 40, '#ffd36e', .25 * tw) }
  c.fillStyle = '#e9eef8'; c.beginPath(); c.moveTo(-200, 1390); c.quadraticCurveTo(540, 1330, W + 200, 1400); c.lineTo(W + 200, H + 200); c.lineTo(-200, H + 200); c.fill(); c.fillStyle = 'rgba(160,170,210,.35)'; c.fillRect(-200, 1500, W + 400, 6);
  snow(t, 70, .85, 1) }

// ---------------- scenes ----------------
function sHook(t) { const lt = t; const mc = wt('christmas', 0);
  cam(W / 2, 980, 1 + .045 * sm(lt / 7), () => { nightRoom(t);
    const du = oc(pr(t, mc - .2, mc + .3));
    cal(W / 2 + 160 * du, 1060, 1.25 - .2 * du, 'SEPTEMBER', SEPC, t < wt('parents', 0) - .1 ? 'shock' : t < mc - .1 ? 'panic' : 'shock', t, { arms: t < mc ? 'down' : 'up', mark: (d) => d === 9 ? AMB : 0 });
    if (du > 0) { c.save(); c.globalAlpha = clamp(du * 2); cal(250, 1110 - 30 * (1 - du), .78, 'DECEMBER', DECC, 'whistle', t, { hat: 1, mark: (d) => d === 25 ? CORAL : 0 }); c.restore();
      const au = pr(t, mc, mc + .6); if (au > 0) { const pts = []; for (let k = 0; k <= 30 * au; k++) { const u = k / 30; pts.push([lerp(300, 640, u), 850 - 220 * Math.sin(Math.PI * u)]) } ln(pts, 8, AMB, [18, 14]); if (au > .8) small('9 MONTHS', 470, 560, { size: 52, col: AMB, a: pr(au, .8, 1), font: 'Anton', w: 400 }) } } });
  vig(.35); title('BORN IN', 190, t, -1, { size: 110 }); title('SEPTEMBER?', 320, t, -1, { size: 150, col: AMB });
  X.poster('THANK CHRISTMAS', W / 2, 1480, { u: pr(t, mc - .05, mc + .55), size: 130 }) }
function sData(t) { const lt = t - T[1]; darkBoard(t, 'sky'); X.tag('US BIRTHS · 1994–2014', 70, 150, 'dark', pr(lt, 0, .3)); X.source('NCHS · SSA · FIVETHIRTYEIGHT', W, 92, 'dark', .9);
  const cu = wt('common', 1); title(t < cu - .1 ? '20 YEARS OF BIRTHS' : 'MOST COMMON BIRTHDAY?', 380, t, t < cu - .1 ? T[1] + .02 : cu - .1, { size: 104 });
  // the year as a 365-dot field, September glows
  const dU = sm(pr(lt, .1, 1.4)); for (let d = 0; d < 365; d++) { const q = d % 19, r = Math.floor(d / 19), x = 130 + q * 44, y = 560 + r * 44; if (d / 365 > dU) continue; const sept = d >= 243 && d < 273; el(x, y, 13, 13, sept && t > wt('september', 1) - .1 ? AMB : 'rgba(246,239,223,.25)') }
  const s9 = wt('september', 1), su = pr(t, s9 - .05, s9 + .4); if (su > 0) { const d = 251, x = 130 + (d % 19) * 44, y = 560 + Math.floor(d / 19) * 44; halo(x, y, 120, AMB, .6 * su); X.leader(x, y, 560, 1500, 'SEPTEMBER 9 · #1', 'dark', { u: su, fill: '#B5761A', size: 44 }) }
  if (su > 0) small('EACH DOT = ONE DAY OF THE YEAR', W / 2, 1600 - 60, { size: 30, col: 'rgba(246,239,223,.55)', a: su }) }
const TOP = [['SEP 9', 1], ['SEP 19', 1], ['SEP 12', 1], ['SEP 17', 1], ['SEP 10', 1], ['SEP 20', 1], ['JUL 7', 0], ['SEP 15', 1], ['SEP 16', 1], ['SEP 18', 1]];
function sTop10(t) { const lt = t - T[2]; darkBoard(t, 'warm'); X.source('BIRTHDAYRANK · POP SCI', W, 92, 'dark', .9); title('TOP 10 BIRTHDAYS', 220, t, T[2] + .02, { size: 100 });
  TOP.forEach(([d, s], i) => { const u = oc(pr(lt, .15 + i * .11, .45 + i * .11)); if (u <= 0) return; const y = 360 + i * 98; c.save(); c.globalAlpha = clamp(u * 2); c.translate(160 * (1 - u), 0); small(String(i + 1), 620, y + 40, { size: 44, col: 'rgba(246,239,223,.5)', font: 'Anton', w: 400, align: 'right' }); small(d, 660, y + 40, { size: 64, col: s ? AMB : 'rgba(246,239,223,.55)', font: 'Anton', w: 400, align: 'left' }); c.restore() });
  const al = wt('all', 2); const panic = t > al - .2; cal(300, 1180, .95, 'SEPTEMBER', SEPC, panic ? 'panic' : 'shock', t, { talk: talk(t, 2), arms: panic ? 'up' : 'down', shake: t > wt('why', 2) - .1, mark: (d) => [9, 10, 12, 15, 16, 17, 18, 19, 20].includes(d) ? AMB : 0 });
  X.bubble('9/10', 840, 1500, { u: pr(t, wt('ten', 2) - .1, wt('ten', 2) + .3), r: 96, color: 'amber' }) }
// timeline: x for a date (days from Dec 1 2025-style) ; Dec 1 .. Sep 30 = 304 days, right = Sept, left = Dec
const TX0 = 110, TX1 = 970; const tx = (d) => lerp(TX0, TX1, d / 304);
const MON = [['DEC', 0], ['JAN', 31], ['FEB', 62], ['MAR', 90], ['APR', 121], ['MAY', 151], ['JUN', 182], ['JUL', 212], ['AUG', 243], ['SEP', 274]];
function sCount(t) { const lt = t - T[3]; const sev = wt('seventeenth', 3), bk = wt('back', 3, 2);
  cam(W / 2, 960, 1 + .05 * sm(pr(t, wt('back', 3, 1), bk + .2)) - .03 * sm(pr(t, sev - .1, sev + .4)), () => { darkBoard(t, 'lavender'); X.source('~38 WEEKS FROM CONCEPTION', W, 92, 'dark', .9);
    const y = 900; ln([[TX0, y], [TX1, y]], 6, 'rgba(246,239,223,.45)'); MON.forEach(([m, d]) => { ln([[tx(d), y - 16], [tx(d), y + 16]], 5, 'rgba(246,239,223,.45)'); small(m, tx(d) + 6, y + 56, { size: 30, col: m === 'DEC' || m === 'SEP' ? CREAM : 'rgba(246,239,223,.55)' }) });
    const dS = 274 + 8, dD = 16; const u = sm(pr(t, wt('count', 3) - .1, sev)); const cur = lerp(dS, dD, u); // cursor moves from Sep 9 back to Dec 17
    ln([[tx(cur), y], [tx(dS), y]], 14, AMB); el(tx(dS), y, 18, 18, AMB); small('SEP 9', tx(dS) - 10, y - 70, { size: 40, col: AMB, align: 'right' });
    el(tx(cur), y, 24, 24, CREAM); halo(tx(cur), y, 90, AMB, .5);
    const wk = Math.round(38 * u); c.save(); c.font = '240px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; c.strokeStyle = '#0F1322'; c.strokeText(String(wk), W / 2, 1260); c.fillStyle = u >= .999 ? AMB : CREAM; c.fillText(String(wk), W / 2, 1260); c.restore(); small('WEEKS BACK', W / 2, 1410, { size: 46, col: 'rgba(246,239,223,.75)' });
    const lu = pr(t, sev - .1, sev + .4); if (lu > 0) X.leader(tx(dD), y - 20, tx(dD) + 40, y - 230, 'DECEMBER 17', 'dark', { u: lu, fill: '#B5761A', size: 52 });
    title(t < sev - .1 ? 'COUNT BACK' : 'RIGHT IN THE HOLIDAYS', 360, t, t < sev - .1 ? T[3] + .02 : sev - .1, { size: 110, col: t < sev - .1 ? CREAM : AMB }) }) }
function sWinter(t) { const lt = t - T[4]; cam(W / 2, 1000, 1.02 + .05 * sm(pr(lt, 0, 4.2)), () => house(t));
  vig(.3); const a = wt('holiday', 4), b = wt('cold', 4), d = wt('nothing', 4);
  title('HOLIDAY BREAK', 220, t, a - .05, { size: 104 }); title('COLD NIGHTS', 340, t, b - .05, { size: 104, col: BLUE }); title('NOTHING TO DO', 480, t, d - .05, { size: 120, col: AMB }) }
function sBlame(t) { const lt = t - T[5]; const dc = wt('december', 5); darkBoard(t, 'rose');
  cal(780, 1040, 1.05, 'SEPTEMBER', SEPC, t < wt('your', 5) - .1 ? 'smug' : 'angry', t, { talk: talk(t, 5), arms: 'cross', look: -1, bob: 0 });
  cal(300, 1060, .9, 'DECEMBER', DECC, t > dc - .1 ? 'dread' : 'whistle', t, { hat: 1, look: t > dc ? 1 : -1, mark: (d) => d === 17 ? AMB : 0 });
  title('WHOSE FAULT?', 360, t, T[5] + .02, { size: 120 }); X.stamp('GUILTY?', 300, 1460, { u: pr(t, dc - .05, dc + .45), rot: -7, size: 74, mode: 'dark' }) }
function sGlobe(t) { const lt = t - T[6]; darkBoard(t, 'sky'); X.source('SCI. REPORTS 2017 · INDIANA U.', W, 92, 'dark', .9); X.tag('NEARLY 130 COUNTRIES', 70, 150, 'dark', pr(lt, .2, .5));
  const gs = wt('google', 6), sx = wt('sex', 6), jp = wt('jump', 6), bi = wt('births', 6);
  const gx = W / 2, gy = 640, R = 250 * (1 - .35 * sm(pr(t, sx - .3, sx + .3))), gyy = gy - 120 * sm(pr(t, sx - .3, sx + .3));
  c.save(); c.lineWidth = 5; c.strokeStyle = 'rgba(143,163,240,.6)'; c.beginPath(); c.arc(gx, gyy, R, 0, 7); c.stroke(); for (let k = 1; k < 4; k++) { c.beginPath(); c.ellipse(gx, gyy, R * k / 4, R, 0, 0, 7); c.stroke() } c.beginPath(); c.ellipse(gx, gyy, R, R * .35, 0, 0, 7); c.stroke(); c.restore();
  const n = Math.floor(130 * oc(pr(t, gs - .1, gs + 1.4))); for (let i = 0; i < n; i++) { const a = hsh(i) * 6.283, r = Math.sqrt(hsh(i * 3)) * R * .93; el(gx + Math.cos(a) * r, gyy + Math.sin(a) * r * .95, 7, 7, AMB) }
  if (t < sx - .2) title(n + ' COUNTRIES', 1020, t, gs, { size: 96, col: AMB });
  // schematic chart: searches spike at Christmas, births bump nine months later
  const cu = pr(t, sx - .1, E[6] - .1); if (cu > 0) { const x0 = 120, x1 = 960, y0 = 1050, y1 = 1430; ln([[x0, y1], [x1, y1]], 4, 'rgba(246,239,223,.45)'); [['DEC', 0], ['MAR', .25], ['JUN', .5], ['SEP', .75], ['DEC', 1]].forEach(([m, u]) => small(m, lerp(x0, x1, u), y1 + 44, { size: 28, col: 'rgba(246,239,223,.6)' }));
    const sU = sm(pr(t, sx - .1, wt('christmas', 6) + .3)), bU = sm(pr(t, bi - .1, jp + .3)); const f1 = (u) => y1 - 30 - 300 * Math.exp(-Math.pow((u - .02) / .05, 2)), f2 = (u) => y1 - 60 - 170 * Math.exp(-Math.pow((u - .76) / .09, 2));
    const p1 = [], p2 = []; for (let k = 0; k <= 100; k++) { const u = k / 100; if (u <= sU) p1.push([lerp(x0, x1, u), f1(u)]); if (u <= bU) p2.push([lerp(x0, x1, u), f2(u)]) }
    if (p1.length > 1) ln(p1, 9, BLUE); if (p2.length > 1) ln(p2, 9, AMB); small('SEARCHES FOR “SEX”', x0 + 60, 1020, { size: 32, col: BLUE, align: 'left', a: sU * 3 }); if (bU > .8) small('BIRTHS', 760, y1 - 280, { size: 40, col: AMB, a: pr(bU, .8, 1) }); small('SCHEMATIC', x1, y1 + 90, { size: 24, col: 'rgba(246,239,223,.45)', align: 'right', a: cu * 3 }) }
  title(t < gs - .1 ? 'NOT JUST THE US' : t < sx - .2 ? 'GOOGLE SEARCHES' : '9 MONTHS LATER', 330, t, t < gs - .1 ? T[6] + .02 : t < sx - .2 ? gs - .1 : sx - .2, { size: 104 }) }
function sCaveat(t) { const lt = t - T[7]; darkBoard(t, 'lavender'); X.source('POP SCI · TIME/HEALTH', W, 92, 'dark', .9); const sc = wt('scientists', 7);
  title('OTHER SUSPECTS', 330, t, T[7] + .02, { size: 110 });
  // short day: a small sun on a low arc + day bar shrinking
  const su = sm(pr(lt, .2, 1.4)); c.save(); c.lineWidth = 5; c.strokeStyle = 'rgba(246,239,223,.35)'; c.setLineDash([10, 12]); c.beginPath(); c.ellipse(W / 2, 760, 330, 160, 0, Math.PI, 2 * Math.PI); c.stroke(); c.restore(); ln([[180, 760], [900, 760]], 4, 'rgba(246,239,223,.4)');
  const ang = Math.PI + lerp(.15, .85, (lt * .25) % 1) * Math.PI; el(W / 2 + Math.cos(ang) * 330, 760 + Math.sin(ang) * 160, 38, 38, AMB); halo(W / 2 + Math.cos(ang) * 330, 760 + Math.sin(ang) * 160, 110, AMB, .5);
  X.checkRows([{ text: 'Holidays together', kind: 'ok' }, { text: 'Shorter days', kind: 'warn' }, { text: 'Hormones', kind: 'warn' }], 140, 920, 800, t, wt('hmm', 7) + .1, 'dark', { h: 104 });
  if (t > sc - .1) X.banner('STILL DEBATED', W / 2, 1450, { u: pr(t, sc - .1, sc + .3), kind: 'blue', size: 90 }) }
const RARE = [['DEC 25', 'CHRISTMAS'], ['JAN 1', 'NEW YEAR'], ['JUL 4', 'US HOLIDAY']];
function sTwist(t) { const lt = t - T[8]; darkBoard(t, 'rose'); X.source('TIME · NCHS/SSA 1994–2014', W, 92, 'dark', .9); const it = wt('itself', 8), ch = wt('christmas', 8);
  title(t < wt('one', 8) - .1 ? 'THE TWIST' : 'RAREST BIRTHDAYS', 330, t, t < wt('one', 8) - .1 ? T[8] + .02 : wt('one', 8) - .1, { size: 116, col: t < wt('one', 8) - .1 ? CREAM : CORAL });
  RARE.forEach(([d, n], i) => { const u = oc(pr(t, wt('rarest', 8) + .2 + i * .25, wt('rarest', 8) + .55 + i * .25)); if (u <= 0) return; const y = 560 + i * 180, hi = i === 0 && t > ch - .1; c.save(); c.globalAlpha = clamp(u * 2) * (i && t > ch ? .45 : 1); c.translate(-180 * (1 - u), 0); small(d, 170, y + 60, { size: hi ? 110 : 92, col: hi ? CORAL : CREAM, font: 'Anton', w: 400, align: 'left' }); small(n, 910, y + 64, { size: 34, col: 'rgba(246,239,223,.6)', align: 'right' }); c.restore() });
  small('(LEAP DAY ASIDE)', W / 2, 1150, { size: 30, col: 'rgba(246,239,223,.45)', a: pr(t, wt('rarest', 8) + .9, wt('rarest', 8) + 1.2) });
  X.poster('CHRISTMAS DAY', W / 2, 1400, { u: pr(t, it - .1, it + .5), size: 150 }) }
function sShock(t) { const lt = t - T[9]; const z = 1 + .12 * oc(pr(lt, 0, .18)) - .04 * sm(pr(lt, .4, 2.4)); cam(W / 2, 1000, z, () => { nightRoom(t); cal(W / 2, 1030, 1.35, 'SEPTEMBER', SEPC, t < wt('christmas', 9) - .1 ? 'shock' : t < wt('how', 9) - .1 ? 'panic' : 'shock', t, { talk: talk(t, 9), arms: t > wt('how', 9) - .1 ? 'up' : 'down', shake: lt < .5 }) });
  c.save(); c.globalAlpha = .35 * (1 - pr(lt, 0, .25)); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); vig(.3); title('THE RAREST?!', 260, t, wt('rarest', 9) - .05, { size: 130, col: CORAL }) }
const DAYS = ['22', '23', '24', '25', '26', '27', '28'];
function sHospital(t) { const lt = t - T[10]; darkBoard(t, 'mint'); X.source('ONS · POP SCI', W, 92, 'dark', .9); X.tag('PLANNED BIRTHS · ONE HOSPITAL WEEK', 70, 150, 'dark', 1);
  const hd = wt('holidays', 10), off = wt('off', 10), dc = wt('doctors', 10);
  title(t < dc - .1 ? 'WHY?' : 'INDUCTIONS · C-SECTIONS', 330, t, t < dc - .1 ? T[10] + .02 : dc - .1, { size: t < dc - .1 ? 150 : 96 });
  const x0 = 110, cw = 124, y0 = 560; DAYS.forEach((d, i) => { const x = x0 + i * cw; small('DEC', x + cw / 2 - 6, y0 - 40, { size: 24, col: 'rgba(246,239,223,.55)' }); small(d, x + cw / 2 - 6, y0, { size: 52, col: d === '25' ? CORAL : CREAM, font: 'Anton', w: 400 }); });
  // booking blocks: Dec 25 ones slide to neighbour days
  const mv = sm(pr(t, hd - .2, hd + .6)); const CNT = [5, 4, 3, 5, 3, 5, 4]; let n0 = 0;
  for (let i = 0; i < 7; i++) for (let k = 0; k < CNT[i]; k++) { n0++; let x = x0 + i * cw + 8, y = y0 + 60 + k * 110, col = 'rgba(143,214,184,.85)';
    if (i === 3) { if (k === 0) col = 'rgba(232,85,61,.75)'; else { const to = k <= 2 ? 2 : 4, row = 3 + ((k - 1) % 2); x = lerp(x, x0 + to * cw + 8, mv); y = lerp(y, y0 + 60 + row * 110, mv); col = mv > .05 ? 'rgba(245,182,58,.92)' : col } }
    const u = oc(pr(lt, .1 + n0 * .012, .4 + n0 * .012)); if (u <= 0) continue; c.globalAlpha = clamp(u * 2); rr(x, y, cw - 22, 92, 12, col); c.globalAlpha = 1 }
  if (mv > .3) { small('NATURAL', x0 + 3 * cw + 46, y0 + 60 + 46 - 70, { size: 22, col: CORAL, a: pr(mv, .3, .6) }) }
  if (mv > .3) small('LABOUR STILL HAPPENS. PLANNED ONES MOVE.', W / 2, 1360, { size: 34, col: 'rgba(246,239,223,.7)', a: pr(mv, .3, .7) });
  X.stamp('DAY OFF', x0 + 3 * cw + 50, 900, { u: pr(t, off - .1, off + .4), rot: -8, size: 72, color: 'coral', mode: 'dark' }) }
function sTonight(t) { const lt = t - T[11]; const ev = wt('eve', 11); cam(W / 2, 1000, 1.03 + .04 * sm(pr(lt, 0, 3)), () => house(t, (i) => i === 1 && t > ev + .15 ? 0 : 1));
  vig(.32); title('DEC 24', 230, t, T[11] + .02, { size: 150, col: CREAM }); title('TONIGHT', 370, t, wt('tonight', 11) - .05, { size: 104, col: BLUE });
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .16 * sm(pr(t, ev - .1, ev + .6)); c.fillStyle = '#ffb45e'; c.fillRect(0, 0, W, H); c.restore() }
function sPayoff(t) { const lt = t - T[12]; const ag = wt('again', 12); cam(W / 2, 1000, 1.02 + .05 * sm(pr(lt, 0, 3.5)), () => { nightRoom(t); cal(W / 2, 1050, 1.3, 'SEPTEMBER', SEPC, t < ag - .1 ? 'dread' : 'despair', t, { talk: talk(t, 12), arms: t < wt('here', 12) - .1 ? 'down' : 'face', look: 1, mark: (d) => d >= 9 && d <= 20 ? AMB : 0 }) });
  vig(.3); X.poster('SEE YOU IN SEPTEMBER', W / 2, 300, { u: pr(t, ag - .1, ag + .5), size: 120 }) }
// ---------------- assembly ----------------
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || [];
  [[0, sHook], [T[1] - .06, sData, 'slide'], [T[2] - .05, sTop10, 'rise'], [T[3] - .05, sCount, 'slide'], [T[4] - .06, sWinter, 'rise'], [T[5] - .05, sBlame, 'slide'], [T[6] - .06, sGlobe, 'rise'], [T[7] - .05, sCaveat, 'slide'], [T[8] - .06, sTwist, 'rise'], [T[9] - .04, sShock], [T[10] - .05, sHospital, 'slide'], [T[11] - .06, sTonight, 'rise'], [T[12] - .06, sPayoff, 'slide']].forEach(([a, f, tr], i) => { SC.push([a, f]); if (tr) TR[i] = tr });
  let cur = null; for (const w of WORDS) { if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…]$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null } } cur && G.push(cur);
  G.forEach((g, i) => { const n = G[i + 1]; g.e = n && n.line === g.line ? n.s : Math.min(g.e + .4, n ? n.s : DUR) }) }
const KEY = /^(September\.\.\.|Christmas!|NINTH!|ALL|thirty-eight|SEVENTEENTH\?!|NOTHING|YOUR|JUMP!|argue\.|TWIST!|ITSELF!|HOW\?!|holidays\.|OFF!|EVE!|AGAIN!)$/;
export const cues = [];
export function draw(t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][0]) i++;
  c.save(); const bz = 1.012 + .01 * Math.sin(t * 1.1); c.translate(W / 2 + 4 * Math.sin(t * .7), H / 2); c.scale(bz, bz); c.translate(-W / 2, -H / 2);
  const tr = TR[i], u = tr ? pr(t, SC[i][0], SC[i][0] + .3) : 1;
  if (u < 1) { const k = oc(u); c.save(); if (tr === 'slide') c.translate(-W * k, 0); else c.translate(0, -H * k * .35); c.globalAlpha = tr === 'rise' ? 1 - k : 1; SC[i - 1][1](Math.min(t, SC[i][0] - .01)); c.restore(); c.save(); if (tr === 'slide') c.translate(W * (1 - k), 0); else { c.translate(0, H * (1 - k) * .35); c.globalAlpha = k } SC[i][1](t); c.restore() } else SC[i][1](t);
  c.restore(); X.caption(G, t, KEY, W, 1700, 'n') }
