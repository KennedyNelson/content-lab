// PROFESSOR KAALU SIGNATURE EXPLAINER KIT (owner-approved direction 2026-11-29). Use for EVERY explanation beat / diagram / counter.
// Spec and reasons: studio/channels/professor-kaalu/EXPLAINER-STYLE.md. Do not invent new colours or fonts for explainer beats; extend this file instead.
export const PAL = {
  cream: '#F6EFDF', creamDeep: '#EADFC6', ink: '#1B1E2E', night: '#0F1322', nightCard: '#1A2036',
  blue: '#334FB4',            // SIGNATURE accent: pop text chips, highlighted words, active elements, progress
  blueSoft: '#8FA3F0',        // blue on dark boards when only text/line needs contrast
  amber: '#F5B63A',           // WOW numbers only (one per beat)
  coral: '#E8553D',           // danger / karma / wrong
  mint: '#2FA37A',            // correct / safe
  mute: 'rgba(27,30,46,.55)', muteDark: 'rgba(246,239,223,.55)'
};
export const FONT = { head: 'Anton', body: 'Inter', mono: 'DejaVu Sans Mono' };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
export const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u) };
export const pr = (t, a, b) => clamp((t - a) / (b - a));
export const outBack = (u) => { u = clamp(u); const k = 1.45; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2) };
export const outCubic = (u) => 1 - Math.pow(1 - clamp(u), 3);
let c;
export function bindExplain(ctx) { c = ctx }
const isDark = (m) => m === 'dark';
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
// ---------- board ----------
// mode 'cream' | 'dark'. Calm: slow-drifting dot grid (max 14 px/s), soft vignette.
export function board(W, H, mode, t = 0) {
  const d = isDark(mode); c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, d ? '#131931' : '#F9F3E6'); g.addColorStop(1, d ? '#0B0F1E' : '#EFE5CF'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = d ? 'rgba(246,239,223,.07)' : 'rgba(27,30,46,.09)'; const s = 54, ox = (t * 10) % s, oy = (t * 6) % s;
  for (let x = -s + ox; x < W + s; x += s) for (let y = -s + oy; y < H + s; y += s) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill() }
  const v = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, d ? 'rgba(0,0,0,.35)' : 'rgba(120,90,40,.12)'); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore();
}
// ---------- header furniture ----------
export function tag(text, x, y, mode, a = 1) { // blue pill (top-left)
  c.save(); c.globalAlpha = a; c.font = `800 34px ${FONT.body}`; const w = c.measureText(text).width + 56; c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(x, y, w, 62, 31); c.fill(); c.fillStyle = PAL.cream; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(text, x + 28, y + 33); c.restore(); return w }
export function source(text, W, y, mode, a = 1) { // mono citation, top-right (credibility line)
  c.save(); c.globalAlpha = a; c.font = `700 28px ${FONT.mono}`; c.fillStyle = isDark(mode) ? PAL.muteDark : PAL.mute; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(text, W - 56, y); c.restore() }
export function progress(W, y, f, mode) { // thin top progress bar
  c.save(); c.fillStyle = isDark(mode) ? 'rgba(246,239,223,.16)' : 'rgba(27,30,46,.14)'; c.beginPath(); c.roundRect(56, y, W - 112, 10, 5); c.fill(); c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(56, y, Math.max(10, (W - 112) * clamp(f)), 10, 5); c.fill(); c.restore() }
// ---------- headline ----------
// lines: array of strings, *word* marks a blue chip word. t0 = start time. Pops in with soft overshoot (0.4 s), each line staggered 0.12 s.
export function headline(lines, W, y, t, t0, mode, size = 118) {
  const d = isDark(mode); c.save(); c.textBaseline = 'middle'; lines.forEach((ln, li) => {
    const u = pr(t, t0 + li * .12, t0 + li * .12 + .4); if (u <= 0) return; const z = lerp(.86, 1, outBack(u)), yy = y + li * size * 1.12 + (1 - outCubic(u)) * 26;
    const parts = ln.split(/(\*[^*]+\*)/).filter(Boolean).map(p => p.startsWith('*') ? { w: p.slice(1, -1), hi: true } : { w: p, hi: false });
    c.font = `${size}px ${FONT.head}`; const pad = 22, ws = parts.map(p => c.measureText(p.w.toUpperCase()).width + (p.hi ? pad * 2 : 0)); const tw = ws.reduce((a, b) => a + b, 0); const fit = tw > W - 120 ? (W - 120) / tw : 1;
    c.save(); c.globalAlpha = clamp(u * 2.2); c.translate(W / 2, yy); c.scale(z * fit, z * fit); let x = -tw / 2;
    parts.forEach((p, i) => { if (p.hi) { c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(x, -size * .58, ws[i], size * 1.16, 22); c.fill(); c.fillStyle = PAL.cream } else c.fillStyle = d ? PAL.cream : PAL.ink; c.textAlign = 'left'; c.fillText(p.w.toUpperCase(), x + (p.hi ? pad : 0), 4); x += ws[i] });
    c.restore()
  }); c.restore() }
