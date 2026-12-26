# Professor Kaalu (handle professor_kaalu, formerly professor.jhaatuke, ID 28743020845381144): educational Instagram style sheet (owner brief 2026-11-21, updated 2026-11-28). See HANDOFF.md first.
> 2026-12-13: owner added three minimal references (blueprint HUD, object-hero cartoon, stage + stick figures + meter): see REFERENCES-3.md and refs/dm-reels-2026-12-13/ANALYSIS.md. Character-free formats are encouraged (about every other explainer reel).
> 2026-12-18: four more references analysed (honesty badges, chapter colour per beat, persistent HUD, adult-topic recipe, emotional-reframe hook): see REFERENCES-3.md update and refs/dm-reels-2026-12-18/ANALYSIS.md.
Reference reels for this account: owner will send them. Add what they teach to this file.

## Concept
- Teach one interesting thing per reel, exciting and easy to follow: one main idea, one picture per beat, no stacked facts. Smart and sharp, NOT babyish. (Owner 2026-11-28: the old "teach like to a 5-year-old" rule is removed because reels became basic and boring. The test is: thrilling, fully understood on first listen, never overwhelming.)
- Topic mix every day (never one topic for a week): crazy facts, space and astronomy, science, "what if" scenarios, crazy history, interview coding questions (Google style), brain puzzles asked in interviews, intriguing scenarios, relatable tech jokes such as frustrating Claude-and-engineer chats, and rage bait (below). Follow current affairs and trending topics.
- Characters are optional. Faceless videos are fine and often best for facts. Characters appear when a story or banter needs people.

