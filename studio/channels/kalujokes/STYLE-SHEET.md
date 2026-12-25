# Instagram style sheet (draft from approved reels and owner notes, Nov 2026; owner to confirm)
Benchmark reels: date-poop Stickman reel (approved, "dialogue speed, changing frames and camera angles were perfect"); Kalu interrupted-by-a-call reel (posted 2026-11-20).

## What this account is (owner, 2026-11-29)
Comedy only: jokes, relatability, fun, dark and crude humour, embarrassing conversations and scenarios, spicy masaledar humour. Informational reels go to Professor Kaalu. Study `DM-REEL-LEARNINGS.md` (18 saved reels + 4 references) before writing. Unrealistic, creative story premises with an emotional ending are welcome (not only real-life scenarios).

## Inspiration sources (owner, 2026-11-29)
Always draw on the accounts kaalu.boi follows (animation style, creativity, relatability) plus DM-REEL-LEARNINGS.md and DM-REELS-BATCH2-LEARNINGS.md, then build with our own style sheets, graphics and animation tools. Copy the formula, never the video.

## Look
- Use every installed graphics tool wherever it fits (owner, 2026-11-29): Remotion, HyperFrames, Code Animation Pack (studio/styles-pack), Lemo styles, Stickman engine, effects pack (studio/effects), ffmpeg. Add motion graphics (counters, push-ins, whip cuts, overlays) when they help the joke; one clean idea per shot.
- Style is chosen per idea by Claude from the whole library (Stickman, Comic Art, Pixel, Remotion, Lemo styles). No rule against repeating a style.
- Fast cuts: new camera angle or zoom punch every 1 to 2.5 s, close-ups on reactions, a visual last beat. Never one locked angle for a whole reel.
- Characters: Kalu is the lead. Outfit, hairstyle and voice change per reel; Battery's top knot and Priya's ponytail are fixed.
- Setup line at the top in the first frame (reel's own language). No other unnecessary text on screen: no sound words, no wall text, no labels. Word captions at the bottom are fine.

## Sound
- Dialogue natural and fast, tight gaps, no dead air. A punchline is one continuous take (no pauses between words); questions must sound like questions.
- Voices: normal pitch, emotion through tone (slightly angry means slightly). Never deep or girlish unless asked. AI Awaaz V3 voices at speed 1.2 (see studio/channels/VOICES.md), each line generated separately.
- SFX only from the owner's library. Do not end two reels in a row with the same sound. Video ends right on the SFX; hold one reaction until then.
- Check every line for a repeated word (silence-burst count) and send the voice lines to the owner for review; Claude cannot hear audio.

## Humour and language
- Hindi/Hinglish follows the owner's wording exactly. Dark, crude, relatable humour is wanted, inside Claude's limits (no hate or group-targeting, no explicit sex).
- Owner supplies the idea and jokes; Claude does not invent them.

## Posting
- Posting is AUTOMATIC when the automation is on: no owner approval needed (owner, 2026-11-29); post only if every QA check passes, otherwise do not post and report. Caption 2 to 5 words plus exactly 5 hashtags. Log in PUBLISHED.md; read insights after 24 to 48 h.
- Length decided by the joke, usually 12 to 20 s.

## Reference accounts (owner follows these from mai_kaala_hu; always take inspiration from them)
kirahy_mation, local__guyy, animation__world1, wag_guy, _tushtoonz, rcccreator.d, kp_animatess (permanent styling reference), dream_illustrationn. Video copies of kp_animatess are in outputs/kp_refs (kp_dance_boys, kp_sofa_modern_ladkiyaan, kp_tv_garland, kp_v1 to kp_v5); contact sheet of all: `studio/refs/kp-animatess/kp-all-sheet.jpg`. Other accounts' reels cannot be downloaded in the sandbox; study them in Chrome when needed.

### kp_animatess grammar (read from the 8 reference clips, Nov 21)
- Length 4 to 12 s. One illustrated set per reel (living room, street, park, road), usually a locked frame with simple puppet acting; motion blur on the background when travelling.
- Flat 2D, soft solid fills, thin dark outlines, subtle cel shade. Characters wear plain solid tees (blue, mustard) and simple trousers; faces: big white oval eyes with small pupils (eyes always open), simple mouths.
- One bold setup line in a white rounded box at the top of the frame (Hinglish or English); it sets the whole joke. Our reels use the same single top line.
- Props carry the joke (TV with sticker, bike, sofa with samosas, garland frame); the payoff is an acted reaction or a visual swap, then an abrupt end.
- Owner update (2026-11-29) replaces the 2026-11-21 locked-frame choice: a locked frame feels slightly boring, so do NOT default to it. Every reel has MOVING frames (push-ins, whip pans, angle changes, parallax, camera follows the action) plus video graphics, sound effects (only from sfx_library) and motion graphics that support the concept (counters, callouts, overlays, impact effects, transitions). Keep the one top setup line. Use a held frame only for a single deliberate beat (a reaction or the last gag) inside a moving reel.
- EXPLANATIONS: whenever a reel explains something (how a thing works, a fact, a rule, a diagram), build that beat with the Professor Kaalu explainer system: `EXPLAINER-STYLE.md` (mirror in this folder), `../professor-kaalu/STYLE-SHEET.md`, code `studio/src/stickman-gary/explain.js`, plus the styles-pack. Comedy stays Kalu's look; explanation beats use the Professor look.

## Hook (owner 2026-12-05): MANDATORY and powerful on every reel
See ../HOOKS.md universal rule. Open inside the situation with its strongest, most shocking or relatable line or visual (works on mute); never announce the punchline. The old 'no hook for situation reels' correction is retired.

- SFX RULE (owner, 2026-11-29): EVERY Kalu (kalujokes / Kis Kadar Kaali) reel must use several well-timed sound effects from studio/sfx_library (reactions, punchlines, graphics, transitions): funnier and spicier. Never post a Kalu reel with no library SFX; log the SFX in PUBLISHED.md. Professor Kaalu is NOT bound by this: use SFX there only when required and appropriate.

## Common toolbox (all accounts share it)
Open channels/STYLE-SYSTEM.md section 7 before building: STYLE-LIBRARY.md, styles-pack/, LEMO-INDEX.md, EFFECTS-GUIDE.md + effects/, MOTION-GUIDE.md + motion/, engine, Remotion/HyperFrames/ffmpeg, sfx_library. COMMON TOOLBOX: use any of them that fits the idea.

## Learned 2026-12-03
- Full-screen explainer boards need their own slow push-in or pulsing element: once all cards are up they register as a freeze (check with `ffmpeg -vf freezedetect=n=-60dB:d=0.5`).

## Learned 2026-12-05 (Ek percent)
- Flat 2D reels: do not call toon.js finish() (grain + vignette); the grain pushed a 28 s file to 88 MB, without it 12 MB and a cleaner flat look.

## Learned 2026-12-07 (Medical store)
- Whispered words can be cut off by silence trimming in asm.py. Compress each clip before trimming and run STT on the PROCESSED clips, not only the raw takes (ep 2026-12-07-medical/asm.py `tight()`).

## Learned 2026-12-08 (Dadi leave)
- toon.js `line(pts)` takes plain [x,y] points (midpoint-quadratic), not [cx,cy,x,y] tuples: tuples draw faces as slashes.
- 8 spoken lines with big emotion ran to 32.5 s. Plan 6 or 7 short lines to stay within 30 s.
- 2026-12-10: for standing characters in kp.js pass `straight: true` (front-on legs); plain `stand: 1` looks like a mid-kick. Run emotion_check on the chosen set and read the variety line too: all lines can pass FLAT yet be too even in loudness (keep one quiet take).
- 2026-12-11: asm.py `tight()` can clip the start of a word inside a shouted line ("हिलाया" heard as "लाया"). STT the processed clips and, if a word changes, use a lower quiet threshold (.01 instead of .022) for that line only.
- 2026-12-16 (Blood group): AI Awaaz can voice a [sigh] as a stray "हाँ"; run STT on every chosen take and cut it. A shared visual trait (same hair streak) is a clear mute-proof payoff; keep that hair below the top setup box in close shots.
- 2026-12-22 (Secret Santa swap): pass the Instagram caption hashtags as a plain # in INSTAGRAM_POST_IG_USER_MEDIA; %23 shows up literally and a published reel caption cannot be edited via the API. Kalu voice used: Aarav (AIA-VFDS-54YX-9EY2).
- 2026-12-25 (Jaan de dunga): <whisper> lines read FLAT on emotion_check (pitch tracking fails on whisper); to pass the gate make the quiet line voiced: loud question first or <build-intensity>, not a pure whisper. Kalu voice used: Kunal (AIA-ZM8X-Z736-GDJH); Battery: Veer (AIA-YG3W-9YPD-PN2U). Cards over close-ups hide faces: keep graphic cards small and above the head (y about 470-520, scale .6-.8).
