// 2026-12-05 Professor Kaalu EVERYDAY MYSTERY (clean family, Hindi): why fingers wrinkle in water. Character-free, personified fingertip.
// Sources: Newcastle University press office 2013 (Kareklas, Nettle, Smulders, Biol Lett: autonomic nerves constrict vessels; wet marbles ~12% faster);
// Science News 2013 + Scientific American (since the 1930s: no wrinkling when the finger nerve is damaged); Haseleu et al. PLOS ONE 2014 (no grip benefit found: debated).
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines, T = L.map(l => l.start);
const W = 1080, H = 1920, INK = X.PAL.ink, SKIN = '#D99A6C', SKIND = '#B8774C';
let c;
export function init(cx) { c = cx; X.bindExplain(c) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const pop = (t, a, d = .4) => X.outBack(pr(t, a, a + d));
const mouthEnv = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function ell(x, y, rx, ry, fill, lw = 0, st = INK, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = st; c.stroke() } }
function rr(x, y, w, h, r, fill, lw = 0, st = INK) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = st; c.stroke() } }
function path(pts, lw, st, fill) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (fill) { c.closePath(); c.fillStyle = fill; c.fill() } if (lw) { c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = st; c.stroke() } }
// ---------- the personified fingertip ----------
function fingerOutline(w, h, wr) {
  const pts = [], r = w / 2; const bump = (s, y) => wr * 11 * Math.sin(s * .11) * clamp((-y - h * .45) / (h * .2));
  for (let y = 0; y > -(h - r); y -= 8) pts.push([-r + bump(y, y), y]);
  for (let a = Math.PI; a <= 2 * Math.PI; a += .035) { const k = 1 + wr * .035 * Math.sin(a * 26); pts.push([Math.cos(a) * r * k, -(h - r) + Math.sin(a) * r * k]) }
  for (let y = -(h - r); y <= 0; y += 8) pts.push([r - bump(y + 9, y), y]);
  return pts;
}
function finger(x, y, w, h, o = {}) {
  const t = o.t || 0, wr = o.wr == null ? 1 : o.wr, mood = o.mood || 'happy', open = o.open || 0;
  c.save(); c.translate(x, y); c.rotate((o.tilt || 0) + Math.sin(t * 1.7) * .012);
  // arms (behind)
  const arms = o.arms; if (arms) arms.forEach(([ex, ey, hx, hy], i) => { const sx = (i ? 1 : -1) * w * .46, sy = -h * .26; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + ex, sy + ey, sx + hx, sy + hy); c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = INK; c.stroke(); ell(sx + hx, sy + hy, 22, 22, SKIN, 7) });
  const P = fingerOutline(w, h, wr); path(P, 10, INK, SKIN);
  c.save(); c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.clip();
  ell(w * .34, -h * .5, w * .2, h * .55, 'rgba(120,60,30,.16)'); ell(-w * .24, -h * .78, w * .09, h * .1, 'rgba(255,240,220,.35)', 0, INK, .4);
  // wrinkle folds on the pad (above the face)
  if (wr > .02) { c.globalAlpha = clamp(wr); for (let i = 0; i < 6; i++) { const bx = -w * .33 + i * w * .132, top = -h + w * (.13 + .09 * Math.abs(i - 2.5) / 2.5), bot = -h * .6 - 8 * (i % 2); const pts = []; for (let yy = top; yy <= top + (bot - top) * clamp(wr * 1.2); yy += 7) pts.push([bx + Math.sin(yy * .055 + i * 1.7) * w * .028 * wr, yy]); if (pts.length > 1) path(pts, 8, SKIND) } c.globalAlpha = 1 }
  c.restore();
  // face
  const fy = -h * .4, es = w * .17, blink = (t % 3.3) > 3.18 ? .12 : 1;
  [-1, 1].forEach(s => { const ex = s * es, big = mood === 'shock' ? 1.3 : 1; ell(ex, fy, w * .085 * big, w * .105 * big * blink, '#FFFDF8', 6); const lk = o.look || [0, 0]; ell(ex + lk[0] * w * .025, fy + lk[1] * w * .025, w * .038 * (mood === 'shock' ? .75 : 1), w * .047 * blink * (mood === 'shock' ? .75 : 1), INK); ell(ex + lk[0] * w * .025 + 6, fy + lk[1] * w * .025 - 8, 5, 5 * blink, '#fff');
    for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + s * (.45 + k * .32); path([[ex + Math.cos(a) * w * .09 * big, fy + Math.sin(a) * w * .11 * big * blink], [ex + Math.cos(a) * w * .135 * big, fy + Math.sin(a) * w * .158 * big * blink]], 5, INK) } });
  const by = fy - w * .19, bw = w * .09;
  [-1, 1].forEach(s => { let a = 0, b = 0; if (mood === 'sad') { a = -14; b = 10 } else if (mood === 'shock') { a = -24; b = -24 } else if (mood === 'smug') { a = s > 0 ? -22 : 6; b = s > 0 ? -22 : 6 } else if (mood === 'proud' || mood === 'angry') { a = 12; b = -10 } else { a = -6; b = -6 } path([[s * (es - bw * .8), by + a], [s * (es + bw * .8), by + b]], 9, INK) });
  ell(-w * .3, fy + w * .17, w * .075, w * .045, 'rgba(232,85,61,.35)'); ell(w * .3, fy + w * .17, w * .075, w * .045, 'rgba(232,85,61,.35)');
  const my = fy + w * .24;
  if (open > .12 || mood === 'shock') { const oh = mood === 'shock' ? 26 + open * 26 : 8 + open * 34; ell(0, my + 6, mood === 'sad' ? 34 : 40, oh, '#6B2430', 7); if (oh > 22) ell(0, my + 6 + oh * .45, 22, oh * .3, '#E8738A') }
  else if (mood === 'sad') { c.beginPath(); c.arc(0, my + 38, 36, 1.2 * Math.PI, 1.8 * Math.PI); c.lineWidth = 8; c.strokeStyle = INK; c.stroke() }
  else { c.beginPath(); c.arc(mood === 'smug' ? 10 : 0, my - 14, 36, .18 * Math.PI, .82 * Math.PI); c.lineWidth = 8; c.strokeStyle = INK; c.stroke() }
  if (mood === 'sad' && o.tear) { const f = (t * .7) % 1; ell(es + 14, fy + 30 + f * 70, 9, 14, 'rgba(95,170,230,' + (1 - f) + ')') }
  // bow
  c.save(); c.translate(w * .37, -h * .66); c.rotate(.5); path([[0, 0], [-44, -28], [-44, 28]], 6, INK, '#E8553D'); path([[0, 0], [44, -28], [44, 28]], 6, INK, '#E8553D'); ell(0, 0, 13, 13, '#E8553D', 6); c.restore();
  if (o.glasses) { [-1, 1].forEach(s => ell(s * es, fy, w * .13, w * .13, 'rgba(200,230,255,.18)', 8, '#5A4632')); path([[-es + w * .13, fy], [es - w * .13, fy]], 8, '#5A4632') }
  c.restore();
}
function talkFinger(x, y, w, h, t, o) { finger(x, y, w, h, { ...o, t, open: mouthEnv('f', t) > .06 ? mouthEnv('f', t) : 0 }) }
// ---------- bathroom world ----------
function bathBG(t, wall = '#BFE3DD') {
  c.fillStyle = wall; c.fillRect(-300, -300, 1700, 2600);
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 7; for (let x = -300; x < 1400; x += 180) path([[x, -300], [x, 2300]], 7, 'rgba(255,255,255,.6)'); for (let y = -300; y < 2300; y += 180) path([[-300, y], [1400, y]], 7, 'rgba(255,255,255,.6)');
  const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(15,19,34,.2)'); g.addColorStop(1, 'rgba(15,19,34,0)'); c.fillStyle = g; c.fillRect(-300, -300, 1700, 1000);
}
function duck(x, y, s, t, mood = 'happy') { c.save(); c.translate(x, y + Math.sin(t * 2.2) * 9); c.rotate(Math.sin(t * 1.8) * .05); c.scale(s, s); ell(0, 0, 90, 56, '#F5C93A', 7); ell(52, -62, 46, 44, '#F5C93A', 7); path([[90, -64], [132, -54], [90, -40]], 6, INK, '#E8772E'); ell(62, -72, 7, mood === 'shock' ? 12 : 8, INK); path([[-50, -6], [0, 20], [30, -4]], 6, '#C99A18'); c.restore() }
function water(t, y, a = .72) { const wave = (off, col) => { c.beginPath(); c.moveTo(-300, 2300); for (let x = -300; x <= 1400; x += 30) c.lineTo(x, y + off + Math.sin(x * .016 + t * 2 + off) * 14); c.lineTo(1400, 2300); c.closePath(); c.fillStyle = col; c.fill() }; wave(0, `rgba(86,170,214,${a})`); wave(80, 'rgba(51,120,180,.45)');
  for (let i = 0; i < 14; i++) { const x = (i * 197) % 1080, yy = y + 90 + ((i * 131) % 600) - (t * 40 + i * 50) % 120; ell(x, yy, 10 + i % 4 * 5, 10 + i % 4 * 5, null, 4, 'rgba(255,255,255,.55)') } }
