// 2026-12-11 FunWithKen (YouTube, English): "You're Breathing Through One Nostril Right Now" (the nasal cycle).
// Facts: one side congests while the other decongests; at any moment ~75% of breathing through one side (Live Science); 72% of 50 subjects showed a clear
// cycle (Mayo Clin Proc 1977); switches about every 2 hours (Live Science, small PLOS One 2016 study); lying on a side congests the lower nostril (Live Science);
// each nostril is tuned to different odorants, "the world smells different to each nostril" (Sobel et al., Nature 402:35, 1999).
import { KALU_LOOKS } from './looks.js';
import { W, H, INK, bind, setBoil, oval, line, shape, rect, man, face, dot } from './engine.js';
import * as X from './explain.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const T = META.lines.map(l => l.start);
let c, WORDS = [];
const lerp = (a, b, u) => a + (b - a) * u;
const { pr, outBack, outCubic, PAL, FONT } = X;
const env = (sp, t) => (ENV[sp] && ENV[sp][Math.floor(t * 30)]) || 0;
const mouth = (sp, t, idle = 'flat', big = 'open') => env(sp, t) > .12 ? { mouth: env(sp, t) > .72 && big === 'scream' ? 'scream' : 'open', open: .25 + .75 * env(sp, t) } : { mouth: idle };
const KAL = { ...KALU_LOOKS[19], neck: 58, skin: '#6b3f22' };
const kF = (o = {}) => ({ hair: KAL.hair, hairFill: KAL.hairFill, eye: 1, pupil: .34, brow: .2, ...o });
const P = (face, x, y, s, o = {}) => man({ ...KAL, x, y, s, face, ...o });
const A = { down: [[-60, 100, -70, 195], [60, 100, 70, 195]], stretch: [[-110, -20, -150, -190], [110, -20, 150, -190]], shrug: [[-100, 70, -160, -10], [100, 70, 160, -10]],
  head: [[-90, -40, -52, -250], [90, -40, 52, -250]], noseR: [[-60, 100, -70, 195], [70, 40, 14, -118]], noseL: [[-70, 40, -14, -118], [60, 100, 70, 195]],
  point: [[-60, 100, -70, 195], [110, 30, 200, -60]], hips: [[-110, 90, -55, 170], [110, 90, 55, 170]] };
// hand pressing one side of the nose, drawn ON TOP of the head (the engine draws arms before the head)
function noseHand(x, y, s, side) { const nx = x + 3 * s, ny = y - s * (KAL.legH + KAL.torso - 18 + KAL.neck + KAL.r * .72) + KAL.r * s * .2, hx = nx + side * 46 * s, hy = ny + 6 * s;
  line([[x + side * 70 * s, y - s * (KAL.legH + KAL.torso - 60)], [hx + side * 60 * s, hy + 90 * s], [hx, hy + 8 * s]], 7, INK, 1);
  oval(hx, hy + 6 * s, 20 * s, 22 * s, '#141414', 0); line([[hx, hy], [hx - side * 16 * s, hy - 34 * s]], 13 * s, INK, .5) }
