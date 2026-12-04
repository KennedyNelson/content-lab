<!-- MIRROR of professor-kaalu/EXPLAINER-STYLE.md for FunWithKen. Source of truth: professor-kaalu/EXPLAINER-STYLE.md. -->
# Professor Kaalu: SIGNATURE EXPLAINER STYLE (fixed template, owner brief 2026-11-29)
Every explanation beat, diagram, counter and caption in every reel uses this system so viewers recognise us instantly. Code: `studio/src/stickman-gary/explain.js` (import it, do not re-invent colours or fonts). Evidence and per-reel analysis: `REFERENCES.md`. When the owner changes anything, edit this file AND explain.js in the same session.

## 1. Boards (two modes, pick per reel or per beat)
- CREAM board: #F6EFDF with a faint dot grid (drifts max 14 px/s), warm vignette, ink text #1B1E2E. Default for knowledge, puzzles, coding, "how it works".
- DARK board: deep navy #0F1322 to #131931, cream text #F6EFDF. Default for science, body, space, serious or dramatic facts and anything with glowing diagrams.
- Never pure white or pure black. Mixing modes inside one reel is fine only at a clear section change (same cut as a new beat).

## 2. Palette (fixed)
- Signature accent BLUE #334FB4: popping headline words (as filled chips with cream text), key caption words, tags, progress bar, the active element of any diagram. On dark boards use blue as a filled chip/pill (never as thin text); thin text/lines use soft blue #8FA3F0.
- AMBER #F5B63A: the ONE wow number per beat (count-up), nothing else.
- CORAL #E8553D: danger, wrong, karma hitting. MINT #2FA37A: correct, safe. Greys only from ink/cream at low alpha.
- Rule: at most two accent colours visible in one frame (blue plus one of amber/coral/mint).

## 3. Type
- Headline: Anton, ALL CAPS, 118 px, 1 to 2 lines, centred high on the board (y about 330 to 470). The key word is a blue rounded chip with cream text (reference: after_hour.notes, gaingoat).
- Body labels: Inter 800 (card titles 40 px), small mono (DejaVu Sans Mono 28 px) for citations and units.
- Wow number: Anton about 230 px, amber with a board-coloured stroke, counts up in 0.9 s.
- Captions (word-synced): Inter 800 74 px cream on an ink pill at the lower third (y about 1690), max 2 words per beat, key words as blue chips, small speaker dot (Battery amber, Kalu soft blue, narrator none). Captions are English. No black-outline yellow captions on this account.
- Furniture: blue TAG pill top-left (e.g. "FACT 3/150", "WHAT IF", "KARMA"), mono SOURCE line top-right (e.g. "RED BULL STRATOS 2012"), thin blue progress bar under it. The source line is mandatory on every fact reel (credibility, reference: gaingoat, blue.repclan, getprimefitapp).

## 4. Elements and motion
- Cards: rounded 30 px, 6 px ink outline, hard offset shadow, pop in with soft overshoot (0.4 s outBack), 0.12 s stagger between items. Content inside cards: icon or number on the left, label right, tag at the end of a row (list-card pattern).
- Diagrams draw on (stroke wipe 0.5 to 0.8 s) or slide in; one idea per screen; at most 4 items; a new thing every 1.5 to 3 s.
- Number changes count up; bars grow with ease-out; the active item gets the blue chip, previous ones dim to 40 percent.
- CALM MOTION (owner 2026-11-29: the space-jump clouds were too fast and uncomfortable): background layers move at most 420 px/s, camera zoom at most 6 percent per second, shake at most 4 px and only on a hit, NO full-screen streak/speed-line fields, no strobing flashes (max one soft flash per reel, under 0.2 s, alpha under 0.5). Speed is shown by a counter and by the subject, not by a blurred world.
- Camera: slow push-ins on the speaker, hard cuts on new ideas, one whip (0.25 s) at most per reel.
- Transitions: cut or 0.25 s slide; no spins, no glitch, no bursts. CLEAN SCREEN still applies: no sound-word stickers.

