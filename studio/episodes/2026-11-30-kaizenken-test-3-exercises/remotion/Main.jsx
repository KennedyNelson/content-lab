import React, {useState, useEffect} from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, Easing, delayRender, continueRender} from 'remotion';
import words from '../public/words.json';

const NAVY = '#0F1322', NAVY2 = '#131931', BLUE = '#334FB4', AMBER = '#F5B63A', MINT = '#2FA37A', CREAM = '#F6EFDF';
const FPS = 30;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const pr = (t, a, b) => clamp((t - a) / (b - a));

// ---- cues (edit time in seconds) ----
const HEAD = [
  [0.10, 1.95, [['3 DAYS', 1], ['A WEEK']]],
  [2.00, 4.30, [['1 HOUR', 1], ['SESSION']]],
  [5.60, 7.90, [['ELITE', 1], ['PHYSIQUE']]],
  [8.55, 11.40, [['9-5 JOB', 1], ['4 YEARS']]],
  [14.25, 16.20, [['NOT'], ['COMPLICATED', 1]]],
  [16.40, 18.80, [['NO TIME FOR'], ['THE GYM?', 1]]],
  [20.05, 22.60, [['BUILD'], ['AT HOME', 1]]],
  [30.80, 33.25, [['NOT'], ['1,000 VARIATIONS', 1]]],
  [33.35, 35.30, [['FOCUS ON'], ['THE BASICS', 1]]],
  [35.55, 37.60, [['STICK WITH IT', 1]]],
];
const BOARD = [22.95, 29.75];
const CARDS = [
  {t: 24.80, title: 'PUSH-UPS', sub: 'CHEST · TRICEPS', n: '01', icon: 'push'},
  {t: 25.85, title: 'PULL-UPS', sub: 'BACK · BICEPS', n: '02', icon: 'pull'},
  {t: 27.50, title: 'BODYWEIGHT SQUATS', sub: 'LEGS · GLUTES', n: '03', icon: 'squat'},
];

// ---- caption chunks (max 2 words, never across a long gap) ----
const chunks = (() => {
  const out = []; let cur = [];
  const flush = () => { if (cur.length) { out.push(cur); cur = []; } };
  words.forEach((w, i) => {
    const prev = words[i - 1];
    if (prev && w.s - prev.s > 0.9) flush();
    cur.push(w);
    if (cur.length === 2 || /[.,?!:]$/.test(w.w)) flush();
  });
  flush();
  return out.map((c, i, a) => ({words: c, s: c[0].s, e: i + 1 < a.length ? Math.min(a[i + 1][0].s, c[c.length - 1].s + 0.9) : c[c.length - 1].s + 0.9}));
})();

const Fonts = ({children}) => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      new FontFace('Anton', `url(${staticFile('fonts/Anton-Regular.ttf')})`).load(),
      new FontFace('Inter', `url(${staticFile('fonts/Inter.ttf')})`, {weight: '100 900'}).load(),
    ]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(h); });
  }, [h]);
  return children;
};

const Headline = ({t}) => HEAD.map(([a, b, parts], i) => {
  if (t < a - 0.02 || t > b + 0.2) return null;
  const inn = ease(pr(t, a, a + 0.22)), out = 1 - pr(t, b, b + 0.18);
  return (
    <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: inn * out, transform: `translateY(${(1 - inn) * -26}px) scale(${0.94 + 0.06 * inn})`}}>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', background: 'rgba(15,19,34,0.90)', borderRadius: 24, padding: '12px 26px', boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
        {parts.map(([txt, key], j) => (
          <span key={j} style={{fontFamily: 'Anton', fontSize: 84, lineHeight: 1.05, letterSpacing: 1, color: '#fff', background: key ? BLUE : 'transparent', borderRadius: 14, padding: key ? '2px 16px' : 0, whiteSpace: 'nowrap'}}>{txt}</span>
        ))}
      </div>
    </div>
  );
});

const Captions = ({t}) => {
  const c = chunks.find((k) => t >= k.s - 0.02 && t < k.e);
  if (!c) return null;
  const inn = ease(pr(t, c.s, c.s + 0.1));
  const active = c.words.reduce((acc, w, i) => (t >= w.s - 0.02 ? i : acc), 0);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1478, height: 84, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, transform: `translateY(${(1 - inn) * 14}px) scale(${0.96 + 0.04 * inn})`, opacity: inn}}>
      {c.words.map((w, i) => (
        <span key={i} style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 62, color: '#fff', background: i === active ? BLUE : 'transparent', borderRadius: 18, padding: '0 18px', lineHeight: '84px', textShadow: '0 3px 14px rgba(0,0,0,0.5)', opacity: i === active ? 1 : 0.62, whiteSpace: 'nowrap'}}>{w.w.replace(/[.,?!:]+$/, '')}</span>
      ))}
    </div>
  );
};

