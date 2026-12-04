# Professor Kaalu library, shared with FunWithKen (YouTube Shorts) (owner 2026-11-29)
RULE: whenever a Short has an explanation board or any concept explained on a board (diagram, ruler, bars, headline, counter, comparison, steps), it MUST use the Professor Kaalu explainer system below: same boards, palette (#334FB4 pops), type, elements and calm motion. Same look on both accounts = signature feel. Comedy/relatable/emotional Shorts without a board stay clean (captions only).

## Style sheets and references (mirrored in this folder)
- `EXPLAINER-STYLE.md` (fixed template: cream/dark boards, palette, type, elements, calm-motion rule, sound and story rules, checklist) and `REFERENCES.md` (analysis of the 11 reference reels). Sources: `../professor-kaalu/`.
- `../professor-kaalu/STYLE-SHEET.md` and `RULES.md` (caption highlights, hook pause, clean screen, variety every video), `../STYLE-SYSTEM.md` (shared rules), `../HOOK-BANK.md` + `../HOOKS.md` (hooks and tonality), `../VOICES.md`.

## Code and tools (all in this repo, shared by every account)
- Explainer kit: `studio/src/stickman-gary/explain.js` (PAL, FONT, board, tag, source, progress, headline with *key* chips, card, label, chip, bigNumber, bar, caption).
- Character/animation engine: `studio/src/stickman-gary/engine.js` (man, face, walk, shapes, boil) + `looks.js` (new look every video); example episodes `ep-spacejump3.js` (best current reference: hook, banter, dark-board explainer, ruler, bars, count-up), `ep-spacejump2.js`, `ep-melanin4.js`.
- Render: `studio/src/stickman-gary/render.mjs` (`PW_FROM=/opt/npm-tools/ node render.mjs <epRoot> ep-<name> sheet|frames|video`). Episode template: `studio/episodes/2026-11-29-spacejump-v3/` (`asm.py` audio assembler: CAP/GAIN/BEFORE/TAIL, whoosh/thud, no BGM; `lines.json`).
- Sound effects: `studio/sfx_library/` (index.csv; meme and impact sounds; use sparingly, clean and real) and the synthesized whoosh/thud/pop/ding/sizzle helpers in asm.py. No baked-in music (STYLE-SYSTEM.md section 5).
- Motion/effects/styles: `studio/MOTION-GUIDE.md`, `studio/EFFECTS-GUIDE.md`, `studio/effects/`, `studio/styles-pack/` (Chalkboard, Flat Vector, Line-and-Dot, Glow Sketch, Clay 3D, Pixel, Toy Brick...), `studio/STYLE-LIBRARY.md`, `studio/design/`, `studio/motion/` (Remotion), HyperFrames per `studio/TOOLS.md`.
- Helpers: `studio/tools/` (analyze_pace.py, asm_dialogue.py, mix.py, stt.py, capture.mjs), `studio/bgm.py` (legacy beds, do NOT use).
- Voices: AI Awaaz V3 (VOICES.md), speed about 1.15, Kalu=Rudra, Battery=Veer.

## How a YouTube run uses it
Step 2 of PROCESS.md: if the idea has an explanation board, build the board beats with explain.js in the engine and follow EXPLAINER-STYLE.md; YouTube differences only: advertiser-friendly tone, English, length by idea, music from the YouTube Audio Library at posting (quiet, never stealing focus).

## Added 2026-12-05
`EVERYDAY-MYSTERIES.md`, `REFERENCES-2.md` (mirrors here), frames `studio/refs/explainer-refs-2/`, and kit v2 functions (stamp, bubble, leader, gauge, checkRows, terminal, faceOn, tint, rewind) in `explain.js`; demo `ep-kitdemo.js`.