## Rage bait (owner, 2026-11-28)
- What it is: a funny mix of playful rage bait and genuinely good, TRUE knowledge, presented creatively so viewers react in the comments and stay to the end. Banter between friends, couples or siblings, not a lecture.
- Main pair: Kalu (dark-skinned Indian boy) and Battery (Indian boy with spectacles), same cast as the other account; use the rigged 2D engine in studio/src/stickman-gary with a fresh look from looks.js every reel (old fedora/suit canon retired 2026-11-29) and vary outfits and voices per reel. Battery teases Kalu, calls him "Kalu", and plays a bit of a cheeky know-it-all; Kalu answers with dry comebacks.
- Themes that work: friend vs friend, boyfriend vs girlfriend, siblings, boys vs girls (tease BOTH sides equally), feminist vs anti-feminist banter played for laughs, couple habits, "who is right" debates where the knowledge settles the argument at the end.
- Frequency: about 1 reel in 3 (1 in 4 if it feels heavy). Only where it fits the topic: facts, what-if, history, relatable, science myths, "is it true that" debates. NEVER on coding questions, interview puzzles or other serious informative reels (clean and focused only).
- Structure: bait line as the hook (a take people want to argue with), banter escalates in 2 or 3 beats, then the real fact lands and resolves it with a clear payoff. The fact must be true and sourced in the script file.
- Theme, not formula (owner, 2026-11-28): this is a KNOWLEDGE account that shares knowledge in a fun, creative way. There is no fixed split or timing between banter and knowledge; judge each reel by feel. Rage-bait and dark-humour reels must still leave the viewer with real knowledge, wisdom or a life lesson, and must never be only a comedy skit.
- Some reels need no fun at all: coding questions, interview puzzles and riddles can be purely informative (clean and focused).
- The starting hook must always be very powerful and attractive; rage bait is a great hook when the topic allows it.
- KARMA (owner idea): when a reel uses rage bait or dark humour, show that bad behaviour comes back (e.g. Battery mocks Kalu's colour and karma catches him) and teach how NOT to behave. Tease both sides equally when both are teased, so no group is left as the villain.
- Voices are used to the fullest: strong, creative emotion in every line (tags, pauses, whispers, loud moments, laughs), different voices per character.
- Limits: light, fun, not too offensive. Skin-colour teasing is a rare, mild friend-roast (the "Kalu" nickname level), never slurs, never stereotypes of a community, religion, caste, region or nationality, and Kalu always has a comeback. Gender banter teases both sides equally and never claims a group is worse. No swearing, no sexual content, no real people. When in doubt, soften or drop the joke and keep the knowledge.

## Language
- Hindi, English, or any other language, but ONE language per reel, never mixed in a reel. Every topic can be made in more than one language as separate reels.

## Tone and pace
- Exciting, energetic, friendly and warm. Knowledge reels: no swearing, no hate; adult-leaning everyday subjects are allowed in the EVERYDAY MYSTERIES lane (educational, non-explicit, see EVERYDAY-MYSTERIES.md); rage-bait reels follow the limits above.
- Quick, never slow or boring. Frames keep changing (a new picture or angle every 1 to 3 s), but every beat must be easy to understand on first listen. Do not stack facts.
- Captions on screen for every spoken word group; no other unnecessary text.

## Hook
- See ../HOOKS.md. The hook is the most important part of every reel. For rage bait the hook is the take people want to argue with.

## Look
- Style chosen per video by Claude from the whole library (Lemo explainer styles such as Whiteboard, Sketchnote, Isometric Infographic, Bauhaus Shapes, Scale Zoom, Data Storytelling, Assembly-Line Diagram, Spreadsheet Film, Mascot Screencast; plus Stickman, Comic, Pixel, Desi Goggle-Eye Toon, Remotion, HyperFrames). Repeating a style is allowed.

## Script format
- Hook, then the explanation in short steps (or banter beats for rage bait), then a clear payoff line. Fact-check and note the source in the script file for every fact. Length decided by the topic, usually 20 to 45 s.

## Learned 2026-12-12 (Benford reel)
- Character-free detective look with personified digits (ep-benford.js one() and nine(), lip-synced from env.json) is reusable for number topics.
- English V3 takes carry long pauses: plan about 75 words for 30 s (pause cap ~0.1 s, atempo ~1.3).

## Open items
- Daily post time, voice choices per language, reference reels, whether to switch the paused daily task back on.

## Learned 2026-11-21 (first run)
- Composio needs the account alias too: pass account "instagram_geira-imam" plus ig_user_id 28743020845381144 (two accounts connected; the alias is required).
- Pipeline that worked end to end in ~1 h: voice lines (AI Awaaz V3) -> trim/silence-detect -> venus.html canvas (styles-pack player) -> render.mjs with audio (2 min) -> ffmpeg CRF 20. Keep captions out of the lower 20% and off diagram labels (counters at y<=1330). Word timings without Whisper: syllable-proportional inside pause-detected segments (build_audio.py in the episode folder).

## Owner rules added 2026-11-29 (after Melanin reel v1)
- Characters (SUPERSEDED 2026-11-29): the cut-out character sheet/sprites were rejected (see v3 feedback below) and the old fedora/cream-suit canon is retired. Use only the rigged 2D engine + looks.js.
- On-screen captions and text are ENGLISH, even when the voice is Hindi.
- No closing lesson card or final moral line; teach the concept in the middle and end on the joke or karma beat.
- Hindi scripts: avoid English loanwords that the voice reads with an American accent (use Hindi words, e.g. धूप-कवच, क्रीम); if a word still sounds English, rewrite it.
- Length: 25 to 30 seconds.
- Change the animation style per reel from the library (Comic Art, Pixel Art, Chalkboard, Glow Sketch, PS2, Flat Vector, etc.), choosing the best fit for the script. v2 Melanin = Comic Art (ep-melanin2.js).
- (2026-11-29, v2 feedback) A reel must have real MOTION GRAPHICS: shots change every 1 to 3 s with camera push-ins, whip-pans, travel/walk-ins, jumps, thrown props, animated diagrams. Characters standing still with a tiny shake is rejected. Sprite puppets are fine only if animated this way (ep-melanin3.js is the reference); otherwise drop the sheet and use a library style.
- Target 20 to 25 s (everyday-mystery explainers 30 to 60 s). Hindi dialogue uses pure Hindi words (no English loanwords) to keep an Indian accent; both boys must sound Indian.
- (2026-11-29, v3 feedback) Sprite-sheet puppets are REJECTED: they look like stills glued together and head swaps show duplicate overlapping layers. Use the rigged 2D engine (studio/src/stickman-gary/engine.js man()+walk()) so characters really walk, gesture, hop and react. Reference: ep-melanin4.js.
- No giggles or tags unless the script truly needs a laugh; never after the first or last line by default.
- (2026-11-29, v4 feedback) VARIETY EVERY REEL: change hair style, outfit colours and body shape for both characters (library: studio/src/stickman-gary/looks.js; pick a look not used recently). Fixed identity only: Kalu = dark brown skin; Battery = spectacles. Also vary the world/setting and, where possible, the animation style or engine.
- CLEAN SCREEN: no sound-word bursts (SPLAT, SIZZLE), banners, stickers, clocks with text or other decoration. Only the word-synced captions and informational diagrams that teach the fact. Props that belong to the story are fine.
- Every script needs a powerful hook in the first second (a bet, a shocking claim, a "what if") and one wow moment (a surprising number or fact, shown visually), plus karma where banter is used.

## New format: WHAT IF (owner idea 2026-11-29)
Hook line "What if ...?" in the first second; then show what would actually happen, step by step, with the crazy facts and the twist that makes it surprising; end on the most surprising fact or a sharp joke (no moral card). Example topic: what if the brakes of every vehicle running right now failed at the same instant. Research with web search first (facts, numbers, sources); keep claims verifiable; 20 to 25 s; faceless or with Kalu and Battery reacting; pick a fresh look and style each time.

## Owner rules added 2026-11-29 evening (after the space-jump reel and 11 reference reels)
- SIGNATURE EXPLAINER STYLE is now fixed: read EXPLAINER-STYLE.md (spec) and use studio/src/stickman-gary/explain.js for every explanation beat. Reference analysis in REFERENCES.md. Cream or dark board, #334FB4 pop colour, Anton caps headlines with a blue key-word chip, mono source line, one amber wow number, ink-pill captions.
- CALM MOTION: no fast-scrolling backgrounds (the space-jump clouds were uncomfortable). Background max 420 px/s, no streak fields, camera zoom max 6 percent per second. Show speed with counters.
- EMOTION: the main characters' dialogue must carry real emotion in voice (V3 tags, delivery) and on the face. Raju (V2) cannot do tags: use a V3 Indian young-male voice for Battery when emotion is needed, or write emotion into punctuation and short lines for Raju.
- Creative or impossible premises are welcome (a town where you get 1,000,000 steps) when the story pays off, ideally with an emotional or karma ending (Craftee references). We do not have to stay realistic.
- The "what if all brakes fail" reel was rejected as boring and slow; do not reuse that topic.

## Audio and captions (owner 2026-11-29)
- No background music baked into the file; audio is picked from Instagram's library when posting (or none). Voices: Kalu=Rudra, Battery=Veer, speed 1.15.
- Caption chips only on important words (numbers, the key claim). Pause 0.5-0.7 s after the hook. End on the payoff, no extra scenes.

## Common toolbox (all accounts share it)
Open channels/STYLE-SYSTEM.md section 7 before building: STYLE-LIBRARY.md, styles-pack/, LEMO-INDEX.md, EFFECTS-GUIDE.md + effects/, MOTION-GUIDE.md + motion/, engine, Remotion/HyperFrames/ffmpeg, sfx_library. COMMON TOOLBOX: use any of them that fits the idea.

## Learned 2026-11-30 (binary-search reel)
- Engine characters have ink (near-black) limbs: on DARK explainer boards they vanish. Put a small cream card behind them (mini() in ep-binsearch.js) or use a cream board.
- Scheduled run: raw GitHub URL of the MP4 on main worked at once for Instagram; wait for the target time with 10-minute sleeps.

## Learned 2026-12-03 (52-cards reel)
- Hindi STT check works with sherpa-onnx Whisper turbo, but long clips are cut off: transcribe ~1.5 s windows (studio/tools/stt_hi_window.py), including the line endings.
- A probability claim must be hedged in the VOICE too ("लगभग पक्का"), not only on screen.
- A hook pause set to 0.55 s in asm.py measured 0.48 at -35 dB; set 0.6 to land at 0.5 s or more. CAP accepts a per-pause list for one line (episode 2026-12-03-cards-ik/asm.py).
- Camera zoom multiplies background drift: keep drift x zoom under 420 px/s.

## Learned 2026-12-04 (1000-bottles reel)
- Final loudness: use linear gain plus a limiter (ffmpeg volume=+7dB,alimiter=limit=0.84:level=false for a -24 LUFS mix). Single-pass loudnorm lifted the quiet parts and the hook pause no longer registered on silencedetect.
- English V3 lines run long: for 20 to 25 s keep the whole script near 55 words.

## Everyday-mysteries style (owner 2026-12-05)
See REFERENCES-2.md and EVERYDAY-MYSTERIES.md. Reaction stamps (max 2, meaningful), per-section tints, numbered part tags, number bubbles, gauges, personified objects, presenter-in-bottom-third option, melodic near-pause-free delivery with a beat after the hook.

## Learned 2026-12-05 (wrinkly-fingers reel)
- Character-free explainer with ONE personified object that has its own voice (finger vs narrator) gives easy emotional contrast; ep-wrinkle.js finger() is reusable (face, lashes, arms, moods, lip flap from env.json).
- Hindi caption sync: hand-write caption groups against asm.py's phrase start times (data/timing.json "ph") and verify each window with tools/stt_hi_window.py.
- V3 male narration passes the emotion gate most reliably with short call-and-answer sentences ("पानी? बाहर! पकड़? पक्की!").
- Account username observed 2026-12-05: professor.kaalu (API), same ig_user_id 28743020845381144 and alias instagram_geira-imam.

## Learned 2026-12-07 (sweat reel)
- Do not call engine finish() (film grain) on a 55 s reel: the same video was 64 MB with grain and 12 MB without.
- Caption sync for Hindi: have asm.py write each phrase to its own wav and run tools/stt_hi.py on them, then type caption start times from what each phrase says.
- Battery close-ups: hide Kalu and the extras (k.hide in ep-sweat.js duo()) so nobody is half cut at the frame edge.
- Train compartment world (overhead rail, hand straps, drifting windows) is in ep-sweat.js trainBG().

## Learned 2026-12-08 (fall-through-Earth reel)
- The asm.py silence trimmer (threshold 4.5 % of peak) CUTS WHISPERED WORDS. Use gentle compression before it and a 1.8 % threshold (episodes/2026-12-08-tunnel/asm.py), then run stt.py on the PROCESSED lines and on the final mp4, not only on the raw takes.
- Never put a key fact or hedge in <whisper>: it ends up 15-20 dB under the voice.
- Dark boards with a presenter: a soft cream spotlight behind him keeps the ink limbs visible (presenter() in ep-tunnel.js).
- English V3 is slow: a 20-30 s English reel holds about 80 words only with atempo 1.12-1.2 after generation.

## Learned 2026-12-10 (office AC war reel)
- tools/words_sherpa.py word times ran about 0.4 s LATE on AI Awaaz English audio. Time captions from asm.py's phrase times (meta.json "ph"); use the words only to learn what each phrase says.
- A "sketch" chart must still keep the study's proportions: a +25 to 30 % effect drawn as bars that triple is misleading.
- A percentage "overestimate" line can be misheard as "the AC is set too high": say what is overestimated ("more heat than she really does").

## Learned 2026-12-11 (stomach-growl reel)
- V3 opening [breath] tags can put more than 1 s of noise before the first word; the trimmer keeps it. Check line 1's phrase times and cut it so the hook starts in frame 1 (episodes/2026-12-11-growl/asm.py).
- A synthesised tummy gurgle (growl() in the same asm.py) is reusable; keep it out of the hook pause.
- ep-growl.js has reusable stomach() (cap, broom, lip sync), germ(), crumb() and tube() with a travelling squeeze.

## Learned 2026-12-14 (0.1 + 0.2 reel)
- Very short V3 reaction lines (3 to 5 words) usually fail the emotion gate; give each two clauses (quiet aside, then loud) with 2+ tags.
- A two-voice English reel fits 30 s with about 75 spoken words: trimmed speech about 35 s, then atempo 1.2 to 1.28.
- Dark code boards: keep the presenter inside a cream spotlight (spot() in ep-fourth.js). Full-body presenters: feet y about 1895, scale 0.76, captions about y 1190.

## Learned 2026-12-16 (winter reel)
- asm.py trimmer can clip the end of a whispered word ("genius" heard as "jeans"): give that line a lower threshold (REL in episodes/2026-12-16-winter/asm.py) and re-run stt.py.
- Late timing changes: keep scenes and captions on the first assembly and map audio time onto it with matched word anchors (warp() in ep-winter.js).

## Learned 2026-12-17 (slow-charging reel)
- Anton draws "≠" like "=": never use it in a headline.
- Hindi V3 takes written as one smooth sentence often fail the emotion gate; short clauses alternating <whisper> and <loud> questions pass.

## Learned 2026-12-21 (cold-weather bathroom reel)
- Full-body presenters in a room scene: put captions high (y about 595, under the headline); y 1190 lands on the faces.
- Avoid any hands-low "desperate" pose for bathroom topics; use raised or folded arms.

## Learned 2026-12-26 (21-day habit reel)
- Before scripting, grep studio/PUBLISHED.md for the topic's key facts and hook, not only the last two days: the first pick (office AC / thermostat formula) had already run on 2026-12-10 and cost a full voice round.
- Short banter explainer layout that worked in 22 s: dark calendar hook board, room scene for the argument, lavender/warm lab board with dot field + 0-254 ruler + number bubbles, mint tracker board for the payoff (ep-habit.js is a good template: Kalu and Battery as bottom-third presenters).
- AI Awaaz v3 en-IN: shouted second halves ("But miss one day? Doesn't matter!") and stacked <loud> beat <whisper>/<soft> for the pitch gate; the flat takes were the ones with long soft lines.

