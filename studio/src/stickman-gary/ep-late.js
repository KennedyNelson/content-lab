// 2026-12-05 Kalu reel "Neeche khada hoon" (lane a, relatable lie). Family A: flat cinematic 2D (toon engine, kp_animatess / zackvdesi grammar):
// cutaway building: Battery in bed upstairs lying "I'm in traffic", Kalu on the street right below. Face-only acting, bright flat palette,
// white rounded top caption with one red keyword, vertical whip pans between floors, punch-in zoom on the punchline.
import { W, H, bind, lerp, clamp, ease, back, easeOut, fillEll, ell, poly, blob, line, rrect, shadowBlob, OUT, dark, light, captions, groupWords, finish } from '../toon/toon.js';
import { kpHead, kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
let c, groups = [];
const KEYS = /^(ghanta|minute|traffic|neeche|ghar|rajaai|khidki|pahunch)/i;
export function init(cx, w) { c = cx; bind(c); groups = groupWords(w) }
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i < a.length ? (a[Math.max(0, i)] || 0) : 0 };
const blink = (t, ph) => ((t + ph) % 3.4) < .12;
const nz = (t, k) => Math.sin(t * 17.3 + k) * .5 + Math.sin(t * 9.1 + k * 2) * .5;
const sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) };
const L = META.lines;   // [sp,start,end]
const KALU = { skin: '#6B3F22', hair: 'kalu', hairCol: '#16110E', top: 'tee', topCol: '#E3A72F', pant: '#4C5B3D', shoe: '#F1F1EE', stubble: true };
const BATT = { skin: '#C9976A', hair: 'battery', hairCol: '#1E1612', specs: true };
// ---- camera keyframes [t, zoom, cx, cy]; fast segments are whip pans (motion-blur ghosts) ----
const CAMK = [[0, 1.0, 540, 960], [2.7, 1.2, 560, 1300], [3.0, 1.2, 560, 1300], [3.26, 1.32, 520, 560], [6.0, 1.45, 520, 560], [6.2, 1.45, 520, 560], [6.46, 1.22, 560, 1300],
  [8.35, 1.3, 560, 1300], [8.62, 1.32, 520, 560], [11.6, 1.5, 520, 560], [12.0, 1.5, 520, 560], [12.3, 1.24, 560, 1300], [13.7, 1.28, 560, 1290], [13.98, 1.62, 560, 1240], [14.9, 1.7, 560, 1240],
  [15.0, 1.7, 560, 1240], [15.32, 1.65, 480, 520], [16.35, 1.85, 480, 520], [16.45, 1.85, 480, 520], [16.7, 1.1, 540, 1000], [19.0, 1.1, 540, 1000], [19.1, 1.1, 540, 1000], [19.9, 1.0, 540, 960], [30, 1.0, 540, 960]];