function cam(cx, cy, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy) }
function txt(s, x, y, size, col, o = {}) { c.save(); c.font = `${o.w || 400} ${size}px ${o.font || FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 12; c.strokeStyle = o.stroke; c.strokeText(s, x, y) } c.fillStyle = col; c.fillText(s, x, y); c.restore() }
export function init(cx, words) { c = cx; bind(c); X.bindExplain(c); WORDS = words || [] }
const wt = (w, line, after = 0) => { const n = s => s.toLowerCase().replace(/[^a-z0-9%]/g, ''); const k = WORDS.find(x => x.line === line && x.s >= after && n(x.w) === n(w)); return k ? k.s : T[line] };

// ---------- world: Indian rooftop at sunrise ----------
const FLOOR = 1560;
function rooftop(t) {
  const g = c.createLinearGradient(0, -400, 0, FLOOR); g.addColorStop(0, '#8EC5E8'); g.addColorStop(.55, '#F9D7A8'); g.addColorStop(1, '#F6B98A'); c.fillStyle = g; c.fillRect(-700, -600, 2500, FLOOR + 600);
  c.save(); c.globalAlpha = .9; oval(820, 640, 120, 120, '#FFE08A', 0); c.restore(); c.save(); c.globalAlpha = .25; oval(820, 640, 190, 190, '#FFF2C6', 0); c.restore();
  for (let i = 0; i < 3; i++) { const x = ((i * 520 + t * 14) % 1900) - 500; c.save(); c.globalAlpha = .75; oval(x, 420 + i * 110, 120, 34, '#FFF7EC', 0); oval(x + 70, 400 + i * 110, 80, 30, '#FFF7EC', 0); c.restore() }
  // skyline
  for (const [bx, bw, bh, col] of [[-300, 220, 420, '#C98F84'], [-60, 180, 520, '#B98A97'], [130, 240, 360, '#D6A18A'], [380, 160, 470, '#BE8C8E'], [560, 260, 330, '#D3A48C'], [830, 200, 500, '#B98A97'], [1040, 260, 380, '#C98F84']]) {
    rect(bx, 1180 - bh, bw, bh, col, 0, INK, 0); for (let k = 0; k < Math.floor(bh / 90); k++) for (let j = 0; j < 2; j++) rect(bx + 30 + j * (bw - 90), 1220 - bh + k * 90, 30, 36, 'rgba(255,240,200,.55)', 0, INK, 0) }
  // parapet + floor
  rect(-700, 1180, 2500, 120, '#E9DCC6', 8, INK, 1); for (let i = -6; i < 16; i++) line([[i * 120, 1180], [i * 120, 1300]], 4, 'rgba(0,0,0,.12)', 0);
  rect(-700, 1300, 2500, 1000, '#D8C3A5', 0, INK, 0); line([[-700, 1300], [1800, 1300]], 8, INK, 1);
  // black water tank, clothesline, plant pots
  rect(820, 860, 230, 300, '#2B2B30', 8, INK, 1); oval(935, 860, 115, 26, '#3A3A42', 7, INK, 1); line([[835, 960], [1035, 960]], 5, '#55555f', 0); line([[835, 1060], [1035, 1060]], 5, '#55555f', 0);
  line([[-100, 900], [820, 930]], 4, '#6b5a4a', .5);
  for (const [x, col, w] of [[80, '#E8553D', 90], [230, '#334FB4', 110], [420, '#F5B63A', 80]]) { const y = 900 + (x + 100) * .033; shape([[x, y], [x + w, y + 2], [x + w - 8, y + 120], [x + 8, y + 120]], col, 6, INK, 1.2); line([[x + 10, y - 6], [x + 16, y + 6]], 5, INK, 0) }
  for (const x of [120, 600]) { rect(x - 60, 1220, 120, 90, '#B5532E', 7, INK, 1); for (let k = 0; k < 5; k++) { const a = -2.6 + k * .4 + Math.sin(t * 1.2 + k) * .04; shape([[x, 1222], [x + Math.cos(a) * 130 - 18, 1222 + Math.sin(a) * 130], [x + Math.cos(a) * 140, 1222 + Math.sin(a) * 140 + 10], [x + 12, 1222]], '#4E9B55', 5, INK, 1) } }
}
function header(t, mode, tagText, src) { X.progress(W, 150, t / DUR, mode); if (tagText) X.tag(tagText, 56, 186, mode); if (src) X.source(src, W, 270, mode) }
function head(lines, t, t0, mode, size = 108, y = 380) { X.headline(lines, W, y, t, t0, mode, size) }
// airflow from a nose point: particles along a curve; strength 0..1
function airflow(x, y, dir, t, strength, col = '#3E8EDB') {
  if (strength <= .02) return; const n = Math.round(10 * strength);
  for (let i = 0; i < n; i++) { const v = (t * .55 + i / n) % 1; const px = x + dir * v * 240, py = y + v * 120 + Math.sin(v * 7 + i) * 14; c.save(); c.globalAlpha = Math.sin(v * Math.PI) * .85 * Math.min(1, strength * 1.4); oval(px, py, 11 * strength + 4, 7 * strength + 3, col, 0); c.restore() }
}
// nostril blob character (cream board): x,y centre, mood, working/sleep
function blob(x, y, s, col, mood, t, o = {}) {
  c.save(); c.translate(x, y + (o.bob ? Math.sin(t * 6) * 6 : 0)); c.rotate(o.rot || 0); oval(0, 0, 120 * s, 100 * s, col, 7, INK, 1.5); oval(-34 * s, 34 * s, 22 * s, 30 * s, 'rgba(27,30,46,.55)', 0); oval(34 * s, 34 * s, 22 * s, 30 * s, 'rgba(27,30,46,.55)', 0); c.restore();
  if (mood === 'sleep') { c.save(); c.translate(x, y - 20 * s); c.rotate(o.rot || 0); for (const ex of [-30, 30]) line([[ex * s - 14, 0], [ex * s, 8], [ex * s + 14, 0]], 6, INK, 0); c.restore(); for (let k = 0; k < 3; k++) { const v = (t * .6 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(v * Math.PI); txt('z', x + 110 * s + v * 70, y - 120 * s - v * 110, 50 + k * 10, PAL.blue); c.restore() } }
  else X.faceOn(x, y - 20 * s, s * .95, mood, t);
}
function hardhat(x, y, s) { shape([[x - 90 * s, y], [x - 70 * s, y - 70 * s], [x, y - 95 * s], [x + 70 * s, y - 70 * s], [x + 90 * s, y]], PAL.amber, 6, INK, 1); rect(x - 110 * s, y - 6, 220 * s, 18 * s, PAL.amber, 6, INK, 0) }

// ---------- scenes ----------
function sHook(t) { // line 1: rooftop stretch, push in to the nose
  const z = 1.0 + outCubic(pr(t, 1.6, 5.6)) * .7; c.save(); cam(540, lerp(1060, 820, outCubic(pr(t, 1.6, 5.6))), z); rooftop(t);
  const one = wt('ONE', 0);
  P(kF({ ...mouth('n', t, 'smile'), eyes: t < 1.4 ? 'closed' : undefined, brow: .1, look: [0, -.2] }), 470, FLOOR, .92, { arms: t < 1.5 ? A.stretch : A.down, hop: 0 });
  const nx = 470 + 3, ny = FLOOR - .92 * (KAL.legH + KAL.torso - 18 + KAL.neck + KAL.r * .72) + KAL.r * .92 * .2;
  airflow(nx + 10, ny + 10, 1, t, 1); airflow(nx - 10, ny + 10, -1, t, t < one ? 1 : lerp(1, .12, pr(t, one, one + .6)), t < one ? '#3E8EDB' : '#9AA3B5');
  c.restore();
  header(t, 'cream', 'EVERYDAY MYSTERY', '');
  c.save(); c.globalAlpha = .93; c.fillStyle = PAL.cream; c.beginPath(); c.roundRect(56, 300, 968, 300, 34); c.fill(); c.restore();
  head(['BREATHING THROUGH', '*ONE* NOSTRIL?'], t, -.6, 'cream', 116, 392);
}
function sCheck(t) { // line 2: Kalu checks each nostril
  const a = T[1], u = t - a, left = wt('left', 1), right = wt('right', 1), blk = wt('BLOCKED', 1);
  c.save(); cam(470, 880, 1.75 + u * .03); rooftop(t);
  const arms = t < left - .15 ? A.shrug : t < right - .1 ? A.noseL : A.noseR;
  P(kF({ ...mouth('k', t, 'wobble', 'scream'), eye: t > blk ? 1.3 : 1.05, pupil: t > blk ? .2 : .34, brow: t > blk ? .8 : .45, look: t < right ? [-.6, 0] : [.6, 0] }), 470, FLOOR, .92, { arms, hop: t > blk && t < blk + .35 ? Math.sin(pr(t, blk, blk + .35) * Math.PI) * 26 : 0, tilt: t < right ? -.05 : .05 });
  const nx = 473, ny = FLOOR - .92 * (KAL.legH + KAL.torso - 18 + KAL.neck + KAL.r * .72) + KAL.r * .92 * .2;
  if (t >= left - .1 && t < right - .1) airflow(nx + 10, ny + 10, 1, t, .9);
  if (arms === A.noseL) noseHand(470, FLOOR, .92, -1); if (arms === A.noseR) noseHand(470, FLOOR, .92, 1);
  c.restore();
  header(t, 'cream', 'NOSTRIL CHECK', '');
  if (t >= left - .1 && t < right) txt('LEFT: OK', 540, 430, 120, PAL.mint, { stroke: PAL.cream, sw: 18 });
  if (t >= right) txt('RIGHT: ???', 540, 430, 120, PAL.ink, { stroke: PAL.cream, sw: 18 });
  if (t >= blk) X.stamp('BLOCKED!', 540, 600, { u: pr(t, blk, blk + .45), color: 'coral', size: 84, mode: 'cream', rot: -6 });
}
function noseDiagram(t, swell, label = true) { // cross-section: septum in the middle, two airways, turbinate swelling on the left
  const cx = 540, top = 600, bot = 1260;
  shape([[cx - 300, bot], [cx - 250, top + 40], [cx - 40, top - 40], [cx + 40, top - 40], [cx + 250, top + 40], [cx + 300, bot]], 'rgba(232,85,61,.14)', 8, PAL.cream, 1.2);
  line([[cx, top - 30], [cx, bot - 20]], 14, PAL.cream, 1);
  // left turbinate (swollen) and right (slim)
  const sw = swell; for (const [k, y] of [[0, 780], [1, 960], [2, 1130]]) {
    oval(cx - 240 + 60 * sw, y, 70 + 110 * sw, 42 + 26 * sw, lerp(0, 1, sw) > .5 ? '#E8553D' : '#C9806F', 6, PAL.cream, 1);
    oval(cx + 240 - 30 * (1 - sw), y, 70, 42, '#C9806F', 6, PAL.cream, 1) }
  // airflow particles: through the open (right) side, trickle on the left
  for (let i = 0; i < 16; i++) { const v = (t * .5 + i / 16) % 1, y = lerp(bot, top + 20, v); c.save(); c.globalAlpha = Math.sin(v * Math.PI) * .9; oval(cx + 120 + Math.sin(v * 9 + i) * 26, y, 12, 9, '#8FD6FF', 0); c.restore() }
  for (let i = 0; i < 4; i++) { const v = (t * .5 + i / 4) % 1, y = lerp(bot, top + 20, v); c.save(); c.globalAlpha = Math.sin(v * Math.PI) * .9 * (1 - sw * .8); oval(cx - 70 + Math.sin(v * 9 + i) * 12, y, 10, 8, '#8FD6FF', 0); c.restore() }
  if (label) { if (sw > .3) X.label('SWOLLEN', cx - 170, bot + 70, 'dark', { size: 44, align: 'center', color: PAL.coral, a: pr(sw, .3, .7) }); if (t > 14.6) X.label('OPEN', cx + 170, bot + 70, 'dark', { size: 44, align: 'center', color: PAL.mint, a: pr(t, 14.6, 15.0) }) }
}
function sCycle(t) { // line 3
  const a = T[2]; X.board(W, H, 'dark', t); header(t, 'dark', 'EVERYDAY MYSTERY', 'MAYO CLIN PROC 1977');
  const nasal = wt('nasal', 2), sw = wt('swells', 2);
  head(t < nasal ? ['NOT A *COLD*'] : ['THE *NASAL CYCLE*'], t, t < nasal ? a + .05 : nasal, 'dark', 112);
  const g = outCubic(pr(t, a + .2, a + .9)); c.save(); c.globalAlpha = g; c.translate(0, (1 - g) * 60); noseDiagram(t, outCubic(pr(t, sw, sw + .9))); c.restore();
  X.label('inside your nose (simplified)', 540, 1440, 'dark', { size: 32, align: 'center', color: PAL.muteDark, a: g });
}
function sShift(t) { // line 4: the shift board 75 / 25
  const a = T[3], n75 = wt('75%', 3), brk = wt('break', 3); X.board(W, H, 'cream', t); X.tint(W, H, 'warm', .22); header(t, 'cream', 'RIGHT NOW', 'LIVE SCIENCE');
  head(['ONE DOES THE *WORK*'], t, a + .02, 'cream', 108);
  const u1 = outBack(pr(t, a - .05, a + .4)), u2 = outBack(pr(t, a + .15, a + .6));
  if (u1 > 0) { c.save(); c.translate(300, 820); c.scale(u1, u1); c.translate(-300, -820); blob(300, 820, 1.15, '#E9A07B', 'proud', t, { bob: true }); hardhat(300, 700, 1.0); c.restore() }
  if (u2 > 0) { c.save(); c.translate(780, 840); c.scale(u2, u2); c.translate(-780, -840); blob(780, 840, 1.15, '#E9A07B', t > brk ? 'sleep' : 'happy', t, { rot: t > brk ? .25 : 0 }); c.restore() }
  if (t > a + .4) { X.label('LEFT', 300, 990, 'cream', { size: 40, align: 'center' }); X.label('RIGHT', 780, 1010, 'cream', { size: 40, align: 'center' }) }
  const f = outCubic(pr(t, n75, n75 + .9));
  if (t >= n75 - .2) { X.bar(120, 1120, 840, 60, .75 * f, 'cream', { color: PAL.blue }); X.bigNumber(75, 540, 1330, 'cream', { u: pr(t, n75, n75 + .8), suffix: '%', size: 210 }); X.label('OF THE AIRFLOW, ONE SIDE (ROUGHLY)', 540, 1470, 'cream', { size: 34, align: 'center', a: pr(t, n75 + .3, n75 + .6) }) }
  if (t >= brk) X.banner('ON A BREAK', 780, 600, { u: pr(t, brk, brk + .4), kind: 'blue', size: 70 });
}
function sShifts(t) { // line 5: Kalu outraged
  const a = T[4], u = t - a; c.save(); cam(470, 900, 1.5 + u * .05); rooftop(t);
  P(kF({ ...mouth('k', t, 'frown', 'scream'), eye: 1.3, pupil: .2, brow: .9, look: [0, -.3] }), 470, FLOOR, .92, { arms: A.head, hop: u < .3 ? Math.sin(pr(u, 0, .3) * Math.PI) * 22 : 0, tilt: Math.sin(u * 3) * .03 });
  c.restore(); header(t, 'cream', 'WAIT...', '');
  const sh = wt('SHIFTS', 4);
  if (t >= sh - .05) txt('SHIFTS?!', 540, 470, 190 * lerp(1.3, 1, outCubic(pr(t, sh - .05, sh + .25))), PAL.coral, { stroke: PAL.cream, sw: 24 });
}
function sSwap(t) { // line 6: the 2-hour swap clock, day and night
  const a = T[5], sw = wt('SWAP', 5), day = wt('day', 5), night = wt('night', 5); X.board(W, H, 'dark', t); header(t, 'dark', 'THE SWAP', 'LIVE SCIENCE / PLOS ONE 2016');
  head(t < sw ? ['EVERY *FEW HOURS*'] : ['THEY *SWAP*'], t, t < sw ? a + .05 : sw, 'dark', 112);
  const cx = 540, cy = 860, r = 250, g = outBack(pr(t, a + .1, a + .5));
  c.save(); c.translate(cx, cy); c.scale(g, g); oval(0, 0, r, r, '#1A2036', 9, PAL.cream, 1); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; line([[Math.cos(an) * (r - 40), Math.sin(an) * (r - 40)], [Math.cos(an) * (r - 14), Math.sin(an) * (r - 14)]], 7, PAL.cream, 0) }
  const hr = (t - a) * 1.15; line([[0, 0], [Math.cos(hr - 1.57) * 150, Math.sin(hr - 1.57) * 150]], 14, PAL.amber, 0); oval(0, 0, 18, 18, PAL.cream, 0); c.restore();
  X.label('~2 HRS', cx, cy + r + 60, 'dark', { size: 46, align: 'center', color: PAL.blueSoft, a: pr(t, a + .6, a + 1) });
  // two bars that swap sides
  const k = outCubic(pr(t, sw, sw + .6)), sw2 = night ? outCubic(pr(t, night - .1, night + .5)) : 0, side = Math.abs(k - sw2);
  X.label('L', 150, 1330, 'dark', { size: 44, align: 'center' }); X.label('R', 150, 1440, 'dark', { size: 44, align: 'center' });
  X.bar(210, 1303, 700, 54, lerp(.75, .25, side), 'dark', { color: PAL.blue }); X.bar(210, 1413, 700, 54, lerp(.25, .75, side), 'dark', { color: PAL.blue });
  if (t >= day) { const u = outBack(pr(t, day, day + .35)); c.save(); c.translate(860, 610); c.scale(u, u); oval(0, 0, 54, 54, PAL.amber, 0); c.restore() }
  if (t >= night) { const u = outBack(pr(t, night, night + .35)); c.save(); c.translate(220, 610); c.scale(u, u); oval(0, 0, 54, 54, '#E8E4D6', 0); oval(24, -14, 48, 48, '#131931', 0); c.restore() }
}
function sSleep(t) { // line 7: lying on a side, the lower nostril blocks, flip
  const a = T[6], flip = wt('Flip', 6), f = outCubic(pr(t, flip, flip + .55)), side = f < .5 ? -1 : 1, rot = lerp(-Math.PI / 2, Math.PI / 2, f);
  c.save(); cam(540, 960, 1.05 + (t - a) * .02);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1C2340'); g.addColorStop(1, '#2C3560'); c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400);
  rect(680, 600, 260, 300, '#24305A', 8, INK, 1); oval(810, 700, 52, 52, '#F2EBD3', 0); oval(830, 686, 48, 48, '#24305A', 0); line([[810, 600], [810, 900]], 7, INK, 0);
  rect(80, 1080, 920, 420, '#E7D7B8', 9, INK, 1); rect(110, 900, 300, 200, '#F6EFDF', 8, INK, 1); // bed + pillow
  // head on the pillow, rotated (lying on a side)
  c.save(); c.translate(270, 880); c.rotate(Math.abs(rot) < .01 ? 0 : rot * .98); face({ r: 120, skin: KAL.skin, hair: KAL.hair, hairFill: KAL.hairFill, eyes: 'closed', mouth: 'flat', lw: 7, brow: .1 }); c.restore();
  shape([[330, 950], [1000, 920], [1000, 1180], [330, 1180]], '#4F7AC9', 9, INK, 1.4); // blanket
  c.restore();
  header(t, 'dark', 'SLEEPING ON YOUR SIDE', 'LIVE SCIENCE');
  head(['THE *LOWER* ONE BLOCKS'], t, a + .1, 'dark', 104, 440);
  // gravity arrow + blocked marker on the lower side
  const ga = pr(t, wt('Gravity', 6), wt('Gravity', 6) + .5);
  if (ga > 0) { c.save(); c.globalAlpha = ga; const ax = 470; line([[ax, 640], [ax, 640 + 200 * outCubic(ga)]], 12, PAL.amber, 0); shape([[ax - 30, 840], [ax + 30, 840], [ax, 885]], PAL.amber, 0); X.label('GRAVITY', ax + 40, 720, 'dark', { size: 44, color: PAL.amber }); c.restore() }
  if (t >= wt('LOWER', 6)) { const ok = side > 0 ? 1 : 0; X.label(f < .5 ? 'LOWER SIDE: BLOCKED' : 'NOW THE OTHER SIDE BLOCKS', 540, 1610, 'dark', { size: 48, align: 'center', color: f < .5 ? PAL.coral : PAL.mint }) }
}
function smellIcon(kind, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'rose') { for (let i = 0; i < 6; i++) { const an = i / 6 * 6.28 + t * .3; oval(Math.cos(an) * 46, Math.sin(an) * 46, 42, 34, '#E87A9A', 5, INK, 1) } oval(0, 0, 40, 40, '#C9446C', 5, INK, 1); line([[0, 60], [0, 220]], 9, '#4E9B55', 1) }
  else { rect(-70, -40, 140, 150, '#F6EFDF', 7, INK, 1); oval(80, 30, 30, 36, null, 7, INK, 1); rect(-62, -30, 124, 30, '#6B3F22', 0, INK, 0); for (let k = 0; k < 3; k++) { const v = (t * .5 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(v * Math.PI); line([[-30 + k * 30, -60 - v * 90], [-20 + k * 30, -90 - v * 90], [-30 + k * 30, -120 - v * 90]], 6, '#9AA3B5', 1); c.restore() } }
  c.restore();
}
function sSmell(t) { // line 8: each nostril smells the world differently (split screen wipe)
  const a = T[7], st = wt('study', 7), dif = wt('DIFFERENTLY', 7); X.board(W, H, 'cream', t); header(t, 'cream', 'THE WILD PART', 'NATURE 1999 (SOBEL ET AL.)');
  const wipe = outCubic(pr(t, a + .15, a + .85));
  c.save(); c.beginPath(); c.rect(0, 0, W / 2 * wipe, H); c.clip(); X.tint(W, H, 'lavender', .34); c.restore();
  c.save(); c.beginPath(); c.rect(W - W / 2 * wipe, 0, W / 2 * wipe, H); c.clip(); X.tint(W, H, 'mint', .34); c.restore();
  if (wipe > 0) line([[540, 560], [540, 1500]], 6, 'rgba(27,30,46,.35)', 0);
  head(t < dif ? ['EACH NOSTRIL...'] : ['SMELLS *DIFFERENTLY*'], t, t < dif ? a + .05 : dif, 'cream', 108);
  const u = outBack(pr(t, a + .5, a + 1));
  if (u > 0) { smellIcon('rose', 280, 860, u, t); smellIcon('cup', 800, 900, u, t);
    X.label('LEFT', 280, 1180, 'cream', { size: 46, align: 'center' }); X.label('RIGHT', 800, 1180, 'cream', { size: 46, align: 'center' }) }
  if (t >= dif) X.label('each side is tuned to different smells', 540, 1290, 'cream', { size: 38, align: 'center', a: pr(t, dif, dif + .4) });
}
function sWorlds(t) { // line 9: Kalu cross-eyed, two worlds behind him
  const a = T[8], u = t - a, wd = wt('worlds', 8);
  c.save(); cam(470, 860, 1.9 + u * .025);
  c.fillStyle = '#D9CDF5'; c.fillRect(-200, -200, 470 + 200, H + 400); c.fillStyle = '#C8EEDC'; c.fillRect(470, -200, 900, H + 400);
  line([[470, -200], [470, 2200]], 6, 'rgba(27,30,46,.3)', 0);
  smellIcon('rose', 250, 720, .7, t); smellIcon('cup', 700, 740, .7, t);
  P(kF({ ...mouth('k', t, 'flat'), cross: true, eye: 1.15, pupil: .36, brow: t > wd ? -.2 : .3 }), 470, FLOOR, .92, { arms: A.down, nod: 0 });
  c.restore(); header(t, 'cream', 'TWO NOSTRILS', '');
  if (t >= wd) X.poster('TWO WORLDS', 540, 470, { u: pr(t, wd, wd + .5), size: 160 });
}
function sPayoff(t) { // line 10: check again, still on break
  const a = T[9], u = t - a, still = wt('STILL', 9), chk = wt('check', 9);
  c.save(); cam(470, 1000, 1.35 + u * .04); rooftop(t);
  const arms = t < chk ? A.point : A.noseR;
  P(kF({ ...mouth('k', t, 'smile'), eye: t > still ? 1.25 : 1, pupil: t > still ? .22 : .34, brow: t > still ? .7 : .2, look: [.4, 0] }), 470, FLOOR, .92, { arms, hop: 0, tilt: .04 });
  const nx = 473, ny = FLOOR - .92 * (KAL.legH + KAL.torso - 18 + KAL.neck + KAL.r * .72) + KAL.r * .92 * .2;
  if (t >= chk) { airflow(nx - 10, ny + 10, -1, t, .22, '#9AA3B5'); noseHand(470, FLOOR, .92, 1) }
  c.restore(); header(t, 'cream', 'TRY IT', '');
  c.save(); c.globalAlpha = .93; c.fillStyle = PAL.cream; c.beginPath(); c.roundRect(56, 310, 968, 270, 34); c.fill(); c.restore();
  head(['CHECK *AGAIN*'], t, a + .1, 'cream', 120, 400);
  if (t >= still) X.poster('STILL ON BREAK', 540, 530, { u: pr(t, still, still + .5), size: 120 });
}
// ---------- captions (words.json from align.py), grouped 1-3 words, 1-2 key words coloured ----------
const KEYS = /^(ONE|BLOCKED|nasal|cycle|75%|break|SHIFTS|SWAP|LOWER|switches|DIFFERENTLY|worlds|STILL)[.,!?…]*$/;
let GROUPS = null;
function groups() {
  if (GROUPS) return GROUPS; GROUPS = []; let cur = [];
  const flush = () => { if (cur.length) { GROUPS.push({ txt: cur.map(w => w.w).join(' '), s: cur[0].s, e: cur[cur.length - 1].e, line: cur[0].line }); cur = [] } };
  WORDS.forEach(w => { if (cur.length && cur[0].line !== w.line) flush(); cur.push(w); const j = cur.map(x => x.w).join(' '); if (/[.,!?…]$/.test(w.w) || cur.length >= 3 || j.length > 16) flush() }); flush();
  for (let i = 0; i < GROUPS.length; i++) { const nx = GROUPS[i + 1]; GROUPS[i].e = nx && nx.line === GROUPS[i].line ? nx.s : Math.min(GROUPS[i].e + .45, nx ? nx.s : 99) }
  return GROUPS;
}
const SC = [sHook, sCheck, sCycle, sShift, sShifts, sSwap, sSleep, sSmell, sWorlds, sPayoff];
const ST = [0, T[1] - .1, T[2] - .08, T[3] - .08, T[4] - .06, T[5] - .08, T[6] - .08, T[7] - .08, T[8] - .1, T[9] - .1, DUR + 1];
const CAPY = [1700, 1720, 1640, 1640, 1720, 1660, 1760, 1640, 1720, 1720];
export function draw(t) {
  setBoil(Math.floor(t * 8)); c.save(); c.clearRect(0, 0, W, H);
  let i = 0; while (i < SC.length - 1 && t >= ST[i + 1]) i++;
  // slide transition: previous scene slides out to the left over 0.22 s (calm)
  const tr = pr(t, ST[i], ST[i] + .22);
  if (i > 0 && tr < 1) { c.save(); c.translate(-W * outCubic(tr), 0); SC[i - 1](t); c.restore(); c.save(); c.translate(W * (1 - outCubic(tr)), 0); SC[i](t); c.restore() }
  else SC[i](t);
  X.caption(groups(), t, KEYS, W, CAPY[i]);
  c.restore();
}
export const cues = [];
