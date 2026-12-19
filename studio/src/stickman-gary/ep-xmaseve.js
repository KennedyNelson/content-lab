// 2026-12-19 FunWithKen (YouTube Short), Type 3 mild dark comedy with real facts (warm payoff): "Christmas Eve, 10 PM: the riskiest hour for your heart".
// Family F comic & illustration: styles-pack COMIC ART (cream paper, heavy ink, flat red/green/yellow, Ben-Day halftone, print misregistration, panel slides).
// Own comic characters (NOT the stickman engine or looks.js): the Heart (red cartoon heart, blue/red vessel stubs, white gloves, tiny Santa hat),
// "you" (dark brown skin, red knit beanie with pompom, green Christmas jumper with cream zigzag, stubble), the uncle (bald, grey walrus moustache, round specs, mustard sweater),
// grandpa (white side tufts, big specs, brown cardigan, red armchair, tartan blanket). World: a Christmas Eve living room at night (teal wall, snowy window, tree with blinking lights, wall clock).
// Sources (episodes/2026-12-19-xmaseve/script.json): BMJ 2018 Mohammad et al. via EurekAlert (283,014 heart attacks, SWEDEHEART 1998-2013, Christmas Eve +37%, peak ~10 pm, over-75s and people with diabetes/heart disease most affected, emotional stress);
// American Heart Association 2022 via EurekAlert (more cardiac deaths on Dec 25 than any other day, then Dec 26 and Jan 1; more eating/drinking, little sleep, stress, ignoring warning signs, "doctor can wait until after the new year"; call for help).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start), E = L.map(l => l.end);
const W = 1080, H = 1920;
const PAPER = '#f4e7c9', INK = '#17130f', RED = '#e0352b', GREEN = '#1f8a55', YEL = '#ffcf33', CREAM = '#fffaf0', TEAL = '#24566b', NAVY = '#1d2740', SKIN = '#6e4127', BROWN = '#8a5a34', MUST = '#d9a12a', PINK = '#f2b49a', BLUEV = '#3a6fd1';
let c, WORDS = [], G = [];
export function init(cx, words) { c = cx; X.bindExplain(c); WORDS = words || []; buildCaptions() }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) }, oc = (u) => 1 - Math.pow(1 - clamp(u), 3);
const ob = (u) => { u = clamp(u); const k = 1.6; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2) };
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const wt = (word, line, k = 0) => { const m = WORDS.filter(x => x.line === line && nrm(x.w) === nrm(word)); return m.length ? m[Math.min(k, m.length - 1)].s : T[line] };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const R = rng(1219), SNOW = Array.from({ length: 70 }, () => [R(), R(), 2 + R() * 5, R()]);
// ---------- comic primitives ----------
function ink(w = 9, col = INK) { c.lineWidth = w; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() }
function plate(path, fill, w = 9, a = 1) { c.save(); c.globalAlpha *= a; c.save(); c.translate(4, 3); path(); c.fillStyle = fill; c.fill(); c.restore(); path(); ink(w); c.restore() }
function halftone(path, col = 'rgba(23,19,15,.22)', step = 20, maxR = 6, dir = [.6, .8], box = [0, 0, W, H]) {
  c.save(); path(); c.clip(); c.fillStyle = col; const [x0, y0, bw, bh] = box;
  for (let y = y0; y < y0 + bh + step; y += step) for (let x = x0 + (((y - y0) / step) % 2 ? step / 2 : 0); x < x0 + bw + step; x += step) {
    const k = clamp(((x - x0) * dir[0] + (y - y0) * dir[1]) / (bw * dir[0] + bh * dir[1])); if (k < .05) continue; c.beginPath(); c.arc(x, y, maxR * k, 0, 7); c.fill() }
  c.restore() }
function paper(dark = 0, tint = null) {
  c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
  if (tint) { c.fillStyle = tint; c.fillRect(0, 0, W, H) }
  c.fillStyle = 'rgba(120,90,40,.07)'; for (let y = 0; y < H; y += 26) for (let x = (y / 26) % 2 ? 13 : 0; x < W; x += 26) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill() }
  if (dark > 0) { c.fillStyle = `rgba(20,24,40,${.9 * dark})`; c.fillRect(0, 0, W, H) }
  const v = c.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(80,50,10,.18)'); c.fillStyle = v; c.fillRect(0, 0, W, H) }
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function letter(s, x, y, size, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); const z = o.pop ? lerp(.6, 1, ob(a)) : 1; c.translate(x, y); c.rotate((o.rot || 0) * Math.PI / 180); c.scale(z, z);
  c.font = `900 ${size}px Inter, sans-serif`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const w = c.measureText(s).width; if (w > (o.max || 960)) c.scale((o.max || 960) / w, (o.max || 960) / w);
  c.lineWidth = size * .2; c.strokeStyle = INK; c.strokeText(s, 0, 0); c.fillStyle = o.col || YEL; c.fillText(s, 3, 2); c.lineWidth = size * .04; c.strokeText(s, 0, 0); c.restore() }
