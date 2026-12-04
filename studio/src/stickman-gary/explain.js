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
// CLEAN MODE (owner 2026-12-05, DEFAULT ON): no outlined boxes, no shadows, no chips/pills behind text. Text sits straight on the board; the key word is coloured; cards are a barely-there tint.
// setClean(false) restores the old outlined-card look (legacy episodes only).
export let CLEAN = true;
export const setClean = (v) => { CLEAN = !!v };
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
  if (CLEAN) { c.save(); c.globalAlpha = a; c.font = `800 30px ${FONT.mono}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = PAL.blue; c.beginPath(); c.arc(x + 12, y + 31, 9, 0, 7); c.fill(); c.fillStyle = isDark(mode) ? PAL.cream : PAL.ink; c.fillText(text.toUpperCase(), x + 36, y + 33); const w0 = c.measureText(text.toUpperCase()).width + 36; c.restore(); return w0 }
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
    c.font = `${size}px ${FONT.head}`; const pad = CLEAN ? 0 : 22, ws = parts.map(p => c.measureText(p.w.toUpperCase()).width + (p.hi ? pad * 2 : 0)); const tw = ws.reduce((a, b) => a + b, 0); const fit = tw > W - 120 ? (W - 120) / tw : 1;
    c.save(); c.globalAlpha = clamp(u * 2.2); c.translate(W / 2, yy); c.scale(z * fit, z * fit); let x = -tw / 2;
    parts.forEach((p, i) => { if (p.hi && CLEAN) c.fillStyle = d ? '#7C95FF' : PAL.blue; else if (p.hi) { c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(x, -size * .58, ws[i], size * 1.16, 22); c.fill(); c.fillStyle = PAL.cream } else c.fillStyle = d ? PAL.cream : PAL.ink; c.textAlign = 'left'; c.fillText(p.w.toUpperCase(), x + (p.hi ? pad : 0), 4); x += ws[i] });
    c.restore()
  }); c.restore() }
// ---------- cards & chips ----------
export function card(x, y, w, h, mode, o = {}) { // rounded card, ink outline + hard offset shadow (the explainer "paper" look)
  const d = isDark(mode), u = o.u == null ? 1 : o.u; if (u <= 0) return; c.save(); c.translate(x + w / 2, y + h / 2); const z = lerp(.9, 1, outBack(u)); c.scale(z, z); c.globalAlpha = clamp(u * 2);
  if (CLEAN) { c.fillStyle = o.fill || (d ? 'rgba(246,239,223,.07)' : 'rgba(27,30,46,.05)'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 30); c.fill(); c.restore(); return }
  c.fillStyle = d ? 'rgba(246,239,223,.16)' : 'rgba(27,30,46,.16)'; c.beginPath(); c.roundRect(-w / 2 + 10, -h / 2 + 12, w, h, 30); c.fill();
  c.fillStyle = o.fill || (d ? PAL.nightCard : '#FFFBF1'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 30); c.fill(); c.lineWidth = 6; c.strokeStyle = o.stroke || (d ? PAL.cream : PAL.ink); c.stroke(); c.restore() }
export function label(text, x, y, mode, o = {}) { c.save(); c.font = `${o.weight || 800} ${o.size || 40}px ${o.font || FONT.body}`; c.fillStyle = o.color || (isDark(mode) ? PAL.cream : PAL.ink); c.textAlign = o.align || 'left'; c.textBaseline = 'middle'; c.globalAlpha = o.a == null ? 1 : o.a; c.fillText(text, x, y); c.restore() }
export function chip(text, x, y, o = {}) { // small blue chip
  if (CLEAN) { c.save(); c.font = `800 ${o.size || 34}px ${FONT.body}`; const w0 = c.measureText(text).width, x0 = x - (o.center ? w0 / 2 : 0); c.fillStyle = o.color || (o.mode === 'cream' ? PAL.blue : '#7C95FF'); c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(text, x0, y); c.fillRect(x0, y + (o.size || 34) * .62, w0, 4); c.restore(); return w0 }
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
  if (CLEAN) { c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round'; const tw2 = parts.reduce((q, p) => q + c.measureText(p).width, 0) + sp * (parts.length - 1); let xx = -tw2 / 2; if (who === 'b' || who === 'k') { c.fillStyle = who === 'b' ? PAL.amber : PAL.blueSoft; c.beginPath(); c.arc(-tw2 / 2 - 34, 4, 13, 0, 7); c.fill() } parts.forEach((p, i) => { const hi = keys.test(p), cw = c.measureText(p).width; c.lineWidth = 16; c.strokeStyle = 'rgba(8,10,22,.88)'; c.strokeText(p, xx, 4); c.fillStyle = hi ? PAL.amber : PAL.cream; c.fillText(p, xx, 4); xx += cw + sp }); c.restore(); return }
  c.fillStyle = 'rgba(15,19,34,.82)'; c.beginPath(); c.roundRect(-tw / 2 - 44, -64, tw + 88, 128, 40); c.fill();
  if (who === 'b' || who === 'k') { c.fillStyle = who === 'b' ? PAL.amber : PAL.blueSoft; c.beginPath(); c.arc(-tw / 2 - 44, -64, 17, 0, 7); c.fill() }
  let x = -tw / 2; c.textBaseline = 'middle'; c.textAlign = 'left'; parts.forEach((p, i) => { const hi = keys.test(p); if (hi) { c.fillStyle = PAL.blue; c.beginPath(); c.roundRect(x, -50, ws[i], 100, 26); c.fill() } c.fillStyle = PAL.cream; c.fillText(p, x + (hi ? 18 : 0), 4); x += ws[i] + sp }); c.restore() }
// ---------- calm-motion helpers ----------
// RULE: nothing in the BACKGROUND moves faster than MAXBG px/s; camera zoom <= 6 %/s; shake amplitude <= 4 px; no full-screen streak fields.
export const MAXBG = 420;
export function drift(t, speed, span) { return ((t * Math.min(speed, MAXBG)) % span) }

// =====================================================================================================
// KIT v2 ELEMENTS (owner 2026-12-05, learned from the kirikaczmarek + facesoffilth reference reels; see
// studio/channels/professor-kaalu/REFERENCES-2.md). Same palette and fonts as above; these add the "what is
// on the board" vocabulary: reaction stamps, number bubbles, leader-line labels, gauge, checklist cards,
// status terminal, faces on objects, section tint, rewind transition.
// =====================================================================================================
const COL = (n) => ({ coral: PAL.coral, mint: PAL.mint, blue: PAL.blue, amber: PAL.amber, ink: PAL.ink, cream: PAL.cream }[n] || n || PAL.blue);
// Reaction STAMP (NOPE! / GENIUS! / NOT MY FAULT!): slams in (scale 1.7 -> 1 with settle), tilted, outlined. Max 2 per reel, attached to an object, never decoration.
export function stamp(text, x, y, o = {}) {
  const u = o.u == null ? 1 : o.u; if (u <= 0) return; const col = COL(o.color || 'coral'), rot = (o.rot == null ? -8 : o.rot) * Math.PI / 180, size = o.size || 56;
  const z = u < .35 ? lerp(1.7, 1, outCubic(u / .35)) : 1 + Math.sin((u - .35) * 14) * .03 * (1 - u);
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(z, z); c.globalAlpha = clamp(u * 4); c.font = `${size}px ${FONT.head}`; const w = c.measureText(text.toUpperCase()).width + 56, h = size * 1.5;
  c.fillStyle = o.fill || (o.mode === 'dark' ? PAL.nightCard : '#FFFBF1'); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 14); c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke(); c.lineWidth = 3; c.beginPath(); c.roundRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text.toUpperCase(), 0, 4); c.restore() }
// Number BUBBLE (-70%, <1%): round chip that pops beside a part. color 'blue' normal, 'amber' only for the beat's wow number.
export function bubble(text, x, y, o = {}) {
  const u = o.u == null ? 1 : o.u; if (u <= 0) return; const r = o.r || 74, col = COL(o.color || 'blue'); c.save(); c.translate(x, y + (1 - outCubic(u)) * 20); const z = outBack(u); c.scale(z, z); c.globalAlpha = clamp(u * 3);
  c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.arc(5, 8, r, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = o.ring || PAL.ink; c.stroke();
  c.font = `${r * .8}px ${FONT.head}`; c.fillStyle = col === PAL.amber ? PAL.ink : PAL.cream; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 3); c.restore() }
// LEADER label: thin line draws from (x1,y1) to (x2,y2) then a small tag with the part name pops at the end.
export function leader(x1, y1, x2, y2, text, mode, o = {}) {
  const u = o.u == null ? 1 : o.u; if (u <= 0) return; const d = isDark(mode), lu = pr(u, 0, .6), tu = pr(u, .5, 1); c.save(); c.lineWidth = 5; c.strokeStyle = d ? PAL.cream : PAL.ink; c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, outCubic(lu)), lerp(y1, y2, outCubic(lu))); c.stroke(); c.fillStyle = d ? PAL.cream : PAL.ink; c.beginPath(); c.arc(x1, y1, 9, 0, 7); c.fill();
  if (tu > 0) { c.translate(x2, y2); const z = outBack(tu); c.scale(z, z); c.font = `800 ${o.size || 30}px ${FONT.body}`; const w = c.measureText(text.toUpperCase()).width + 36, h = (o.size || 30) * 1.7, left = o.side === 'left'; c.fillStyle = o.fill || PAL.blue; c.beginPath(); c.roundRect(left ? -w : 0, -h / 2, w, h, 12); c.fill(); c.fillStyle = PAL.cream; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text.toUpperCase(), left ? -w / 2 : w / 2, 2) } c.restore() }
// GAUGE (pH, meter, risk): semicircle with segments, needle animates to value f (0..1). o.rainbow for pH-style scales (the one allowed multi-colour element).
export function gauge(cx, cy, r, f, mode, o = {}) {
  const d = isDark(mode), u = o.u == null ? 1 : o.u; if (u <= 0) return; c.save(); c.translate(cx, cy); c.globalAlpha = clamp(u * 3); const segs = 7, cols = o.rainbow ? ['#E8553D', '#F08A3A', '#F5B63A', '#7BC367', '#2FA37A', '#334FB4', '#6B3FA0'] : [PAL.coral, PAL.amber, PAL.mint, PAL.mint, PAL.blue, PAL.blue, PAL.blueSoft];
  for (let i = 0; i < segs; i++) { const a0 = Math.PI + i * Math.PI / segs + .02, a1 = Math.PI + (i + 1) * Math.PI / segs - .02; c.beginPath(); c.arc(0, 0, r, a0, a1); c.arc(0, 0, r * .62, a1, a0, true); c.closePath(); c.fillStyle = cols[i]; c.fill() }
  const ang = Math.PI + clamp(f * outCubic(pr(u, .1, 1))) * Math.PI; c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = d ? PAL.cream : PAL.ink; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ang) * r * .82, Math.sin(ang) * r * .82); c.stroke(); c.fillStyle = d ? PAL.cream : PAL.ink; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill();
  if (o.left) label(o.left, -r, 38, mode, { size: 28, align: 'center' }); if (o.right) label(o.right, r, 38, mode, { size: 28, align: 'center' }); if (o.value) label(o.value, 0, 92, mode, { size: 64, align: 'center', font: FONT.head, weight: 400 }); c.restore() }
// CHECKLIST cards (STRONG SMELL / ITCHING ...): rows slide in staggered. items: [{text, kind:'warn'|'bad'|'ok'|'info'}].
export function checkRows(items, x, y, w, t, t0, mode, o = {}) {
  items.forEach((it, i) => { const u = pr(t, t0 + i * .35, t0 + i * .35 + .4); if (u <= 0) return; const h = o.h || 108, yy = y + i * (h + 24), k = { warn: PAL.amber, bad: PAL.coral, ok: PAL.mint, info: PAL.blueSoft }[it.kind || 'info'];
    card(x + (1 - outCubic(u)) * 140, yy, w, h, mode, { u: 1 }); c.save(); c.globalAlpha = clamp(u * 3); const gx = x + (1 - outCubic(u)) * 140; c.fillStyle = k; c.beginPath(); c.arc(gx + 62, yy + h / 2, 30, 0, 7); c.fill(); c.fillStyle = PAL.ink; c.font = `${44}px ${FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(it.kind === 'ok' ? 'v' : it.kind === 'bad' ? 'x' : '!', gx + 62, yy + h / 2 + 3); c.restore(); label(it.text.toUpperCase(), gx + 118, yy + h / 2 + 2, mode, { size: 42, weight: 800 }) }) }
