// 2026-12-05 Kalu reel "Shaadi ki raat ka ASLI gyaan" (spicy taboo sex-ed lane). Family A flat 2D cartoon (toon engine, kp_animatess / zackvdesi grammar).
// One wedding-room set: Battery (groom) on the flower bed, Kalu standing over him giving brutally honest advice. Face-first acting, whip cuts between speakers, push-ins, punch-in + shake on the final scream.
import { W, H, bind, lerp, clamp, ease, back, fillEll, ell, poly, blob, line, rrect, shadowBlob, OUT, dark, light, captions, groupWords, finish } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
let c, groups = [];
const KEYS = /^(ummeed|kaanp|stunt|biwi|shaadi|poochh|pichhle|film)/i;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w) }
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i < a.length ? (a[Math.max(0, i)] || 0) : 0 };
const nz = (t, k) => Math.sin(t * 17.3 + k) * .5 + Math.sin(t * 9.1 + k * 2) * .5;
const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
const L = META.lines;
const blink = (t, ph) => ((t + ph) % 3.1) < .11;
const inL = (i, t, pad = .15) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const KALU = { skin: '#6B3F22', hair: 'kalu', hairCol: '#14100D', top: 'shirt', topCol: '#1FA79B', pant: '#F2F0E8', shoe: '#8B5A2B', stubble: true, specs: false };
const BATT = { skin: '#C9976A', hair: 'battery', hairCol: '#1E1612', specs: true, top: 'shirt', topCol: '#E8B923', pant: '#FBF5E6', shoe: '#7A4B2A' };
// ---- camera: one shot per line, whip between, slow push inside ----
const KX = 800, BX = 330;
const SHOT = [[1.45, KX, 960], [1.7, BX, 1020], [1.2, 560, 1000], [1.85, BX, 1030], [1.5, KX, 950], [1.75, BX, 1010], [2.1, KX, 820], [2.05, BX, 960]];
function cam(t) {
  const st = SHOT.map((s, i) => (i === 0 ? 0 : L[i][1] - .16));
  let i = 0; while (i < SHOT.length - 1 && t >= st[i + 1]) i++;
  const cur = SHOT[i], prev = SHOT[Math.max(0, i - 1)], u = i === 0 ? 1 : clamp((t - st[i]) / .2), e = sm(u);
  const push = 1 + clamp((t - st[i]) / 3.5) * .07;
  let z = lerp(prev[0], cur[0], e) * (i === 0 ? 1 + t * .012 : push), cx = lerp(prev[1], cur[1], e), cy = lerp(prev[2], cur[2], e);
  const blur = u < 1 ? Math.sin(u * Math.PI) : 0;
  let sx = 0, sy = 0;
  if (t > L[7][1] + .05) { const k = clamp(1 - (t - L[7][1]) / 1.2); sx = Math.sin(t * 90) * 9 * k; sy = Math.cos(t * 70) * 7 * k }
  return { z, cx: cx + sx, cy: cy + sy, blur };
}
// ---- world ----
const FLOOR = 1530;
function room(t) {
  c.fillStyle = '#7A1F3D'; c.fillRect(-1500, -800, 4100, 2400);
  // gold paisley wall pattern
  for (let y = 120; y < 1450; y += 170) for (let x = -200; x < 1300; x += 170) { const o = (Math.round(y / 170) % 2) * 85; fillEll(x + o, y, 22, 34, '#9E3150'); fillEll(x + o, y + 6, 11, 18, '#C9A227') }
  // wainscot band + floor
  c.fillStyle = '#5E1530'; c.fillRect(-1500, 1180, 4100, 350);
  c.fillStyle = '#C9A227'; c.fillRect(-1500, 1176, 4100, 10);
  c.fillStyle = '#B8895A'; c.fillRect(-1500, FLOOR, 4100, 700); c.fillStyle = '#9A6D3F'; c.fillRect(-1500, FLOOR, 4100, 12);
  for (let x = -300; x < 1400; x += 220) { c.strokeStyle = '#9A6D3F'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, FLOOR); c.lineTo(x - 80, 1920); c.stroke() }
  // marigold garlands hanging from the top
  for (let g = 0; g < 7; g++) { const x = 60 + g * 160; line([[x, -100], [x + 8, 40]], 4, '#2B1D16'); for (let k = 0; k < 6; k++) fillEll(x + 4 + Math.sin(t * 1.4 + g) * 3, 50 + k * 34, 17, 17, k % 2 ? '#FF9F1C' : '#FFC83D') }
  // window with curtains (left) and decorative arch (right)
  rrect(70, 330, 200, 330, 100, '#27355F', () => { fillEll(170, 430, 60, 40, '#3D5090'); c.fillStyle = '#FFE08A'; for (const [x, y] of [[120, 400], [210, 380], [160, 470], [220, 520]]) c.fillRect(x, y, 6, 6) }, 7);
  // candles + diya glow on the dresser (right)
  rrect(840, 1090, 190, 90, 8, '#8B5A2B', null, 6);
  for (const x of [875, 935, 995]) { rrect(x - 11, 1030, 22, 62, 4, '#FFF3D6', null, 4); const f = 1 + Math.sin(t * 9 + x) * .12; fillEll(x, 1008, 8 * f, 17 * f, '#FFB703'); fillEll(x, 1012, 4 * f, 9 * f, '#FFF1A8') }
}
function bed(t) {
  // frame
  rrect(60, 1180, 620, 120, 14, '#4B2A14', () => { c.fillStyle = '#35200E'; c.fillRect(70, 1270, 600, 24) }, 7);
  rrect(40, 1020, 62, 420, 14, '#4B2A14', () => { c.fillStyle = '#C9A227'; fillEll(71, 1040, 20, 20, '#C9A227') }, 7);
  // mattress and red-gold sheet
  rrect(80, 1190, 600, 120, 22, '#D64550', () => { c.fillStyle = '#B8333F'; c.fillRect(90, 1270, 580, 36); c.fillStyle = '#C9A227'; c.fillRect(90, 1200, 580, 14); for (let i = 0; i < 9; i++) fillEll(130 + i * 62, 1250, 11, 11, '#E8B923') }, 6);
  // heart pillows
  for (const [x, y, r, col] of [[150, 1170, 1, '#FF5A7A'], [250, 1180, .86, '#FF3D68']]) { c.save(); c.translate(x, y); c.rotate(r === 1 ? -.15 : .12); poly([[0, 40], [-58, -8, -66, -50, -30, -62], [-10, -66, 0, -48, 0, -40], [0, -48, 10, -66, 30, -62], [66, -50, 58, -8, 0, 40]], col, () => { c.fillStyle = light(col, .35); fillEll(-24, -34, 13, 8, light(col, .35)) }, 5); c.restore() }
  // petals on the sheet
  for (let i = 0; i < 12; i++) fillEll(120 + i * 48 + (i % 3) * 8, 1196 + (i % 2) * 12, 9, 5, i % 2 ? '#FF8FB1' : '#FFD1DC', i * .5);
  // rose garland along the front edge
  for (let i = 0; i < 14; i++) fillEll(90 + i * 44, 1300 + Math.sin(i * 1.3) * 5, 14, 14, i % 3 ? '#E63946' : '#FFB703');
}
// ---- characters ----
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' };
const KNEES = { e: [40, 120], h: [150, 230], hand: 'fist' };
function battState(t) {
  const sp = inL(1, t) || inL(3, t) || inL(5, t) || inL(7, t);
  let f = { brow: .6, eye: 1.1, look: [.7, -.1], mouth: 'flat' }, near = KNEES, far = KNEES, lean = 0, nod = 0, tilt = 0, hop = 0;
  if (t < L[1][1]) { f = { brow: .5, eye: 1.05, look: [.8, -.2], mouth: 'flat' }; hop = Math.abs(Math.sin(t * 22)) * 3 }                      // nervous groom, shivering knees
  else if (inL(1, t)) { f = { brow: .9, browUp: 1, eye: 1.2, pupil: .6, look: [.7, 0], mouth: 'talk', open: clamp(env('b', t), .2, .85), wide: .3 }; near = { e: [60, 90], h: [90, 210 + Math.sin(t * 50) * 14], hand: 'open' }; hop = Math.abs(Math.sin(t * 24)) * 5 }
  else if (t < L[3][1]) { f = { brow: .8, browUp: 1, eye: 1.15, pupil: .55, look: [.8, -.4], mouth: 'o', open: .35 }; nod = .15 }                // wide-eyed at the stunt advice
  else if (inL(3, t)) { f = { brow: .5, lid: .1, look: [.7, -.3], mouth: 'talk', open: clamp(env('b', t), .1, .4), wide: .16, blush: 1 }; far = { e: [30, 70], h: [60, 150], hand: 'rest' }; tilt = .1 }
  else if (t < L[5][1]) { f = { brow: .2, eye: 1.0, look: [.8, -.6], mouth: 'smile' }; nod = .3 * Math.max(0, Math.sin(t * 4)) }                  // nodding, relieved
  else if (inL(5, t)) { f = { brow: .35, lid: .35, look: [.8, -.2], mouth: 'talk', open: clamp(env('b', t), .1, .45), wide: .2 }; tilt = -.08; near = { e: [30, 70], h: [-10, 20], hand: 'point' } }  // growing suspicion
  else if (t < L[7][1]) { f = { brow: .95, browUp: 1, eye: 1.35, pupil: .4, look: [.8, -.6], mouth: 'o', open: .5 }; hop = Math.sin(t * 60) * 2 }        // frozen horror
  else { f = { brow: 1, browUp: 1, eye: 1.4, pupil: .4, look: [.8, -.3], mouth: 'talk', open: clamp(env('b', t) * 1.2, .5, 1), wide: .4, tears: 1 }; near = { e: [50, 40], h: [30, -120], hand: 'open' }; far = { e: [50, 40], h: [70, -140], hand: 'open' }; hop = Math.abs(Math.sin(t * 28)) * 10; tilt = Math.sin(t * 30) * .06 }
  if (!f.closed && blink(t, .5) && !(t > L[6][1])) f = { ...f, closed: 'flat' };
  return { face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 0 };
}
function kaluState(t) {
  let f = { brow: -.1, lid: .35, look: [-.8, .1], mouth: 'flat' }, far = REST, near = { e: [10, 140], h: [90, 250], hand: 'rest' }, lean = 0, nod = 0, tilt = 0, hop = 0;
  if (inL(0, t)) { const late = t > L[0][2] - 1.0; f = { brow: late ? -.4 : .1, lid: late ? .1 : .4, look: [-.8, .1], mouth: 'talk', open: clamp(env('k', t), .1, .75), wide: .22 }; near = { e: [60, 100], h: [100, 20], hand: 'point' }; lean = late ? .06 : 0; hop = late ? Math.abs(Math.sin(t * 10)) * 5 : 0 }
  else if (t < L[2][1]) { f = { brow: .1, lid: .45, look: [-.8, .1], mouth: 'smirk' }; nod = .1 }
  else if (inL(2, t)) { f = { brow: .2, lid: .2, look: [-.8, .2], mouth: 'talk', open: clamp(env('k', t), .1, .55), wide: .2 }; far = { e: [80, 60], h: [150, -30 + Math.sin(t * 6) * 10], hand: 'open' }; tilt = -.05; lean = .03 }
  else if (t < L[4][1]) { f = { brow: .4, browUp: 1, lid: .3, look: [-.8, .1], mouth: 'smirk' }; far = { e: [20, 150], h: [110, 250], hand: 'rest' } }
  else if (inL(4, t)) { f = { brow: -.6, browUp: .5, eye: 1.1, look: [-.8, .1], mouth: 'talk', open: clamp(env('k', t) * 1.1, .2, .95), wide: .3 + nz(t * 1.7, 1) * .05 }; near = { e: [70, 80], h: [110, -30], hand: 'fist' }; far = { e: [70, 80], h: [100, 10], hand: 'point' }; lean = .08; hop = Math.abs(Math.sin(t * 11)) * 8 }
  else if (t < L[6][1]) { f = { brow: .2, lid: .4, look: [-.8, .1], mouth: 'smirk' }; nod = .15 }
  else if (inL(6, t)) { f = { brow: .5, lid: .55, look: [-.8, .1], mouth: t > L[6][1] + .2 ? 'talk' : 'smirk', open: clamp(env('k', t) * .5, .06, .3), wide: .14 }; tilt = -.08; near = { e: [10, 140], h: [90, 250], hand: 'rest' } }
  else { f = { brow: .1, lid: .35, look: [-.8, .1], mouth: t > L[7][2] - .5 ? 'smile' : 'smirk' }; far = { e: [80, 80], h: [60, 190], hand: 'open' } }
  if (!f.closed && blink(t, 1.7)) f = { ...f, closed: 'flat' };
  return { face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 1 };
}
export function draw(t) {
  const cm = cam(t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#5E1530'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .2 ? [-1, -.5, 0, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .22 * cm.blur + .05;
    c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 70, -cm.cy);
    room(t); bed(t);
    const b = battState(t); shadowBlob(330, 1555, 200, 22, .22);
    kpSeated({ ...BATT, x: 300, y: 1240, s: .74, ...b });
    const k = kaluState(t); shadowBlob(800, FLOOR + 24, 120, 18, .25);
    kpSeated({ ...KALU, x: 800, y: FLOOR - 232 * .82, s: .82, flip: true, ...k });
    c.restore();
  }
  c.restore();
  // zoom-punch flash on the hook payoff and the twist
  for (const tp of [L[0][2] - .75, L[6][2] + .1]) { const pf = clamp(1 - Math.abs(t - tp) / .1); if (pf > 0) { c.save(); c.globalAlpha = pf * .3; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  // top setup box (white, one red word)
  const ux = clamp(t / .2), rows = [[['Shaadi ki raat ka', '#111']], [['ASLI ', '#D7261E'], ['gyaan', '#111']]];
  c.save(); c.translate(W / 2, 240 - (1 - back(ux)) * 40); c.globalAlpha = ux; c.font = '800 58px Inter'; c.textBaseline = 'middle';
  const bw = 780, bh = 200; c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 28); c.fill();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -40 + li * 80); x += ws[i] }) });
  c.restore();
  captions(groups, t, KEYS, 1560); finish(t);
}
export const cues = [];