function small(s, x, y, size, col = INK, a = 1, align = 'center') { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.font = `800 ${size}px Inter, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore() }
function burst(x, y, r0, r1, n, col, t, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(t * .05); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, da = Math.PI / n * .55; c.beginPath(); c.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0); c.lineTo(Math.cos(a0 - da) * r1, Math.sin(a0 - da) * r1); c.lineTo(Math.cos(a0 + da) * r1, Math.sin(a0 + da) * r1); c.closePath(); c.fill() } c.restore() }
function bubbleBox(x, y, w, h, tail, a = 1, fill = CREAM) { if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); c.translate(x, y); const z = lerp(.5, 1, ob(a)); c.scale(z, z);
  const p = () => { c.beginPath(); c.ellipse(0, 0, w / 2, h / 2, 0, 0, 7) }; plate(p, fill, 8);
  const tp = () => { c.beginPath(); c.moveTo(tail[0] * .4 - 30, tail[1] * .4 - 6); c.lineTo(tail[0], tail[1]); c.lineTo(tail[0] * .4 + 26, tail[1] * .4 + 8); c.closePath() }; c.save(); c.translate(4, 3); tp(); c.fillStyle = fill; c.fill(); c.restore(); tp(); ink(8); c.save(); c.translate(4, 3); c.beginPath(); c.ellipse(0, 0, w / 2 - 6, h / 2 - 6, 0, 0, 7); c.fillStyle = fill; c.fill(); c.restore(); c.restore() }
// ---------- props ----------
function clock(x, y, r, hh, mm, o = {}) { c.save(); c.translate(x, y);
  const f = () => { c.beginPath(); c.arc(0, 0, r, 0, 7) }; plate(f, o.face || CREAM, Math.max(6, r * .07)); halftone(f, 'rgba(23,19,15,.14)', 14, 4, [.6, .8], [-r, -r, 2 * r, 2 * r]);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.beginPath(); c.moveTo(Math.sin(a) * r * .8, -Math.cos(a) * r * .8); c.lineTo(Math.sin(a) * r * (k % 3 ? .88 : .92), -Math.cos(a) * r * (k % 3 ? .88 : .92)); ink(k % 3 ? r * .03 : r * .06) }
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5); ink(r * .09);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * r * .74, -Math.cos(ma) * r * .74); ink(r * .055, o.hand || RED);
  if (o.sec != null) { const sa = o.sec / 60 * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(sa) * r * .82, -Math.cos(sa) * r * .82); ink(r * .02) } c.fillStyle = INK; c.beginPath(); c.arc(0, 0, r * .07, 0, 7); c.fill(); c.restore() }
function tree(x, y, s, t, lit = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  plate(() => { c.beginPath(); c.rect(-24, 300, 48, 70) }, BROWN, 7);
  [[0, 300, 190], [0, 170, 150], [0, 50, 110]].forEach(([dx, by, hw], i) => { const p = () => { c.beginPath(); c.moveTo(-hw, by); c.lineTo(0, by - 210); c.lineTo(hw, by); c.closePath() }; plate(p, GREEN, 8); halftone(p, 'rgba(23,19,15,.25)', 14, 5, [.9, .3], [-hw, by - 210, hw * 2, 210]) });
  const st = () => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 22 : 50; c.lineTo(Math.cos(a) * rr, -170 + Math.sin(a) * rr) } c.closePath() }; plate(st, YEL, 6);
  const LT = [[-90, 250], [60, 270], [-20, 200], [110, 230], [-60, 130], [50, 110], [0, 60], [-40, 20], [35, -10], [-130, 285], [140, 290], [-100, 190]];
  LT.forEach(([lx, ly], i) => { const on = lit * (.5 + .5 * Math.sin(t * 2.2 + i * 1.7)); const col = [RED, YEL, BLUEV, CREAM][i % 4]; c.save(); c.globalAlpha = .35 + .65 * on; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 18 * on; c.beginPath(); c.arc(lx, ly, 11, 0, 7); c.fill(); c.restore(); c.beginPath(); c.arc(lx, ly, 11, 0, 7); ink(3) });
  c.restore() }
function windowSnow(x, y, w, h, t) { c.save(); const p = () => { c.beginPath(); c.roundRect(x, y, w, h, 10) }; plate(p, NAVY, 10); c.save(); p(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x + w * .75, y + h * .22, 34, 0, 7); c.fill(); c.fillStyle = NAVY; c.beginPath(); c.arc(x + w * .75 + 14, y + h * .22 - 8, 30, 0, 7); c.fill();
  for (const [u, v, r, p2] of SNOW) { const yy = y + ((v * h + t * (30 + p2 * 30)) % h), xx = x + u * w + Math.sin(t + p2 * 6) * 8; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(xx, yy, r * .7, 0, 7); c.fill() }
  c.fillStyle = CREAM; c.fillRect(x, y + h - 40, w, 40); c.restore();
  c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); ink(10, CREAM); p(); ink(10); c.restore() }
function room(t, o = {}) { // Christmas Eve living room at night
  const wall = () => { c.beginPath(); c.rect(0, 0, W, 1320) }; plate(wall, o.wall || TEAL, 0); halftone(wall, 'rgba(10,20,30,.28)', 22, 7, [.2, .9], [0, 0, W, 1320]);
  c.fillStyle = '#6b3f22'; c.fillRect(0, 1320, W, H - 1320); halftone(() => { c.beginPath(); c.rect(0, 1320, W, H - 1320) }, 'rgba(23,19,15,.3)', 18, 6, [.3, .9], [0, 1320, W, 600]);
  c.beginPath(); c.moveTo(0, 1320); c.lineTo(W, 1320); ink(10);
  // paper-chain garland
  c.beginPath(); c.moveTo(-20, 120); c.quadraticCurveTo(270, 260, 540, 140); c.quadraticCurveTo(810, 260, 1100, 120); ink(8, RED); ink(3);
  for (let k = 0; k < 9; k++) { const u = k / 8, xx = lerp(0, W, u), yy = 140 + Math.sin(u * Math.PI * 2 - Math.PI / 2) * -55 + 40; const col = [YEL, CREAM, GREEN][k % 3]; plate(() => { c.beginPath(); c.arc(xx, yy, 15, 0, 7) }, col, 5) }
  if (!o.noWin) windowSnow(80, 330, 380, 470, t);
  if (!o.noTree) tree(880, 980, 1.05, t, o.lit == null ? 1 : o.lit);
  if (o.clock !== false) clock(o.cx || 620, o.cy || 470, o.cr || 120, o.hh == null ? 9 : o.hh, o.mm == null ? 50 : o.mm) }
// ---------- characters ----------
function heart(x, y, s, o = {}) { // the Heart: red cartoon heart, vessels, gloves, Santa hat
  const mood = o.mood || 'calm', t = o.t || 0, bpm = o.bpm || 70, ph = (t * bpm / 60) % 1, beat = (ph < .12 ? Math.sin(ph / .12 * Math.PI) : ph > .2 && ph < .3 ? .6 * Math.sin((ph - .2) / .1 * Math.PI) : 0) * (o.beatAmp == null ? .05 : o.beatAmp);
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (1 + beat), s * (1 - beat * .6));
  // limbs
  const arm = (sx, pose) => { const P = { down: [[sx * 150, 0], [sx * 205, 70], [sx * 215, 130]], up: [[sx * 150, -10], [sx * 220, -90], [sx * 240, -170]], cross: [[sx * 150, 0], [sx * 120, 70], [sx * -50, 60]], point: [[sx * 150, -10], [sx * 250, -30], [sx * 330, -40]], grab: [[sx * 150, 0], [sx * 230, -20], [sx * 270, -90]], wave: [[sx * 150, -10], [sx * 230, -70], [sx * 230 + Math.sin(t * 9) * 30, -170]] }[pose];
    c.beginPath(); c.moveTo(...P[0]); c.quadraticCurveTo(...P[1], ...P[2]); ink(16); plate(() => { c.beginPath(); c.arc(P[2][0], P[2][1], 30, 0, 7) }, CREAM, 7) };
  arm(-1, o.armL || 'down'); arm(1, o.armR || 'down');
  [-1, 1].forEach(sx => { c.beginPath(); c.moveTo(sx * 50, 150); c.lineTo(sx * 64, 250); ink(15); plate(() => { c.beginPath(); c.ellipse(sx * 80, 258, 40, 20, 0, 0, 7) }, INK, 5) });
  // vessels
  plate(() => { c.beginPath(); c.roundRect(-70, -175, 46, 90, 20) }, BLUEV, 8);
  plate(() => { c.beginPath(); c.moveTo(-5, -110); c.quadraticCurveTo(10, -215, 95, -190); c.lineTo(100, -150); c.quadraticCurveTo(45, -160, 45, -100); c.closePath() }, '#c2241d', 8);
  const body = () => { c.beginPath(); c.moveTo(0, 175); c.bezierCurveTo(-70, 120, -185, 40, -175, -50); c.bezierCurveTo(-165, -140, -45, -150, 0, -75); c.bezierCurveTo(45, -150, 165, -140, 175, -50); c.bezierCurveTo(185, 40, 70, 120, 0, 175); c.closePath() };
  plate(body, o.col || RED, 10); halftone(body, 'rgba(23,19,15,.28)', 15, 5.5, [.8, .6], [-185, -150, 370, 330]);
  c.save(); c.globalAlpha = .6; c.fillStyle = CREAM; c.beginPath(); c.ellipse(-105, -70, 26, 14, -.6, 0, 7); c.fill(); c.restore();
  // face
  const look = o.look || 0, wide = { panic: 40, plead: 36, calm: 30, happy: 30, angry: 28, deadpan: 16, shout: 36 }[mood] ?? 30;
  [-55, 55].forEach(ex => { plate(() => { c.beginPath(); c.ellipse(ex, -20, 30, wide, 0, 0, 7) }, CREAM, 6); if (mood === 'happy') return; c.fillStyle = INK; c.beginPath(); c.arc(ex + look * 9, -14 + (mood === 'deadpan' ? 4 : 0), mood === 'panic' ? 9 : 13, 0, 7); c.fill() });
  if (mood === 'happy') { c.beginPath(); c.arc(-55, -10, 22, Math.PI * 1.1, Math.PI * 1.9); c.moveTo(77, -10); c.arc(55, -10, 22, Math.PI * 1.1, Math.PI * 1.9); ink(9) }
  if (mood === 'deadpan') { c.beginPath(); c.moveTo(-88, -26); c.lineTo(-22, -26); c.moveTo(22, -26); c.lineTo(88, -26); ink(8) }
  c.beginPath(); const by = -70;
  if (mood === 'angry' || mood === 'shout') { c.moveTo(-92, by - 10); c.lineTo(-28, by + 12); c.moveTo(92, by - 10); c.lineTo(28, by + 12) }
  else if (mood === 'panic' || mood === 'plead') { c.moveTo(-92, by + 2); c.lineTo(-28, by - 18); c.moveTo(92, by + 2); c.lineTo(28, by - 18) }
  else { c.moveTo(-90, by); c.quadraticCurveTo(-60, by - 10, -30, by); c.moveTo(30, by); c.quadraticCurveTo(60, by - 10, 90, by) } ink(10);
  const m = o.talk || 0;
  if (mood === 'panic' || mood === 'shout' || mood === 'plead') plate(() => { c.beginPath(); c.ellipse(0, 70, 34 + m * 6, 22 + m * 26, 0, 0, 7) }, '#5a1a14', 7);
  else if (mood === 'happy') plate(() => { c.beginPath(); c.moveTo(-50, 52); c.quadraticCurveTo(0, 110 + m * 10, 50, 52); c.quadraticCurveTo(0, 70, -50, 52); c.closePath() }, CREAM, 7);
  else if (mood === 'deadpan') { c.beginPath(); c.moveTo(-36, 70); c.lineTo(36 + m * 4, 66 - m * 8); ink(8) }
  else { c.beginPath(); c.moveTo(-36, 62); c.quadraticCurveTo(0, 80 + m * 16, 36, 62); ink(8) }
  if (o.sweat) plate(() => { c.beginPath(); c.moveTo(150, -110); c.quadraticCurveTo(172, -70, 150, -62); c.quadraticCurveTo(130, -70, 150, -110) }, '#9fd3ff', 5, o.sweat);
  if (o.hat !== false) { c.save(); c.translate(-95, -115); c.rotate(-.45); const hp = () => { c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-10, -150, 90, -110); c.quadraticCurveTo(40, -60, 70, 0); c.closePath() }; plate(hp, RED, 7); plate(() => { c.beginPath(); c.roundRect(-82, -14, 166, 32, 16) }, CREAM, 6); plate(() => { c.beginPath(); c.arc(92, -112, 20, 0, 7) }, CREAM, 6); c.restore() }
  c.restore() }
function you(x, y, s, o = {}) { // "you": dark brown skin, red beanie, green Christmas jumper
  const e = o.expr || 'calm', t = o.t || 0; c.save(); c.translate(x, y); c.scale(s, s);
  const body = () => { c.beginPath(); c.moveTo(-210, 360); c.quadraticCurveTo(-200, 175, -70, 150); c.lineTo(70, 150); c.quadraticCurveTo(200, 175, 210, 360); c.closePath() };
  plate(body, GREEN, 9); halftone(body, 'rgba(23,19,15,.22)', 16, 5, [.9, .4], [-210, 150, 420, 210]);
  c.beginPath(); for (let k = 0; k <= 14; k++) { const xx = -190 + k * 27; k ? c.lineTo(xx, 250 + (k % 2 ? -18 : 18)) : c.moveTo(xx, 250) } ink(10, CREAM);
  if (o.chest) { plate(() => { c.beginPath(); c.ellipse(-40, 230, 62, 46, -.3, 0, 7) }, SKIN, 8); c.beginPath(); c.moveTo(-110, 250); c.lineTo(-190, 330); ink(30, GREEN); }
  if (o.wave) { const a = Math.sin(t * 8) * .4; c.save(); c.translate(150, 220); c.rotate(-.9 + a); plate(() => { c.beginPath(); c.roundRect(-26, -150, 52, 160, 24) }, GREEN, 8); plate(() => { c.beginPath(); c.ellipse(0, -170, 40, 46, 0, 0, 7) }, SKIN, 7); c.restore() }
  plate(() => { c.beginPath(); c.ellipse(-128, 10, 24, 34, 0, 0, 7) }, SKIN); plate(() => { c.beginPath(); c.ellipse(128, 10, 24, 34, 0, 0, 7) }, SKIN);
  const head = () => { c.beginPath(); c.ellipse(0, 0, 130, 158, 0, 0, 7) }; plate(head, SKIN); halftone(head, 'rgba(23,19,15,.2)', 15, 5, [.9, .5], [-130, -158, 260, 316]);
  c.save(); c.globalAlpha = .5; c.fillStyle = '#2a1a10'; for (let i = 0; i < 40; i++) { const a = Math.PI * .15 + i / 40 * Math.PI * .7, rr = 128 + (i % 3) * 4; c.beginPath(); c.arc(Math.cos(a) * rr * .85, Math.sin(a) * rr * .95 + 6, 3, 0, 7); c.fill() } c.restore();
  // beanie
  const bn = () => { c.beginPath(); c.moveTo(-138, -40); c.quadraticCurveTo(-140, -200, 0, -205); c.quadraticCurveTo(140, -200, 138, -40); c.closePath() }; plate(bn, RED, 9); halftone(bn, 'rgba(23,19,15,.25)', 14, 5, [.9, .3], [-140, -205, 280, 170]);
  plate(() => { c.beginPath(); c.roundRect(-146, -70, 292, 50, 20) }, CREAM, 8); plate(() => { c.beginPath(); c.arc(0, -215, 34, 0, 7) }, CREAM, 7);
  // eyes / brows / mouth
  if (e === 'pain') { c.beginPath(); c.moveTo(-82, 4); c.lineTo(-40, 18); c.lineTo(-82, 30); c.moveTo(82, 4); c.lineTo(40, 18); c.lineTo(82, 30); ink(9) }
  else { const hl = e === 'meh' ? 1 : 0; [-55, 55].forEach(ex => { plate(() => { c.beginPath(); c.ellipse(ex, 14, 28, e === 'shock' ? 32 : 24, 0, 0, 7) }, CREAM, 6); c.fillStyle = INK; c.beginPath(); c.arc(ex + (o.look || 0) * 8, 18 + hl * 4, 11, 0, 7); c.fill(); if (hl) { c.fillStyle = SKIN; c.fillRect(ex - 32, -14, 64, 26); c.beginPath(); c.moveTo(ex - 30, 12); c.lineTo(ex + 30, 12); ink(7) } }) }
  c.beginPath(); const by = e === 'pain' ? -26 : e === 'shock' ? -46 : -34;
  if (e === 'pain') { c.moveTo(-92, by - 14); c.lineTo(-30, by + 6); c.moveTo(92, by - 14); c.lineTo(30, by + 6) } else if (e === 'meh') { c.moveTo(-88, by + 6); c.lineTo(-28, by + 6); c.moveTo(28, by - 4); c.lineTo(88, by - 12) } else { c.moveTo(-88, by); c.quadraticCurveTo(-58, by - 12, -28, by); c.moveTo(28, by); c.quadraticCurveTo(58, by - 12, 88, by) } ink(10, '#1a120c');
  c.beginPath(); c.moveTo(4, 36); c.quadraticCurveTo(22, 66, -2, 72); ink(6);
  c.beginPath(); if (e === 'pain') { c.moveTo(-50, 112); for (let i = 1; i <= 5; i++) c.lineTo(-50 + i * 20, 112 + (i % 2 ? -10 : 10)); ink(8) } else if (e === 'meh') { c.moveTo(-40, 112); c.quadraticCurveTo(10, 120, 44, 100); ink(8) } else if (e === 'smile') { plate(() => { c.beginPath(); c.moveTo(-52, 100); c.quadraticCurveTo(0, 150, 52, 100); c.quadraticCurveTo(0, 116, -52, 100); c.closePath() }, CREAM, 7) } else { c.moveTo(-34, 110); c.quadraticCurveTo(0, 124, 34, 110); ink(8) }
  if (o.sweat) plate(() => { c.beginPath(); c.moveTo(120, -40); c.quadraticCurveTo(142, 0, 120, 8); c.quadraticCurveTo(100, 0, 120, -40) }, '#9fd3ff', 5, o.sweat);
  c.restore() }
function uncle(x, y, s, o = {}) { // bald, walrus moustache, round specs, mustard sweater, shouting + pointing
  const t = o.t || 0, m = o.talk || 0; c.save(); c.translate(x, y); c.scale(s, s);
  const body = () => { c.beginPath(); c.moveTo(-230, 380); c.quadraticCurveTo(-220, 170, -80, 150); c.lineTo(80, 150); c.quadraticCurveTo(220, 170, 230, 380); c.closePath() }; plate(body, MUST, 9); halftone(body, 'rgba(23,19,15,.22)', 16, 5, [.9, .4], [-230, 150, 460, 230]);
  if (o.point) { c.save(); c.translate(-170, 220); c.rotate(-2.2 + Math.sin(t * 7) * .12); plate(() => { c.beginPath(); c.roundRect(-30, -190, 60, 200, 28) }, MUST, 8); plate(() => { c.beginPath(); c.ellipse(0, -205, 36, 30, 0, 0, 7) }, PINK, 7); c.beginPath(); c.moveTo(0, -230); c.lineTo(0, -290); ink(26); ink(16, PINK); c.restore() }
  const head = () => { c.beginPath(); c.ellipse(0, 0, 140, 150, 0, 0, 7) }; plate(head, o.red ? '#ec8f78' : PINK); halftone(head, 'rgba(23,19,15,.18)', 15, 5, [.9, .5], [-140, -150, 280, 300]);
  [-1, 1].forEach(sx => plate(() => { c.beginPath(); c.ellipse(sx * 140, 20, 24, 34, 0, 0, 7) }, PINK, 7));
  c.save(); c.globalAlpha = .7; c.fillStyle = CREAM; c.beginPath(); c.ellipse(-50, -100, 40, 16, -.3, 0, 7); c.fill(); c.restore();
  [-1, 1].forEach(sx => { const hp = () => { c.beginPath(); c.ellipse(sx * 132, -30, 22, 40, 0, 0, 7) }; plate(hp, '#d8d8d8', 5) });
  [-52, 52].forEach(ex => { c.beginPath(); c.arc(ex, -6, 38, 0, 7); ink(8); c.fillStyle = INK; c.beginPath(); c.arc(ex + 6, -4, 10, 0, 7); c.fill() }); c.beginPath(); c.moveTo(-14, -6); c.lineTo(14, -6); ink(7);
  c.beginPath(); c.moveTo(-92, -62); c.lineTo(-24, -44); c.moveTo(92, -62); c.lineTo(24, -44); ink(12);
  plate(() => { c.beginPath(); c.ellipse(0, 112 + m * 8, 44, 18 + m * 34, 0, 0, 7) }, '#5a1a14', 7);
  const ms = () => { c.beginPath(); c.moveTo(-100, 92); c.quadraticCurveTo(-60, 50, 0, 64); c.quadraticCurveTo(60, 50, 100, 92); c.quadraticCurveTo(50, 82, 0, 90); c.quadraticCurveTo(-50, 82, -100, 92); c.closePath() }; plate(ms, '#cfcfcf', 7);
  if (o.red) { c.save(); c.globalAlpha = .5; c.fillStyle = RED; [-90, 90].forEach(bx => { c.beginPath(); c.arc(bx, 50, 26, 0, 7); c.fill() }); c.restore() }
  c.restore() }
function grandpa(x, y, s, o = {}) { // armchair, cardigan, specs, blanket
  const t = o.t || 0; c.save(); c.translate(x, y); c.scale(s, s);
  const ch = () => { c.beginPath(); c.roundRect(-260, -120, 520, 560, 90) }; plate(ch, '#b5302a', 10); halftone(ch, 'rgba(23,19,15,.25)', 18, 6, [.4, .9], [-260, -120, 520, 560]);
  [-1, 1].forEach(sx => plate(() => { c.beginPath(); c.roundRect(sx * 230 - 60, 170, 120, 260, 50) }, '#c43a31', 9));
  const body = () => { c.beginPath(); c.moveTo(-170, 420); c.quadraticCurveTo(-160, 200, -70, 180); c.lineTo(70, 180); c.quadraticCurveTo(160, 200, 170, 420); c.closePath() }; plate(body, BROWN, 9);
  if (o.blanket > 0) { c.save(); c.translate(0, (1 - oc(o.blanket)) * -300); c.globalAlpha *= clamp(o.blanket * 2); const bl = () => { c.beginPath(); c.roundRect(-190, 290, 380, 190, 30) }; plate(bl, GREEN, 8); c.save(); bl(); c.clip(); for (let k = -4; k < 6; k++) { c.fillStyle = 'rgba(224,53,43,.55)'; c.fillRect(-190 + k * 80, 290, 26, 200); c.fillRect(-190, 300 + k * 50, 380, 14) } c.restore(); bl(); ink(8); c.restore() }
  const head = () => { c.beginPath(); c.ellipse(0, 40, 115, 130, 0, 0, 7) }; plate(head, '#d9a27c'); halftone(head, 'rgba(23,19,15,.18)', 14, 5, [.9, .5], [-115, -90, 230, 260]);
  [-1, 1].forEach(sx => plate(() => { c.beginPath(); c.ellipse(sx * 108, 10, 40, 30, sx * .4, 0, 7) }, CREAM, 6));
  const z = o.sleep ? 1 : 0; [-44, 44].forEach(ex => { c.beginPath(); c.arc(ex, 40, 36, 0, 7); ink(8); if (z) { c.beginPath(); c.arc(ex, 40, 14, .2, Math.PI - .2); ink(6) } else { c.fillStyle = INK; c.beginPath(); c.arc(ex, 42, 10, 0, 7); c.fill() } });
  c.beginPath(); c.moveTo(-50, 120); c.quadraticCurveTo(0, 150, 50, 120); ink(8);
  if (o.sleep) small('z', 150 + Math.sin(t * 2) * 6, -60 - (t * 20 % 40), 54, INK, .8);
  c.restore() }
// ---------- scenes ----------
function sHook(t0, t) { // the living room on Christmas Eve, clock sweeps to 10 PM
  const ce = wt('christmas', 0), pm = wt('10', 0) - .1, z = 1.0 + .02 * t; paper();
  const sweep = sm(pr(t, ce - .4, pm)); const mm = lerp(50, 60, sweep) % 60, hh = sweep >= 1 ? 10 : 9;
  c.save(); cam(540, 820, z); room(t, { clock: false, lit: .6 + .4 * pr(t, pm, pm + .3) });
  const k = pr(t, pm, pm + .35); if (k > 0) burst(560, 720, 200, 900, 24, `rgba(224,53,43,${.5 * k})`, t);
  clock(560, 720, lerp(220, 260, ob(k)), hh, mm, { face: k > 0 ? mixC(CREAM, YEL, k) : CREAM, sec: k > 0 ? 0 : (t * 6) % 60 });
  c.restore();
  const sh = k > 0 && k < 1 ? Math.sin(t * 60) * 4 * (1 - k) : 0; c.save(); c.translate(sh, 0);
  letter('THE MOST DANGEROUS', 540, 200, 84, { rot: -3, col: CREAM }); letter('HOUR OF THE YEAR?', 540, 300, 84, { rot: -3, col: CREAM });
  letter('CHRISTMAS EVE', 540, 1120, 96, { a: pr(t, ce - .1, ce + .2), pop: 1, col: YEL, rot: 3 });
  letter('10 PM', 540, 1290, 170, { a: k, pop: 1, col: RED, rot: -4 }); c.restore() }
function sHeart(t0, t) { // the Heart panics: on duty tonight
  const lt = t - t0, ohno = wt('oh', 1, 1); paper(0, 'rgba(255,207,51,.25)');
  const sh = Math.sin(t * 47) * (t > ohno ? 4 : 1.5); c.save(); c.translate(sh, 0); cam(540, 860, 1.0 + .03 * lt);
  burst(540, 860, 250, 1200, 26, 'rgba(224,53,43,.35)', t);
  heart(540, 900, 1.9, { t, bpm: lerp(80, 170, pr(t, t0, ohno)), beatAmp: .08, mood: 'panic', sweat: pr(lt, .6, 1), armL: 'up', armR: 'up', talk: talkAmt(t, 1) });
  c.restore();
  // shift badge on the corner
  const b = pr(t, wt('duty', 1) - .1, wt('duty', 1) + .25); if (b > 0) { c.save(); c.translate(820, 380); c.rotate(.12); c.scale(lerp(.5, 1, ob(b)), lerp(.5, 1, ob(b))); plate(() => { c.beginPath(); c.roundRect(-150, -60, 300, 120, 20) }, CREAM, 8); small('NIGHT SHIFT', 0, -16, 40, INK); small('DEC 24 · 10 PM', 0, 28, 30, RED); c.restore() } }
function sStudy(t0, t) { // Sweden: 283,000 heart attacks, 16 years
  const lt = t - t0, n0 = wt('283000', 2) - .2, yr = wt('16', 2) - .1; paper(0, 'rgba(58,111,209,.12)');
  c.save(); cam(540, 900, 1 + .02 * lt);
  // file cabinet of records
  const drawers = 4; plate(() => { c.beginPath(); c.roundRect(260, 520, 560, 720, 24) }, '#9aa7b8', 10); halftone(() => { c.beginPath(); c.roundRect(260, 520, 560, 720, 24) }, 'rgba(23,19,15,.25)', 16, 5, [.9, .4], [260, 520, 560, 720]);
  for (let k = 0; k < drawers; k++) { const op = k === 1 ? oc(pr(t, n0 - .3, n0 + .2)) * 120 : 0; plate(() => { c.beginPath(); c.roundRect(290, 545 + k * 172 + op * 0, 500, 150, 14) }, '#c4cdd8', 8); plate(() => { c.beginPath(); c.roundRect(490, 600 + k * 172, 100, 30, 12) }, INK, 4) }
  // flying record cards
  for (let k = 0; k < 14; k++) { const u = pr(t, n0 - .2 + k * .12, n0 + .6 + k * .12); if (u <= 0 || u >= 1) continue; const x = lerp(540, 140 + (k * 137) % 800, oc(u)), y = lerp(700, 380 + (k * 91) % 260, oc(u)); c.save(); c.globalAlpha = 1 - u * u; c.translate(x, y); c.rotate((k % 5 - 2) * .2 * u); plate(() => { c.beginPath(); c.roundRect(-60, -40, 120, 80, 8) }, CREAM, 5); plate(() => { c.beginPath(); c.moveTo(-26, -6); c.bezierCurveTo(-26, -24, -4, -24, 0, -12); c.bezierCurveTo(4, -24, 26, -24, 26, -6); c.bezierCurveTo(26, 8, 6, 18, 0, 24); c.bezierCurveTo(-6, 18, -26, 8, -26, -6) }, RED, 3); c.restore() }
  c.restore();
  letter('SWEDEN', 540, 300, 80, { a: pr(lt, 0, .3), pop: 1, col: CREAM, rot: -2 });
  const cnt = Math.round(283000 * sm(pr(t, n0, n0 + 1.1)) / 1000) * 1000; letter(cnt.toLocaleString('en-US'), 540, 1370, 150, { a: pr(t, n0 - .1, n0 + .1), col: YEL });
  small('HEART ATTACKS', 540, 1480, 52, INK, pr(t, n0 + .3, n0 + .6));
  letter('16 YEARS', 820, 450, 64, { a: pr(t, yr, yr + .3), pop: 1, col: RED, rot: 8 });
  small('SWEDEHEART registry 1998–2013 · BMJ 2018', 540, 1570, 28, 'rgba(23,19,15,.6)', pr(lt, .4, .8)) }
function sChart(t0, t) { // risk through the year with a spike on Christmas Eve; peak ~10 PM
  const lt = t - t0, more = wt('37', 3) - .3, pk = wt('peaking', 3) - .2; paper();
  c.save(); cam(540, 880, 1 + .015 * lt);
  const x0 = 120, x1 = 960, yb = 1100, hmax = 520; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x1, yb); ink(8);
  'JFMAMJJASOND'.split('').forEach((m, i) => small(m, lerp(x0 + 30, x1 - 30, i / 11), yb + 46, 36, INK, 1));
  const P = []; for (let i = 0; i <= 120; i++) { const u = i / 120, x = lerp(x0, x1, u); let v = .32 + .05 * Math.sin(u * 23) + .04 * Math.sin(u * 61 + 1) + .06 * Math.cos(u * Math.PI * 2); const d = Math.abs(u - .978); if (d < .012) v += (1 - d / .012) * .55 * sm(pr(t, more, more + .6)); P.push([x, yb - v * hmax]) }
  const k = pr(lt, .1, 1.4), n = Math.max(2, Math.floor(P.length * k)); c.beginPath(); P.slice(0, n).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); ink(16); ink(8, RED);
  const sp = P[117]; const b = pr(t, more, more + .4);
  if (b > 0) { c.beginPath(); c.moveTo(sp[0], sp[1] - 20); c.lineTo(sp[0] - 90, sp[1] - 110); ink(6); letter('+37%', sp[0] - 230, sp[1] - 230, 120, { a: b, pop: 1, col: YEL, rot: -6 }); small('ON CHRISTMAS EVE', sp[0] - 230, sp[1] - 150, 36, INK, b) }
  c.restore();
  const cl = pr(t, pk, pk + .4); if (cl > 0) { c.save(); c.translate(260, 520); c.scale(lerp(.4, 1, ob(cl)), lerp(.4, 1, ob(cl))); clock(0, 0, 130, 10, 0, { face: YEL }); c.restore(); small('PEAK ≈ 10 PM', 260, 700, 44, RED, cl) }
  letter('HEART ATTACK RISK', 540, 220, 76, { a: pr(lt, 0, .3), col: CREAM, rot: -2 }) }
function sUncle(t0, t) { // the uncle starts the family argument
  const lt = t - t0, un = wt('uncle', 4) - .2, arg = wt('argument', 4) - .2; paper();
  c.save(); cam(540, 900, 1.04 + .02 * lt); room(t, { noWin: 1, cx: 220, cy: 300, cr: 90, hh: 10, mm: 0 });
  // dinner table
  plate(() => { c.beginPath(); c.roundRect(60, 1150, 960, 120, 20) }, CREAM, 9); halftone(() => { c.beginPath(); c.roundRect(60, 1150, 960, 120, 20) }, 'rgba(224,53,43,.3)', 18, 6, [.9, .2], [60, 1150, 960, 120]);
  plate(() => { c.beginPath(); c.ellipse(760, 1140, 120, 50, 0, Math.PI, 0) }, '#b5652b', 8);
  const red = pr(t, arg, arg + .3); uncle(470, 780, 1.25, { t, talk: talkAmt(t, 4), point: t > un, red });
  c.restore();
  if (red > 0) { bubbleBox(760, 470, 300, 170, [-150, 120], red); letter('!!!', 760, 470, 96, { col: RED, a: red }) }
  heart(930, 1490, .55, { t, bpm: 120, mood: 'angry', armR: 'point', armL: 'down', rot: -.1, talk: talkAmt(t, 4) });
  letter('10 PM', 220, 520, 60, { a: pr(lt, 0, .3), col: YEL, rot: -6 }) }
function sCauses(t0, t) { // big emotions, heavy food, too little sleep; Dec 25 = #1 day for cardiac deaths (US)
  const lt = t - t0, emo = wt('big', 5) - .15, food = wt('heavy', 5) - .15, slp = wt('too', 5) - .15, am = wt('america', 5) - .2, d25 = wt('25th', 5) - .2; paper();
  if (t < am + .3) { c.save(); cam(540, 960, 1 + .025 * lt); const cells = [[Math.min(emo, t0 - .3), 'BIG EMOTIONS', RED], [food, 'HEAVY FOOD', MUST], [slp, 'TOO LITTLE SLEEP', BLUEV]];
    cells.forEach(([ts, lab, col], i) => { const u = pr(t, ts - .05, ts + .3); if (u <= 0) return; const y = 300 + i * 440; c.save(); c.translate((1 - oc(u)) * (i % 2 ? W : -W), 0);
      const pn = () => { c.beginPath(); c.rect(70, y, 940, 400) }; plate(pn, CREAM, 10); halftone(pn, 'rgba(23,19,15,.12)', 18, 5, [.9, .3], [70, y, 940, 400]);
      if (i === 0) { c.save(); pn(); c.clip(); you(330, y + 120, .5, { expr: 'shock', t }); uncle(750, y + 120, .48, { t, talk: talkAmt(t, 5) || .4, red: 1 }); c.restore() }
      if (i === 1) { plate(() => { c.beginPath(); c.ellipse(540, y + 220, 330, 80, 0, 0, 7) }, CREAM, 9); plate(() => { c.beginPath(); c.ellipse(540, y + 180, 220, 110, 0, Math.PI, 0); c.closePath() }, '#b5652b', 9); halftone(() => { c.beginPath(); c.ellipse(540, y + 180, 220, 110, 0, Math.PI, 0) }, 'rgba(23,19,15,.3)', 14, 5, [.8, .6], [320, y + 70, 440, 110]); [[300, 180], [780, 190]].forEach(([px, py]) => plate(() => { c.beginPath(); c.ellipse(px, y + py, 60, 40, 0, 0, 7) }, YEL, 7)) }
      if (i === 2) { clock(330, y + 170, 120, 2, 40, { face: CREAM }); c.save(); pn(); c.clip(); you(720, y + 120, .48, { expr: 'meh', t }); c.restore() }
      letter(lab, 540, y + 368, 54, { col, a: 1 }); c.restore() }); c.restore() }
  const k = pr(t, am, am + .3); if (k > 0) { c.save(); c.translate(0, (1 - oc(k)) * H); paper(0, 'rgba(224,53,43,.12)'); c.save(); cam(540, 860, 1 + .03 * (t - am));
    const cal = () => { c.beginPath(); c.roundRect(270, 420, 540, 640, 30) }; plate(cal, CREAM, 11); plate(() => { c.beginPath(); c.roundRect(270, 420, 540, 170, [30, 30, 0, 0]) }, RED, 11);
    small('DECEMBER', 540, 505, 70, CREAM); letter('25', 540, 820, 300, { col: INK === INK ? CREAM : CREAM, a: 1 });
    c.restore(); small('USA · cardiac deaths by day', 540, 300, 46, INK, pr(t, am + .1, am + .4));
    X.stamp('#1 DAY', 760, 1180, { u: pr(t, d25 + .1, d25 + .6), color: 'coral', size: 76, rot: -10 });
    small('Phillips et al., Circulation 2004 · American Heart Association', 540, 1560, 26, 'rgba(23,19,15,.6)', pr(t, am + .4, am + .8)); c.restore() } }
function sDoctor(t0, t) { // "you" with chest pain waves it off; Heart deadpan
  const lt = t - t0, cp = wt('chest', 6) - .15, nah = wt('nah', 6) - .15, doc = wt('doctor', 6) - .1; paper();
  c.save(); cam(540, 900, 1.02 + .02 * lt); room(t, { noTree: 1, cx: 880, cy: 360, cr: 90, hh: 10, mm: 10 });
  plate(() => { c.beginPath(); c.roundRect(80, 1030, 920, 330, 70) }, '#7a4fa0', 10); halftone(() => { c.beginPath(); c.roundRect(80, 1030, 920, 330, 70) }, 'rgba(23,19,15,.3)', 16, 5, [.4, .9], [80, 1030, 920, 330]);
  you(470, 760, 1.15, { expr: t < nah ? (t > cp ? 'pain' : 'calm') : 'meh', chest: t > cp, wave: t > nah, t, sweat: t > cp && t < nah ? .8 : 0 });
  c.restore();
  const b = pr(t, doc - .1, doc + .25); if (b > 0) { bubbleBox(780, 450, 380, 260, [-170, 150], b); c.save(); c.globalAlpha = b; small('DOCTOR?', 780, 395, 46, INK); small('→ JANUARY', 780, 455, 46, BLUEV); small('later...', 780, 515, 34, 'rgba(23,19,15,.6)'); c.restore() }
  heart(170, 1500, .5, { t, mood: 'deadpan', armL: 'cross', armR: 'cross', talk: talkAmt(t, 6) }) }
function sDark(t0, t) { // the dark part: people wait so they don't spoil the party
  const lt = t - t0, wa = wt('wait', 7) - .1, party = wt('party', 7) - .2; paper(.75);
  c.save(); cam(540, 900, 1.06 - .02 * lt);
  // warm party on the left (glow), lonely figure on the right
  const g = c.createRadialGradient(330, 900, 40, 330, 900, 520); g.addColorStop(0, 'rgba(255,207,51,.55)'); g.addColorStop(1, 'rgba(255,207,51,0)'); c.fillStyle = g; c.fillRect(0, 300, 760, 1200);
  [[200, 950, .55], [380, 920, .6], [540, 980, .5]].forEach(([x, y, s], i) => { c.save(); c.globalAlpha = .9; c.fillStyle = '#2a1e14'; c.beginPath(); c.ellipse(x, y - 160 * s / .55 + Math.sin(t * 3 + i) * 6, 70 * s / .55, 80 * s / .55, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, y + 60, 120 * s / .55, 140 * s / .55, 0, Math.PI, 0); c.fill(); c.restore() });
  tree(150, 700, .7, t, 1);
  const lone = pr(t, wa, wa + .5); c.save(); c.globalAlpha = .25 + .75 * lone; you(820, 920, .75, { expr: 'pain', chest: 1, t }); c.restore();
  c.restore();
  letter('THE DARK PART', 540, 250, 80, { a: pr(lt, 0, .3), col: CREAM, rot: -2 });
  letter('"DON\'T SPOIL THE PARTY"', 540, 1420, 56, { a: pr(t, party - .3, party), col: YEL }) }
function sCall(t0, t) { // the Heart grabs the camera: spoil it, call for help
  const lt = t - t0, pl = wt('please', 8) - .15, ca = wt('call', 8) - .15; paper(0, 'rgba(224,53,43,.18)');
  const sh = t > pl && t < pl + .5 ? Math.sin(t * 60) * 4 : 0; c.save(); c.translate(sh, 0); cam(540, 900, lerp(1.0, 1.25, sm(pr(lt, 0, 1.6))));
  burst(540, 860, 260, 1200, 26, 'rgba(255,207,51,.5)', t);
  heart(540, 900, 1.9, { t, bpm: 150, beatAmp: .07, mood: 'shout', armL: 'grab', armR: 'grab', talk: talkAmt(t, 8) }); c.restore();
  const k = pr(t, ca, ca + .3); if (k > 0) { c.save(); c.translate(540, 1420); c.scale(lerp(.5, 1, ob(k)), lerp(.5, 1, ob(k))); plate(() => { c.beginPath(); c.roundRect(-300, -90, 600, 180, 90) }, GREEN, 10);
    c.save(); c.translate(-190, 0); c.rotate(-.5); plate(() => { c.beginPath(); c.roundRect(-30, -60, 60, 120, 26) }, CREAM, 6); c.restore(); small('CALL FOR HELP', 50, 4, 58, CREAM); c.restore() } }
function sGrandpa(t0, t) { // hit hardest: over 75 -> comfy chair, skip the argument, never ignore chest pain
  const lt = t - t0, s75 = wt('75', 9) - .2, gp = wt('grandpa', 9) - .2, sk = wt('skip', 9) - .15, nv = wt('never', 9) - .2; paper();
  if (t < nv - .05) { c.save(); cam(540, 880, 1.02 + .02 * lt); room(t, { noWin: 1, cx: 220, cy: 330, cr: 85, hh: 10, mm: 20, lit: 1 });
    grandpa(500, 820, 1.0, { t, blanket: pr(t, gp + .2, gp + .8), sleep: t > gp + .8 });
    const b = pr(t, s75, s75 + .3); if (b > 0) { c.save(); c.translate(820, 560); c.scale(lerp(.5, 1, ob(b)), lerp(.5, 1, ob(b))); plate(() => { c.beginPath(); c.arc(0, 0, 110, 0, 7) }, YEL, 9); letter('75+', 0, 4, 90, { col: RED }); c.restore() }
    c.restore();
    const ck = (y, txt, ts, col) => { const u = pr(t, ts, ts + .3); if (u <= 0) return; c.save(); c.translate((1 - oc(u)) * -200, 0); c.globalAlpha *= u; plate(() => { c.beginPath(); c.roundRect(90, y - 42, 84, 84, 16) }, CREAM, 7); c.beginPath(); c.moveTo(110, y); c.lineTo(128, y + 22); c.lineTo(160, y - 22); ink(12, GREEN); letter(txt, 200, y + 2, 50, { col, align: 'left' }); c.restore() };
    ck(1400, 'COMFY CHAIR FOR GRANDPA', gp, CREAM); ck(1520, 'SKIP THE ARGUMENT', sk, CREAM);
    letter('HIT HARDEST', 540, 210, 80, { a: pr(lt, 0, .3), col: CREAM, rot: -2 }) }
  const k = pr(t, nv - .05, nv + .25); if (k > 0) { c.save(); c.translate(0, (1 - oc(k)) * H); paper(0, 'rgba(224,53,43,.15)'); c.save(); cam(540, 900, 1 + .03 * (t - nv));
    burst(540, 820, 220, 1100, 22, 'rgba(255,207,51,.45)', t); you(540, 760, 1.0, { expr: 'calm', chest: 1, t }); c.restore();
    letter('NEVER IGNORE', 540, 1260, 100, { col: CREAM, rot: -3 }); letter('CHEST PAIN', 540, 1390, 120, { col: RED, rot: -3, a: pr(t, wt('chest', 9) - .1, wt('chest', 9) + .2), pop: 1 }); c.restore() } }
function sEnd(t0, t) { // Merry Christmas from your heart
  const lt = t - t0, ht = wt('heart', 10) - .15; paper(); const z = lerp(1.12, .95, sm(pr(lt, 0, 2.4)));
  c.save(); cam(540, 900, z); room(t, { cx: 620, cy: 430, cr: 100, hh: 10, mm: 30, lit: 1 });
  const g = c.createRadialGradient(540, 980, 60, 540, 980, 520); g.addColorStop(0, `rgba(255,207,51,${.6 * pr(t, ht, ht + .5)})`); g.addColorStop(1, 'rgba(255,207,51,0)'); c.fillStyle = g; c.fillRect(0, 400, W, 1200);
  heart(470, 1030, 1.15, { t, bpm: 66, mood: t > ht ? 'happy' : 'calm', armR: 'wave', armL: 'down', talk: talkAmt(t, 10) }); c.restore();
  letter('MERRY CHRISTMAS', 540, 230, 92, { a: pr(lt, 0, .35), pop: 1, col: CREAM, rot: -3 });
  letter('FROM YOUR HEART', 540, 1480, 74, { a: pr(t, ht - .2, ht + .2), col: YEL, rot: 2 }) }
function mixC(a, b, u) { const h = (s) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join('') }
function talkAmt(t, line) { const w = WORDS.find(x => x.line === line && t >= x.s - .02 && t < x.e + .03); return w ? .25 + .75 * Math.abs(Math.sin((t - w.s) * 13 + .5)) : 0 }
// ---------- captions ----------
const KEYS = [/^(10|PM)/, /^tonight/i, /^283/, /^37/, /^(uncle|argument)/, /^25th/, /^doctor/, /^wait/, /^help/, /^(75|never)/, /^heart/];
function buildCaptions() {
  G = []; let cur = null;
  for (const w of WORDS) {
    if (!cur || cur.line !== w.line || cur.n >= 4) { cur && G.push(cur); cur = { line: w.line, s: w.s, e: w.e, txt: w.w, n: 1 } } else { cur.txt += ' ' + w.w; cur.e = w.e; cur.n++ }
    if (/[.,?!…:']$/.test(w.w)) { const pv = G[G.length - 1]; if (cur.n === 1 && pv && pv.line === cur.line && pv.n <= 3 && !/[.?!…]$/.test(pv.txt)) { pv.txt += ' ' + cur.txt; pv.e = cur.e; pv.n++ } else G.push(cur); cur = null }
  }
  cur && G.push(cur);
  for (let i = 0; i < G.length; i++) { const nx = G[i + 1]; if (nx && nx.line === G[i].line) G[i].e = nx.s; else G[i].e = Math.min((L[G[i].line].end || G[i].e) + .25, nx ? nx.s : DUR) }
}
const SCENES = [(t0, t) => sHook(0, t), sHeart, sStudy, sChart, sUncle, sCauses, sDoctor, sDark, sCall, sGrandpa, sEnd];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const S0 = T; let i = 0; for (let k = 1; k < SCENES.length; k++) if (t >= S0[k] - .18) i = k;
  const t0 = i ? S0[i] - .18 : 0, u = i ? oc(pr(t, t0, t0 + .32)) : 1;
  if (u < 1) { c.save(); c.translate(-W * u, 0); SCENES[i - 1](i > 1 ? S0[i - 1] - .18 : 0, t); c.restore(); c.save(); c.translate(W * (1 - u), 0); SCENES[i](t0, t); c.restore();
    c.fillStyle = INK; c.fillRect(W * (1 - u) - 14, 0, 14, H) }
  else { c.save(); SCENES[i](t0, t); c.restore() }
  const g = G.filter(x => t >= x.s - .03 && t < x.e); const key = g.length ? KEYS[g[0].line] : /^$/;
  X.caption(G, t, { test: (w) => key.test(w) }, W, 1700, 'n');
  c.fillStyle = 'rgba(23,19,15,.35)'; c.fillRect(0, 0, W * t / DUR, 6);
  c.restore();
}
export const cues = [];
