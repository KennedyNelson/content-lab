# >>> OWNER DIRECTIVE 2026-12-05 (BINDING, every account) <<<
- VOICE: newest AI Awaaz model (V3 Expressive today; check list_models each run), MAXIMUM emotion and variation in every line, speed varied per line, tag-stacked, emotion gate with studio/tools/emotion_check.py. Full rules: VOICES.md top block. Explainer narration must act, not read.
- CAPTIONS: NO background box, pill or card behind captions. Text only, slightly smaller (60 px, was 74), heavy dark outline for readability, only the 1-2 key words coloured amber. Implemented in explain.js caption(); any other caption renderer (toon.js, Remotion) must follow the same look.

# STYLE SYSTEM: the shared look, motion and sound rules for ALL accounts (owner, 2026-11-29)

- CHARACTERS ARE OPTIONAL (owner 2026-12-05 02:56 IST, all accounts): not every reel needs Kalu/Battery or any character. Concept explainers can be character-free: minimal, creative, funny, relatable, unique, on-theme (kit v1+v2 boards, diagrams, gauges, typographic/object animation, personified or abstract visuals). Vary: roughly half of explainer reels may be character-free; characters stay for banter/rage-bait/story beats. Voice emotion and box-free caption rules still apply (narration must act).
Built during the Professor Kaalu space-jump reels (v1 to v3). Read with HOOK-BANK.md, HOOKS.md and VOICES.md. Account files may add rules but never undo these without the owner. YouTube (FunWithKen, kaizenken) and Instagram (professor-kaalu, kalujokes) all use it; where an account has its own tone (humour level, language) that stays separate.

> OWNER 2026-12-05 SUPERSEDES: the stickman engine is no longer the default look and explainer boxes/outlines are removed; read section 8 and channels/funwithken/VARIETY-AND-TOPICS.md first.

## 1. Characters (the old canon is RETIRED)
- Kalu and Battery = the rigged 2D engine `studio/src/stickman-gary/engine.js` (`man()`, `walk()`, faces, puppet pivots), looks from `looks.js`. A DIFFERENT hair, outfit colour and body shape every video. Fixed identity only: Kalu dark brown skin, Battery two separate normal spectacle lenses.
- NO fedora/sunglasses/black suit Kalu and NO cream-suit Battery (the old "KALU CANON", `src/toon/kalu.js`, `refs/kalu-canon`) and NO cut-out sprite sheet (`refs/characters`). Old text mentioning them is history.
- Faceless is fine; supporting characters use the same engine. Emotion lives in face and body (brows, eyes, mouth, hop, lean, hands), matching the voice line; hold the pose 0.3 s after the line.

## 2. Explainer look (signature, every explanation beat, on EVERY account incl. YouTube; index for YouTube: funwithken/PROFESSOR-KAALU-LIBRARY.md)
- Code `studio/src/stickman-gary/explain.js`, spec `studio/channels/professor-kaalu/EXPLAINER-STYLE.md` (shared by all accounts), reference study `professor-kaalu/REFERENCES.md`.
- Cream or dark board, popping text/elements in #334FB4 (chips), amber for the one wow number, coral/mint for wrong/right, clean minimal UI: tag, source line, progress bar, headline with `*key word*` chips, cards, bars, count-up number, rulers/dot-field diagrams, speaker-dot captions.
- YouTube note: FunWithKen's "no on-screen counters or labels" means no decorative clutter; numbers, rulers and bars that TEACH the fact (explainer kit) are allowed and wanted. Relatable-comedy/dark/emotional reels stay clean (captions only).

## 3. Motion graphics and effects
- Real motion: a new shot or camera move every 1 to 3 s (push-ins, walk-ins, jumps, rigged characters, draw-on diagrams, count-ups, ruler travel). Never characters standing still with a tiny shake.
- CALM MOTION (owner 2026-11-29): background drift max ~420 px/s, camera zoom max ~6 %/s, shake max ~4 px, no streak fields, no rushing clouds, no strobing. "Fast" must feel exciting, never unpleasant.
- CLEAN SCREEN: no sound-word bursts, banners, stickers or decoration; only word-synced captions and teaching diagrams.
- Captions: English on screen; highlight ONLY 1 to 2 truly important words per line (numbers, the key claim), never filler.
- Tools/libraries: engine + explain.js first; styles-pack, Remotion, HyperFrames, effects (`studio/EFFECTS-GUIDE.md`, `MOTION-GUIDE.md`) where they help. Pick the animation style per idea from `studio/STYLE-LIBRARY.md` (Comic Art, Chalkboard, Glow Sketch, Flat Vector, Pixel, Isometric, Whiteboard, etc.), repeats allowed, vary the world/setting every video.
- Facts shown on screen: use real sourced figures; derived numbers labelled (e.g. "~900" airliner is approximate).