// TERMINAL panel (SCANNING... / SYSTEM OK): mono text types out, 4 status lights turn mint when ok=true.
export function terminal(x, y, w, h, lines, t, t0, o = {}) {
  const u = pr(t, t0, t0 + .35); if (u <= 0) return; c.save(); c.translate(x + w / 2, y + h / 2); const z = outBack(u); c.scale(z, z); c.fillStyle = '#0B0F1E'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.fill(); c.lineWidth = 6; c.strokeStyle = PAL.cream; c.stroke();
  let n = Math.floor(Math.max(0, t - t0 - .3) * 28); c.font = `700 36px ${FONT.mono}`; c.textAlign = 'left'; c.textBaseline = 'middle'; lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, n)); n -= ln.length + 4; c.fillStyle = i === 0 ? (o.ok ? PAL.mint : PAL.amber) : PAL.muteDark; c.fillText(s, -w / 2 + 36, -h / 2 + 60 + i * 52) });
  for (let i = 0; i < 4; i++) { c.fillStyle = o.ok && t - t0 > .9 + i * .15 ? PAL.mint : 'rgba(246,239,223,.2)'; c.beginPath(); c.arc(-90 + i * 60, h / 2 - 46, 16, 0, 7); c.fill() } c.restore() }
// FACE on any round-ish object (bacteria, bottle, pineapple): mood 'happy'|'sad'|'angry'|'shock'|'proud'. Blinks every ~3 s. Cx,cy = face centre, s = scale (1 = 100 px wide).
export function faceOn(cx, cy, s, mood, t, o = {}) {
  c.save(); c.translate(cx, cy); c.scale(s, s); const blink = (t % 3.1) > 3.0 ? .12 : 1, ink = o.ink || PAL.ink; c.fillStyle = ink; c.strokeStyle = ink; c.lineWidth = 6; c.lineCap = 'round';
  [-22, 22].forEach(ex => { c.beginPath(); c.ellipse(ex, 0, mood === 'shock' ? 11 : 8, (mood === 'shock' ? 15 : 10) * blink, 0, 0, 7); c.fill() });
  if (mood === 'angry') { c.beginPath(); c.moveTo(-36, -22); c.lineTo(-10, -12); c.moveTo(36, -22); c.lineTo(10, -12); c.stroke() }
  if (mood === 'sad') { c.beginPath(); c.moveTo(-34, -16); c.lineTo(-12, -24); c.moveTo(34, -16); c.lineTo(12, -24); c.stroke() }
  c.beginPath(); if (mood === 'happy' || mood === 'proud') c.arc(0, 8, 24, .15 * Math.PI, .85 * Math.PI); else if (mood === 'sad' || mood === 'angry') c.arc(0, 38, 22, 1.15 * Math.PI, 1.85 * Math.PI); else c.ellipse(0, 30, 11, 15, 0, 0, 7); c.stroke(); c.restore() }
