// Kit v2 demo/test episode: renders each new explain.js element. Not a reel.
import { W, H, bind } from './engine.js';
import * as X from './explain.js';
let c; export const DUR = 6;
export function init(cx) { c = cx; bind(c); X.bindExplain(c) }
export function draw(t) {
  const m = t < 3 ? 'cream' : 'dark'; X.board(W, H, m, t);
  if (t < 3) { X.tint(W, H, 'lavender', .18); X.tag('FACTORY #1', 56, 150, m); X.bubble('-70%', 300, 520, { u: X.pr(t, .3, .8) }); X.leader(300, 600, 620, 760, 'Seminal vesicles', m, { u: X.pr(t, .6, 1.4) }); X.stamp('NOPE!', 760, 440, { u: X.pr(t, 1, 1.5), mode: m });
    X.gauge(540, 1150, 330, .72, m, { u: X.pr(t, .4, 1.4), rainbow: true, left: 'ACID', right: 'ALKALINE', value: 'pH 4.2' }); X.faceOn(540, 1500, 1.6, t < 1.5 ? 'sad' : 'proud', t) }
  else { const s = t - 3; X.tag('THE SYSTEM', 56, 150, m); X.checkRows([{ text: 'Strong smell', kind: 'warn' }, { text: 'Itching', kind: 'bad' }, { text: 'Clear', kind: 'ok' }], 100, 300, 880, s, .2, m); X.terminal(100, 900, 880, 360, ['SCANNING...', 'pH 4.2 - guards active'], s, 1.2, { ok: s > 1.8 }); X.rewind(W, H, X.pr(s, 2.2, 3)) }
}
export const cues = [];