## 4. Hooks and tonality
- Open with a hook from `HOOK-BANK.md` matched to the scenario (rotate, log it), then the payoff must deliver it. Deliver with the tonality note (V3 tags). Leave a clear 0.5 to 0.7 s silence after a spoken hook (a bare [pause] tag is trimmed by asm.py's CAP; insert real silence or raise CAP). End on the payoff: no extra gag scene that adds nothing.

## 5. Voice and sound
- AI Awaaz (ElevenLabs retired). V3 voices at max emotion, speed about 1.15 (owner liked Rudra's fast pace), a different fitting voice per character. Current picks for Kalu/Battery reels: Kalu = Rudra (platform:5322), Battery = Veer (platform:5333). Everyone-else voices: VOICES.md. Hindi lines: pure Hindi words (no English-accent words). Claude cannot hear audio; the owner judges tone.
- NO baked-in background music (same bed on every video = AI slop). Export voice + light sfx only. Instagram: the owner adds a fitting track from Instagram's audio library when posting; Claude suggests 2 to 3 moods per reel or says "no audio". YouTube (owner decision 2026-11-29): a DIFFERENT fitting track per Short, chosen from the YouTube Audio Library at posting time; Instagram likewise from Instagram's audio library. The track must NEVER take focus from the video: low volume under the voice (about -20 dB or lower relative to speech), no vocals/lyrics, no busy melody, nothing competing with the hook or the payoff, mood matched to the reel; skip music when the reel is better without. Claude cannot pick library tracks through the upload APIs (Zapier YouTube upload_video, Composio Instagram publish have no audio-library option): Claude names 2 to 3 suited moods/tracks per video in the report; where the owner wants it done, try YouTube Studio in Claude in Chrome after upload (Editor > Audio), otherwise the owner adds it in the app. Never bake one repeated bed into the file.
- Length: 20 to 25 s for fact reels; EVERYDAY MYSTERIES / explainer reels may run 30 to 60 s (owner 2026-12-05), never over 60 s. Everything stays tight; a new beat every 1.5 to 3 s.

## 6. Pipeline facts (engine episodes)
- Episode folder `studio/episodes/<date>-<slug>/` with `asm.py` (audio assembler), `lines.json`, `raw/l1..lN.mp3`, `data/`. Render from `studio/src/stickman-gary` with `node render.mjs <epRoot> ep-<name> sheet|frames|video`; QA by contact sheet and loudness/silence envelope. Encode CRF 23 (Instagram) or the PROCESS.md settings (YouTube).

- SFX (owner, 2026-11-29): Kalu (kalujokes) reels must use library SFX (studio/sfx_library); Professor Kaalu only when required and appropriate. QA gate for Kalu: reject if the mix has no library SFX.

## 7. COMMON TOOLBOX (owner, 2026-11-29: every account uses the same styles, graphics, motion and effects)
All accounts (kalujokes, professor-kaalu, funwithken, kaizenken, project-kaizen, sports-community) draw from ONE shared kit and must open it before building: `studio/STYLE-LIBRARY.md` (all animation styles), `studio/styles-pack/` (10 code looks), `studio/LEMO-INDEX.md`, `studio/EFFECTS-GUIDE.md` and `studio/effects/` (video effects), `studio/MOTION-GUIDE.md` and `studio/motion/` (motion graphics), the engine (`src/stickman-gary`, `src/toon`), Remotion/HyperFrames/ffmpeg, `studio/sfx_library` (Kalu: required; others: when appropriate), `explain.js` for explanations. Pick per idea, repeats allowed. `studio/skills/animate-skills/` (graph, map-route, minimal-graphics, stick-figure, breakdown; read its README for which account uses what). Account files add tone and rules only; they never remove a tool from the kit.

## 7. Everyday mysteries lane and kit v2 (owner 2026-12-05)
Informative AND funny reels about universal everyday things nobody talks about: `professor-kaalu/EVERYDAY-MYSTERIES.md` (topic rules, script template, humour devices, delivery) and `professor-kaalu/REFERENCES-2.md` (analysis of the two loved reels; frames in `studio/refs/explainer-refs-2/`). Kit v2 elements (stamp, bubble, leader, gauge, checkRows, terminal, faceOn, tint, rewind) are in `studio/src/stickman-gary/explain.js`, spec in `professor-kaalu/EXPLAINER-STYLE.md` section 9. Applies to every account that explains something on a board (FunWithKen knowledge Shorts included). Reaction stamps are allowed (max 2, meaningful); sound-word bursts and decorative banners stay banned.

## 8. VARIETY AND CLEAN BOARDS (owner 2026-12-05, supersedes sections 1 and 2 where they conflict)
- Do NOT default to the rigged stickman engine for Kalu/Battery or for any video: pick the style family per idea from the whole library (`funwithken/VARIETY-AND-TOPICS.md` section 1), rotate families, vary animations, motion graphics and video effects (at least two effects per video from EFFECTS-GUIDE/MOTION-GUIDE).
- Explanation boards are CLEAN: `explain.js` CLEAN mode (default) has no outlined boxes, shadows, chips or caption pills; text sits on the board, key word coloured; minimalism rules in VARIETY-AND-TOPICS.md section 2. The old 6 px outlined cards in section 2 above are history.
- Hooks: research with all installed tools, 8 candidates scored, keep >= 4.5/5 (VARIETY-AND-TOPICS.md section 3). Topics must be surprising and awe-inspiring; the taboo-but-normal adult-education lane is approved with guardrails (section 5 there).
- Owner reference recording sent 2026-12-05 (animation style, effects, motion graphics, minimal boards): analysed already: channels/funwithken/REFERENCE-LESSONS.md (elements learned from the Professor Kaalu reference reels; new explain.js `poster()` and `banner()`).
