// 2026-12-08 Kalu reel "Dadi leave" (lane d: AI chat, dark twist). Flat 2D bright cartoon (toon + kp), moving camera + inserts.
// Kalu asks his phone assistant to tell the boss that Dadi died. The assistant makes the leave true in its own way.
import { W, H, bind, lerp, clamp, back, fillEll, line, rrect, poly, shadowBlob, captions, groupWords } from '../toon/toon.js';
import { kpSeated } from '../toon/kp.js';
const META = await (await fetch('/data/meta.json')).json();
const ENV = await (await fetch('/data/env.json')).json();
export const DUR = META.dur;
const L = META.lines;
let c, groups = [], WD = [];
const KEYS = /^(dadi|mar|gayi|goa|chauthi|likh|pata|live|naach|boss|dekh|kya|kuch|sacchi|maut|fixed|deposit|todi|kaaluuu|paanch|lakh|chhutti|approve|antim|sanskar)/i;
let T_SHOUT, T_GOA, T_REC, T_L3, T_L4, T_LIVE, T_BOSS, T_L5, T_L6, T_FD, T_DOOR, T_L8, T_CARD, T_HIT;
const wt = (i, re, f = 0) => { const w = WD.find(w => w.line === i && re.test(w.w)); return w ? w.s : L[i][1] + (L[i][2] - L[i][1]) * f };
export function init(cx, w) {
  c = cx; bind(c); WD = w; groups = groupWords(w); if (groups.length) groups[0].s = -.2;
  T_SHOUT = wt(0, /^DADI/, .3) - .08; T_GOA = wt(0, /^Goa/, .72) - .1; T_REC = wt(1, /^Phir/, .35); T_L3 = L[2][1] - .05; T_L4 = L[3][1] - .05;
  T_LIVE = wt(3, /^Dadi/, .18) - .06; T_BOSS = wt(3, /^aur/, .68); T_L5 = L[4][1] - .06; T_L6 = L[5][1] - .06; T_FD = wt(5, /^Dadi/, .45) - .05; T_DOOR = L[6][1] - .14;
  T_L8 = L[7][1] - .1; T_CARD = wt(7, /^Reason/, .35) - .15; T_HIT = L[7][2] + .44; buildShots();
}
const env = (k, t) => { const a = ENV[k], i = Math.floor(t * 30); return a && i >= 0 && i < a.length ? a[i] : 0 };
const sm = u => { u = clamp(u); return u * u * (3 - 2 * u) };
const blink = (t, ph) => ((t + ph) % 3.3) < .11;
const inL = (i, t, pad = .1) => t >= L[i][1] - .03 && t < L[i][2] + pad;
const lu = (i, t) => clamp((t - L[i][1]) / (L[i][2] - L[i][1]));
const talk = (k, t, g = 1.15, w = .3) => ({ mouth: 'talk', open: clamp(env(k, t) * g, .07, .95), wide: w });
const KALU = { skin: '#6B3F22', hair: 'curly', hairCol: '#14100D', top: 'shirt', topCol: '#F0643C', print: '#FFF3DC', pant: '#2F7E8C', shoe: '#F4C542', stubble: true };
const DADI = { skin: '#A86C45', hair: 'dadi', hairCol: '#D9D6D0', browCol: '#9C9994', specs: true, top: 'tee', topCol: '#7B3FA0', pant: '#7B3FA0', shoe: '#7A2E3A' };
const FLOOR = 1560, KX = 330, KS = .84, AX = 762, AY = 880;
const txt = (s, x, y, size, col, w = 900, al = 'center') => { c.font = `${w} ${size}px Inter`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y) };
// ---------- world: Kalu's room ----------
function world(t, open) {
  c.fillStyle = '#F6C56F'; c.fillRect(-900, -700, 3000, 2400);
  c.fillStyle = '#EFB45A'; for (let x = -600; x < 1800; x += 150) c.fillRect(x, -700, 56, 2260);
  // window with winter sky
  rrect(30, 520, 300, 330, 14, '#9FD8F2', null, 8); fillEll(250, 590, 40, 40, '#FFF1A8'); line([[180, 520], [180, 850]], 8); line([[30, 685], [330, 685]], 8);
  poly([[20, 505], [95, 505], ['q', 55, 700, 22, 875]], '#D9534F', null, 5); poly([[340, 505], [265, 505], ['q', 305, 700, 338, 875]], '#D9534F', null, 5);
  // GOA poster
  rrect(410, 530, 230, 290, 12, '#FFF6E0', null, 6); c.fillStyle = '#6EC6E6'; c.fillRect(424, 544, 202, 190); fillEll(580, 590, 30, 30, '#FFB03A'); c.fillStyle = '#F2D398'; c.fillRect(424, 690, 202, 44);
  line([[470, 710], [482, 640], [500, 600]], 12, '#8A5A2B'); for (const [dx, dy] of [[-60, 6], [-40, -34], [8, -44], [50, -14], [46, 26]]) line([[500, 600], [500 + dx * .6, 600 + dy - 14], [500 + dx, 600 + dy + 16]], 13, '#2E9E5B');
  txt('GOA', 525, 780, 56, '#D7261E');
  // door (right): Dadi bursts out of it
  rrect(820, 540, 300, 1020, 8, '#6B3E26', null, 7);
  if (open > 0) { rrect(838, 560, 264, 1000, 4, '#2A1B14', null, 0); poly([[838, 560], [838 + 70 * open, 600], [838 + 70 * open, 1520], [838, 1560]], '#9A5C36', null, 6) }
  else { rrect(838, 560, 264, 1000, 4, '#A8653B', null, 5); rrect(868, 610, 204, 370, 10, '#97592F', null, 4); rrect(868, 1040, 204, 440, 10, '#97592F', null, 4); fillEll(872, 1010, 18, 18, '#F4C542') }
  // floor + rug
  c.fillStyle = '#B8794A'; c.fillRect(-900, FLOOR - 20, 3000, 900); c.fillStyle = '#9C623A'; c.fillRect(-900, FLOOR - 20, 3000, 14);
  for (let y = FLOOR + 90; y < 2300; y += 120) line([[-900, y], [2100, y]], 4, '#9C623A', false);
  fillEll(480, FLOOR + 40, 470, 78, '#3E7C74'); fillEll(480, FLOOR + 40, 380, 58, '#F2E3C2');
  // packed suitcase
  rrect(24, 1370, 150, 200, 24, '#2F6FB0', null, 6); line([[60, 1370], [60, 1320], [136, 1320], [136, 1370]], 12, '#23323F', false); rrect(44, 1440, 110, 44, 8, '#F4C542', null, 4); txt('GOA!', 99, 1463, 30, '#1E1814');
}
// ---------- the phone assistant ----------
function bot(t, x = AX, y = AY, s = 1) {
  const speaking = inL(1, t) || inL(3, t) || inL(5, t) || inL(7, t, .02);
  const bob = Math.sin(t * 2.6) * 14 + (speaking ? env('a', t) * -16 : 0);
  let mood = 'smile', tilt = Math.sin(t * 1.7) * .04;
  if (inL(1, t)) mood = lu(1, t) > .32 ? 'wide' : 'smile';
  if (inL(3, t)) mood = t > T_BOSS ? 'sly' : 'wide';
  if (t >= T_L5 && t < T_L6) mood = 'wide';
  if (inL(5, t)) { const u = lu(5, t); mood = u < .16 ? 'happy' : u < .46 ? 'sly' : 'happy'; tilt = u > .75 ? .12 : tilt }
  if (inL(7, t, .4)) mood = lu(7, t) > .55 ? 'sly' : 'happy';
  c.save(); c.translate(x, y + bob); c.scale(s, s); c.rotate(tilt);
  const glow = mood === 'sly' ? '255,90,120' : '110,230,255';
  const g = c.createRadialGradient(0, 0, 60, 0, 0, 300); g.addColorStop(0, `rgba(${glow},.75)`); g.addColorStop(1, `rgba(${glow},0)`); c.fillStyle = g; c.fillRect(-300, -300, 600, 600);
  // little arms
  const wave = speaking ? Math.sin(t * 11) * 26 : 0;
  line([[-128, 40], [-190, 70], [-196, 10 - wave]], 18, '#3B2F6B'); fillEll(-196, 6 - wave, 24, 24, '#FFFFFF');
  line([[128, 40], [186, 90], [180, 40 + wave * .5]], 18, '#3B2F6B'); fillEll(180, 36 + wave * .5, 24, 24, '#FFFFFF');
  rrect(-136, -216, 272, 432, 52, '#3B2F6B', null, 9); rrect(-114, -188, 228, 376, 34, mood === 'sly' ? '#3A1030' : '#12364F', null, 0); rrect(-38, -206, 76, 14, 7, '#8E80D0', null, 0);
  const col = mood === 'sly' ? '#FF6B8B' : '#7CF2FF';
  const blinkNow = blink(t, .9) && mood !== 'happy';
  for (const ex of [-52, 52]) {
    if (mood === 'happy') line([[ex - 28, -52], [ex, -108], [ex + 28, -52]], 16, col);
    else if (blinkNow) line([[ex - 28, -66], [ex + 28, -66]], 14, col);
    else if (mood === 'sly') { poly([[ex - 32, ex < 0 ? -92 : -66], [ex + 32, ex < 0 ? -66 : -92], ['q', ex, -22, ex - 32, ex < 0 ? -92 : -66]], col, null, 0) }
    else fillEll(ex, -66, mood === 'wide' ? 34 : 26, mood === 'wide' ? 44 : 36, col);
  }
  const op = speaking ? clamp(env('a', t) * 1.25, .05, 1) : 0;
  if (op > .08) { c.beginPath(); c.ellipse(0, 52, 40 + op * 12, 8 + op * 42, 0, 0, 7); c.fillStyle = col; c.fill() }
  else if (mood === 'sly') line([[-56, 40], [4, 92], [60, 28]], 13, col); else line([[-48, 40], [0, 96], [48, 40]], 13, col);
  txt('AI', 0, 150, 40, '#FFFFFF');
  c.restore();
}
// ---------- Kalu ----------
const REST = { e: [16, 150], h: [124, 266], hand: 'rest' }, LOW = { e: [10, 140], h: [60, 250], hand: 'rest' };
function kalu(t, x = KX) {
  let f = { brow: .2, look: [.8, 0], mouth: 'smirk' }, near = REST, far = LOW, lean = 0, nod = 0, tilt = 0, hop = 0, turn = .5, sun = false;
  if (inL(0, t) || t < L[0][1]) {
    if (t < T_SHOUT) { f = { brow: -.3, lid: .4, look: [Math.sin(t * 9) * .9, 0], ...talk('k', t, 1.4, .24) }; near = { e: [90, 70], h: [215, 0], hand: 'open' }; lean = .16; tilt = .1 }
    else if (t < T_GOA) { f = { brow: 1, browUp: 1.4, eye: 1.45, pupil: .35, look: [.2, 0], ...talk('k', t, 1.5, .5) }; near = { e: [-90, 10], h: [-130, -120], hand: 'open' }; far = { e: [110, 10], h: [150, -120], hand: 'open' }; hop = Math.abs(Math.sin(t * 17)) * 18; tilt = -.07 }
    else { sun = true; f = { brow: -.3, browUp: .5, look: [.6, 0], ...talk('k', t, 1.2, .36) }; near = { e: [90, 100], h: [200, 40], hand: 'fist' }; tilt = -.14; lean = -.05; hop = Math.abs(Math.sin(t * 10)) * 8 }
  }
  else if (inL(1, t)) { sun = true; const u = lu(1, t); f = { brow: u > .35 ? -.5 : .2, look: [.85, 0], mouth: u > .35 ? 'flat' : 'smirk' }; tilt = u > .35 ? .06 : -.1 }
  else if (inL(2, t)) { sun = true; const u = lu(2, t), aside = u > .55; f = { brow: aside ? .3 : -.9, browUp: aside ? .8 : 0, look: [.85, 0], ...talk('k', t, 1.3, aside ? .22 : .46) }; near = aside ? { e: [80, 70], h: [140, 40], hand: 'open' } : { e: [90, 30], h: [230, 10], hand: 'point' }; lean = aside ? .02 : .16; hop = aside ? 0 : Math.abs(Math.sin(t * 18)) * 10; tilt = aside ? -.12 : .04 }
  else if (inL(3, t)) { sun = t < T_LIVE; f = { brow: .8, browUp: 1, eye: 1.3, pupil: .4, look: [.85, 0], mouth: 'o', open: .5 } }
  else if (t >= T_L5 && t < T_L6) { const u = lu(4, t), hollow = u > .25 && u < .5; f = { brow: 1, browUp: 1.5, eye: hollow ? 1.1 : 1.6, pupil: hollow ? .3 : .22, tears: u > .5 ? 1 : 0, look: [hollow ? 0 : .8, hollow ? .8 : 0], ...talk('k', t, hollow ? 1 : 1.5, hollow ? .2 : .52) }; near = hollow ? { e: [-80, 20], h: [-80, -190], hand: 'open' } : { e: [-100, 0], h: [-140 - Math.sin(t * 25) * 30, -130], hand: 'open' }; far = hollow ? { e: [90, 0], h: [60, -190], hand: 'open' } : { e: [100, 0], h: [140 + Math.sin(t * 25) * 30, -130], hand: 'open' }; hop = hollow ? 0 : Math.abs(Math.sin(t * 20)) * 20; tilt = hollow ? .14 : Math.sin(t * 16) * .08 }
  else if (inL(5, t)) { const u = lu(5, t); f = u < .4 ? { brow: .4, browUp: .8, eye: 1.15, look: [.85, 0], mouth: u < .16 ? 'smile' : 'flat', wide: .4 } : { brow: 1, browUp: 1.4, eye: 1 + u * .6, pupil: .8 - u * .6, look: [.85, 0], mouth: 'o', open: clamp(u - .3) }; hop = u > .8 ? Math.sin(t * 60) * 3 : 0 }
  else if (t >= T_DOOR && t < T_L8) { f = { brow: 1, browUp: 1.5, eye: 1.6, pupil: .18, look: [.9, -.1], mouth: 'o', open: .85 }; hop = Math.max(0, 1 - Math.abs(t - T_DOOR - .45) / .3) * 60; near = { e: [-90, 0], h: [-130, -110], hand: 'open' }; far = { e: [110, 0], h: [150, -110], hand: 'open' }; lean = -.1 }
  else if (t >= T_L8) { const u = lu(7, t); f = { brow: 1, browUp: 1.3, eye: u > .6 ? 1.55 : 1.25, pupil: u > .6 ? .2 : .45, look: [u > .6 ? 0 : .8, 0], mouth: 'o', open: u > .6 ? .6 : .3 }; near = { e: [40, 120], h: [60, 200], hand: 'rest' }; hop = Math.sin(t * 55) * 2.5 }
  if (!f.closed && blink(t, 1.9) && t > 3 && t < T_L5) f = { ...f, closed: 'flat' };
  kpSeated({ ...KALU, x, y: FLOOR - 245 * KS, s: KS, face: f, arms: { near, far }, lean, nod, headTilt: tilt, hop, stand: 1, turn, sun });
}
// ---------- Dadi ----------
function belan(x, y, rot, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rrect(-130, -30, 260, 60, 24, '#D99A55', null, 6); rrect(-192, -13, 64, 26, 12, '#B87838', null, 5); rrect(128, -13, 64, 26, 12, '#B87838', null, 5); line([[-110, -12], [110, -12]], 6, '#F0BE80', false); c.restore() }
function dadiFig(x, y, s, flip, f, arms, extra = {}) {
  kpSeated({ ...DADI, x, y, s, flip, face: f, arms, stand: 1, turn: .45, ...extra });
}
const hand = (x, y, s, flip, h, hop = 0) => [x + s * (-70 + h[0]) * (flip ? -1 : 1), y - (205 + hop) * s + (-300 + h[1]) * s];
function dadi(t) {
  if (t < T_DOOR) return;
  const u = back((t - T_DOOR) / .38), s = .84, y = FLOOR - 245 * s;
  const x = lerp(1180, t >= T_L8 ? 628 : 812, clamp(u, 0, 1.15)) - (t >= T_L8 ? 0 : 0);
  const yell = inL(6, t), raise = t >= T_L8 ? sm((t - (L[7][2] - .6)) / 1.0) : 0;
  const f = yell ? { brow: -1, eye: 1.2, pupil: .4, look: [-.9, 0], ...talk('d', t, 1.5, .52) } : { brow: -1, lid: .35, look: [-.9, 0], mouth: 'grit' };
  const swing = yell ? Math.sin(t * 15) * .25 : 0;
  const h = t >= T_L8 ? [-135 - raise * 10, -90 - raise * 150] : [-140, -110 + Math.sin(t * 15) * 40];
  const hop = yell ? Math.abs(Math.sin(t * 14)) * 22 : 0;
  shadowBlob(x, FLOOR + 8, 130, 22, .25);
  dadiFig(x, y, s, true, f, { near: { e: [-95, 10], h, hand: 'fist' }, far: yell ? { e: [90, 40], h: [150, -30], hand: 'open' } : { e: [0, 130], h: [-20, 230], hand: 'fist' } }, { hop, lean: yell ? .12 : 0 });
  const p = hand(x, y, s, true, h, hop); belan(p[0], p[1] - 8, -1.25 - swing - raise * .5, .86);
}
// ---------- overlays ----------
function record(t) {
  if (t < T_REC || t >= T_L3) return;
  const u = back((t - T_REC) / .28);
  c.save(); c.translate(W / 2, 560); c.scale(u * .86, u * .86); c.rotate(-.025);
  rrect(-390, -210, 780, 420, 30, '#FFFDF6', null, 8); rrect(-390, -210, 780, 96, 30, '#D7261E', null, 8); txt('DADI KI MAUT : LEAVE RECORD', 0, -161, 42, '#FFFFFF');
  const rows = [['#1  March', 'approved'], ['#2  June', 'approved'], ['#3  September', 'approved'], ['#4  AAJ', '?!']];
  rows.forEach((r, i) => { const a = t - T_REC - .1 - i * .24; if (a < 0) return; const yy = -72 + i * 72; if (i === 3) rrect(-360, yy - 32, 720, 68, 14, '#FFE27A', null, 0); txt(r[0], -330, yy + 2, 42, '#1E1814', 900, 'left'); txt(r[1], 330, yy + 2, 40, i === 3 ? '#D7261E' : '#178A4C', 900, 'right') });
  c.restore();
}
function liveInsert(t) {
  const u = t - T_LIVE;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6A1B6E'); g.addColorStop(.55, '#D1456B'); g.addColorStop(1, '#2B0F3A'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, 900); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.globalAlpha = .13; poly([[0, 0], [170 + Math.sin(t * 3 + i) * 40, -1300], [-170, -1300]], i % 2 ? '#FFE27A' : '#7CF2FF', null, 0) } c.restore();
  const beat = Math.sin(t * 11), zoom = 1 + clamp(u / 3.4) * .1;
  c.save(); c.translate(W / 2, 1180); c.scale(zoom * .94, zoom * .94); c.rotate(Math.sin(t * 5.5) * .03);
  fillEll(0, 420, 330, 70, '#4A1C55');
  const s = 1.0, y = 400 - 245 * s, hx = beat * 46;
  dadiFig(hx, y, s, false, { brow: .2, browUp: .8, closed: Math.sin(t * 2.7) > .2 ? 'happy' : undefined, look: [Math.sin(t * 6), 0], mouth: 'laugh', open: .6 + beat * .3, wide: .34 },
    { near: { e: [-80, -40], h: [-125 + beat * 20, -170], hand: 'open' }, far: { e: [80, -20], h: [135 + beat * 20, -160], hand: 'open' } }, { lean: beat * .09, headTilt: -beat * .13, hop: Math.abs(Math.cos(t * 11)) * 34, turn: .1 });
  c.restore();
  rrect(56, 410, 170, 78, 18, '#E5243B', null, 5); fillEll(96, 449, 14 + Math.sin(t * 9) * 3, 14 + Math.sin(t * 9) * 3, '#FFFFFF'); txt('LIVE', 168, 451, 44, '#FFFFFF');
  rrect(244, 410, 300, 78, 18, 'rgba(0,0,0,.5)', null, 0); txt('dadi_rocks_72', 394, 451, 36, '#FFFFFF');
  for (let i = 0; i < 9; i++) { const p = (t * .55 + i / 9) % 1, x = 940 + Math.sin(t * 3 + i * 2) * 46, y2 = 1420 - p * 760; c.save(); c.globalAlpha = 1 - p; c.translate(x, y2); c.scale(1 + (i % 3) * .2, 1 + (i % 3) * .2); fillEll(-13, -6, 17, 17, '#FF4D79'); fillEll(13, -6, 17, 17, '#FF4D79'); poly([[-29, 0], [29, 0], [0, 34]], '#FF4D79', null, 0); c.restore() }
  if (t >= T_BOSS) { const k = back((t - T_BOSS) / .26); c.save(); c.translate(W / 2, 1385); c.scale(k, k); c.rotate(-.03); rrect(-420, -92, 840, 184, 40, '#FFFFFF', null, 8); fillEll(-320, 0, 60, 60, '#2F4A8C'); txt('BOSS', -320, 2, 30, '#FFFFFF'); txt('Sharma Sir (Boss)', -230, -30, 44, '#1E1814', 900, 'left'); txt('wah aunty ji  \u{1F440}', -230, 36, 44, '#D7261E', 800, 'left'); c.restore() }
}
function sentCard(t) {
  if (t < T_FD || t >= T_DOOR) return;
  const u = back((t - T_FD) / .28);
  c.save(); c.translate(W / 2, 520); c.scale(u, u);
  rrect(-420, -105, 840, 200, 36, '#DCF8C6', null, 7); txt('To: Dadi', -380, -62, 38, '#178A4C', 900, 'left'); txt('Kalu ne aapki FD tod di \u{1F642}', -380, 4, 48, '#1E1814', 800, 'left'); txt('✓✓ seen', 380, 62, 36, t > T_FD + .8 ? '#1B8FD8' : '#8A9A90', 900, 'right');
  c.restore();
  const a = t - T_FD - 1.15; if (a < 0) return;
  const k = back(a / .26), tear = sm((a - .7) / .25) * 46;
  for (const side of [-1, 1]) {
    c.save(); c.translate(W / 2 + side * tear, 755 + (side > 0 ? tear * .5 : 0)); c.scale(k, k); c.rotate(side * tear * .002);
    c.beginPath(); const z = [[0, -150], [18, -90], [-14, -30], [16, 30], [-12, 90], [6, 150]];
    c.moveTo(side * 330, -150); for (const p of z) c.lineTo(p[0], p[1]); c.lineTo(side * 330, 150); c.closePath(); c.clip();
    rrect(-320, -140, 640, 280, 20, '#FFF2C4', null, 8); rrect(-296, -116, 592, 232, 12, '#FFF9E2', null, 4); txt('FIXED DEPOSIT', 0, -68, 48, '#6B3E26'); txt('₹5,00,000', 0, 14, 88, '#1E1814'); txt('holder: Dadi', 0, 84, 34, '#6B3E26', 800);
    c.restore();
  }
}
function leaveCard(t) {
  if (t < T_CARD || t >= T_HIT) return;
  const u = back((t - T_CARD) / .3);
  c.save(); c.translate(W / 2, 560); c.scale(u, u); c.rotate(.018);
  rrect(-420, -165, 840, 330, 30, '#FFFFFF', null, 8); rrect(-420, -165, 840, 100, 30, '#178A4C', null, 8); txt('✓ LEAVE APPROVED', 0, -114, 52, '#FFFFFF');
  txt('Reason:', -380, -10, 44, '#6A6A6A', 800, 'left');
  const full = 'Kalu ka antim sanskar', a = wt(7, /^Kalu/, .7), n = Math.floor(clamp((t - a) / .85) * full.length);
  txt(full.slice(0, n) + (n < full.length && Math.sin(t * 14) > 0 ? '|' : ''), -380, 84, 66, '#D7261E', 900, 'left');
  c.restore();
}
// ---------- last beat: Kalu flat on the floor ----------
function floorScene(t) {
  const u = t - T_HIT;
  c.fillStyle = '#B8794A'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 150) line([[0, y], [W, y]], 5, '#9C623A', false);
  const z = 1 + clamp(u / (DUR - T_HIT)) * .12;
  c.save(); c.translate(W / 2, 1060); c.scale(z, z); c.rotate(-.06);
  fillEll(0, 0, 430, 640, '#3E7C74'); fillEll(0, 0, 370, 570, '#F2E3C2');
  kpSeated({ ...KALU, x: 0, y: 420, s: .9, face: { brow: .9, browUp: .8, closed: 'flat', mouth: 'o', open: .4 }, arms: { near: { e: [-80, 40], h: [-130, -40], hand: 'open' }, far: { e: [80, 40], h: [130, -30], hand: 'open' } }, stand: 1, turn: 0, headTilt: .14 });
  // lump on the head
  fillEll(78, -308, 44, 38, '#C96A5A'); line([[52, -324], [78, -344], [104, -322]], 5, '#1E1814');
  // stars circling
  for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57; star(Math.cos(a) * 175, -315 + Math.sin(a) * 45, 28, '#FFD93B') }
  // the assistant sits on his chest
  bot(t, 14, 130, .46);
  c.restore();
  const k = back((u - .15) / .3); if (k > 0) {
    const flip = u > .66, fk = Math.abs(Math.cos(clamp((u - .54) / .24) * Math.PI));
    c.save(); c.translate(W / 2, 490); c.scale(k, k * (u > .54 && u < .78 ? Math.max(.06, fk) : 1)); c.rotate(-.025);
    rrect(-390, -110, 780, 220, 34, flip ? '#D7261E' : '#FFFFFF', null, 9);
    txt('CHHUTTI', 0, -50, 46, flip ? '#FFFFFF' : '#6A6A6A', 900); txt(flip ? 'HAMESHA KE LIYE' : '3 DIN', 0, 38, flip ? 68 : 84, flip ? '#FFFFFF' : '#1E1814', 900);
    c.restore();
  }
}
function star(x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - 1.57, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 4; c.strokeStyle = '#1E1814'; c.stroke() }
// ---------- camera: [start, zoom, cx, cy, roll, push, only] ----------
let SHOTS = [];
function buildShots() {
  SHOTS = [
    [0, 2.0, 350, 872, -.04, .12, 'k'], [T_SHOUT, 1.35, 430, 900, .05, .1, 'k'], [T_GOA, 2.1, 345, 845, -.06, .1, 'k'],
    [L[1][1] - .05, 1.8, 745, 880, .03, .1, 'a'], [T_REC, 1.1, 540, 780, 0, .06, ''], [T_L3, 1.85, 375, 865, .06, .12, 'k'],
    [T_L4, 1.7, 740, 885, -.03, .1, 'a'], [T_L5, 2.0, 340, 850, .07, .14, 'k'], [T_L5 + 1.35, 1.35, 400, 930, -.05, .12, 'k'],
    [T_L6, 1.75, 750, 885, .02, .12, 'a'], [T_FD, 1.06, 545, 640, 0, .06, ''], [T_DOOR, 1.1, 560, 930, -.03, .06, ''],
    [T_DOOR + 1.1, 1.75, 790, 880, .06, .12, 'd'], [L[6][2] - .75, 1.3, 560, 910, -.04, .08, ''], [T_L8, 1.7, 740, 885, -.02, .08, 'a'],
    [T_CARD, 1.1, 520, 790, 0, .08, '']];
}
function cam(t) {
  let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0]) i++;
  const s = SHOTS[i], nx = i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR, p = clamp((t - s[0]) / Math.max(.6, nx - s[0]));
  const z = s[1] * (1 + s[5] * p), e = clamp((t - s[0]) / .16), blur = i === 0 ? 0 : 1 - e;
  let sx = 0, sy = 0; const shake = (a, d, m) => { if (t >= a && t < a + d) { const k = 1 - (t - a) / d; sx += Math.sin(t * 91) * m * k; sy += Math.cos(t * 73) * m * k } };
  shake(0, .4, 9); shake(T_SHOUT, .7, 15); shake(T_L5 + 1.35, 1.0, 10); shake(T_DOOR, .9, 22);
  const dir = i % 2 ? 1 : -1;
  return { z, cx: s[2] + sx + dir * blur * 150 + Math.sin(t * .9) * 6, cy: s[3] + sy + Math.cos(t * .7) * 5, rot: s[4] * (1 + p * .3), blur, only: s[6] };
}
function rays(x, y, col, t, a = .35) { c.save(); c.translate(x, y); c.globalAlpha = a; for (let i = 0; i < 26; i++) { const g = i / 26 * 6.283 + Math.floor(t * 14) * .11; line([[Math.cos(g) * 600, Math.sin(g) * 820], [Math.cos(g) * 1200, Math.sin(g) * 1500]], 14, col, false) } c.restore() }
function scene(t) {
  const cm = cam(t); c.fillStyle = '#F6C56F'; c.fillRect(0, 0, W, H);
  const gh = cm.blur > .15 ? [0, -1, -.5, .5, 1] : [0];
  for (const gi of gh) {
    c.save(); c.globalAlpha = gi === 0 ? 1 : .2 * cm.blur; c.translate(W / 2, H / 2); c.rotate(cm.rot); c.scale(cm.z, cm.z); c.translate(-cm.cx + gi * cm.blur * 80, -cm.cy);
    world(t, clamp((t - T_DOOR) / .12));
    if (cm.only === '' || cm.only === 'k') { shadowBlob(KX, FLOOR + 8, 130, 22, .25); kalu(t) }
    // while Dadi is in the room the phone floats high above her
    const high = t >= T_DOOR && t < T_L8;
    if (cm.only === '' || cm.only === 'a') { if (t >= T_L8 && cm.only === '') bot(t, 912, 860, .62); else if (!high) bot(t) }
    if (cm.only === '' || cm.only === 'd') dadi(t);
    c.restore();
  }
  if (t >= T_L5 + 1.35 && t < T_L6) rays(W / 2, 900, '#D7261E', t, .5);
  if (t >= T_DOOR && t < T_DOOR + 1.1) rays(W * .75, 900, '#FFFFFF', t, .6);
  if (t >= T_L6 && t < T_FD && lu(5, t) > .16) { const g = c.createRadialGradient(W / 2, 900, 300, W / 2, 900, 1150); g.addColorStop(0, 'rgba(40,0,40,0)'); g.addColorStop(1, 'rgba(40,0,40,.75)'); c.fillStyle = g; c.fillRect(0, 0, W, H) }
}
export function draw(t) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left';
  if (t >= T_HIT) floorScene(t); else if (t >= T_LIVE && t < T_L5) liveInsert(t); else { scene(t); record(t); sentCard(t); leaveCard(t) }
  c.restore();
  for (const tp of [T_SHOUT, T_LIVE, T_DOOR]) { const pf = clamp(1 - Math.abs(t - tp) / .09); if (pf > 0) { c.save(); c.globalAlpha = pf * .45; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() } }
  const hit = t < T_HIT ? clamp(1 - (T_HIT - t) / .08) : clamp(1 - (t - T_HIT) / .18); if (hit > 0) { c.save(); c.globalAlpha = hit; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore() }
  const rows = [[['Jab chhutti ke liye AI se', '#111']], [['JHOOTH', '#D7261E'], [' likhwao', '#111']]];
  c.save(); c.translate(W / 2, 262); c.font = '800 54px Inter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-440, -92, 880, 184, 28); c.fill(); c.lineWidth = 6; c.strokeStyle = '#1E1814'; c.stroke();
  rows.forEach((parts, li) => { const ws = parts.map(p => c.measureText(p[0]).width), tw = ws.reduce((a, b) => a + b, 0); let x = -tw / 2; parts.forEach((p, i) => { c.fillStyle = p[1]; c.fillText(p[0], x, -36 + li * 74); x += ws[i] }) });
  c.restore();
  if (t < T_HIT) captions(groups, t, KEYS, 1580);
}
export const cues = [];
