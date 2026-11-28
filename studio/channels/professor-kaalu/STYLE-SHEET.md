# Professor Kaalu (handle professor_kaalu, formerly professor.jhaatuke, ID 28743020845381144): educational Instagram style sheet (owner brief 2026-11-21, updated 2026-11-28). See HANDOFF.md first.
Reference reels for this account: owner will send them. Add what they teach to this file.

## Concept
- Teach one interesting thing per reel, exciting and easy to follow: one main idea, one picture per beat, no stacked facts. Smart and sharp, NOT babyish. (Owner 2026-11-28: the old "teach like to a 5-year-old" rule is removed because reels became basic and boring. The test is: thrilling, fully understood on first listen, never overwhelming.)
- Topic mix every day (never one topic for a week): crazy facts, space and astronomy, science, "what if" scenarios, crazy history, interview coding questions (Google style), brain puzzles asked in interviews, intriguing scenarios, relatable tech jokes such as frustrating Claude-and-engineer chats, and rage bait (below). Follow current affairs and trending topics.
- Characters are optional. Faceless videos are fine and often best for facts. Characters appear when a story or banter needs people.

## Rage bait (owner, 2026-11-28)
- What it is: a funny mix of playful rage bait and genuinely good, TRUE knowledge, presented creatively so viewers react in the comments and stay to the end. Banter between friends, couples or siblings, not a lecture.
- Main pair: Kalu (dark-skinned Indian boy) and Battery (Indian boy with spectacles), same cast as the other account; reuse the Desi Goggle-Eye Toon look from studio/src/stickman-gary (Kalu fedora and sunglasses canon, Battery black specs) and vary outfits and voices per reel. Battery teases Kalu, calls him "Kalu", and plays a bit of a cheeky know-it-all; Kalu answers with dry comebacks.
- Themes that work: friend vs friend, boyfriend vs girlfriend, siblings, boys vs girls (tease BOTH sides equally), feminist vs anti-feminist banter played for laughs, couple habits, "who is right" debates where the knowledge settles the argument at the end.
- Frequency: about 1 reel in 3 (1 in 4 if it feels heavy). Only where it fits the topic: facts, what-if, history, relatable, science myths, "is it true that" debates. NEVER on coding questions, interview puzzles or other serious informative reels (clean and focused only).
- Structure: bait line as the hook (a take people want to argue with), banter escalates in 2 or 3 beats, then the real fact lands and resolves it with a clear payoff. The fact must be true and sourced in the script file.
- NEVER only comedy (owner, 2026-11-28): this is a knowledge account. Every rage-bait reel must end with real knowledge, wisdom or a life lesson, and the knowledge part must be at least about half of the runtime (the banter is the wrapper, not the whole reel). Mix: rage bait + dark humour + a clear conclusion that teaches something. If the reel would work as a pure comedy skit with the knowledge removed, rewrite it.
- KARMA payoff (owner idea): the one who behaves badly pays for it. Example: Battery mocks Kalu's colour, then karma catches him (his own flaw is exposed, a plan backfires, the thing he mocked saves Kalu), and the closing line teaches how NOT to behave (do not mock people, pride falls). Use karma as a regular ending for banter reels, with the real fact or lesson stated plainly in the last beat. Karma lands on both sides when both teased (couples, boys vs girls), so nobody is shown as permanently right or wrong based on gender or colour.
- Last beat checklist: (1) one clear takeaway line a viewer can repeat, (2) the sourced fact or lesson, (3) no group is left as the villain.
- Limits: light, fun, not too offensive. Skin-colour teasing is a rare, mild friend-roast (the "Kalu" nickname level), never slurs, never stereotypes of a community, religion, caste, region or nationality, and Kalu always has a comeback. Gender banter teases both sides equally and never claims a group is worse. No swearing, no sexual content, no real people. When in doubt, soften or drop the joke and keep the knowledge.

## Language
- Hindi, English, or any other language, but ONE language per reel, never mixed in a reel. Every topic can be made in more than one language as separate reels.

## Tone and pace
- Exciting, energetic, friendly and warm. Advertiser-safe for knowledge reels (no swearing, no hate, no sexual content); rage-bait reels follow the limits above.
- Quick, never slow or boring. Frames keep changing (a new picture or angle every 1 to 3 s), but every beat must be easy to understand on first listen. Do not stack facts.
- Captions on screen for every spoken word group; no other unnecessary text.

## Hook
- See ../HOOKS.md. The hook is the most important part of every reel. For rage bait the hook is the take people want to argue with.

## Look
- Style chosen per video by Claude from the whole library (Lemo explainer styles such as Whiteboard, Sketchnote, Isometric Infographic, Bauhaus Shapes, Scale Zoom, Data Storytelling, Assembly-Line Diagram, Spreadsheet Film, Mascot Screencast; plus Stickman, Comic, Pixel, Desi Goggle-Eye Toon, Remotion, HyperFrames). Repeating a style is allowed.

## Script format
- Hook, then the explanation in short steps (or banter beats for rage bait), then a clear payoff line. Fact-check and note the source in the script file for every fact. Length decided by the topic, usually 20 to 45 s.

## Open items
- Daily post time, voice choices per language, reference reels, whether to switch the paused daily task back on.

## Learned 2026-11-21 (first run)
- Composio needs the account alias too: pass account "instagram_geira-imam" plus ig_user_id 28743020845381144 (two accounts connected; the alias is required).
- Pipeline that worked end to end in ~1 h: voice lines (AI Awaaz V3) -> trim/silence-detect -> venus.html canvas (styles-pack player) -> render.mjs with audio (2 min) -> ffmpeg CRF 20. Keep captions out of the lower 20% and off diagram labels (counters at y<=1330). Word timings without Whisper: syllable-proportional inside pause-detected segments (build_audio.py in the episode folder).