## 5. Sound
- SFX from studio/sfx_library only, one per event: soft pop on card in, tick on counter, low whoosh on scene change, ding on the wow number. Keep SFX under the voice (voice -3 dB above). BGM low and warm; none during emotional beats.

## 6. Story and emotion rules (from the Craftee, agentpoly, ashutosh references)
- We do NOT have to stay realistic: a creative "what if" or an impossible town rule (a million steps) is a fine hook if the story pays off. The hook sentence must contain the strange premise.
- Emotion first: every dialogue line is performed (see VOICES.md "acting"): V3 voices with [sigh], [pause], <whisper>, <loud>, laughs only when earned; the face must match (brows, mouth, eyes) and hold the beat 0.3 s after the line.
- Relatable pain beats work (AI forgets, engineer awkwardness): show the character's tiny reaction (eyelids, pause) rather than a gag.
- Speaker colour coding for captions (Battery amber dot, Kalu blue dot).
- Karma/emotional ending: let the one who behaved badly (or the hero) face a consequence or a sacrifice; end on that image, not on a moral card.
- Characters stay stickmen (rigged engine) in a lit, varied set; the explanation parts cut to boards.

## 7. Pace
- 20 to 25 s for fact reels, 30-60 s (max 60) for everyday-mystery explainers, up to 45 s for a true story. A beat changes every 1.5 to 3 s. First second = hook, first 3 s = wow promise.

## 8. Checklist before sending any reel
1. Palette only from PAL. 2. Headline Anton caps with blue chip word. 3. Source line present. 4. Nothing in the background faster than 420 px/s. 5. Captions English, pill style. 6. Emotional performance reviewed on the face and in the voice tags. 7. One wow number. 8. Contact sheet checked for overlaps.

## 9. KIT v2 ELEMENTS (added 2026-12-05 from REFERENCES-2.md; code in explain.js)
Signature stays (cream/dark boards, #334FB4, Anton/Inter). These elements add the vocabulary of the loved reference reels:
- `tint(W,H,name,a)`: soft per-section wash over the board (warm, lavender, mint, rose, sky) at alpha ~.18; change it at each chapter/part (the references change background colour per chapter).
- `tag(text,...)` numbered section tags ("PART #1", "MYTH #2", "SECRET INGREDIENT") at each chapter start.
- `bubble(text,...)` number bubbles beside the part (-70%, <1%); blue normally, amber only for the beat's one wow number.
- `leader(x1,y1,x2,y2,text,mode,{u})` line draws to a small name label.
- `gauge(cx,cy,r,f,mode,{rainbow,left,right,value})` pH/meter/risk dial with moving needle (the one multi-colour element allowed).
- `checkRows(items,...)` stacked checklist cards (warn/bad/ok) sliding in; `terminal(...)` "SCANNING... / SYSTEM OK" panel with 4 lights.
- `faceOn(cx,cy,s,mood,t)` gives any object a face (happy/sad/angry/shock/proud) for personified parts.
- `stamp(text,x,y,{color,rot,u})` REACTION STAMPS ("NOPE!", "GENIUS!", "NOT MY FAULT!"). They are allowed because they carry meaning and attach to an object; at most 2 per reel, never decoration; this does NOT reopen sound-word bursts (SPLAT, SIZZLE) or banners, which stay banned by CLEAN SCREEN.
- `rewind(W,H,u)` VHS rewind glitch transition ("let's rewind") over ~0.8 s; calm, no flashing.
- Demo/test: src/stickman-gary/ep-kitdemo.js (render sheet to see all elements).
- Presenter layout option (reference A): Kalu or Battery in the bottom-left third acting every beat, explainer visual above, captions just above the presenter; or object-only layout (reference B) with the typewriter line + poster headline chips.