function cam(t) {
  let i = 0; while (i < CAMK.length - 2 && t >= CAMK[i + 1][0]) i++;
  const a = CAMK[i], b = CAMK[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = (b[0] - a[0]) < .4 ? sm(u) : ease(u);
  const z = lerp(a[1], b[1], e), cx = lerp(a[2], b[2], e), cy = lerp(a[3], b[3], e);
  const v = Math.abs(b[3] - a[3]) / Math.max(.05, b[0] - a[0]) * (u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0);   // px/s mid-move
  return { z, cx, cy, blur: v > 900 ? clamp((v - 900) / 2500, 0, 1) : 0 };
}
// ---- world ----
const FLOORY = 840, GROUND = 1700;
function sky() {
  const g = c.createLinearGradient(0, -400, 0, 400); g.addColorStop(0, '#3E9BE6'); g.addColorStop(1, '#A9D9F7'); c.fillStyle = g; c.fillRect(-1500, -1200, 4100, 1700);
  for (const [x, y, s] of [[160, 20, 1], [820, -60, 1.3]]) { c.fillStyle = '#FFFFFF'; for (const [dx, dy, r] of [[0, 0, 60], [60, -20, 70], [130, 0, 55], [60, 20, 60]]) fillEll(x + dx * s, y + dy * s, r * s, r * s * .75, '#FFFFFF') }
}
function building() {
  // facade (mustard) full height, with the bedroom cut open
  rrect(30, 120, 1020, GROUND - 120, 0, '#F2C14E', () => { c.fillStyle = '#E2AB35'; c.fillRect(30, 880, 1020, 70); c.fillStyle = '#E2AB35'; c.fillRect(30, 1100, 1020, 12) }, 6);
  // roof edge
  poly([[10, 120], [1070, 120], [1050, 70], [30, 70]], '#C9573A', () => { c.fillStyle = '#A9442C'; c.fillRect(10, 100, 1060, 20) }, 6);
  // bedroom interior
  rrect(80, 170, 920, 680, 8, '#F7D6B4', () => { c.fillStyle = '#EFC6A0'; c.fillRect(80, 170, 920, 40) }, 6);
  c.fillStyle = '#C98F5B'; c.fillRect(86, FLOORY - 40, 908, 44);                         // floor boards
  for (let x = 120; x < 990; x += 150) { c.strokeStyle = '#A9743F'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, FLOORY - 40); c.lineTo(x, FLOORY + 2); c.stroke() }
  // window (right) with curtains, sunlight
  rrect(690, 250, 230, 300, 10, '#8FD3FF', () => { fillEll(790, 340, 70, 40, '#FFFFFF'); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(700, 260, 70, 280) }, 7);
  line([[805, 250], [805, 550]], 7); line([[690, 400], [920, 400]], 7);
  poly([[670, 235], [720, 235], [740, 570], [668, 570]], '#2EB6AA', () => { c.fillStyle = '#25978D'; c.fillRect(700, 240, 12, 330) }, 6);
  poly([[920, 235], [940, 235], [945, 570], [880, 570]], '#2EB6AA', () => { c.fillStyle = '#25978D'; c.fillRect(905, 240, 12, 330) }, 6);
  // wall clock 11:42 and a poster
  ell(430, 290, 62, 62, '#FFFFFF', null, 6); line([[430, 290], [430, 245]], 6); line([[430, 290], [464, 300]], 6);
  rrect(130, 230, 150, 200, 6, '#E84A5F', () => { fillEll(205, 300, 38, 38, '#FFD23F'); c.fillStyle = '#2A9D8F'; c.fillRect(140, 360, 130, 60) }, 6);
  // bedside table with an alarm clock
  rrect(900, 740, 70, 100, 6, '#8B5A2B', null, 5); rrect(912, 706, 46, 34, 6, '#222', () => { c.fillStyle = '#FF4D4D'; c.font = '900 20px Inter'; c.fillText('11:42', 915, 731) }, 4);
  // ground floor: door and name board, pavement
  rrect(760, 1180, 190, 520, 8, '#7A4B2A', () => { c.fillStyle = '#5E381E'; c.fillRect(780, 1210, 70, 200); c.fillRect(870, 1210, 60, 200); fillEll(925, 1450, 12, 12, '#FFD23F') }, 6);
  rrect(110, 1140, 360, 90, 8, '#FFFFFF', () => { c.fillStyle = '#C9573A'; c.font = '900 44px Inter'; c.fillText('SHARMA NIWAS', 140, 1198) }, 6);
  rrect(110, 1260, 170, 190, 8, '#8FD3FF', () => { c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(120, 1270, 50, 170) }, 6);
  c.fillStyle = '#B9B3AA'; c.fillRect(-1500, GROUND, 4100, 700); c.fillStyle = '#9C968C'; c.fillRect(-1500, GROUND, 4100, 14);
  for (let x = -200; x < 1300; x += 260) { c.fillStyle = '#A8A298'; c.fillRect(x, GROUND + 80, 140, 10) }
}
function bed(t) {
  // bed frame, mattress, pillow
  rrect(110, 640, 800, 40, 8, '#FFFFFF', () => { c.fillStyle = '#E8E4DC'; c.fillRect(120, 668, 780, 12) }, 6);
  rrect(110, 590, 40, 250, 8, '#8B5A2B', null, 6); rrect(880, 640, 30, 200, 8, '#8B5A2B', null, 6);
  rrect(130, 842, 30, 0, 0, '#000', null, 0);
}
function battery(t) {
  const f0 = battFace(t), lay = battLift(t);
  c.save(); c.translate(0, -lay.rise);
  // pillow
  blob([[150, 610], [260, 560], [370, 570], [400, 640], [300, 650], [180, 650]], '#FFFFFF', () => { c.fillStyle = '#E6E9EE'; fillEll(300, 630, 100, 14, '#E6E9EE') }, 6);
  // head on the pillow, tilted back
  c.save(); c.translate(280, 540 - lay.headUp); c.rotate(lay.tilt); c.scale(.72, .72); kpHead({ r: 128, ...BATT, skin: BATT.skin, turn: .35, face: f0 }); c.restore();
  // blanket mound (covers the body), sags by the sit-up
  const by = 640 - lay.rise * .2;
  blob([[300, by + 40], [380, by - 40], [520, by - 70], [700, by - 50], [880, by + 10], [890, by + 60], [320, by + 80]], '#1FA79B', () => {
    c.fillStyle = '#188C82'; fillEll(700, by + 40, 190, 26, '#188C82'); for (let i = 0; i < 7; i++) fillEll(420 + i * 62, by - 8 + (i % 2) * 22, 12, 12, '#7FE0D6') }, 6);
  // arm with phone to ear
  const px = 150, py = 500 - lay.headUp;
  line([[380, by - 10], [455, by - 80], [430, 530 - lay.headUp]], 30, dark(BATT.skin, .0), true);
  line([[380, by - 10], [455, by - 80], [430, 530 - lay.headUp]], 22, BATT.skin, true);
  rrect(398, 440 - lay.headUp, 46, 96, 10, '#2B2F3A', () => { c.fillStyle = '#6FD0FF'; c.fillRect(404, 450 - lay.headUp, 34, 70) }, 5);
  fillEll(414, 535 - lay.headUp, 22, 18, BATT.skin);
  c.restore();
  // Zz while asleep
  if (t < 3.15) for (let i = 0; i < 3; i++) { const u = ((t * .7 + i / 3) % 1); c.save(); c.globalAlpha = 1 - u; c.fillStyle = '#4A5C8A'; c.font = `900 ${34 + i * 12}px Inter`; c.fillText('Z', 300 + u * 60 + i * 22, 430 - u * 130 - i * 12); c.restore() }
  // sweat drop when scared
  if (t > 6.4 && t < 12) { const u = ((t * 1.2) % 1); fillEll(350, 470 + u * 70 - lay.rise, 7, 12, '#9ED8F5') }
}
function battLift(t) {
  const sit = sm((t - 16.6) / .35) * (t < 19.9 ? 1 : 1 - sm((t - 19.9) / .5) * 0);
  const up = t > 12.4 ? sm((t - 12.4) / 2.2) * 24 : 0;
  return { rise: 0, headUp: sit * 40 + up * .3, tilt: -.26 + sit * .26 + (t > 14 && t < 16.6 ? Math.sin(t * 40) * .02 : 0) };
}
function battFace(t) {
  let f;
  const tk = (i) => t >= L[i][1] - .02 && t < L[i][2] + .15;
  if (t < 3.1) f = { closed: 'flat', brow: .3, mouth: 'open', open: .25 + Math.sin(t * 2.2) * .12 };                        // asleep, mouth open, snoring
  else if (tk(1)) f = { brow: .1, browUp: 1, eye: 1.05, look: [.4, -.2], mouth: 'talk', open: clamp(env('b', t) * 1, .15, .8), wide: .28 };    // jolts awake, fake brisk
  else if (t < 6.4) f = { brow: .5, eye: 1.0, look: [.6, 0], mouth: 'flat' };
  else if (tk(2)) f = { brow: .55, lid: .15, look: [.5, 0], mouth: 'flat' };                                               // hears the suspicious question
  else if (tk(3)) { const yawn = t > 11.2; f = yawn ? { closed: 'flat', brow: .2, mouth: 'o', open: .95 } : { brow: .45, lid: .45, look: [.3, .1], mouth: 'talk', open: clamp(env('b', t), .12, .6), wide: .24 }; }  // lying, half asleep, yawns at the end
  else if (t < 13.6) f = { brow: .5, lid: .3, look: [.5, 0], mouth: 'flat' };
  else if (t < 15.4) f = { brow: .9, browUp: 1, eye: 1.2, pupil: .5, look: [.2, .55], mouth: 'flat' };                      // hears "neeche": eyes wide, frozen
  else if (tk(5)) f = { brow: .9, browUp: 1, eye: 1.2, pupil: .5, look: [-.6, .6], mouth: 'talk', open: clamp(env('b', t), .1, .45), wide: .16 };
  else if (t < 17.6) f = { brow: .9, browUp: 1, eye: 1.25, pupil: .45, look: [-.4, .8], mouth: 'o', open: .7 };
  else f = { brow: .8, browUp: 1, eye: 1.25, pupil: .5, look: [-.2, .9], mouth: 'o', open: .5 + Math.sin(t * 9) * .1 };   // looks down through the window
  if (!f.closed && blink(t, .9) && t < 13.5) f = { ...f, closed: 'flat' };
  return f;
}
// Kalu arms (local to shoulder)
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, HIP = { e: [96, 120], h: [40, 200], hand: 'fist' };
const PHONE_EAR = { e: [-84, -60], h: [-36, -188], hand: 'fist' };
const POINT_UP = (t) => ({ e: [70, 120], h: [118, -14 + Math.sin(t * 5) * 8], hand: 'point' });
const WAVE = (t) => ({ e: [100, 60], h: [150 + Math.sin(t * 14) * 40, -80 - Math.abs(Math.sin(t * 7)) * 20], hand: 'open' });
function kaluState(t) {
  const tk = (i) => t >= L[i][1] - .02 && t < L[i][2] + .15;
  let f = { brow: -.1, look: [.3, -.5], mouth: 'flat' }, far = REST, near = PHONE_EAR, lean = 0, nod = 0, tilt = 0, hop = 0;
  if (tk(0)) { f = { brow: -.55, browUp: 0, eye: 1.05, look: [.3, -.7], mouth: 'talk', open: clamp(env('k', t) * 1.05, .2, .85), wide: .26 + nz(t * 1.7, 1) * .04 }; far = HIP; lean = .03; tilt = -.04; hop = Math.abs(Math.sin(t * 9)) * (env('k', t) > .4 ? 6 : 0) }
  else if (t < 3.2) f = { brow: -.35, lid: .15, look: [.3, -.6], mouth: 'flat' }
  else if (t < 6.3) { f = { brow: -.1, lid: .25, look: [.35, -.6], mouth: 'flat' }; far = HIP }                                  // listens to the excuse, unimpressed
  else if (tk(2)) { f = { brow: .2, browUp: .6, lid: .35, look: [.4, -.6], mouth: 'talk', open: clamp(env('k', t) * .6, .1, .35), wide: .2 }; far = HIP; tilt = .05 }
  else if (t < 12.2) { f = { brow: .25, lid: .45, look: [.4, -.8], mouth: 'flat' }; far = HIP; nod = Math.max(0, Math.sin(t * 2)) * .25 }            // hears the traffic lie: dead stare upward
  else if (tk(4)) { const late = t > 13.6; f = { brow: late ? -.1 : .2, lid: late ? .15 : .4, look: [.4, -.7], mouth: late ? 'smirk' : 'talk', open: clamp(env('k', t) * .55, .1, .4), wide: .2 }; if (env('k', t) > .08) f = { ...f, mouth: 'talk' }; far = POINT_UP(t); tilt = late ? -.05 : 0 }
  else if (t < 16.6) { f = { brow: -.2, lid: .3, look: [.4, -.8], mouth: 'smirk' }; far = HIP; nod = t > 15.8 ? .3 : 0 }                              // smug while Battery panics
  else if (tk(6)) { f = { brow: -.7, browUp: .4, eye: 1.1, look: [.3, -.8], mouth: 'talk', open: clamp(env('k', t) * 1.1, .25, .95), wide: .3 + nz(t * 1.9, 3) * .05 }; far = POINT_UP(t); lean = .06; hop = Math.abs(Math.sin(t * 11)) * 8 }
  else f = { brow: -.1, lid: .1, look: [.3, -.8], mouth: 'smile', ...(t > 19.6 ? { mouth: 'grin' } : {}) }, far = WAVE(t);
  if (!f.closed && blink(t, .2)) f = { ...f, closed: 'flat' };
  return { face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 1 };
}
function street(t) {
  // scooter parked right
  const sx = 880, sy = GROUND - 8;
  fillEll(sx, sy + 8, 150, 14, 'rgba(0,0,0,.18)');
  ell(sx - 90, sy - 50, 50, 50, '#2B2F3A', () => fillEll(sx - 90, sy - 50, 24, 24, '#C7CCD6'), 6); ell(sx + 100, sy - 50, 50, 50, '#2B2F3A', () => fillEll(sx + 100, sy - 50, 24, 24, '#C7CCD6'), 6);
  poly([[sx - 100, sy - 70], [sx + 80, sy - 90], [sx + 120, sy - 150], [sx + 40, sy - 180], [sx - 90, sy - 160]], '#E94F4F', () => { c.fillStyle = '#C23B3B'; c.fillRect(sx - 90, sy - 100, 200, 14) }, 6);
  rrect(sx - 60, sy - 190, 130, 34, 12, '#2B2F3A', null, 5);
}
export function draw(t) {
  const cm = cam(t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#A9D9F7'; c.fillRect(0, 0, W, H);
  const draws = cm.blur > .05 ? [-1, -.5, 0, .5, 1] : [0];
  for (const gi of draws) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .22 * cm.blur + .06;
    c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.cx, -cm.cy + gi * cm.blur * 90);
    sky(); building(); bed(t); battery(t); street(t);
    const k = kaluState(t); shadowBlob(600, GROUND + 6, 110, 16, .25);
    kpSeated({ ...KALU, x: 600, y: GROUND - 133, s: .55, ...k });
    c.restore();
  }
  c.restore();
  // zoom-punch flash on the punchline
  const pf = clamp(1 - Math.abs(t - 13.98) / .12); if (pf > 0) { c.save(); c.globalAlpha = pf * .35; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() }
  // top setup line: white rounded box, one red keyword
  const ux = clamp(t / .25), lines = [[['Dost: "Bas 2 minute mein', '#111']], [['pahunch ', '#D7261E'], ['raha hoon"', '#111']]];
  c.save(); c.translate(W / 2, 250 - (1 - back(ux)) * 40); c.globalAlpha = ux; c.font = '800 54px Inter'; c.textBaseline = 'middle';
  const bw = 800, bh = 190; c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 26); c.fill();
  lines.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -38 + li * 76); x += ws[i] }) });
  c.restore();
  captions(groups, t, KEYS, 1500); finish(t);
}
export const cues = [];