// SECTION TINT: soft wash over the board that changes per section (cream family: warm / lavender / mint / rose). Keeps the signature board, adds the reference reels' per-section colour change.
export function tint(W, H, name, a = .22) { const col = { warm: '#F5B63A', lavender: '#B9A6F0', mint: '#8FD6B8', rose: '#F2A7B5', sky: '#9CC4F5' }[name] || name; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore() }
// REWIND transition ("so let's rewind and start from the beginning"): u 0..1 glitch bars + timer counting down. Use over a 0.8 s cut; calm: no flashing.
export function rewind(W, H, u, mode = 'dark') { if (u <= 0 || u >= 1) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .55 * Math.sin(u * Math.PI); c.fillStyle = '#2A1F4A'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const y = rnd(i + Math.floor(u * 6)) * H, hh = 8 + rnd(i * 3) * 34, off = (rnd(i * 7 + Math.floor(u * 6)) - .5) * 60; c.globalAlpha = .5 * Math.sin(u * Math.PI); c.fillStyle = PAL.cream; c.fillRect(off, y, W, hh) }
  c.globalAlpha = Math.min(1, Math.sin(u * Math.PI) * 2); c.fillStyle = PAL.cream; c.font = `${86}px ${FONT.head}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('<< REWIND', 70, 150); c.textAlign = 'right'; c.font = `700 44px ${FONT.mono}`; c.fillText('00:00:' + String(Math.round((1 - u) * 8)).padStart(2, '0'), W - 70, 150); c.restore() }

// =====================================================================================================
// REFERENCE-DRIVEN ADDITIONS (owner 2026-12-05, from the kirikaczmarek + facesoffilth reels; see channels/funwithken/REFERENCE-LESSONS.md)
// Clean mode allows exactly two filled shapes: the MEANING BANNER (green = good, red = bad, no outline) and the GOLD POSTER headline (text only).
// =====================================================================================================
// MEANING BANNER: flat filled strip behind ONE key phrase; green = works/safe, red = bad/danger, blue = neutral. Slams in from the left. Max one on screen.
export function banner(text, x, y, o = {}) {
  const u = o.u == null ? 1 : o.u; if (u <= 0) return; const col = { green: PAL.mint, red: PAL.coral, blue: PAL.blue }[o.kind || 'green'] || o.kind, size = o.size || 96;
  c.save(); c.font = `${size}px ${FONT.head}`; const w = c.measureText(text.toUpperCase()).width + 70, h = size * 1.32; c.translate(x + (1 - outCubic(u)) * -260, y); c.globalAlpha = clamp(u * 3);
  c.fillStyle = col; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 12); c.fill(); c.fillStyle = PAL.cream; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text.toUpperCase(), 0, 4); c.restore() }
// GOLD POSTER headline: big condensed caps, gold gradient fill, dark stroke, slams in (scale 1.5 -> 1) with a thin ruler underline. Text only, no box.
export function poster(text, x, y, o = {}) {
  const u = o.u == null ? 1 : o.u; if (u <= 0) return; const size = o.size || 150, z = u < .3 ? lerp(1.5, 1, outCubic(u / .3)) : 1 + Math.sin((u - .3) * 12) * .02 * (1 - u);
  c.save(); c.translate(x, y); c.scale(z, z); c.globalAlpha = clamp(u * 4); c.font = `${size}px ${FONT.head}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const t = text.toUpperCase(), w = c.measureText(t).width; const fit = w > 940 ? 940 / w : 1; c.scale(fit, fit);
  c.lineJoin = 'round'; c.lineWidth = size * .09; c.strokeStyle = 'rgba(10,14,34,.9)'; c.strokeText(t, 0, 0); const g = c.createLinearGradient(0, -size * .5, 0, size * .5); g.addColorStop(0, '#FFE49A'); g.addColorStop(.55, '#F5B63A'); g.addColorStop(1, '#C98410'); c.fillStyle = g; c.fillText(t, 0, 0);
  c.fillStyle = 'rgba(246,239,223,.55)'; c.fillRect(-w / 2 * clamp(u * 1.4), size * .56, w * clamp(u * 1.4), 4); c.restore() }