// ---------- cards & chips ----------
export function card(x, y, w, h, mode, o = {}) { // rounded card, ink outline + hard offset shadow (the explainer "paper" look)
  const d = isDark(mode), u = o.u == null ? 1 : o.u; if (u <= 0) return; c.save(); c.translate(x + w / 2, y + h / 2); const z = lerp(.9, 1, outBack(u)); c.scale(z, z); c.globalAlpha = clamp(u * 2);
  c.fillStyle = d ? 'rgba(246,239,223,.16)' : 'rgba(27,30,46,.16)'; c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 12, w, h, 30); c.fill();
  c.fillStyle = o.fill || (d ? PAL.nightCard : '#FFFBF1'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 30); c.fill(); c.lineWidth = 6; c.strokeStyle = o.stroke || (d ? PAL.cream : PAL.ink); c.stroke(); c.restore() }
export function label(text, x, y, mode, o = {}) { c.save(); c.font = `${o.weight || 800} ${o.size || 40}px ${o.font || FONT.body}`; c.fillStyle = o.color || (isDark(mode) ? PAL.cream : PAL.ink); c.textAlign = o.align || 'left'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; c.fillText(text, x, y); c.restore() }
export function chip(text, x, y, o = {}) { // small blue chip
  c.save(); c.font = `800 ${o.size || 34}px ${FONT.body}`; const w = c.measureText(text).width + 44, h = (o.size || 34) * 1.6; c.fillStyle = o.fill || PAL.blue; c.beginPath(); c.roundRect(x - (o.center ? w / 2 : 0), y - h / 2, w, h, h / 2); c.fill(); c.fillStyle = o.color || PAL.cream; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(text, x - (o.center ? w / 2 : 0) + 22, y + 2); c.restore(); return w }
// big wow number, one per beat, amber with count-up. value, decimals, suffix.
export function bigNumber(value, x, y, mode, o = {}) { const u = o.u == null ? 1 : o.u; if (u <= 0) return; const v = value * outCubic(u); c.save(); c.translate(x, y); const z = lerp(.88, 1, outBack(pr(u, 0, .35))); c.scale(z, z); c.font = `${o.size || 230}px ${FONT.head}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; const txt = (o.decimals ? v.toFixed(o.decimals) : Math.round(v).toLocaleString('en-US')) + (o.suffix || ''); c.lineWidth = 14; c.strokeStyle = isDark(mode) ? PAL.night : PAL.cream; c.lineJoin = 'round'; c.strokeText(txt, 0, 0); c.fillStyle = PAL.amber; c.fillText(txt, 0, 0); c.restore() }
// horizontal comparison bar (value 0..1 of max). highlight = blue, else ink/cream.
export function bar(x, y, w, h, f, mode, o = {}) { c.save(); const d = isDark(mode); c.fillStyle = d ? 'rgba(246,239,223,.14)' : 'rgba(27,30,46,.12)'; c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill(); const ww = Math.max(h, w * clamp(f)); c.fillStyle = o.color || PAL.blue; c.beginPath(); c.roundRect(x, y, ww, h, h / 2); c.fill(); c.restore() }
// ---------- speaker-coded caption (use over stories and over boards) ----------
// Calm lower-third: ink pill, cream text, key words as blue chips. who: 'k' | 'b' | 'n' -> small speaker dot colour (Kalu cream-ringed blue, Battery amber, narrator none).
export function caption(groups, t, keys, W, y, who) {
  let g = null; for (const k of groups) if (t >= k.s - .03 && t < k.e) g = k; if (!g) return;
  const u = clamp((t - g.s) / .14), z = lerp(.94, 1, outBack(u)); c.save(); c.translate(W / 2, y); c.scale(z, z); c.globalAlpha = clamp(u * 3);
  c.font = `800 74px ${FONT.body}`; const parts = g.txt.split(' '), sp = 22, ws = parts.map(p => c.measureText(p).width + (keys.test(p) ? 36 : 0)); const tw = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1); const fit = tw > 900 ? 900 / tw : 1; c.scale(fit, fit);
  c.fillStyle = 'rgba(15,19,34,.82)'; c.beginPath(); c.roundRect(-tw / 2 - 44, -64, tw + 88, 128, 40); c.fill();
  if (who === 'b' || who === 'k') { c.fillStyle = who === 'b' ? PAL.amber : PAL.blueSoft; c.beginPath(); c.arc(-tw / 2 - 44, -64, 17, 0, 7); c.fill() }
  let x = -tw / 2; c.textBaseline = 'middle'; c.textAlign = 'left'; parts.forEach((p, i) => { const hi = keys.test(p); if (hi) { c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(x, -50, ws[i], 100, 26); c.fill() } c.fillStyle = PAL.cream; c.fillText(p, x + (hi ? 18 : 0), 4); x += ws[i] + sp }); c.restore() }
// ---------- calm-motion helpers ----------
// RULE: nothing in the BACKGROUND moves faster than MAXBG px/s; camera zoom <= 6 %/s; shake amplitude <= 4 px; no full-screen streak fields.
export const MAXBG = 420;
export function drift(t, speed, span) { return ((t * Math.min(speed, MAXBG)) % span) }
