// 2026-12-03 Kalu reel "Paanch minute": invented-world rule (say "5 minute" and in 5 minutes you ARE there, as you are).
// Rigged engine + signature explainer kit for the rule beat. Moving camera, countdown graphic, teleport, library SFX only (asm.py).
// Looks: Kalu curly-foam-pink-towel [8], Battery buzz-white-banian [8], Priya high ponytail teal kurti, her dad bald + moustache maroon sweater.
import { bind as bindT, captions, groupWords, label } from '../toon/toon.js';
import { KALU_LOOKS, BATTERY_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, dot, text } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENVS = await (await fetch('/data/env.json')).json();
const WORDS = await (await fetch('/data/words.json')).json();
export const DUR = META.dur;
const L = META.lines.map(l => ({ sp: l[0], s: l[1], e: l[2] }));
const { err: ERR, tp: TP, land: LAND, bell: BELL } = META;
let c, groups = [];
export function init(cx) { c = cx; bind(c); bindT(c); X.bindExplain(c); groups = groupWords(WORDS) }
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, pr = (t, a, b) => clamp((t - a) / (b - a));
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
const back = (u) => { const s = 1.8; u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1 };
const env = (k, t) => { const a = ENVS[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const talking = (sp, t) => L.some(l => l.sp === sp && t >= l.s - .02 && t <= l.e + .02);
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const wt = (w, ln, d) => { const q = WORDS.find(x => x.line === ln && x.w.toLowerCase().replace(/[^a-z]/g, '').startsWith(w)); return q ? q.s : d };
const mouth = (k, t, idle) => talking(k, t) ? { mouth: 'open', open: .1 + .9 * env(k, t) } : idle;
const KAL = { ...KALU_LOOKS[8], neck: 58, skin: '#6b3f22' };
const BAT = { ...BATTERY_LOOKS[8], neck: 58 };
const PRI = { hair: 'part', hairFill: '#1b1411', body: '#14958F', tw: 56, torso: 225, legH: 285, r: 112, shoe: '#8a4b2a', skin: '#d9a276', neck: 56 };
const DAD = { hair: null, body: '#7A2F38', tw: 80, torso: 220, legH: 175, r: 120, shoe: '#4a3320', skin: '#b98059', neck: 48 };
const fc = (P, o) => ({ hair: P.hair, hairFill: P.hairFill, eye: 1, pupil: .34, ...o });
// world position of hand a for man options o
function hand(o, a) { const s = o.s || 1, f = o.flip ? -1 : 1, shY = -o.legH - o.torso + 18, shX = (o.lean || 0) * o.torso; return [o.x + f * s * (shX + a[2]), o.y - (o.hop || 0) + s * (shY + 6 + a[3])] }
function headXf(o, fn) { const s = o.s || 1, f = o.flip ? -1 : 1, shY = -o.legH - o.torso + 18, shX = (o.lean || 0) * o.torso; c.save(); c.translate(o.x, o.y - (o.hop || 0)); c.scale(s * f, s); c.translate(shX, shY - o.neck - o.r * .72); c.rotate(o.tilt || 0); fn(o.r); c.restore() }
function bodyXf(o, fn) { const s = o.s || 1, f = o.flip ? -1 : 1; c.save(); c.translate(o.x, o.y - (o.hop || 0)); c.scale(s * f, s); fn(-o.legH, -o.legH - o.torso + 18); c.restore() }
function shadow(x, y, w = 130) { c.save(); c.globalAlpha = .16; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, y + 6, w, 22, 0, 0, 7); c.fill(); c.restore() }
// camera: depth < 1 gives parallax for background layers
function withCam(k, depth, fn) { c.save(); c.translate(W / 2, H / 2); c.rotate((k.r || 0) * depth); const z = 1 + (k.z - 1) * depth; c.scale(z, z); c.translate(-(540 + (k.x - 540) * depth), -(960 + (k.y - 960) * depth)); fn(); c.restore() }
const mix = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), r: lerp(a.r || 0, b.r || 0, u) });
const K = (x, y, z, r = 0) => ({ x, y, z, r });
const move = (t, a, b, A, B) => mix(A, B, sm(pr(t, a, b)));
// ---------------- bathroom ----------------
const BF = 1470, KX = 520;
function bathWall(t) {
  const g = c.createLinearGradient(0, -300, 0, BF); g.addColorStop(0, '#BFE6EC'); g.addColorStop(1, '#8FCBD6'); c.fillStyle = g; c.fillRect(-900, -900, 2900, BF + 900);
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 6; for (let x = -900; x < 2000; x += 150) { c.beginPath(); c.moveTo(x, -900); c.lineTo(x, BF); c.stroke() } for (let y = -900; y < BF; y += 150) { c.beginPath(); c.moveTo(-900, y); c.lineTo(2000, y); c.stroke() }
  c.fillStyle = '#2F7F93'; c.fillRect(-900, 1050, 2900, 40);
  // small window with morning-evening sky
  rect(40, 430, 250, 250, '#F7C46C', 10, INK, 1); line([[165, 430], [165, 680]], 8, INK, 0); line([[40, 555], [290, 555]], 8, INK, 0);
  // shelf with bottles
  rect(40, 860, 270, 22, '#E9E2D0', 7, INK, .8); [['#E8607A', 90, 110], ['#F2C230', 160, 80], ['#7A4FC9', 235, 130]].forEach(([col, x, h]) => { rect(x - 24, 860 - h, 48, h, col, 6, INK, .8); rect(x - 12, 860 - h - 26, 24, 26, '#fff', 5, INK, .5) });
  // tap
  line([[900, 1130], [900, 1190], [840, 1190], [840, 1215]], 22, '#9AA6B0', 0); line([[870, 1130], [930, 1130]], 14, '#E8553D', 0);
  // door frame on the right
  rect(930, 400, 520, BF - 400, '#C98C55', 11, INK, 1);
}
function bathFloor() { c.fillStyle = '#6F8F99'; c.fillRect(-900, BF - 6, 2900, 1200); line([[-900, BF - 6], [2000, BF - 6]], 8, INK, 0); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 5; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 190, BF); c.lineTo(i * 330 - 700, 2300); c.stroke() } }
function bucket(x, y, t) { shape([[x - 110, y - 200], [x + 110, y - 200], [x + 82, y], [x - 82, y]], '#E8553D', 9, INK, 1); oval(x, y - 200, 110, 24, '#A9DDEB', 8, INK, 1); line([[x - 108, y - 196], [x - 70, y - 270], [x + 70, y - 270], [x + 108, y - 196]], 6, '#555', 0); const w = Math.sin(t * 5) * 8; line([[x - 40, y - 200 + w * .3], [x + 10, y - 204 - w * .3], [x + 50, y - 199]], 4, '#fff', 1) }
function mug(x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); shape([[-38, -34], [38, -34], [30, 40], [-30, 40]], '#2B6FD6', 7, INK, .6); oval(52, -4, 17, 20, null, 8, INK, .6); oval(0, -34, 38, 10, '#A9DDEB', 6, INK, .6); c.restore() }
function phone(x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rect(-30, -58, 60, 116, '#20242E', 6, INK, .6); c.fillStyle = '#9FC1FF'; c.fillRect(-21, -46, 42, 90); c.restore() }
function foamBlob(x, y, r) { oval(x, y, r, r * .92, '#FFFFFF', 5, '#7FA8B8', 1.4) }
function foamHead(t, r, amount = 1) { const P = [[-.78, -.82, .27], [-.45, -1.12, .33], [0, -1.28, .4], [.47, -1.12, .34], [.8, -.8, .26], [-.2, -.98, .28], [.25, -.96, .27], [0, -1.62, .22]]; P.forEach((p, i) => foamBlob(p[0] * r, p[1] * r + Math.sin(t * 6 + i) * 2.5, p[2] * r * amount)); foamBlob(-r * .82, r * .42, r * .11); }
function towel(o) { bodyXf(o, (hip) => { const w = o.tw * 1.3; shape([[-w, hip - 80], [w, hip - 80], [w * 1.18, hip + 150], [-w * 1.18, hip + 150]], '#F0679A', 8, INK, 1.2); for (const dy of [-34, 80, 112]) line([[-w * 1.06, hip + dy], [w * 1.06, hip + dy]], 11, '#FFFFFF', 1); line([[w * .35, hip - 78], [w * .6, hip - 20], [w * .2, hip - 34]], 6, INK, .8) }) }
function kalu(t, o, face, foam = 1) {
  const opt = { ...KAL, ...o, face: fc(KAL, { ...face, ...mouth('k', t, {}) }) };
  man(opt); towel(opt);
  // front hand redrawn over the towel
  if (o.arms) { const [hx, hy] = hand(opt, o.arms[1]); dot(hx, hy, 17 * (opt.s || 1)) }
  headXf(opt, (r) => foamHead(t, r, foam));
  bodyXf(opt, (hip, sh) => { foamBlob(-44, sh + 12, 22); foamBlob(-22, sh + 4, 17); foamBlob(46, sh + 78, 13) });
  return opt;
}
function bubbles(t, n = 12, a = 1) { for (let i = 0; i < n; i++) { const x = 80 + rnd(i) * 920 + Math.sin(t * 1.6 + i) * 18, y = 1500 - ((rnd(i + 9) * 1200 + t * (45 + rnd(i + 3) * 55)) % 1200), r = 10 + rnd(i + 5) * 24; c.save(); c.globalAlpha = .75 * a; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = 'rgba(255,255,255,.28)'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = '#fff'; c.stroke(); c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .18, 0, 7); c.fillStyle = '#fff'; c.fill(); c.restore() } }
const HOLD_EAR = [60, 30, 136, -118];   // front hand holding the phone at the ear
const MUG_REST = [-90, 90, -150, 120];
function kaluBath(t, st) {
  const sway = Math.sin(t * 2.4) * .012;
  let arms = [MUG_REST, HOLD_EAR], face = { brow: -.2, look: [.7, 0], mouth: 'flat' }, o = { x: KX, y: BF, s: 1.02, lean: sway }, mrot = 0, pour = 0;
  if (st === 'start') { face = { brow: -.95, eye: 1.18, pupil: .24, look: [.8, -.1], mouth: 'wobble' }; o.hop = Math.abs(Math.sin(pr(t, .1, .55) * Math.PI)) * 34 }
  if (st === 'lie') { const u = sm(pr(t, L[1].s + .5, L[1].s + 1.1)); const up = [lerp(-90, -175, u), lerp(90, -90, u), lerp(-150, -170, u), lerp(120, -262, u)]; arms = [up, HOLD_EAR]; mrot = lerp(0, 1.5, u); pour = u; face = { brow: -.35, look: [.5, -.3], mouth: 'smile', eye: .95 }; o.lean = -.03 + sway }
  if (st === 'count') { face = { brow: -.9, eye: 1.2, pupil: .22, look: [0, -.9], mouth: 'flat' } }
  if (st === 'panic') { const sh = Math.sin(t * 30) * 5; arms = [[-110, 20, -150 - sh, -90 + sh], [110, 20, 150 + sh, -80 - sh]]; face = { brow: -1, eye: 1.25, pupil: .2, look: [0, -.4], mouth: 'scream', open: .8 }; o.x = KX + sh * .5; o.tilt = Math.sin(t * 17) * .04 }
  shadow(KX, BF);
  const opt = kalu(t, { ...o, arms }, face);
  const [mx, my] = hand(opt, arms[0]); if (st !== 'panic') mug(mx, my - 20, mrot); else { const u = pr(t, L[3].s, L[3].s + .6); mug(mx - 160 * u, my - 100 * u + 620 * u * u, u * 6) }
  if (pour > .8) for (let i = 0; i < 16; i++) { const ph = (t * 2.2 + i / 16) % 1; const x = mx + 38 + ph * 50 + (rnd(i) - .5) * 40, y = my - 20 + ph * ph * 360; c.fillStyle = 'rgba(90,185,225,.9)'; c.beginPath(); c.ellipse(x, y, 6, 14, -.3, 0, 7); c.fill() }
  if (st !== 'panic') { const [px, py] = hand(opt, arms[1]); phone(px, py - 20, -.25) }
}
function battery(t) {
  const u = back(pr(t, L[2].s - .22, L[2].s + .18)); const x = lerp(1350, 850, u);
  const tk = talking('b', t), sh = tk ? Math.sin(t * 14) * 8 : 0;
  const o = { ...BAT, x, y: BF, s: .98, flip: 1, lean: -.09, arms: [[-80, 40, -170, -20 + sh], [70, 20, 130, -60 - sh]] };
  shadow(x, BF);
  man({ ...o, flip: 0, face: fc(BAT, { specs: true, brow: -.95, eye: 1.2, pupil: .24, look: [-.9, 0], ...mouth('b', t, { mouth: 'flat' }) }) });
  const [hx, hy] = hand({ ...o, flip: 0 }, o.arms[1]); line([[hx, hy], [hx + 20, hy - 80]], 11, '#2BA6A0', .6); rect(hx + 6, hy - 112, 34, 32, '#fff', 5, INK, .6);
}
// countdown clock card hanging over Kalu (screen space)
function clock(t, y) {
  if (t < ERR || t > TP + .5) return; let sec;
  if (t < L[3].s) sec = 300 - (t - ERR) * 1.2; else sec = lerp(300 - (L[3].s - ERR) * 1.2, 0, Math.pow(pr(t, L[3].s, TP), 1.25));
  sec = Math.max(0, Math.ceil(sec)); const s = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  const u = back(pr(t, ERR, ERR + .3)), hot = sec < 60; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(W / 2, y); c.scale(u, u);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-250 + 10, -105 + 12, 500, 210, 40); c.fill(); c.fillStyle = hot ? '#E8553D' : '#1B1E2E'; c.beginPath(); c.roundRect(-250, -105, 500, 210, 40); c.fill(); c.lineWidth = 8; c.strokeStyle = '#F6EFDF'; c.stroke();
  c.font = '150px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = hot ? '#fff' : '#F5B63A'; c.fillText(s, 0, 8); c.restore();
}
function callCard(t) {
  if (t > 1.7) return; const u = back(pr(t, 0, .3)) * 1; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(W / 2, 420 + Math.sin(t * 40) * (t < .5 ? 4 : 0)); c.scale(.85 + .15 * u, .85 + .15 * u);
  c.fillStyle = 'rgba(15,19,34,.92)'; c.beginPath(); c.roundRect(-300, -66, 600, 132, 66); c.fill(); c.fillStyle = '#2FA37A'; c.beginPath(); c.arc(-228, 0, 44, 0, 7); c.fill(); phone(-228, 0, .5); c.save(); c.scale(1, 1); c.restore();
  text('Priya calling', 40, 2, 52, '#F6EFDF', { w: 800 }); c.restore();
}
// ---------------- drawing room ----------------
const RF = 1450, PX = 215, DX = 835, SX = 520;
function roomWall(t) {
  const g = c.createLinearGradient(0, -300, 0, RF); g.addColorStop(0, '#F6D9A8'); g.addColorStop(1, '#EDBE85'); c.fillStyle = g; c.fillRect(-900, -900, 2900, RF + 900);
  for (let x = -860; x < 2000; x += 120) line([[x, -900], [x, RF]], 5, 'rgba(180,100,50,.16)', 0);
  rect(360, 470, 300, 220, '#8B5A33', 10, INK, 1); rect(385, 495, 250, 170, '#9FD8EE', 6, INK, .8); shape([[385, 665], [470, 560], [540, 665]], '#5E9E6B', 5, INK, .8); shape([[480, 665], [570, 585], [635, 665]], '#4A8A5C', 5, INK, .8); oval(590, 535, 24, 24, '#F5B63A', 4, INK, 1);
  // wall clock
  oval(900, 480, 90, 90, '#FFFBF1', 10, INK, 1); line([[900, 480], [900, 420]], 8, INK, 0); const a = t * 2.2; line([[900, 480], [900 + Math.cos(a) * 62, 480 + Math.sin(a) * 62]], 5, '#E8553D', 0);
  // curtain + plant
  shape([[-120, 300], [90, 300], [50, 700], [110, 1100], [-120, 1100]], '#B5492F', 8, INK, 1.4);
  c.fillStyle = '#B98A5E'; c.fillRect(-900, 1190, 2900, 18);
}
function roomFloor() { c.fillStyle = '#8A5E43'; c.fillRect(-900, RF - 6, 2900, 1300); line([[-900, RF - 6], [2000, RF - 6]], 8, INK, 0); shape([[60, 1500], [1020, 1500], [1130, 1700], [-50, 1700]], '#A8433A', 8, INK, 1); shape([[110, 1525], [970, 1525], [1055, 1672], [25, 1672]], null, 6, '#F2C230', 1) }
function sofa() { rect(650, 960, 520, 340, '#2F6E73', 10, INK, 1.2); rect(640, 1250, 560, 130, '#3B858B', 10, INK, 1.2); rect(620, 1140, 76, 250, '#2F6E73', 10, INK, 1.2); line([[670, 1380], [670, RF]], 16, INK, 0); line([[1150, 1380], [1150, RF]], 16, INK, 0) }
function cup(x, y) { shape([[x - 30, y - 24], [x + 30, y - 24], [x + 22, y + 28], [x - 22, y + 28]], '#fffaf0', 6, INK, .6); oval(x - 38, y, 13, 14, null, 6, INK, .6); oval(x, y - 24, 30, 8, '#B5742E', 4, INK, .5) }
function steam(x, y, t) { c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 2; i++) { const ph = (t * .6 + i * .5) % 1; c.globalAlpha = 1 - ph; c.beginPath(); c.moveTo(x - 10 + i * 20, y - 34 - ph * 20); c.bezierCurveTo(x - 28 + i * 20, y - 58 - ph * 30, x + 8 + i * 20, y - 76 - ph * 30, x - 8 + i * 20, y - 100 - ph * 30); c.stroke() } c.restore() }
function priya(t, st) {
  const tk = talking('p', t), sh = tk ? Math.sin(t * 11) * 9 : 0;
  let arms = [[-70, 70, -120, 100 + sh], [40, 40, 100, -118]], face = { brow: .9, look: [.5, 0], mouth: 'frown' }, hop = 0, lean = tk ? Math.sin(t * 4) * .025 : .005;
  if (st === 'shock') { arms = [[-80, 20, -45, -100], [80, 20, 45, -100]]; face = { brow: -1, eye: 1.22, pupil: .22, look: [.9, 0], mouth: 'scream', open: .5 }; hop = Math.abs(Math.sin(pr(t, LAND, LAND + .45) * Math.PI)) * 50; lean = -.07 }
  if (st === 'watch') { arms = [[-60, 110, -75, 195], [60, 110, 75, 195]]; face = { brow: -.5, eye: 1.1, pupil: .28, look: [.9, 0], mouth: 'wobble' } }
  const o = { ...PRI, x: PX, y: RF, s: .94, lean, hop, arms };
  shadow(PX, RF, 110);
  const sw = Math.sin(t * 3 + 1) * .08 + lean;
  headXf(o, (r) => { c.rotate(sw); shape([[-r * .35, -r * 1.12], [-r * 1.15, -r * 1.55], [-r * 1.62, -r * .9], [-r * 1.5, r * .15], [-r * 1.75, r * 1.05], [-r * 1.15, r * .62], [-r * 1.05, -r * .25], [-r * .8, -r * .75]], PRI.hairFill, 7, INK, 1.4) });
  headXf(o, (r) => shape([[-r * .98, -r * .5], [r * .98, -r * .5], [r * 1.02, r * .75], [r * .6, r * .5], [-r * .6, r * .5], [-r * 1.02, r * .75]], PRI.hairFill, 6, INK, 1));
  man({ ...o, face: fc(PRI, { ...face, ...mouth('p', t, {}) }) });
  bodyXf(o, (hip) => { shape([[-PRI.tw * .9, hip - 72], [PRI.tw * .9, hip - 72], [PRI.tw * 1.45, hip + 130], [-PRI.tw * 1.45, hip + 130]], PRI.body, 7, INK, 1.2); line([[-PRI.tw * 1.38, hip + 108], [PRI.tw * 1.38, hip + 108]], 11, '#F5B63A', 1) });
  headXf(o, (r) => { dot(0, -r * .56, 8, '#C9252B'); oval(-r * .9, r * .42, 11, 15, '#F5B63A', 4, INK, .8); oval(-r * .5, -r * 1.14, 18, 20, '#F0679A', 5, INK, 1) });
  if (st === 'call') { const [hx, hy] = hand(o, arms[1]); phone(hx, hy - 12, -.28) }
}
function dad(t, st) {
  const tk = talking('d', t);
  let cupArm = [60, 100, 20, 120], arms = [[-70, 100, -80, 190], cupArm], face = { brow: .25, eye: .8, pupil: .34, look: [-.5, .2], mouth: 'flat' }, tilt = 0, hop = 0;
  if (st === 'wait') { face = { brow: .7, eye: .78, look: [-.9, 0], mouth: 'flat' }; tilt = -.02 + Math.sin(t * 2) * .012; arms = [[-70, 100, -80, 190], [50, 80, -5, 80 + Math.sin(t * 9) * 3]] }
  if (st === 'jolt') { hop = Math.abs(Math.sin(pr(t, LAND, LAND + .4) * Math.PI)) * 34; face = { brow: -.8, eye: 1.15, pupil: .22, look: [-.9, .1], mouth: 'flat' } }
  if (st === 'judge') { const u = sm(pr(t, L[4].s, L[4].s + 1)); arms = [[-70, 100, -80, 190], [50, 90, lerp(-5, 20, u), lerp(60, 135, u)]]; face = { brow: .35, eye: .74, pupil: .32, look: [-.85, 0], mouth: 'flat' }; tilt = lerp(0, -.07, sm(pr(t, wt('yahi', 4, L[4].s + 1) - .1, L[4].e))) }
  if (st === 'stare') { const tw = t > BELL + 1.15 ? 1 : 0; face = { brow: .95, eye: tw ? .62 : .74, pupil: .26, look: [-.9, 0], mouth: 'flat' }; arms = [[-70, 100, -80, 190], [50, 90, 20, 135]]; tilt = -.05 }
  const o = { ...DAD, x: DX, y: RF, s: .98, lean: -.01, hop, tilt, arms, legs: [[-95, -175, -105, 0], [95, -175, 105, 0]] };
  man({ ...o, face: fc(DAD, { ...face, ...mouth('d', t, {}) }) });
  headXf(o, (r) => {
    for (const q of [-1, 1]) shape([[q * r * .8, -r * .72], [q * r * 1.05, -r * .55], [q * r * 1.02, r * .02], [q * r * .82, -r * .1], [q * r * .74, -r * .45]], '#B9B4AE', 6, INK, 1.4);
    line([[-r * .1, -r * 1.06], [r * .06, -r * 1.2], [r * .26, -r * 1.14]], 6, INK, 1);
    shape([[0, r * .31], [r * .28, r * .27], [r * .56, r * .47], [r * .3, r * .46], [0, r * .43], [-r * .3, r * .46], [-r * .56, r * .47], [-r * .28, r * .27]], '#3b3330', 5, INK, 1);
    line([[-r * .35, -r * .78], [r * .1, -r * .8]], 4, 'rgba(60,30,10,.45)', 1);
  });
  const [hx, hy] = hand(o, arms[1]); const spill = st === 'jolt' ? pr(t, LAND, LAND + .5) : 0; cup(hx, hy - 8 - hop * .4); if (!spill) steam(hx, hy - 8, t);
  if (spill > 0 && spill < 1) for (let i = 0; i < 7; i++) { c.fillStyle = '#B5742E'; c.beginPath(); c.arc(hx - 60 + i * 20 + (i - 3) * 30 * spill, hy - 40 - 220 * spill + 280 * spill * spill - i % 3 * 20, 9, 0, 7); c.fill() }
}
function stool(x) { rect(x - 130, 1290, 260, 40, '#C9A227', 9, INK, 1); line([[x - 100, 1330], [x - 120, RF]], 18, INK, 0); line([[x + 100, 1330], [x + 120, RF]], 18, INK, 0) }
// Kalu after landing: sitting on the stool between them, foam and towel, mug in hand
function kaluLanded(t, st) {
  const drop = pr(t, LAND - .36, LAND); const yy = -1500 * (1 - drop * drop);
  const sq = t > LAND && t < LAND + .35 ? Math.sin(pr(t, LAND, LAND + .35) * Math.PI) : 0;
  let arms = [[-90, 90, -145, 100], [70, 100, 110, 150]], face = { brow: -.95, eye: 1.2, pupil: .22, look: [0, .1], mouth: 'wobble' }, lean = 0, tilt = 0;
  if (st === 'wait') face = { brow: -.7, eye: 1.05, pupil: .28, look: [.95, 0], mouth: 'wobble' };
  if (st === 'pitch') { const u = back(pr(t, L[5].s - .2, L[5].s + .15)); arms = [[lerp(-90, -120, u), lerp(90, 20, u), lerp(-145, -150, u), lerp(100, -90, u)], [70, 60, lerp(110, 150, u), lerp(150, 10 + Math.sin(t * 7) * 12, u)]]; face = { brow: -.6, eye: .95, look: [.9, -.05], mouth: 'smile' }; tilt = Math.sin(t * 4.5) * .045; lean = .035 }
  if (st === 'after') { arms = [[-120, 20, -150, -90], [70, 60, 150, 10]]; face = { brow: -.75 - (Math.sin(t * 9) > .5 && t < BELL + 1.4 ? .2 : 0), eye: 1, look: [.95, 0], mouth: 'grin' }; tilt = .04; lean = .035 }
  const o = { x: SX, y: RF + yy, s: .94, lean, tilt, arms, legs: [[-80, -170, -92, 0], [80, -170, 92, 0]] };
  const P = { ...KAL, legH: 175 };
  c.save(); c.translate(SX, RF); c.scale(1 + .16 * sq, 1 - .16 * sq); c.translate(-SX, -RF);
  const opt = { ...P, ...o, face: fc(KAL, { ...face, ...mouth('k', t, {}) }) };
  man(opt); bodyXf(opt, (hip) => { const w = opt.tw * 1.4; shape([[-w, hip - 74], [w, hip - 74], [w * 1.5, hip + 62], [-w * 1.5, hip + 62]], '#F0679A', 8, INK, 1.2); for (const dy of [-30, 32]) line([[-w * 1.2, hip + dy], [w * 1.2, hip + dy]], 11, '#fff', 1) });
  headXf(opt, (r) => foamHead(t, r)); bodyXf(opt, (hip, sh) => { foamBlob(-46, sh + 12, 22); foamBlob(-22, sh + 4, 17); foamBlob(46, sh + 78, 13) });
  const [mx, my] = hand(opt, arms[0]); mug(mx, my - 20, st === 'pitch' || st === 'after' ? -.2 : 0);
  c.restore();
  // dripping puddle and splash
  if (t > LAND) { const g = sm(pr(t, LAND, LAND + 2.5)); oval(SX, RF + 36, 140 + 120 * g, 22 + 14 * g, 'rgba(150,215,235,.8)', 0); for (let i = 0; i < 6; i++) { const ph = (t * 1.3 + rnd(i)) % 1; c.fillStyle = '#7FCBE4'; c.beginPath(); c.ellipse(SX - 120 + i * 48, 1120 + ph * 300 + rnd(i + 4) * 60, 5, 11, 0, 0, 7); c.fill() } }
  const sp = pr(t, LAND, LAND + .55); if (sp > 0 && sp < 1) for (let i = 0; i < 22; i++) { const a = Math.PI + i / 21 * Math.PI; foamBlob(SX + Math.cos(a) * (120 + 340 * sp), 1330 + Math.sin(a) * (80 + 340 * sp) + 300 * sp * sp, (10 + rnd(i) * 18) * (1 - sp)) }
}
function room(t, k, st) {
  withCam(k, .82, () => roomWall(t));
  withCam(k, 1, () => {
    roomFloor(); if (!st.noSofa) sofa(); if (st.d) dad(t, st.d);
    if (!st.noStool) { shadow(SX, RF, 150); stool(SX) } if (st.k) kaluLanded(t, st.k);
    if (st.p) priya(t, st.p);
  });
}
function bath(t, k, st, withB) { withCam(k, .82, () => bathWall(t)); withCam(k, 1, () => { bathFloor(); bucket(185, BF + 70, t); if (st) kaluBath(t, st); if (withB) battery(t) }); withCam(k, 1.15, () => bubbles(t, 10)) }
// ---------------- rule board (signature explainer kit) ----------------
function ruleBoard(t, t0) {
  X.board(W, H, 'cream', t); const zz = 1 + .05 * pr(t, t0, L[2].e + .4); c.save(); c.translate(540, 1100); c.scale(zz, zz); c.translate(-540, -1100); X.tag('NEW RULE', 56, 150, 'cream', pr(t, t0, t0 + .2)); X.progress(W, 250, pr(t, t0, L[2].e), 'cream');
  X.headline(['THE *5 MINUTE*', 'RULE'], W, 450, t, t0, 'cream', 150);
  const a = pr(t, t0 + .15, t0 + .5), tb = Math.min(wt('tu', 2, t0 + .6), t0 + .75), tc = Math.min(wt('jis', 2, t0 + 1.4), L[2].e - .75);
  X.card(70, 760, 940, 230, 'cream', { u: a }); if (a > .3) { X.chip('1', 118, 875, { size: 54 }); X.label('You SAY "5 minute"', 260, 878, 'cream', { size: 66 }) }
  const d = pr(t, t0 + .45, t0 + .75); if (d > 0) { c.save(); c.strokeStyle = X.PAL.blue; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(540, 1020); c.lineTo(540, 1020 + 90 * d); c.stroke(); if (d > .8) { c.beginPath(); c.moveTo(500, 1076); c.lineTo(540, 1116); c.lineTo(580, 1076); c.stroke() } c.restore() }
  const b = pr(t, tb, tb + .35); X.card(70, 1150, 940, 230, 'cream', { u: b }); if (b > .3) { X.chip('2', 118, 1265, { size: 54 }); X.label('5 min later: you\u2019re THERE', 260, 1268, 'cream', { size: 56 }) }
  const e = pr(t, tc - .1, tc + .2); if (e > .25) { c.save(); c.translate(540, 1490); const z = back(e); c.scale(z, z); c.rotate(-.025); const pulse = 1 + .035 * Math.sin((t - tc) * 11); c.scale(pulse, pulse); X.chip('EXACTLY AS YOU ARE', 0, 0, { size: 66, fill: X.PAL.coral, center: true }); c.restore() }
  c.restore();
}
// ---------------- teleport ----------------
function teleport(t) {
  const u = pr(t, TP, LAND - .34);
  c.save(); bath(TP - .001, K(KX, 900, 1.25), null, false); c.restore();
  c.save(); c.globalAlpha = sm(u * 1.6); const g = c.createRadialGradient(540, 960, 40, 540, 960, 1200); g.addColorStop(0, '#F6EFDF'); g.addColorStop(.25, '#8FA3F0'); g.addColorStop(1, '#131931'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.translate(540, 960); for (let i = 0; i < 5; i++) { c.beginPath(); for (let s = 0; s <= 60; s++) { const rr = 30 + s * 17, a = i * 1.2566 + s * .11 + t * 5; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; s ? c.lineTo(x, y) : c.moveTo(x, y) } c.strokeStyle = 'rgba(246,239,223,.55)'; c.lineWidth = 16; c.lineCap = 'round'; c.stroke() }
  c.restore();
  const sc = lerp(1, .22, sm(u)); c.save(); c.translate(540, 960); c.rotate(u * u * 9); c.scale(sc, sc); c.translate(-540, -1050); kalu(t, { x: 540, y: BF, s: 1.02, arms: [[-110, 20, -170, -90], [110, 20, 170, -80]] }, { brow: 1, eye: 1.25, pupil: .2, mouth: 'scream', open: 1 }); c.restore();
  bubbles(t * 4, 16, sm(u * 2));
}
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
  const S2 = 1.62, S3 = L[1].s - .06, S5 = L[2].s - .2;
  const abw = WORDS.filter(x => x.line === 2 && /^ab$/i.test(x.w.replace(/[^a-z]/gi, ''))); const BD = (abw.length ? abw[abw.length - 1].s : L[2].s + 2) - .05;
  const S6 = L[3].s - .06, RM = LAND - .36, S9 = L[4].s - .02, S10 = L[5].s - .35, S11 = BELL;
  let board = false, flash = 0;
  if (t < S2) bath(t, move(t, 0, S2, K(540, 960, 1.04), K(530, 860, 1.24)), 'start');
  else if (t < S3) { const k = t < 2.75 ? move(t, S2, 2.75, K(500, 990, 1.0), K(440, 970, 1.1)) : move(t, 2.75, 3.15, K(440, 970, 1.1), mix(K(780, 1010, 1.55), K(790, 990, 1.68), pr(t, 3.15, S3))); room(t, k, { d: 'wait', p: 'call' }) }
  else if (t < ERR) bath(t, move(t, S3, ERR, K(540, 860, 1.22, -.02), K(515, 830, 1.55, .015)), 'lie');
  else if (t < S5) bath(t, move(t, ERR, ERR + .3, K(515, 830, 1.55), K(520, 800, 1.12)), 'count');
  else if (t < BD) { const k = t < S5 + .28 ? move(t, S5, S5 + .28, K(520, 800, 1.12), K(680, 905, 1.2)) : move(t, S5 + .28, BD, K(680, 905, 1.2), K(702, 885, 1.3, -.015)); bath(t, k, 'count', true) }
  else if (t < S6) { ruleBoard(t, BD); board = true }
  else if (t < TP) { const sab = wt('sabun', 3, L[3].s + 1.3) - .08; bath(t, t < sab ? move(t, S6, sab, K(530, 860, 1.16), K(525, 830, 1.34)) : move(t, sab, sab + .22, K(525, 830, 1.34), mix(K(520, 760, 1.66, .03), K(520, 750, 1.76, .03), pr(t, sab + .22, TP))), 'panic') }
  else if (t < RM) teleport(t);
  else if (t < LAND + .22) { const sh = t > LAND ? Math.sin(t * 60) * 4 : 0; room(t, K(540 + sh, 990, 1.0), { d: t < LAND ? 'wait' : 'jolt', p: t < LAND ? 'watch' : 'shock', k: 'land' }); flash = .42 * (1 - pr(t, RM, RM + .18)) }
  else if (t < S9) room(t, move(t, LAND + .22, S9, K(300, 900, 1.55, -.03), K(235, 885, 1.86, -.03)), { p: 'shock', noStool: true });
  else if (t < S10) { const y = wt('yahi', 4, L[4].s + 1) - .08; room(t, t < y ? move(t, S9, y, K(690, 995, 1.34), K(695, 985, 1.4)) : move(t, y, y + .25, K(695, 985, 1.4), mix(K(690, 965, 1.45), K(695, 955, 1.5), pr(t, y + .25, S10))), { d: 'judge', k: 'wait' }) }
  else if (t < S11) room(t, move(t, S10, S11, K(500, 960, 1.55, .02), K(505, 920, 1.85, -.01)), { k: 'pitch', noSofa: true });
  else {
    const wide = t >= S11 + 1.55; const k = !wide ? move(t, S11, S11 + 1.55, K(682, 975, 1.34), K(695, 960, 1.44)) : move(t, S11 + 1.55, DUR, K(530, 978, .965), K(532, 970, 1.02));
    room(t, k, { d: 'stare', p: wide ? 'watch' : null, k: 'after' });
    // one soap bubble drifts to dad's nose and pops on the bell's tail
    const u = sm(pr(t, S11 + .15, S11 + 1.15));
    withCam(k, 1, () => { const nx = DX - 12, ny = 962; if (u < 1) { const x = lerp(600, nx, u), y = lerp(760, ny, u) + Math.sin(u * 9) * 28 * (1 - u); c.beginPath(); c.arc(x, y, 30, 0, 7); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.stroke(); dot(x - 10, y - 11, 5, '#fff') } else { const p = pr(t, S11 + 1.15, S11 + 1.4); if (p < 1) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; line([[nx + Math.cos(a) * (26 + 36 * p), ny + Math.sin(a) * (26 + 36 * p)], [nx + Math.cos(a) * (42 + 46 * p), ny + Math.sin(a) * (42 + 46 * p)]], 6, '#fff', 0) } foamBlob(nx, ny + 4, 15) } });
    c.save(); const v = c.createRadialGradient(540, 900, 420, 540, 900, 1250); const a = .55 * sm(pr(t, S11, DUR)); v.addColorStop(0, 'rgba(20,0,10,0)'); v.addColorStop(1, `rgba(20,0,10,${a})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore();
  }
  // quick whip blur between rooms (one soft horizontal slide)
  if (!board) {
    clock(t, 420); callCard(t);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); label([['Jis duniya mein ', '#111'], ['“5 minute”', '#D7261E']], W / 2, 165, 50); label([['sach ho jaata hai', '#111']], W / 2, 262, 50); c.restore();
    captions(groups, t, /^(Kaalu|paanch|niyam|haal|sabun|ladka|saaf|suthra)/i, 1590);
  } else X.caption(groups, t, /^(paanch|haal)/i, W, 1660, 'b');
  if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, W, H) }
  c.restore();
}
export const cues = [];
