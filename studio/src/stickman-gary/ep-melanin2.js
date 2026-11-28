// 2026-11-29 Melanin reel v2 in COMIC ART with the owner's Kalu & Battery character sheet (refs/characters/sprites).
// English captions/text only, no closing lesson card, ~30 s.
import { bind as bindT, captions, groupWords } from '../toon/toon.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const LN = META.lines; // [spk,start,end]
const W = 1080, H = 1920;
let c, groups = [], WD = [];
const loadImg = (n) => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = `/refs/characters/sprites/${n}.png` });
const IM = {};
for (const n of ['kalu_front', 'kalu_head', 'kalu_laugh', 'kalu_shock', 'bat_front', 'bat_head', 'bat_laugh', 'bat_shock', 'bat_front_burn', 'bat_head_burn', 'bat_laugh_burn', 'bat_shock_burn']) IM[n] = await loadImg(n);
export function init(cx, w) { c = cx; bindT(c); WD = w; groups = groupWords(w) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const P = { paper: '#f4e8c8', ink: '#15110f', yellow: '#ffd23a', red: '#d92b3a', orange: '#ff8a2b', pink: '#e8336f', teal: '#3aa6a0', white: '#fffaf0', cyan: '#4fd6ee', brown: '#6b3a1c', blue: '#2f56c8' };
const LW = 10;
const stroke = (w = LW) => { c.lineWidth = w; c.strokeStyle = P.ink; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke() };
const ell = (cx, cy, rx, ry, fill, lw = LW) => { c.beginPath(); c.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const rr = (x, y, w, h, r, fill, lw = LW) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const poly = (pts, fill, lw = LW) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill() } if (lw) stroke(lw) };
const ln = (x1, y1, x2, y2, w = LW, col = P.ink) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke() };
function dots(col, x0, y0, x1, y1, step, maxR, dir = [.6, .8]) {
  c.fillStyle = col; const d0 = x0 * dir[0] + y0 * dir[1], d1 = x1 * dir[0] + y1 * dir[1];
  for (let y = y0, r = 0; y < y1 + step; y += step * .87, r++) for (let x = x0 + (r % 2 ? step / 2 : 0); x < x1 + step; x += step) {
    const k = clamp((x * dir[0] + y * dir[1] - d0) / (d1 - d0)); if (k < .05) continue; c.beginPath(); c.arc(x, y, maxR * k, 0, 7); c.fill() }
}
function rays(cx, cy, n, c1, c2, rot = 0) {
  for (let i = 0; i < n; i++) { const a0 = rot + i / n * Math.PI * 2, a1 = rot + (i + .5) / n * Math.PI * 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 2400 * Math.cos(a0), cy + 2400 * Math.sin(a0)); c.lineTo(cx + 2400 * Math.cos(a1), cy + 2400 * Math.sin(a1)); c.closePath(); c.fillStyle = i % 2 ? c1 : c2; c.fill() }
}
function burst(cx, cy, r1, r2, n, fill, rot = 0) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * Math.PI * 2, r = i % 2 ? r1 : r2; c.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) } c.closePath(); c.fillStyle = fill; c.fill(); stroke(LW) }
function sound(s, x, y, size, rot, t0, t, hold = 1.1, fill = P.yellow, col = P.red) {
  const u = t - t0; if (u < 0 || u > hold) return; const z = back(clamp(u / .14)) * (1 + .03 * Math.sin(u * 40));
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(z, z); burst(0, 0, size * .55 * Math.max(1, s.length / 4.2), size * .9 * Math.max(1, s.length / 4.2), 11, fill, 0);
  c.font = `900 ${size}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = P.ink; c.strokeText(s, 0, 0); c.fillStyle = col; c.fillText(s, 0, 0); c.restore();
}
function txtI(s, x, y, size, col = P.white, ink = P.ink, align = 'center') { c.save(); c.font = `900 ${size}px Inter`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = ink; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore() }
const wordT = (w, d = 0) => { const q = WD.find(x => x.w.replace(/[^\w]/g, '').toLowerCase() === w.toLowerCase()); return q ? q.s : d };

// ---- characters (sprite puppets from the owner's sheet) ----
const BODY = { k: { f: 'kalu_front', shirt: 371, head: { n: 'kalu_head', l: 'kalu_laugh', s: 'kalu_shock' }, hs: { kalu_head: 488, kalu_laugh: 492, kalu_shock: 501 } },
  b: { f: 'bat_front', shirt: 341, head: { n: 'bat_head', l: 'bat_laugh', s: 'bat_shock' }, hs: { bat_head: 443, bat_laugh: 449, bat_shock: 464 } } };
const FOOT = 1690, SC = .84;
function actor(who, cx, face, burn, o = {}) {
  const B = BODY[who], sfx = burn ? '_burn' : '';
  const bodyN = B.f + (who === 'b' && burn ? '_burn' : ''), hn = B.head[face] + (who === 'b' && burn ? '_burn' : '');
  const body = IM[bodyN], head = IM[hn], hsr = B.hs[B.head[face]], ratio = B.shirt / hsr;
  const bob = o.bob || 0, sq = 1 + bob * .035, tilt = o.tilt || 0;
  c.save(); c.translate(cx, FOOT); c.scale(SC * (1 / sq) * (o.flip ? -1 : 1), SC * sq); c.translate(0, -bob * 14);
  const bw = body.width, bh = body.height; c.translate(-bw / 2, -bh);
  c.drawImage(body, 0, 0);
  const hw = head.width * ratio, hh = head.height * ratio;
  c.save(); c.translate(bw / 2, B.shirt); c.rotate(tilt); c.translate(-bw / 2, -B.shirt);
  c.drawImage(head, (bw - hw) / 2, 0, hw, hh); c.restore(); c.restore();
  return { x: cx, top: FOOT - bh * SC };
}

// ---- backgrounds ----
function bg(t) {
  const hot = pr(t, LN[2][2] - .2, LN[3][1]);
  const base = c.createLinearGradient(0, 0, 0, H); base.addColorStop(0, hot > 0 ? '#ffb43a' : '#ffe27a'); base.addColorStop(1, hot > 0 ? '#ff7a2b' : '#ffcf4a'); c.fillStyle = base; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .55; rays(W / 2, 520, 22, hot > 0 ? '#ff9a3a' : '#ffd23a', hot > 0 ? '#ffc04a' : '#fff0a0', t * .12); c.restore();
  dots('rgba(180,80,20,.28)', 0, 0, W, H, 34, 11, [-.3, 1]);
  // ground strip
  c.fillStyle = '#d9b36b'; c.fillRect(0, FOOT - 6, W, H - FOOT + 6); c.beginPath(); c.rect(0, FOOT - 6, W, 14); c.fillStyle = P.ink; c.fill();
  c.save(); c.beginPath(); c.rect(0, FOOT + 8, W, H - FOOT); c.clip(); dots('rgba(120,70,20,.35)', 0, FOOT, W, H, 26, 8, [0, 1]); c.restore();
}
function sun(t) { const x = 900, y = 250 + Math.sin(t * 1.5) * 6; c.save(); c.translate(x, y); c.rotate(t * .5); burst(0, 0, 118, 165, 14, P.yellow, 0); c.restore(); ell(x, y, 100, 100, '#ffe25a', LW); // face
  ell(x - 30, y - 12, 8, 12, P.ink, 0); ell(x + 30, y - 12, 8, 12, P.ink, 0); c.beginPath(); c.arc(x, y + 8, 34, .15 * Math.PI, .85 * Math.PI); c.lineWidth = 8; c.strokeStyle = P.ink; c.lineCap = 'round'; c.stroke(); }

// ---- knowledge comic panel (line 5) ----
function panelK(t) {
  const s0 = LN[5][1] - .15, e0 = LN[5][2] + .2; if (t < s0 || t > e0) return;
  const u = back((t - s0) / .3), out = 1 - pr(t, e0 - .25, e0), z = u * out; if (z <= .01) return;
  const x0 = 60, y0 = 70, w = 960, h = 760, ts = t - s0;
  c.save(); c.translate(W / 2, y0 + h / 2); c.scale(z, z); c.translate(-W / 2, -(y0 + h / 2));
  rr(x0, y0, w, h, 26, P.white, LW + 2); c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, 26); c.clip(); dots('rgba(80,150,200,.22)', x0, y0, x0 + w, y0 + h, 30, 9, [.2, 1]);
  rr(x0, y0, w, 110, 0, P.teal, LW); c.restore();
  txtI('MELANIN = SUN SHIELD', W / 2, y0 + 56, 66, P.white);
  const cols = [{ cx: 300, name: 'LIGHT SKIN', n: 2, tag: 'UV GETS IN!', tagC: P.red }, { cx: 780, name: 'DARK SKIN', n: 9, tag: 'UV BLOCKED!', tagC: '#1f9a54' }];
  cols.forEach((C, ci) => {
    txtI(C.name, C.cx, y0 + 160, 50, P.white);
    // skin block
    const sy = y0 + 340, sh = 230, sx = C.cx - 190, sw = 380;
    c.save(); c.beginPath(); c.roundRect(sx, sy, sw, sh, 14); c.clip(); c.fillStyle = ci ? '#a8683a' : '#f0c391'; c.fillRect(sx, sy, sw, sh); c.fillStyle = ci ? '#7a4a28' : '#d9a06a'; c.fillRect(sx, sy + 150, sw, 110); c.restore(); rr(sx, sy, sw, sh, 14, null, LW);
    // melanin dots
    const show = clamp((ts - .5) / .8); for (let i = 0; i < C.n; i++) { const mx = sx + 30 + (i % 5) * 76 + (ci ? ((i * 37) % 20) : 40 * (i % 2)), my = sy + 36 + Math.floor(i / 5) * 52 + (ci ? 0 : 60); if (i / C.n < show) ell(mx, my, 15, 12, '#3a1f10', 4) }
    // sun rays coming down
    const rs = clamp((ts - 1.2) / .6); for (let i = 0; i < 4; i++) { const rx = sx + 55 + i * 90, ph = (ts * 1.1 + i * .25) % 1, ry = y0 + 210 + ph * (sy - y0 - 150) * rs;
      if (rs > 0) { const stopY = ci ? sy + 18 : sy + 175; const yy = Math.min(y0 + 210 + ph * (stopY - y0 - 210), stopY); c.fillStyle = P.yellow; poly([[rx - 14, yy - 34], [rx + 14, yy - 34], [rx, yy + 4]], P.yellow, 5); ln(rx, y0 + 215, rx, yy - 34, 6, '#ffb800') } }
    const tg = clamp((ts - 2.6) / .25); if (tg > 0) { c.save(); c.translate(C.cx, sy + sh + 50); c.scale(back(tg), back(tg)); rr(-165, -34, 330, 68, 14, P.white, 7); txtI(C.tag, 0, 2, 38, C.tagC, P.ink); c.restore() }
  });
  const f = clamp((ts - 4.3) / .3); if (f > 0) { c.save(); c.translate(W / 2, y0 + h - 42); c.scale(back(f), back(f)); txtI('NATURAL SUNSCREEN', 0, 0, 46, P.yellow); c.restore() }
  c.restore();
}

function crown(x, y, s, t0, t) { const u = pr(t, t0, t0 + .25); if (u <= 0) return; c.save(); c.translate(x, y - (1 - back(u)) * -40); c.scale(s * back(u), s * back(u)); poly([[-70, 40], [-90, -40], [-35, 0], [0, -60], [35, 0], [90, -40], [70, 40]], P.yellow, 9); ell(0, -62, 12, 12, P.red, 5); ell(-90, -44, 11, 11, P.red, 5); ell(90, -44, 11, 11, P.red, 5); c.restore() }
function steam(x, y, t, a) { c.save(); c.globalAlpha = .6 * a; c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const px = x - 90 + i * 60, ph = (t * .9 + i * .27) % 1; c.beginPath(); c.moveTo(px, y - ph * 120); c.bezierCurveTo(px + 20, y - 40 - ph * 120, px - 20, y - 80 - ph * 120, px, y - 120 - ph * 120); c.stroke() } c.restore() }
function sweat(x, y, t, a) { c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i * .33) % 1, sx = x + (i - 1) * 70, sy = y + ph * 70; c.beginPath(); c.moveTo(sx, sy - 20); c.quadraticCurveTo(sx + 14, sy + 4, sx, sy + 14); c.quadraticCurveTo(sx - 14, sy + 4, sx, sy - 20); c.fillStyle = P.cyan; c.fill(); stroke(5) } c.restore() }

const lineAt = (t) => { for (let i = 0; i < LN.length; i++) if (t >= LN[i][1] - .05 && t < LN[i][2] + .12) return i; return -1 };
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const li = lineAt(t), burn = t >= LN[3][1] - .05;
  const kick = li >= 0 ? Math.exp(-(t - LN[li][1]) * 7) : 0, z = 1 + .035 * kick;
  c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
  bg(t); if (!(t >= LN[5][1] - .3 && t < LN[5][2] + .3)) sun(t);
  const sp = li >= 0 ? LN[li][0] : '', lt = li >= 0 ? t - LN[li][1] : 0, ll = li >= 0 ? LN[li][2] - LN[li][1] : 1, tail = li >= 0 ? LN[li][2] - t : 9;
  // expressions per line
  let kf = 'n', bf = 'n';
  if (li === 0) { if (tail < .9) bf = 'l' } else if (li === 1) { if (tail < 1.0) kf = 'l' } else if (li === 3) { bf = 's'; kf = 'l' } else if (li === 4) { bf = 's' } else if (li === 6) { kf = tail < 1.0 ? 'l' : 'n'; bf = 's' } else if (li === 7) { bf = 'n' } else if (li === 8) { kf = 'l'; bf = 'l' }
  const eb = env('b', t), ek = env('k', t);
  const bobB = (sp === 'b' ? eb : 0) * 1.2 + (burn && li === 3 ? Math.abs(Math.sin(t * 30)) * .5 : 0), bobK = (sp === 'k' ? ek : 0) * 1.2;
  const BX = 770, KX = 310; const nar = sp === 'n';
  actor('k', KX, kf, false, { bob: bobK, tilt: (sp === 'k' ? Math.sin(t * 7) * .02 : 0) + (kf === 'l' ? Math.sin(t * 22) * .02 : 0) });
  const ba = actor('b', BX, bf, burn, { bob: bobB, tilt: (sp === 'b' ? Math.sin(t * 6) * .025 : 0) + (burn && li === 3 ? Math.sin(t * 28) * .035 : 0) });
  if (burn && t < LN[8][2]) { steam(BX, FOOT - 700, t, clamp(1 - Math.abs(0)) * (li === 3 ? 1 : .55)); sweat(BX + 150, FOOT - 780, t, li === 3 || li === 4 || li === 6 ? 1 : .4) }
  // top captions
  if (t < LN[0][2] - .1) { const u = pr(t, 0, .2) * (1 - pr(t, LN[0][2] - .3, LN[0][2] - .1)); c.save(); c.globalAlpha = u; rr(80, 70, 920, 150, 24, P.white, LW); txtI('WHO BURNS IN THE SUN?', W / 2, 146, 64, P.red); c.restore() }
  { const a = LN[2][1] - .15, b = LN[2][2] + .25, u = pr(t, a, a + .2) * (1 - pr(t, b - .25, b)); if (u > 0) { c.save(); c.globalAlpha = u; c.translate(W / 2, 330); c.rotate(-.04); rr(-380, -95, 760, 190, 10, P.yellow, LW); txtI('2 HOURS LATER...', 0, 4, 88, P.ink, P.yellow); c.restore() } }
  panelK(t);
  // sound words
  sound('HA!', KX + 120, 760, 96, -.12, LN[1][2] - .75, t, .9);
  sound('SIZZLE!', BX - 30, 560, 100, .1, LN[3][1] + .15, t, 1.0, '#ffd9a0', P.red);
  sound('OUCH!', KX + 140, 520, 96, -.1, LN[3][1] + 1.1, t, .9, P.white, P.red);
  sound('BURN!', BX - 140, 560, 100, .08, LN[6][2] - .9, t, .9, P.yellow, P.red);
  crown(KX + 10, FOOT - 880 * SC / .84 + 20, 1.0, wordT('King', 26.5) + .05, t);
  sound('HAHA!', W / 2, 700, 110, -.06, LN[8][2] - .8, t, .85, P.yellow, P.red);
  c.restore();
  captions(groups, t, /(melanin|tomato|burns?|King|sun|dark|cream)/i, 1790);
  // frame
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.lineWidth = 22; c.strokeStyle = P.ink; c.strokeRect(11, 11, W - 22, H - 22); c.restore();
}
export const cues = [];