function header(t, mode, tg, src) { X.tag(tg, 56, 96, mode); X.source(src, W, 205, mode); X.progress(W, 245, t / DUR, mode) }
function head(lines, t, t0, mode, size = 122, y = 395) { X.headline(lines, W, y, t, t0, mode, size) }
function outlinedHead(lines, t, t0, y, size = 122) { // headline over a busy world: soft scrim for contrast
  const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(11,15,30,.88)'); g.addColorStop(.72, 'rgba(11,15,30,.7)'); g.addColorStop(1, 'rgba(11,15,30,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 760); head(lines, t, t0, 'dark', size, y) }
// ---------- 1 hook ----------
function s1(t) {
  const p = L[0].ph, cut = 2.45, own = 4.45;
  c.save(); if (t < cut) cam(540, 1000 - 20 * sm(pr(t, 0, cut)), lerp(1, 1.1, pr(t, 0, cut))); else if (t < own) cam(540, 1060, lerp(1.2, 1.27, pr(t, cut, own))); else cam(540, 990, lerp(1.0, 1.09, pr(t, own, T[1])));
  bathBG(t); const rise = lerp(1500, 1430, sm(pr(t, 0, 1.2)));
  if (t >= own) { for (let i = -1; i <= 1; i++) { const pts = []; for (let y = 1720; y >= 1180; y -= 20) pts.push([540 + i * (90 - (1720 - y) * .05) + Math.sin(y * .02 + i) * 14, y]); path(pts, 10, '#334FB4') } }
  finger(540, rise, 440, 800, { t, wr: .35 + .65 * sm(pr(t, 0, 3.5)), mood: t < cut ? 'smug' : t < own ? 'neutral' : 'shock', look: t < cut ? [0, 0] : [0, .6], arms: t < own ? [[-90, 40, -110, 130], [90, -30, 120, -90 + Math.sin(t * 5) * 14]] : [[-110, -60, -90, -190], [110, -60, 90, -190]] });
  water(t, 1290, .78); duck(150, 1290, .95, t, t >= own ? 'shock' : 'happy');
  if (t >= own) for (let i = -1; i <= 1; i++) { const f = (t * .9 + (i + 1) / 3) % 1; ell(540 + i * (60 + f * 20), 1720 - f * 400, 15, 15, '#F6EFDF', 5, '#334FB4') }
  c.restore();
  if (t < own) outlinedHead(['IT’S NOT', 'THE *WATER*'], t, -.6, 400, 146); else outlinedHead(['YOUR *OWN BODY*', 'DOES IT!'], t, own, 400, 128);
  header(t, 'dark', 'EVERYDAY MYSTERY', 'NEWCASTLE UNIV. 2013');
}
// ---------- 2 sponge myth ----------
function s2(t) {
  const a = T[1] - .12, mid = 8.5, st = 9.35;
  c.save(); if (t < mid) cam(540, 1060, lerp(1.22, 1.3, pr(t, a, mid))); else cam(540, 1000, lerp(1, 1.06, pr(t, mid, T[2])));
  bathBG(t, '#F2C9CF');
  const fx = t < mid ? 540 : 330;
  talkFinger(fx, 1500, t < mid ? 430 : 370, t < mid ? 760 : 650, t, { mood: t < st ? 'shock' : 'sad', wr: 1, look: t < mid ? [0, 0] : [.8, -.5], arms: t < mid ? [[-120, -40, -110, -170 + Math.sin(t * 13) * 14], [120, -40, 110, -170 - Math.sin(t * 13) * 14]] : [[-80, 60, -70, 150], [100, -50, 140, -130]] });
  if (t >= mid) { const u = pop(t, mid + .05), swell = 1 + .2 * sm(pr(t, mid + .2, st)); c.save(); c.translate(800, 870); c.scale(u, u); ell(0, 0, 230, 200, '#FFFBF1', 7); ell(-190, 190, 38, 32, '#FFFBF1', 6); ell(-240, 255, 20, 18, '#FFFBF1', 5); c.scale(swell, swell); rr(-120, -85, 240, 170, 52, '#F5D24A', 8); [[-70, -45, 14], [60, -40, 18], [-30, 40, 10], [75, 35, 12], [5, -55, 9]].forEach(h => ell(h[0], h[1], h[2], h[2], '#D9A81E')); X.faceOn(0, 0, 1.3, 'shock', t); c.restore() }
  water(t, 1440, .75); c.restore();
  outlinedHead(t < mid ? ['A *WHAT?!*'] : ['THE *SPONGE*', 'MYTH'], t, t < mid ? a + .1 : mid, 400, 132);
  X.stamp('NOPE!', 800, 880, { u: pr(t, st + .1, st + .7), color: 'coral', size: 100, rot: -12 });
  header(t, 'dark', 'THE WRONG BLAME', 'SCIENTIFIC AMERICAN');
}
// ---------- hand cross-section helpers ----------
function vessel(x, y0, y1, wdt, t, col = '#E8553D') { const pts = (dx) => { const o = []; for (let y = y0; y >= y1; y -= 16) o.push([x + Math.sin(y * .02) * 18 + dx, y]); return o }; path(pts(0), wdt + 14, INK); path(pts(0), wdt, col); for (let i = 0; i < 5; i++) { const f = (t * .45 + i / 5) % 1, y = lerp(y0, y1, f); ell(x + Math.sin(y * .02) * 18, y, wdt * .2, wdt * .27, '#FFD3C8') } }
// ---------- 3 part one: the order ----------
function s3(t) {
  const a = T[2] - .12, p1 = 11.74, wat = 12.6, nerve = 13.97, shrink = 16.71;
  X.board(W, H, 'cream', t); X.tint(W, H, 'lavender', .26);
  c.save(); cam(540, 960, t < nerve ? lerp(1, 1.05, pr(t, a, nerve)) : lerp(1.03, 1.09, pr(t, nerve, T[3])));
  if (t < wat) { const u = pop(t, a + .1); c.save(); c.translate(540, 1010); c.scale(u, u); finger(0, 330, 340, 640, { t, mood: 'smug', wr: .15, arms: [[-100, -20, -130, -110], [90, 40, 110, 130]] }); c.restore(); if (t >= p1 - .2) X.poster('PART #1', 540, 1420 - 790, { u: pr(t, p1 - .2, p1 + .5), size: 130 }) }
  else if (t < nerve) { finger(540, 1370, 360, 660, { t, mood: 'happy', wr: .1 + .25 * pr(t, wat, nerve), arms: [[-100, -30, -120, -140], [100, -30, 120, -140]] }); water(t, lerp(1500, 1000, sm(pr(t, wat, wat + .9))), .6);
    const cu = pop(t, wat + .15); c.save(); c.translate(870, 780); c.scale(cu, cu); ell(0, 0, 105, 105, '#FFFBF1', 8); const ang = -Math.PI / 2 + pr(t, wat, nerve) * 5; path([[0, 0], [Math.cos(ang) * 74, Math.sin(ang) * 74]], 10, X.PAL.coral); path([[0, 0], [38, 16]], 12, INK); c.restore(); X.label('LONG SOAK', 870, 930, 'cream', { size: 34, align: 'center' }) }
  else {
    // nerve command box -> blue nerve -> two blood vessels
    const sq = sm(pr(t, shrink - .2, shrink + .6));
    rr(120, 640, 840, 760, 60, '#F2C7A5', 9);
    const bu = pop(t, nerve); c.save(); c.translate(300, 800); c.scale(bu, bu); rr(-140, -105, 280, 210, 44, '#334FB4', 9); X.faceOn(0, -8, 1.7, t < shrink ? 'proud' : 'angry', t, { ink: '#F6EFDF' }); c.restore();
    const np = [[300, 910], [300, 1050], [370, 1130], [520, 1150], [540, 1250], [540, 1380]]; path(np, 24, INK); path(np, 14, '#8FA3F0');
    for (let i = 0; i < 3; i++) { const f = (pr(t, nerve + .3, 99) * 40 + i / 3) % 1, k = f * (np.length - 1), j = Math.min(np.length - 2, Math.floor(k)), u = k - j; ell(lerp(np[j][0], np[j + 1][0], u), lerp(np[j][1], np[j + 1][1], u), 20, 20, '#F5B63A', 5) }
    vessel(690, 1370, 700, lerp(82, 28, sq), t); vessel(850, 1370, 700, lerp(82, 28, sq), t);
    X.leader(300, 1000, 160, 1190, 'NERVE', 'cream', { u: pr(t, nerve + .4, nerve + 1.1), size: 36 });
    X.leader(695, 1070, 640, 975, 'BLOOD VESSEL', 'cream', { u: pr(t, nerve + 1.2, nerve + 1.9), size: 25, side: 'left' });
    if (t >= 15.77) { const u = pop(t, 15.77, .35); c.save(); c.translate(330, 1470); c.scale(u * .95, u * .95); rr(-200, -62, 400, 124, 56, '#FFFBF1', 8); path([[100, -60], [190, -125], [150, -60]], 7, INK, '#FFFBF1'); X.label(t < shrink ? 'VESSELS...' : 'SHRINK!', 0, 4, 'cream', { size: t < shrink ? 52 : 70, align: 'center', font: 'Anton', weight: 400, color: X.PAL.coral }); c.restore() }
  }
  c.restore();
  head(t < nerve ? ['STAY IN *WATER*'] : ['NERVES GIVE', 'THE *ORDER*'], t, t < nerve ? a + .1 : nerve, 'cream', 116, 370);
  header(t, 'cream', 'PART #1', 'NEWCASTLE UNIV. 2013');
}
// ---------- 4 the fold: cross-section ----------
function s4(t) {
  const a = T[3] - .12, pad = 18.76, skin = 20.17, fold = 22.13;
  X.board(W, H, 'cream', t); X.tint(W, H, 'rose', .24);
  const s1u = sm(pr(t, a + .3, a + 1.1)), s2u = sm(pr(t, pad, pad + 1.1)), s3u = sm(pr(t, skin + .4, fold + .7));
  c.save(); const zoom = t < skin ? lerp(1, 1.06, pr(t, a, skin)) : lerp(1.12, 1.18, pr(t, skin, T[4])); cam(540, t < skin ? 960 : 930, zoom);
  const cx = 540, cy = 880, R = 300; const ring = (r, amp, fill, lw) => { const pts = []; for (let an = 0; an <= 6.30; an += .02) { const k = r + amp * Math.sin(an * 17) + amp * .35 * Math.sin(an * 7 + 1); pts.push([cx + Math.cos(an) * k * 1.06, cy + Math.sin(an) * k * .94]) } path(pts, lw, INK, fill) };
  ring(R - 14 * s2u, 26 * s3u, SKIN, 11);
  ell(cx, cy, 235 - 62 * s2u, 205 - 62 * s2u, '#F7D9B8', 7);
  [[-92, 10], [92, 10], [0, 92]].forEach(([dx, dy], i) => { const r = 48 - 28 * s1u; ell(cx + dx * (1 - .25 * s2u), cy + dy * (1 - .25 * s2u), r, r, '#E8553D', 7); ell(cx + dx * (1 - .25 * s2u), cy + dy * (1 - .25 * s2u), r * .45, r * .45, '#FFB4A6') });
  X.faceOn(cx, cy - 62 + 20 * s2u, 1.5 - .3 * s2u, t < pad ? 'shock' : t < skin ? 'sad' : t < fold ? 'shock' : 'sad', t);
  if (s2u > .05 && t < skin + .3) [0, 1, 2, 3].forEach(i => { const an = i * Math.PI / 2 + Math.PI / 4, r0 = 330, r1 = 250; const x0 = cx + Math.cos(an) * r0, y0 = cy + Math.sin(an) * r0, x1 = cx + Math.cos(an) * r1, y1 = cy + Math.sin(an) * r1; path([[x0, y0], [x1, y1]], 14, '#334FB4'); path([[x1 + Math.cos(an - .6) * 34, y1 + Math.sin(an - .6) * 34], [x1, y1], [x1 + Math.cos(an + .6) * 34, y1 + Math.sin(an + .6) * 34]], 14, '#334FB4') });
  c.restore();
  const steps = [['1  VESSELS THINNER', a + .35], ['2  PADDING SHRINKS', pad + .1], ['3  SKIN FOLDS', skin + .5]];
  steps.forEach(([s, at], i) => { const u = pr(t, at, at + .4); if (u > 0) { const cur = i === steps.filter(q => t >= q[1]).length - 1; X.label(s, 540 - (1 - X.outCubic(u)) * 120, 1305 + i * 80, 'cream', { size: cur ? 54 : 44, align: 'center', color: cur ? X.PAL.blue : 'rgba(27,30,46,.45)', a: u }) } });
  head(['INSIDE THE', '*FINGERTIP*'], t, a + .08, 'cream', 112, 370);
  header(t, 'cream', 'SLICE VIEW (CARTOON)', 'SCIENCE NEWS 2013');
}
// ---------- 5 proof: nerve cut ----------
function s5(t) {
  const a = T[4] - .12, doc = 25.95, cutn = 27.1, wat = 28.66, no = 29.76;
  X.board(W, H, 'dark', t);
  c.save(); if (t < doc) cam(540, 960, lerp(1, 1.06, pr(t, a, doc))); else if (t < no) cam(540, 980, lerp(1, 1.04, pr(t, doc, no))); else cam(540, 990, lerp(1.03, 1.07, pr(t, no, T[5])));
  if (t < doc) { const u = pop(t, 24.3, .5); c.save(); c.translate(540, 780); c.scale(u, u); X.poster('1930s', 0, 0, { u: 1, size: 330 }); c.restore(); const m = pop(t, a + .15); c.save(); c.translate(500, 1220); c.scale(m * 1.6, m * 1.6); ell(0, 0, 95, 95, null, 20, '#F6EFDF'); path([[68, 68], [150, 150]], 30, '#F6EFDF'); X.faceOn(0, 0, 1.1, 'shock', t, { ink: '#F6EFDF' }); c.restore() }
  else {
    const wy = lerp(1680, 1080, sm(pr(t, wat - .1, wat + .8))), wr = sm(pr(t, wat + .5, no + .2));
    [[295, 0], [785, 1]].forEach(([x, cutF], i) => { const u = pop(t, doc + i * .18); c.save(); c.translate(x, 1330); c.scale(u, u); finger(0, 0, 300, 580, { t: t + i, wr: cutF ? 0 : wr, mood: cutF ? (t >= no ? 'shock' : 'neutral') : (t >= no ? 'smug' : 'happy'), look: [cutF ? -.7 : .7, 0] }); c.restore();
      path([[x, 1332], [x, 1410]], 20, INK); path([[x, 1332], [x, 1410]], 12, '#8FA3F0');
      if (!cutF || t < cutn) path([[x, 1410], [x, 1520]], 12, '#8FA3F0'); else { const g = pop(t, cutn); path([[x, 1410], [x - 14, 1430], [x + 12, 1442]], 12, '#8FA3F0'); path([[x - 12, 1442 + 40 * g], [x + 14, 1456 + 40 * g], [x, 1478 + 40 * g], [x, 1535]], 12, '#8FA3F0'); X.label('X', x + 76, 1470, 'dark', { size: 90, align: 'center', font: 'Anton', weight: 400, color: X.PAL.coral, a: clamp(g) }) } });
    water(t, wy, .45);
    X.label('NERVE OK', 295, 705, 'dark', { size: 46, align: 'center', color: '#5FD3A4', a: pr(t, doc + .2, doc + .5) });
    X.label('NERVE CUT', 785, 705, 'dark', { size: 46, align: 'center', color: '#FF7C66', a: pr(t, cutn, cutn + .35) });
    if (t >= no) { X.label('WRINKLED', 295, 645, 'dark', { size: 62, align: 'center', font: 'Anton', weight: 400, color: '#5FD3A4' }); X.label('SMOOTH!', 785, 645, 'dark', { size: 62, align: 'center', font: 'Anton', weight: 400, color: '#FF7C66', a: pr(t, no, no + .2) }) }
  }
  c.restore();
  head(t < doc ? ['THE *PROOF*'] : t < no ? ['DOCTORS *SAW*'] : ['NO NERVE,', 'NO *WRINKLE*'], t, t < doc ? a + .08 : t < no ? doc : no, 'dark', 114, 370);
  header(t, 'dark', 'PART #2', 'SCIENCE NEWS · SINCE 1930s');
}
// ---------- 6 why old ----------
function s6(t) {
  const a = T[5] - .12, old = 32.32, why = 33.55;
  c.save(); if (t < old) cam(540, 1010, lerp(1, 1.06, pr(t, a, old))); else if (t < why) cam(540, 1060, lerp(1.28, 1.34, pr(t, old, why))); else cam(540, 1000, lerp(1.1, 1.04, pr(t, why, T[6])));
  bathBG(t, '#D8CFF2');
  talkFinger(540, 1560, 430, 770, t, { mood: 'sad', wr: 1, tear: t >= why, glasses: t >= old, tilt: t >= old ? -.05 : .03, look: [0, t >= why ? .7 : -.6], arms: t < old ? [[-130, -40, -120, -170], [100, 40, 130, 110]] : t < why ? [[-90, 30, -60, 60], [120, -10, 150, 60]] : [[-100, -50, -40, -120 + Math.sin(t * 6) * 8], [100, -50, 40, -120]] });
  if (t >= old) { path([[860, 1220], [860, 1560]], 22, INK); path([[860, 1220], [860, 1560]], 12, '#8A5A32'); c.beginPath(); c.arc(822, 1220, 38, Math.PI, 2 * Math.PI); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 12; c.strokeStyle = '#8A5A32'; c.stroke() }
  water(t, 1520, .75); duck(150, 1525, .85, t); c.restore();
  outlinedHead(t < why ? ['WHY MAKE ME', 'LOOK *OLD?*'] : ['WHAT DID', '*I DO?*'], t, t < why ? a + .1 : why, 400, 124);
  header(t, 'dark', 'THE COMPLAINT', 'SCIENCE NEWS 2013');
}
// ---------- 7 marbles ----------
function marble(x, y, i) { ell(x, y, 30, 30, ['#4AA8E0', '#2FA37A', '#B58CE0', '#E8607A', '#F5B63A'][i % 5], 6); ell(x - 9, y - 10, 8, 8, 'rgba(255,255,255,.8)') }
function bowl(x, y, wat) { c.beginPath(); c.moveTo(x - 135, y); c.quadraticCurveTo(x - 120, y + 130, x, y + 135); c.quadraticCurveTo(x + 120, y + 130, x + 135, y); c.closePath(); c.fillStyle = wat ? '#8CCBEA' : '#F6EFDF'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); ell(x, y, 135, 22, wat ? '#B9E2F6' : '#E6DCC4', 7) }
function s7(t) {
  const a = T[6] - .12, exp = 35.97, race = 36.91, num = 38.67;
  X.board(W, H, 'cream', t); X.tint(W, H, 'mint', .28);
  c.save(); cam(540, 960, t < race ? lerp(1, 1.06, pr(t, a, race)) : t < num ? lerp(1.02, 1.07, pr(t, race, num)) : lerp(1, 1.05, pr(t, num, T[7])));
  if (t < race) { const u = pop(t, a + .08); c.save(); c.translate(540, 1360); c.scale(u, u); finger(0, 0, 380, 700, { t, mood: t < exp ? 'shock' : 'happy', wr: 1, arms: [[-130, -60, -120, -220 + Math.sin(t * 9) * 12], [130, -60, 120, -220 - Math.sin(t * 9) * 12]] }); c.restore(); if (t >= exp) { bowl(180, 1260, true); for (let i = 0; i < 5; i++) marble(110 + i * 36, 1270 + (i % 2) * 20, i) } }
  else if (t < num) {
    [['SMOOTH', 880, 0, .62], ['WRINKLED', 1280, 1, 1]].forEach(([nm, y, wr, spd], k) => {
      X.label(nm + ' FINGERS', 70, y - 180, 'cream', { size: 40, color: k ? X.PAL.blue : 'rgba(27,30,46,.6)' });
      bowl(200, y, true); bowl(880, y, false);
      const prog = pr(t, race + .1, num - .1) * 3 * spd; const n = Math.floor(prog), f = prog - n;
      for (let i = 0; i < 4 - Math.min(4, n + 1); i++) marble(150 + i * 40, y + 6, i);
      for (let i = 0; i < n; i++) marble(830 + i * 44, y + 6, i + 1);
      const mx = lerp(200, 880, sm(f)), my = y - 40 - Math.sin(f * Math.PI) * 90;
      finger(mx, my + 150, 110, 180, { t: t + k, wr, mood: wr ? 'proud' : 'sad' }); marble(mx + (wr ? 0 : Math.sin(t * 20) * 5), my - 56, n);
    })
  } else {
    X.bigNumber(12, 540, 790, 'cream', { u: pr(t, num, num + .9), size: 400, suffix: '%' });
    X.banner('FASTER', 540, 1060, { u: pr(t, num + .35, num + .8), kind: 'green', size: 120 });
    X.label('MOVING WET MARBLES', 540, 1200, 'cream', { size: 48, align: 'center', a: pr(t, num + .5, num + .8) });
    X.label('ONE SMALL TEST: 20 PEOPLE', 540, 1275, 'cream', { size: 34, align: 'center', color: 'rgba(27,30,46,.6)', a: pr(t, num + .6, num + .9) });
    for (let i = 0; i < 5; i++) marble(260 + i * 140, 1385 + Math.sin(t * 3 + i) * 10, i);
  }
  c.restore();
  head(t < race ? ['THE *WOW* PART'] : ['WET MARBLE', '*TEST*'], t, t < race ? a + .08 : race, 'cream', 108, 370);
  header(t, 'cream', 'PART #3', 'KAREKLAS ET AL. · BIOL. LETT. 2013');
}
// ---------- 8 tyre treads ----------
function s8(t) {
  const a = T[7] - .12, tyre = 41.94, wo = 43.11, grip = 44.39, deb = 45.5;
  X.board(W, H, 'dark', t);
  c.save(); cam(540, 960, t < tyre ? lerp(1, 1.06, pr(t, a, tyre)) : t < deb ? lerp(1.02, 1.09, pr(t, tyre, deb)) : lerp(1, 1.05, pr(t, deb, T[8])));
  if (t < tyre) { const u = pop(t, a - .25); c.save(); c.translate(540, 1370); c.scale(u, u); finger(0, 0, 380, 700, { t, mood: 'neutral', wr: 1, look: [0, -.7] }); c.restore(); const q = pop(t, a + .6); c.save(); c.translate(860, 690); c.scale(q, q); X.label('?', 0, 0, 'dark', { size: 220, align: 'center', font: 'Anton', weight: 400, color: '#8FA3F0' }); c.restore() }
  else if (t < deb) {
    const u = pop(t, tyre);
    c.save(); c.translate(280, 960); c.scale(u, u); ell(0, 0, 215, 330, '#3A404E', 9, '#F6EFDF'); c.save(); c.beginPath(); c.ellipse(0, 0, 205, 320, 0, 0, 7); c.clip(); for (let i = -6; i < 8; i++) { const y = i * 90 + (t * 70) % 90; path([[-220, y - 55], [0, y + 15], [220, y - 55]], 26, '#10131F') } c.restore(); c.restore();
    c.save(); c.translate(790, 1290); c.scale(u, u); finger(0, 0, 350, 660, { t, mood: t < grip ? 'happy' : 'proud', wr: 1 }); c.restore();
    X.label('TYRE', 280, 580, 'dark', { size: 46, align: 'center' }); X.label('FINGER', 790, 580, 'dark', { size: 46, align: 'center' });
    if (t >= wo) for (const [bx, by] of [[280, 1180], [790, 1000]]) for (let i = 0; i < 8; i++) { const f = (t * 1.1 + i / 8) % 1, s = i % 2 ? 1 : -1; const x = bx + s * (150 + f * 120), y = by - 80 + (i % 4) * 62 + f * f * 130; c.save(); c.globalAlpha = 1 - f; ell(x, y, 13, 19, '#6EC3F0', 4, '#F6EFDF', s * -.7); c.restore() }
    if (t >= wo) X.banner(t < grip ? 'WATER: OUT' : 'GRIP: FIRM', 540, 1415, { u: pr(t, t < grip ? wo : grip, (t < grip ? wo : grip) + .4), kind: t < grip ? 'blue' : 'green', size: 100 });
  } else {
    const u = pr(t, deb, deb + .5);
    path([[540, 700], [540, 1180]], 20, '#F6EFDF'); path([[390, 1190], [690, 1190]], 24, '#F6EFDF');
    const tl = Math.sin(t * 2.6) * .13; c.save(); c.translate(540, 730); c.rotate(tl); path([[-330, 0], [330, 0]], 18, '#F6EFDF'); [[-330, 'YES', '#5FD3A4'], [330, 'NOT SO FAST', '#FF7C66']].forEach(([x, tx, col]) => { c.save(); c.translate(x, 0); c.rotate(-tl); path([[0, 0], [-100, 190]], 6, '#F6EFDF'); path([[0, 0], [100, 190]], 6, '#F6EFDF'); rr(-130, 190, 260, 40, 20, col); X.label(tx, 0, 290, 'dark', { size: 40, align: 'center', color: col }); c.restore() }); c.restore(); ell(540, 730, 26, 26, '#F5B63A', 6);
    X.label('A 2014 STUDY FOUND NO GRIP BOOST', 540, 1330, 'dark', { size: 38, align: 'center', a: u });
  }
  c.restore();
  head(t < tyre ? ['BUT *WHY?*'] : t < deb ? ['LIKE *TYRE*', 'TREADS'] : ['STILL', '*DEBATED*'], t, t < tyre ? a - .25 : t < deb ? tyre : deb, 'dark', 116, 370);
  header(t, 'dark', 'THE LEADING IDEA', 'NEWCASTLE 2013 · PLOS ONE 2014');
}
// ---------- 9 payoff ----------
function s9(t) {
  const a = T[8] - .14, gl = 49.55;
  c.save(); if (t < gl) cam(540, 1060, lerp(1.2, 1.27, pr(t, a, gl))); else cam(540, 990, lerp(1.0, 1.08, pr(t, gl, DUR)));
  bathBG(t, '#FFE1B0');
  const g = pr(t, gl - .05, gl + .35);
  talkFinger(540, 1600, 430, 780, t, { mood: t < gl ? 'shock' : 'proud', wr: 1, look: [0, 0], arms: t < gl ? [[-110, -30, -120, -150], [110, -30, 120, -150]] : [[-150, -20, -130, -230], [150, -20, 130, -230]] });
  if (g > 0) for (const s of [-1, 1]) { c.save(); c.translate(540 + s * 328, 1167); c.rotate(s * .25); const z = X.outBack(g); c.scale(z, z); rr(-52, -50, 104, 120, 40, '#334FB4', 8); for (let i = -1; i <= 1; i++) rr(i * 33 - 15, -98, 30, 74, 15, '#334FB4', 7); rr(-56, 56, 112, 38, 12, '#F6EFDF', 7); for (let i = 0; i < 3; i++) path([[-34, -22 + i * 25], [0, -8 + i * 25], [34, -22 + i * 25]], 7, '#F6EFDF'); c.restore() }
  water(t, 1530, .75); duck(150, 1535, .85, t, 'shock'); c.restore();
  if (t < gl) outlinedHead(['NOT GETTING', '*OLD...*'], t, a + .08, 400, 126); else outlinedHead(['*GRIP MODE*', 'ON'], t, gl, 400, 150);
  X.stamp('GENIUS!', 800, 700, { u: pr(t, gl + .75, gl + 1.35), color: 'mint', size: 82, rot: 9 });
  header(t, 'dark', 'THE VERDICT', 'NEWCASTLE UNIV. 2013');
}
// ---------- captions (hand-synced to the measured phrases) ----------
const G = [[.02, .95, "Here's the"], [.95, 2.45, 'hard truth:'], [2.45, 3.25, "water doesn't"], [3.25, 4.43, 'wrinkle your fingers!'], [4.45, 5.4, 'Your own body'], [5.4, 6.5, 'does it!'],
[6.97, 7.39, 'What?!'], [7.39, 8.53, "So I didn't just"], [8.53, 9.2, 'swell up?'], [9.2, 9.95, 'Wrong all'], [9.95, 10.72, 'these years?'],
[10.76, 11.74, 'Not at all!'], [11.74, 12.6, 'Part one:'], [12.6, 13.97, 'soak long enough,'], [13.97, 14.9, 'and your nerves'], [14.9, 15.77, 'give an order:'], [15.77, 16.71, 'Blood vessels...'], [16.71, 17.5, 'SHRINK!'],
[17.57, 18.76, 'Vessels get thin!'], [18.76, 19.55, 'The padding inside'], [19.55, 20.17, 'shrinks...'], [20.17, 21.33, 'and the skin'], [21.33, 22.13, 'on top?'], [22.13, 22.75, 'Poor thing folds'], [22.75, 23.55, 'into wrinkles.'],
[23.62, 24.3, "Here's proof:"], [24.3, 25.95, 'the 1930s!'], [25.95, 27.1, 'Doctors saw:'], [27.1, 27.65, 'a finger with'], [27.65, 28.66, 'a cut nerve?'], [28.66, 29.76, 'In water, it...'], [29.76, 30.8, 'did NOT wrinkle!'],
[30.84, 31.65, 'Then why does'], [31.65, 32.32, 'my body'], [32.32, 33.55, 'make me look old?!'], [33.55, 34.75, 'What did I do?'],
[34.92, 35.97, 'Check this out!'], [35.97, 36.91, 'In one experiment,'], [36.91, 37.8, 'wrinkled fingers'], [37.8, 38.67, 'moved wet marbles'], [38.67, 40.15, '12% faster!'],
[40.21, 40.95, 'Scientists'], [40.95, 41.94, 'think:'], [41.94, 43.11, 'like tyre treads!'], [43.11, 44.39, 'Water? Out!'], [44.39, 45.5, 'Grip? Firm!'], [45.5, 46.37, "But it's still"], [46.37, 47.45, 'being debated.'],
[47.65, 48.4, "So I'm not"], [48.4, 49.0, 'getting old...'], [49.0, 49.55, "I'm wearing"], [49.55, DUR, 'GRIP GLOVES!']].map(g => ({ s: g[0], e: g[1], txt: g[2] }));
const KEY = { test: (w) => /^(truth|body|swell|nerves|shrink|thin!|wrinkles|1930s|cut|old|12%|marbles|tyre|out!|firm|debated|grip|gloves)/i.test(w) || /^NOT/.test(w) };
const SCENES = [s1, s2, s3, s4, s5, s6, s7, s8, s9];
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  let i = 0; for (let k = 1; k < 9; k++) if (t >= T[k] - (k === 8 ? .14 : .12)) i = k;
  c.save(); SCENES[i](t); c.restore();
  const line = L[i]; X.caption(G, t, KEY, W, 1610, line.sp === 'f' ? 'k' : 'n');
  c.restore();
}
export const cues = [];