const Icon = ({kind}) => {
  const p = {stroke: NAVY, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none'};
  return (
    <svg width="150" height="150" viewBox="0 0 150 150">
      {kind === 'push' && (<g {...p}><circle cx="30" cy="64" r="10" /><path d="M42 74 L122 98 M50 76 L50 110 M18 112 H138" /></g>)}
      {kind === 'pull' && (<g {...p}><path d="M22 24 H128" /><circle cx="75" cy="52" r="10" /><path d="M60 68 L50 24 M90 68 L100 24 M60 68 H90 M75 68 V108 M75 108 L64 136 M75 108 L86 136" /></g>)}
      {kind === 'squat' && (<g {...p}><circle cx="72" cy="30" r="10" /><path d="M72 42 L62 82 L98 92 L86 126 M68 56 L108 58 M38 130 H124" /></g>)}
    </svg>
  );
};

const Board = ({t}) => {
  const [a, b] = BOARD;
  if (t < a || t > b + 0.35) return null;
  const inn = ease(pr(t, a, a + 0.28)), out = ease(pr(t, b, b + 0.3));
  const y = (1 - inn) * 1920 + out * -1920;
  const f = pr(t, a, b);
  const hl = ease(pr(t, a + 0.15, a + 0.55));
  return (
    <AbsoluteFill style={{transform: `translateY(${y}px)`, background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY2} 100%)`}}>
      <div style={{position: 'absolute', left: 72, top: 262, background: BLUE, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 30, letterSpacing: 3, padding: '10px 26px', borderRadius: 999}}>BODYWEIGHT BASICS</div>
      <div style={{position: 'absolute', left: 72, right: 72, top: 342, height: 8, borderRadius: 4, background: 'rgba(246,239,223,0.14)'}}><div style={{width: `${f * 100}%`, height: '100%', borderRadius: 4, background: BLUE}} /></div>
      <div style={{position: 'absolute', left: 72, top: 392, opacity: hl, transform: `translateY(${(1 - hl) * 30}px)`, fontFamily: 'Anton', fontSize: 124, lineHeight: 1.02, color: '#fff', letterSpacing: 1}}>
        <div>THE ONLY</div>
        <div><span style={{color: AMBER}}>3</span> EXERCISES</div>
      </div>
      {CARDS.map((c, i) => {
        const u = ease(pr(t, c.t - 0.12, c.t + 0.2));
        const top = 700 + i * 278;
        return (
          <div key={i} style={{position: 'absolute', left: 72, width: 936, top, height: 250, opacity: u, transform: `translateY(${(1 - u) * 50}px) scale(${0.96 + 0.04 * u})`, background: CREAM, borderRadius: 30, boxShadow: '10px 10px 0 rgba(0,0,0,0.38)', display: 'flex', alignItems: 'center', padding: '0 36px', gap: 30}}>
            <div style={{width: 170, height: 170, borderRadius: 85, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `4px solid ${NAVY}`}}><Icon kind={c.icon} /></div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: 'Anton', fontSize: c.title.length > 12 ? 66 : 80, color: NAVY, letterSpacing: 1, lineHeight: 1.05}}>{c.title}</div>
              <div style={{fontFamily: '"DejaVu Sans Mono", monospace', fontWeight: 700, fontSize: 30, color: BLUE, letterSpacing: 2, marginTop: 8}}>{c.sub}</div>
            </div>
            <div style={{fontFamily: 'Anton', fontSize: 100, color: 'rgba(15,19,34,0.18)'}}>{c.n}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Main = () => {
  const frame = useCurrentFrame(); const t = frame / FPS;
  const push = 1 + 0.05 * (1 - ease(pr(t, 0, 0.5)));
  return (
    <Fonts>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY2} 100%)`}}>
        <div style={{position: 'absolute', left: 140, top: 480, width: 800, height: 800, borderRadius: 400, background: 'radial-gradient(circle, rgba(51,79,180,0.30) 0%, rgba(51,79,180,0) 68%)'}} />
        <div style={{position: 'absolute', left: 202, top: 250, width: 676, height: 1202, borderRadius: 46, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.55)', border: '2px solid rgba(255,255,255,0.10)', transform: `scale(${push})`}}>
          <OffthreadVideo src={staticFile('edit_g.mp4')} muted style={{width: 676, height: 1202, objectFit: 'cover'}} />
        </div>
        <Headline t={t} />
        <Captions t={t} />
        <Board t={t} />
        <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(t / 39.4) * 100}%`, background: BLUE, opacity: 0.9}} />
      </AbsoluteFill>
    </Fonts>
  );
};
