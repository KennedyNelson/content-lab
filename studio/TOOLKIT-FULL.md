---
name: "shorts-animation-styles"
description: "Shared animation toolkit for the FunWithKen YouTube Shorts and kaalujokes Instagram Reels: all visual styles, shot vocabulary, Stickman engine, voice and BGM."
---

# Shorts animation styles and build toolkit (shared by YouTube and Instagram)

This skill holds HOW a video looks and how it is built. It holds NO channel strategy. Topics, scripts, dialogue, tone, humour limits, pacing decisions, posting and analytics live in the two channel skills, which are completely separate:
- `fun-with-ken-studio`: YouTube Shorts (channel FunWithKen). Knowledge sharing plus relatable, humorous, funny; advertiser-friendly.
- `instagram-reels-studio`: Instagram Reels (account kaalujokes). Relatable, spicy, unrestricted-within-limits comedy from the OWNER's ideas.
Both channels use exactly the same styles from this skill. Load this skill together with the channel skill whenever a video is built. Never import one channel's strategy into the other because both use this toolkit.

## Repo, engine and where things live
Code, engine and logs live in the GitHub repo **KennedyNelson/funwithken-videos** (folder `studio/`: `src`, `tools`, `vendor`, `fonts`, `refs`, `variants`, `episodes`, `bgm.py`, `PUBLISHED.md`, `LOOKLOG.md`). Add it with add_repo (push access) and clone it at the start of a run (local clone from earlier sessions: `/home/claude/funwithken-videos`, branch main). Videos are hosted as MP4s in the repo and used through raw GitHub URLs. Commits end with the attribution lines the session gives. Each channel keeps its own entries in `studio/PUBLISHED.md` (name the channel on every line).

**Stickman engine** `studio/src/stickman-gary/engine.js`. Exports: W, H, INK, bind, setBoil, ease, back, lerp, clamp, line, shape, rect, oval, dot, text, star, drop, sticky, man, face, walk, caption, groupWords, finish, ring. An episode module exports `DUR`, `init(ctx, words)`, `draw(t)` and `cues`. Camera helper pattern: `cam(z,x,y,shake,t,fn,rot)` (translate to centre, scale, translate back, small sin/cos shake). Characters are drawn feet-up from wobbly polygons; face types: open, scream, smile, smirk, frown, flat, wobble, tongue, grit; eyelids supported.

**Render commands** (run from `studio/`):
- `node src/stickman-gary/render.mjs <epRootWithData> <epModuleName> frames <dir> "t1,t2"` (single frames)
- `... sheet out.jpg <step> <cols>` (contact sheet)
- `... video out.mp4 30` (full render; needs `data/mix.wav` and `data/words.json`; an episode that reads `data/meta.json` needs that too; about 2 minutes for 25 s)
- then a CRF 22 `veryfast` re-encode (about 20 MB) for sharing, or the final host encode `ffmpeg -nostdin -i out.mp4 -c:v libx264 -crf 17 -preset slow -maxrate 12M -bufsize 24M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart <file>.mp4`.
An episode folder `studio/episodes/<date>-<slug>/` holds `asm.py` (audio assembler), `lines.json`, `raw/*.mp3`, `data/`.

## REFERENCE LIBRARY (hard rule: look here BEFORE choosing or building any style)
Every reference video, screenshot and still the owner has given us lives in the repo folder `studio/refs/` (local clone `/home/claude/funwithken-videos/studio/refs/`). Start with `studio/refs/INDEX.md`: it lists every file and the grammar of each look (folders include `stickman`, `neon-pit`, `viral-reels`, `2d-song-reels`, `kalu-canon`, `voice`; videos have a `-sheet.jpg` contact sheet).
**Rule:** before picking a style or building a shot, open INDEX.md, then LOOK at the matching stills and sheets (they are the target look) and copy their GRAMMAR: framing, pacing, shading, camera, caption placement, shot types. Never copy their characters, jokes, music, captions or exact shots. Our own outputs are NOT references. To add a reference: copy the file into the right folder, make a `-sheet.jpg` for videos, add a row to INDEX.md, commit and push (`git pull --rebase origin main` first).

## STYLE PICKER (shared; each channel skill says which topics suit it)
| Format or feeling | First choice | Alternates |
|---|---|---|
| Desi relatable skits with real places and vehicles (auto, bike, scooter, tea stall, shop, home), Instagram comedy | Polished Desi Toon (any of its 5 looks) | Flat bright desi cartoon, Stickman |
| Riding, travelling, 'me vs my friend' comparisons | Polished Desi Toon: Desi Ride Toon or Overtake Comparison | Painted dusk street |
| Dad, mom, 'father in his prime', family flashbacks | Polished Desi Toon: Cel-lit Desi Home with Style-Switch Cutaway | Flat bright desi cartoon, Object-as-character gag |
| Absurd consequences, 'one small act ruins everything' | Polished Desi Toon: Big-Head Stick Body in a Real Room | Stickman |
| Absurd escalations, 'what if', body and survival gags, everyday gags | Stickman | Stick Story, Inside Out, Lemo Paper Pop-up |
| AI, Claude chats, work-life, corporate comedy | Neon Pit (bright park or bright office, many scene changes) | Stickman, Lemo Sci-Fi Sitcom Toon |
| Two-friend banter, relatable dialogue comedy | Stickman friends | Polished Desi Toon, Neon Pit park, Viral Reel: Pastel Call, Lemo Sci-Fi Sitcom Toon, Paper Atlas friends, Tall Tale friends, Stick Story friends |
| Lonely, sad-relatable, 3 a.m. feelings, ghosting, 'nobody noticed' | Viral Reel: Moody Mono | Viral Reel: Big-Eyes Cutie, Painted dusk street |
| Mental health, gossip, 'friend on a call' dialogue | Viral Reel: Pastel Call | Stickman friends |
| Money, adulting, laziness, bad habits, 'me vs reality' with a reveal | Viral Reel: Storybook Room | Stickman |
| Tiny everyday disasters, cute pain ('forgot to...', 'phone at 1%') | Viral Reel: Big-Eyes Cutie | Viral Reel: Storybook Room |
| Family, dad and mom comedy | Polished Desi Toon: Cel-lit Desi Home | Flat bright desi cartoon, Object-as-character gag |
| Couples, feel-good | Chibi cute couple | Pastel Call, Warm lit room |
| Texting, WhatsApp, fake accounts | Phone-screen insert | Cel-shaded night peek |
| 'Me at X for no reason', recurring series character | Big-head deadpan doodle on photo background | Stickman |
| Pain, cringe, 'oh no' payoffs | Macro-insert gag | Big-Eyes Cutie |
| Gamer, tech, 'save point / level up' humour | Lemo 16-bit Pixel RPG | Stickman |
| Cosy, calming, wholesome (animals, nature, sleep, kindness) | Lemo Crayon Picture Book | Lemo Paper Pop-up, Lemo Brick Toy |
| Cute everyday-science, toy-world feel | Lemo Paper Pop-up | Lemo Brick Toy, Inside Out |
| Funny true stories, cons, loopholes | Tall Tale 3D | Stickman |
| History, how something happened | Paper Atlas | Tall Tale 3D |
| Body and science explainers with x-ray views | Deep Dive 3D | Inside Out |
| Mysteries, true crime | Night File 3D | Paper Atlas |
| Teacher-style explainers, 'how it works', formulas, cause and effect | Pack: Chalkboard | Pack: Flat Vector, Inside Out |
| Calm, elegant, 'did you know' or night-sky / space wonder pieces | Pack: Glow Sketch | Pack: Line-and-Dot Minimal |
| Mindset, habits, money, focus, self-improvement ideas | Pack: Line-and-Dot Minimal | Pack: Glow Sketch, Pack: Flat Vector |
| Action, before/after, step-by-step comedy, big reactions | Pack: Comic Art | Stickman, Polished Desi Toon |
| Product, app, tech, business explainers; clean editorial | Pack: Flat Vector | Pack: CGI Motion |
| Gamer, retro, 'level up' life jokes | Pack: Pixel Art | Lemo 16-bit Pixel RPG |
| Nostalgia, 2000s gamer humour, 'cutscene' storytelling | Pack: PS2 | Pack: Pixel Art |
| Epic or cinematic moments: cars, sport, space, nature at scale | Pack: CGI Motion | Pack: Clay 3D Explainer |
| Builds, cities, machines, 'snap together' assembly | Pack: Toy Brick | Lemo Brick Toy |
| 'What happens if' science and body explainers in soft 3D | Pack: Clay 3D Explainer | Deep Dive 3D |
Rule for both channels: rotate styles; do not use the same style as either of the last two entries of that channel's log (`studio/PUBLISHED.md`) unless the idea truly demands it. Only Neon Pit, Stickman, the four Viral Reel styles, the ten reference styles and the five Polished Desi Toon looks below are our own custom looks; the others are built-in faceless-shorts styles, Lemo styles or Code Animation Pack styles. Banter skits tried in all five earlier looks, ranked by owner preference: Stickman and Neon Pit (bright) first, then Paper Atlas, Stick Story, Tall Tale. Stickman is the proven look whose speed and changing frames the owner approved; Neon Pit renders slowly and was rejected when used as one static scene.

**Owner's quality bar (2026-11-07):** the first chai-samosa reel, built in the wobbly Stickman engine as a 'flat bright desi cartoon' (thick wobbly outlines, flat fills, simple boxy props), was REJECTED as 'too basic': the auto rickshaw did not look like an auto rickshaw. For desi relatable skits the owner wants the more real, polished designs of the POLISHED DESI TOON STYLES below. Vehicles, shops and furniture must be recognisable at a glance.

## Stylesheets

### CODE ANIMATION PACK (10 looks from the owner's 'Claude Animation Styles' zip, added 2026-11-07; for BOTH channels)
All ten are drawn entirely in code (canvas 2D, or three.js for the 3D ones): no stock footage, no image generators, no copied artwork. The full pack lives in the repo at `studio/styles-pack/`: `references/styles/<style>.md` (the rules of each look, with a code starter), `references/workflow.md` (script to beats to frames, continuity sheet), `references/checklist.md` (10-point pre-export check), `references/player-template.html` (one-file player with a deterministic `draw(t)`, seeded `rand()`, `ease`, `noise1`, scrub and an in-browser Export button) and `scripts/render.mjs` (frame-exact MP4). READ the chosen style file in full before building; its rules beat habits.

| Style (say) | File | The look in one line | Best for |
|---|---|---|---|
| Pixel Art (/pixelart) | `pixel-art.md` | real square pixels: draw at 180x320 and scale x6 with smoothing off, integer positions, 1-px outlines, 16-24 colour palette, Bayer dither | game-language life jokes, retro, tech |
| Chalkboard (/chalkboard) | `chalkboard.md` | green/slate board, multi-pass grainy chalk strokes that draw themselves, hatching, 1-2 accent chalks, eraser wipes | teacher explainers, diagrams, formulas, cause and effect |
| Glow Sketch (/glowsketch) | `glow-sketch.md` | outlines traced in small glowing dots on near-black, one gold accent on the key object | calm 'did you know', wonder, elegant explainers |
| PS2 (/ps2) | `ps2.md` | low-poly flat-shaded three.js rendered at quarter size and upscaled soft, ambient + one light, blob shadows, fog | 2000s nostalgia, cutscene-style stories |
| Comic Art (/comicart) | `comic-art.md` | heavy brush ink, flat print colours, Ben-Day halftone shading, cream paper, panels, sound words, speed lines | action, before/after, step comedy, big reactions |
| Flat Vector (/flatvector) | `flat-vector.md` | no outlines, 2-3 flat planes per object, 6-8 colour palette with one accent, masked reveals, parallax | product/app/business explainers, clean editorial |
| Line-and-Dot Minimal (/dankoe; inspired by Dan Koe's visuals) | `dan-koe.md` | pure black, thin white lines with dots at the joints, objects as constellations, lots of empty space | mindset, habits, money, focus ideas |
| CGI Motion (/cgimotion) | `cgi-motion.md` | cinematic three.js: physical materials, key/fill/rim light, ACES tone mapping, haze, tracking shots | epic moments: cars, sport, space, nature at scale |
| Toy Brick (/lego; inspired by brick films) | `lego.md` | everything built from glossy studded bricks on a real grid, stop-motion stepped on twos, snap-together assembly | builds, cities, machines, playful stories |
| Clay 3D Explainer (/zackd; inspired by ZackD Films) | `zackd-films.md` | soft rounded vinyl-clay three.js, bright soft light, cutaways and close-ups that demonstrate each claim | 'what happens if' science and body explainers |

**Pack house rules (keep them):** the owner's script is the story (keep words, order, facts); every beat SHOWS what is being said in the style's own drawing language (a palette swap is not a new style); one focal point at a time, readable on a phone, keep words out of the top 240 px and bottom 350 px in 9:16 and nothing important within 80 px of an edge; keep characters, props and colours consistent; no real brand logos, no copied characters or trademarked minifigures, no real people's faces (named looks are technique inspirations only, never copies; call them by our names in captions and logs, never the brand's); deterministic `draw(t)` (no `Math.random()` or clocks at draw time); edits change only what was asked; a beat list sits in a comment at the top of the file.

**How a pack style fits OUR pipeline (our rules win where they differ):**
1. Audio first, as always (AUDIO-DRIVEN BUILD): AI Awaaz voices (see the voice toolkit) or the free local voice, `asm.py` writes `data/mix.wav`, `data/words.json` and `data/meta.json`. The audio length sets the duration; beats follow the line timings.
2. Build from `studio/styles-pack/references/player-template.html`: set `CONFIG` (1080x1920, 30 fps, duration from the mix), load the words/meta JSON in `setup()` (or inline them), draw in `draw(t)`. 3D looks load three.js r128 from cdnjs as the template says.
3. Captions: our channels want word captions (Instagram also wants the one top setup line), so add them even though the pack defaults to none; style them to fit the look (chalk lettering, comic boxes, pixel font, thin pale sans) inside the safe area.
4. Render: `node studio/styles-pack/scripts/render.mjs <file>.html <out>.mp4 --audio <episode>/data/mix.wav` (`--preview` saves 5 PNG frames for QA). Node, ffmpeg and Playwright are in our sandbox. Then the usual host encode (H.264 yuv420p, faststart). Run `checklist.md` plus our contact-sheet QA before sending.
5. The owner's look-and-feel rules still apply: bright and readable unless the look is dark by design (Glow Sketch, Line-and-Dot, Chalkboard are dark-background styles; keep them clean and high-contrast, never murky), no extra on-screen info, voices plus light BGM only (no SFX unless asked), abrupt endings, dynamic shots per the channel skill, vary every video, log the style in `studio/PUBLISHED.md` and `studio/LOOKLOG.md`.
6. Status: none of the 10 pack looks has been rendered for either channel yet. Check the first one carefully (frames, timing, captions) before sending it to the owner.

### KALU CANON (RETIRED 2026-11-29, history only; see the banner below)
> **RETIRED 2026-11-29 (owner): the old 'KALU CANON' (Kalu in a black plaid fedora, sunglasses and black suit; Battery in a cream suit) and the old character sheet/sprites are NO LONGER USED for any new video on any account.** New Kalu/Battery = the rigged 2D engine (`src/stickman-gary/engine.js` man()+walk()) with a DIFFERENT look every video from `src/stickman-gary/looks.js` (change hair, outfit colours and body shape each reel; fixed identity only: Kalu dark brown skin, Battery two separate normal spectacle lenses). Hats, sunglasses or suits only as a one-off costume gag, never as the default. Old text below is history only. See `studio/channels/STYLE-SYSTEM.md`.

(old text:)
The Kalu from the café reel "World's shortest conversation ever" (instagram.com/reel/DfekaGGkcx2/) is the permanent main Kalu. Use this exact look and the Desi Goggle-Eye Toon animation style for him in every style and every reel; only settings, props and the other characters change.
- Head: slightly curved square, never oval. Brown skin (#8A5536), light stubble.
- Black plaid fedora (black crown and brim, dark-grey checks, lighter band). Black wayfarer sunglasses with two separate lenses and glints. Eyes are hidden, so act with brows, mouth and head tilt.
- Black suit, white shirt, dark tie, black trousers and shoes.
- Default acting is deadpan: flat mouth, tight small talking mouth, small brow moves. No big grin or laugh unless the owner's idea asks.
- Best friend Battery: cream suit, clear rectangular specs, shoulder-length centre-parted hair, olive striped tie, wide goggle eyes. He reacts while Kalu stays deadpan.
- Source of truth in the repo (funwithken-videos/studio): src/toon/kalu.js (KALU, BATTERY, kaluTalk, KALU_FACES), src/toon/kp.js (renderer), src/stickman-gary/ep-cafe.js (template episode), refs/kalu-canon/KALU.md plus reference frames. Import from kalu.js instead of redefining the look.
- Render notes: blurred backdrops are slow (about 12 min per 15 s), so render in the background and wait; captions use plain # hashtags (never %23).

#### KALU CHILL-AT-HOME variant and the LIVING-ROOM TOON (owner directive 2026-11-09, used in YouTube 'Sharma Ji Ka Beta Is Crying Now')
Same Kalu body and face; only the outfit changes to fit the story. Code: `KALU_CHILL` in `src/toon/kalu.js`, spread it and add `sun: true, hair: 'kaluSq', hairCol: '#1B1411'`.
- **Kalu chill:** KEEP the black wayfarer sunglasses (they show he is relaxed and under no stress; an earlier cut without them was rejected), no fedora, no suit. Plain blue tee `#5B7FA6`, olive shorts `#6B6F4E` (`shorts: true` draws bare legs below the shorts), white sneakers. Hair = `hair: 'kaluSq'`, a short black cap that COVERS THE WHOLE TOP of the square head including both top corners (the owner rejected the normal hair shape because the corners showed). Deadpan, tiny talking mouth (open about .1-.3).
- **Battery:** keeps the cream suit and olive tie, specs are BLACK-framed rectangles (`specs: 'clear', specCol: '#1A1A1E'`), plus light purple dark circles under the eyes when he is sleepless (ellipse overlay at alpha .5, nothing else).
- **Mom (supporting, full body):** `kpSeated` with `stand: 1`, flip to face the sofa, skin `#B3764E`, hair 'mane' dark, pink saree look (`topCol '#D9467F'`, `pant '#C23A70'`) with a yellow border band over the shoulder and a bindi; gestures with `ik()` (point with `hand:'point'`, other fist on the hip); lip-synced to her voice envelope.
- **Room (Living-Room Toon):** striped warm wallpaper, teal dado, red sofa, TV on the left wall that the sofa characters face, kitchen doorway with warm light on the right where the mom stands, blurred backdrop cached once. Wide shot first, then punch-ins on whoever speaks and reaction close-ups; two people on a sofa need about 340 px between them or Kalu's legs overlap Battery.
- **Phone beat:** small phone (about .6 scale) in the hand showing 'Mummy' with ring arcs and a buzz, character looks down, picks up, brings the phone to the ear (ik target near the ear), the caller's voice is band-passed (320-3200 Hz) so it sounds like a phone, and a small 'Mummy (on phone)' tag shows while she talks. A synthesised two-tone ring runs for 2 s before the answer.
- `studio/src/toon/kp.js` options added: `shorts` (bare lower legs), `specCol`, hair `'kaluSq'`. Template episode: `studio/src/stickman-gary/ep-sharma.js` (`ik()` arm solver, `camera()` keyframes from `meta.json`, phone timings read from `meta.json.phone`).

### POLISHED DESI TOON STYLES (from the owner's last 5 saved reels on kaalujokes, watched frame by frame on 2026-11-07; for BOTH channels)
Reference reels (grammar only, never copy their characters, art, captions or audio): a dad-and-son bike ride reel (kp_animat...), a two-friends-on-a-bike reel over a real road, a 'father in his prime' home reel (dream_illustrations), a 'girls with their best friend vs me with my friend' scooter/bike reel, and a stick-body family reel (LaughByAnimation). All 13-20 s, 9:16, one main set, one simple label at the top.

**Shared craft of all five (this is the upgrade over our older looks):**
- **Clean, smooth vector lines.** Uniform dark outlines about 4-6 px at 1080 wide, smooth curves, NO hand-wobble or boil (turn the Stickman jitter off: amp 0). Line colour can be a dark brown/near-black.
- **Cel shading on everything.** Each surface has a base colour plus one darker shadow tone on the side away from the light (skin under the jaw, inside arms, under the belly; cloth folds and creases; hair underside) and a small light highlight (hair shine, glossy eyes, chrome). Clip the shadow shape to the base shape.
- **Real Indian proportions and costume.** Adults look like adults: dad with a belly, white vest (baniyan) and lungi or dhoti, chappals, moustache, specs, arm and leg hair strokes; young guys in tees, jeans, sneakers or flip-flops; women in kurtas and dupattas. Faces stay cartoon: big round white eyes with pupils and highlights, expressive brows, mouths that show teeth when angry or terrified.
- **Recognisable, detailed props and vehicles.** Bikes with spoked or alloy wheels, chrome, mirrors, mudguards, engine block, side stickers (invented words, never a real brand); scooters with curved body panels; furniture with patterns (floral chair upholstery), a newspaper with a Devanagari masthead, a floor lamp, curtains. Draw them from a mental reference of the real object, part by part. See the AUTO RICKSHAW SPEC below.
- **Backgrounds with depth.** Either a painted Indian street or house (tiled roof, plaster walls, trees, power lines) or a soft real-photo-like scene, rendered BLURRED like a shallow depth of field (blur about 12-20 px), with haze and a warm golden or bright daylight tint. The characters stay sharp in front, which sells the depth.
- **Speed and life.** Ride scenes: camera locked to the side of the vehicle, background scrolling fast with horizontal motion blur, vehicle bobbing and vibrating a few px, wheels spinning, hair and dupatta flapping. Rooms: slow push-ins, blinks, breathing, page turns. There is always micro-motion.
- **Light.** One clear light direction; rooms can have a dramatic diagonal window-light shape across the wall and floor and a lamp; outdoors use golden hour or bright day. Keep it bright and readable (OWNER'S LOOK-AND-FEEL RULES).
- **Top label.** One white rectangular box with black text in the top third (sans or a classic serif), one keyword in red, optional emoji. This replaces our white-and-yellow outlined top line when the look calls for it. Word captions at the bottom as usual.

**The five looks:**
1. **Desi Ride Toon.** Two characters on a detailed motorbike or scooter, side view, filling the lower half; painted city or road background heavily blurred and scrolling; the angry dad driving with the scared kid behind (or two friends). The joke is in the faces and the top label; the shot is a locked side-tracking shot with bob and vibration. For travel, family-on-the-road and friend jokes.
2. **Toon over a Real Road.** The same, but the background is a soft, motion-blurred real-looking road at golden hour (painted to look photographic: tree silhouettes, sky gradient, road with a line, haze). The characters' contrast carries it: one deadpan with half-lidded eyes, the other terrified with huge teeth. A white text box appears mid-reel with the thought. May end on a hard cut to black. For 'my friend vs me' and fear/thrill jokes.
3. **Cel-lit Desi Home with a Style-Switch Cutaway.** A shaded room (purple-dusk or warm walls, diagonal window light, curtain, lamp, patterned armchair); dad in vest and lungi reading a Hindi newspaper, son standing with hands in pockets. Slow push-ins and a few cuts between the two. The punchline is a CUTAWAY in a completely different, richer illustrated style (a retro film-poster street, a vintage car, dad as a 1970s hero in a leather jacket), then back to the plain room. For dad/mom 'in their prime', 'what they say vs what they did'.
4. **Overtake Comparison.** First label: 'girls with their best friend' over a calm scooter ride; the label switches to the 'me with my friend' version and a second vehicle with the chaotic duo drives into the frame and overtakes, while the first pair reacts in the background. Same camera, same blurred street, two vehicles in one frame. For girls vs boys, then vs now, expectation vs reality.
5. **Big-Head Stick Body in a Real Room.** Thin black noodle limbs and a small bean torso, but a BIG, fully shaded head (soft gradient skin, rosy glossy eyes, stubble, wrinkles, teeth) placed in a semi-realistic room (perspective walls, a wooden door with a knob and depth, carpet texture, a padded sofa with cushions and wooden legs). Shot-reverse-shot between two rooms, then an absurd consequence cut (the house reduced to a ruined wall in a golden glow). For 'small act, huge consequence' and family absurdity.

**AUTO RICKSHAW SPEC (draw it so it reads instantly):** three wheels (one small front wheel under the nose, two rear wheels; in side view you see the front wheel and one rear wheel, the rear one slightly bigger); a rounded front nose/cowl with one round headlight and a small indicator each side; a curved front windscreen with a wiper and a black rubber edge; a black or dark-green soft canvas hood (roof) that curves from the windscreen top back over the passenger bench and down at the rear; open sides with a thin vertical pillar and grab rail; the body in two colours, yellow upper and green lower (CNG style) or black lower and yellow upper; a handlebar with mirror; the driver's narrow seat in front and the wide rear passenger bench behind with a back cushion; a spare wheel or a small rear box behind; a number plate with no readable text; a small dashboard. Cel-shade the body panels and add chrome highlights. Draw the driver sitting INSIDE (the hood and pillars in front of and behind him), not on top.

**How to build these in code:** keep using canvas and `render.mjs`, but in a new helper module `studio/src/toon/` (do not use the wobbly Stickman primitives for these looks):
- Smooth paths with `bezierCurveTo`/`quadraticCurveTo` and fixed shapes (no jitter); `lineJoin='round'`.
- `cel(baseShape, base, shadowShape, shade, highlightShape)`: fill base, then `save/clip` to the base and fill the shadow and highlight, then stroke the outline once on top.
- Backgrounds: paint the street or room once into an offscreen canvas, then draw it with `ctx.filter='blur(14px)'` (Chromium canvas supports it) and scroll or pan it; for motion blur draw it 6-8 times with small x offsets at low alpha. Add a sky gradient and a light haze gradient.
- Skin and cloth gradients (`createLinearGradient`) for the Big-Head look; soft drop shadows under people and vehicles (ellipse with alpha).
- Faces: glossy white eyes with a pupil and a small white highlight, eyelids that can droop, brows with thickness, teeth rows, moustache shapes.
- Render speed: offscreen-cache static layers; full 16 s renders should stay under about 5 minutes.
- Before the full render, compare one frame next to these references in your head: if a viewer could not name the vehicle or place in one second, keep detailing.

### VIRAL REEL STYLES (from the owner's 4 reference reels, 2026-11-06; used for YouTube Shorts AND Instagram Reels)
Take the GRAMMAR only: never copy their characters, art, music or jokes (their accounts are stickmyst, uruto_ons, theaifilmmaker and toons_cart). Draw everything in code (canvas, the `studio/src/stickman-gary/engine.js` approach; add a helper module such as `studio/src/reelstyles/` for richer shading, rooms and big-eye faces) and render with the same `render.mjs` pipeline. We do not use AI-generated images.

**Shared grammar of all four:** 9:16; ONE clear set and a character (or two) filling much of the frame; a SETUP LINE of text at the top of the first frame (the relatable 'me when / POV / when you realise' sentence, Hinglish when it fits); 5-8 s for a single beat, up to about 17 s for a dialogue; 0-1 cuts in the original references, with motion inside the frame (blinks, eye rolls, slumps, tears, a prop falling) and one visual payoff or reveal (the Instagram skill now asks for a new shot every 1.5-3 s, so cut more when the channel skill says so); clean outlines with soft shading and a real-feeling background; abrupt ending or a loop. Word captions are optional when the setup line carries the joke; with spoken dialogue add small word captions in the lower third for sound-off viewers. The look rotates per video (VARY EVERY VIDEO).

1. **Moody Mono** (reference: stickmyst). Black-and-white soft-graphite stick figure with a big round head and big eyes, heavy vignette, the only light coming from an object (a phone lock screen, a lamp). Two shots: an object close-up (a huge hand holding the phone, a blank notification screen) then the lonely character lying in bed or sitting in the dark, eyes drifting and rolling. Serif setup line in white at the top, two short lines. Soft melancholic piano or quiet song bed, no jokes spoken. 5-8 s. For loneliness, ghosting, 'nobody noticed', 3 a.m. thoughts, feeling invisible. Night and dark are allowed here because the mood is the point; keep it elegant, not gloomy for its own sake.
2. **Pastel Call** (reference: uruto_ons). Flat cream or pastel background, cute chibi characters with a big head, short bob or ponytail hair and a simple dress or tee, a phone held to the ear. A phone-call dialogue: the first character talks, then a swap to the second character (different hair colour and outfit) in the same frame position, mouths flapping to the voice, small blinks, eye shifts and a head tilt on each beat. Setup line in a small black rounded label with an emoji at the top. 12-18 s. For mental health jokes, gossip, 'friend on the phone', relationship talks. Voices are real conversation: natural speed, interrupted rhythm, small reactions ('haan?', 'ruk').
3. **Storybook Room** (reference: theaifilmmaker). A richly drawn, shaded cartoon room (sofa with cushions, coffee table with a snack bag, a can and a controller; window, curtains, houses outside) with a simple thin-black-line stick figure acting inside it, so the lazy hand-drawn figure contrasts with the detailed world. Two white rounded text labels at the top: the setup in dialogue form ('Me: I need to save money'), then a second label that flips it ('Me at home'). The payoff is a smooth camera PULL-BACK or pan that reveals the joke (a mountain of delivery boxes outside, a van delivering one more). 6-8 s, one cut or one continuous camera move. For money, adulting, procrastination, cravings, 'me vs reality'.
4. **Big-Eyes Cutie** (reference: toons_cart). Soft anime-cartoon kid or teen with a big head, HUGE glossy tearful eyes with highlights, a tiny mouth, flat-colour tee and shorts, bare splayed feet, a soft cast shadow on a muted olive or grey room with a wall plug or small prop. One locked frame with micro-animation only: blinks, trembling tears, a quivering lip, a slow breathing chest, a drooping head. Two-line setup in the top third, Hinglish when natural. 6-8 s. For tiny everyday disasters and cute pain ('forgot to switch it on', 'phone at 1%'). The loop works especially well here.

Use the VIRAL REEL STYLES whenever the idea is a single relatable beat (a feeling, a tiny disaster, a 'me vs reality' flip). Use Stickman fast cuts when the idea is an explainer or a long escalation.

### REFERENCE STYLES from the owner's 14 saved viral reels (read 2026-11-07; usable on BOTH channels; use as looks and as shot types; combine two per video when it helps)
1. **Painted dusk street (cinematic parallax).** Moody Indian street at golden hour or night, painted backgrounds with depth, a scooter or bike, a tracking camera that follows the character. For 'for no reason' vibe, friends, nostalgia, emotional pieces. Closest to Moody Mono.
2. **Flat bright desi cartoon.** Thick outlines, saturated rooms (lungi-and-vest dad, mom, kid), huge angry or shocked faces, a comic punch on the punchline. For dad/mom/family comedy. (When built with the wobbly Stickman primitives it was judged too basic on 2026-11-07; build it with the POLISHED DESI TOON craft instead.)
3. **Big-head deadpan doodle on real photo backgrounds.** One recurring character: round head, half-lidded eyes, tiny spiky hair, over a blurred real photo (wedding, train, street). The background makes it feel like a real place and the dead-eyed face does the joke. For 'me at X for no reason' and a recurring series character.
4. **Macro-insert gag.** Cut INTO a body part, prop or detail (a hand, a foot, a splinter, a chair leg) in extreme close-up, build a small suspense, then cut to a giant overacted face (scream, wide eyes, open mouth). Almost no text. For pain, cringe and 'oh no' payoffs.
5. **Phone-screen insert.** Fill the frame with the phone UI (chat bubbles, typing dots, 'No internet', notification) with the character as a silhouette or half-face in a night-blue room. For texting, mom-texts, fake-account and WhatsApp-status jokes. The typing dots are the suspense beat.
6. **Anime-detailed location with a travelling camera.** Rich background (rain, puddle, car splash, trees), the character walking, a back-view or over-the-shoulder change of angle on every beat. For outdoor chase, walk or street gags.
7. **Chibi cute couple.** Big eyes, bright pastel palette, a bike or bench. For couples, 'kids nowadays' and feel-good pieces. Closest to Big-Eyes Cutie / Pastel Call.
8. **Cel-shaded night 'peek'.** A face half-hidden under a blanket or behind a screen, eyes doing the acting, a two-line caption holding the joke. For secret-talking, late-night and single-friend jokes.
9. **Warm lit room with a window.** Sunset or lamp-lit living room, a stick or simple character on a couch, speech bubbles, a twist reveal at the end. For couple and spouse reveals.
10. **Object-as-character gag.** A prop stands in for the person (a pressure cooker whistling = mom waking you up). For family-routine pieces; the cutaway is the joke.
Never copy a reference reel's shots, characters, brand look or audio one for one: use the style and the lesson with our own characters and build.

### Built-in faceless-shorts styles (use the `faceless-shorts` skill for details)
- Deep Dive 3D: 'what happens if' body and science explainers.
- Night File 3D: unsolved mysteries, true crime.
- Inside Out: flat 2D x-ray style explainers.
- Stick Story: stick-figure 'what would you do if' survival steps (our Stickman stylesheet below is the richer take; prefer it for comedy).
- Paper Atlas: history in cut paper with maps.
- Tall Tale 3D: funny true stories with flat 2D cartoon people in a sunny 3D world, one-word captions.
- **Friends variants** (two-character banter, ready-made code in `studio/variants/`, see its README): `paper-atlas-friends` (people cut from paper on a paper meadow, serif paper-strip captions, red key word), `tall-tale-friends` (flat cartoon people in a sunny 3D meadow; render 3D at res 0.6 in the sandbox, about 15 min for 380 frames), `stick-story-friends` (black stick figures with big white eyes, specs and a talking mouth, flat sunny meadow, fast). Copy the variant's changed files over a fresh `new_video.sh` project of the base style.
For a built-in style, load the `faceless-shorts` skill and read that style's own guide fully; skip its intake and 'Build it?' steps and use defaults.

### LEMO STYLES (open-source toolbox lemomo-ai/lemo-opuscar, picked by Claude on 2026-11-06)
Source: https://github.com/lemomo-ai/lemo-opuscar (about 12.6k stars; 66 film styles drawn in code with canvas and WebGL, no video model; code MIT, films you make are ours with no credit needed). A general film toolbox built for 1920x1080 short films, so these are ADDED to our picker as extra looks, with our rules on top.

| Style | Folder | Use it for | Why it fits |
|---|---|---|---|
| Sci-Fi Sitcom Toon | `scifi-toon` | two-character banter, AI and work humour, reaction comedy | thick boiling outlines, flat colour, a duo whose reactions do not match, comedy from a tiny petty goal pursued with huge means |
| 16-bit Pixel RPG | `pixel-rpg` | gamer, tech and life 'save point / level up / boss fight' jokes | recognisable game language, cheap to render at 320x180, chip music; keep dialog boxes only with the narration words |
| Paper Pop-up Book | `paper-popup` | cute everyday-science explainers | bright cut-paper actors in a pop-up set, real lamp light |
| Crayon Picture Book | `crayon-book` | cosy calming wholesome facts | a page being drawn while you watch; use a bright paper box of crayons, not the night demo |
| Brick Toy | `brick-toy` | toy-world versions of builds, space, machines | glossy bricks on a real desk, stop-motion charm; never any brand name or minifigure shape |
**FULL LEMO CATALOG (whole library of 100 style folders reviewed 2026-11-18, owner asked to take every useful style for both channels).** The five above stay our first Lemo picks; the lists below add the rest, each tagged IG (kaalujokes character comedy and dialogue), YT (FunWithKen explainers and funny facts) or BOTH. All are code-drawn, none needs a video model. (3D) means three.js and a heavier build. Every one still follows our rules: vertical 1080x1920, bright and readable, our audio, word captions plus the channel's top line, abrupt end, VARY EVERY VIDEO. For motion and cutting use the approved fast-cut recipe (instagram-reels-studio section 2E): a new angle every 1 to 2.5 s with a zoom punch on each cut.
**Licence rule:** the library code is MIT, but its Markdown (STYLE.md, DIRECTOR.md, TECHNIQUE.md, demo prompts) is CC BY-NC 4.0. Read them for grammar only; never paste or copy their text, demo stories, characters or prompts into our repo, skills or videos. The cards below are our own words.

| Style (folder) | Look in one line | Use it for |
|---|---|---|
| Mid-century Cartoon (`midcentury-toon`) IG+YT | flat cels printed a few px off a broken ink line, geometric people, still bodies with busy hands, calm narrator | deadpan how-to parodies ('how to survive a date') where a calm voice meets crude lines |
| Rhythm Game Show (`game-show`) IG | toy mascots on candy stripes, every pop on one beat grid, rounds that end on a win or lose verdict | roast rounds, 'rate my ___', challenge reels |
| Stick-figure Explainer (`stick-explainer`) IG+YT | plain stick people, one accent colour, a change travels along joined arms | rumour or chain-reaction gags, social and relationship logic, behaviour explainers |
| Manga Panels (`manga-panels`) IG | black-and-white ink, screentone dots, one spot colour, panels opening on the beat, drawn sound words | rage, fight and anime-parody reactions |
| Pop Art (`pop-art`) IG+YT | Ben-Day dots, four-ink prints repeated edge to edge, one tile changing colour | 'same joke x9' tile gags, telling-style posters (no acting characters) |
| Halftone Dossier (`halftone-dossier`) IG+YT | cream paper, halftone shading, case numbers, rubber stamps that slam | mock-bureaucracy ('case file on my ex'), stamps as punchlines |
| Text Flash Cuts (`text-flash-cuts`) IG | full-screen words, symbolic stairs and windows, silhouette or fragment characters | dark comedy and shock beats |
| 80s Cel Anime (`cel-anime-80s`) IG | backlit neon cels over airbrushed backdrops, videotape playback | dramatic sad-boy or anime-parody monologues |
| Microgame Frenzy (`microgame`) IG | one command word, one action in a few seconds, speeds up, art style changes each round | rapid-fire dares and challenge reels (high effort, use rarely) |
| Spreadsheet Film (`spreadsheet`) BOTH | the whole film inside a spreadsheet window, cells as pixels, the formula bar as dialogue | salary vs expenses, adulting, money jokes, data gags |
| Mascot Screencast (`living-screencast`) BOTH | a low-res pixel mascot lives inside a hi-res redrawn app UI, cursor is the user | Claude-and-engineer chats, app-life jokes |
| Silhouette Rhythm (`silhouette-rhythm`) IG | black silhouettes on a saturated sunset, a pose per beat, freeze on the key beat | moody or music-led reels |
| One-line Drawing (`one-line`) IG+YT | a single ink line that never lifts and morphs between scenes | lonely, poetic or clever transition reels |
| Rubber Hose (`rubber-hose`) IG | black-and-white 1930s cartoon swinging to jazz | only for deliberate throwback or absurd gags |
| Comic History Cartoon (`comic-history`) YT | countries as paper puppets on a printed map page | funny history and geography |
| Blob Simulation (`pip-simulation`) YT | flocked Pips run a real, seeded simulation on a lab board | evolution, epidemics, queues, markets |
| Whiteboard Explainer (`whiteboard`) YT | one glossy board, handwriting written stroke by stroke, floating markers | how-it-works, cause and effect |
| Marker on Paper (`marker-paper`) YT | black bullet-tip marker, red and blue for meaning only | problem, reasoning, answer shorts |
| Sketchnote (`sketchnote`) YT | dot-grid page, fineliner, grey volume, one yellow highlight | study and tip shorts |
| Tablet Sketch Explainer (`ipad-sketch`) YT | cream canvas, grainy pencil then off-register colour blocks | friendly explainers |
| Bauhaus Shapes (`bauhaus-shapes`) YT | only circles, squares, triangles, area equals quantity | numbers and comparisons |
| Scale Zoom Explainer (`flat-space-explainer`) YT | flat shapes on night blue, true scale, a guide character as the lens | space, size and scale facts |
| Isometric Infographic (`iso-infographic`) YT | isometric three-tone diorama, Isotype numbers, things open to show insides | systems and how things work |
| Isometric People Scene (`isometric-picture-book`) YT | one real place in isometric, faceless people do the thing in order | rules, etiquette, everyday how-to |
| Instruction Manual Art (`instruction-manual`) YT | assembly-manual line art, step numbers, faceless people | step-by-step comedy |
| Assembly-Line Diagram (`assembly-line-diagram`) YT | a body or city cut open as floors of work stations | how a process happens inside the body or a system |
| Color-Coded Mechanism (`precise-mechanism`) YT (3D) | a real mechanism coloured like an anatomy plate | machines and engines |
| Data Storytelling (`dataviz`) YT | a real chart drawn mark by mark with handwritten notes | stat-driven shorts |
| Data Physicalization (`data-physical`) YT (3D) | statistics built as stacks of real objects | big-number comparisons |
| Colored-Pencil Science (`colored-pencil`) YT (3D) | cutaway worlds redrawn as colored-pencil plates | nature, soil, underground facts |
| Flow-field Wind Lines (`flow-field`) YT | thousands of ink streamlines showing wind, current, traffic | weather and flow facts |
| Pictogram Motion (`pictogram-motion`) YT | beat-locked grid graphics and geometric pictograms | travel, transport, quick-fact montages |
| Blueprint (`blueprint`) YT | white line work on cyanotype blue drawn in drafting order | engineering and invention facts |
| Circuit Board (`circuit-board`) YT | the subject drawn as a PCB, flows as traces | tech and network explainers |
| Transit Map (`transit-map`) YT | metro schematic, glowing pen tips draw routes | connections, timelines, journeys |
| Hologram HUD (`hologram-hud`) YT | wireframe scan, lock-on boxes, numbers rolling to values | sci-tech and gadget facts |
| Oscilloscope Math (`oscilloscope-math`) YT | glowing green beam lines, formulas | maths and physics |
| Risograph (`risograph`) YT | two or three overprinted spot inks, halftone and misregistration | indie, cultural, lifestyle facts |
| Silkscreen Poster (`silkscreen-poster`) YT | flat opaque inks in stepped bands | travel and place facts |
| Swiss Motion (`swiss-motion`) YT | strict grid, one typeface, one signal colour | numbers, rankings, clean editorial |
| Paper-cut Lightbox (`paper-lantern`) YT | layered paper-cut shadow box lit from behind | folk tales, cosy and wonder pieces |
| Watercolor Brush (`watercolor`) and Ink Wash (`ink-wash`) YT | paint that paints itself on cotton paper, or one brush stroke per idea | calm nature and wellbeing |
| Woodcut (`woodcut`), Copperplate Engraving (`engraving`), Vintage Collage (`vintage-collage`) YT | printed-relief or engraved looks | history, mystery, old-world facts |
| Line-Art Cutaway (`hardcore-info`) YT (3D) | a 3D object traced live into a technical drawing, cut open and flown into | how a thing is built |
| Desktop Flythrough (`desktop-flythrough`) and Dark Tech Keynote (`dark-keynote`) YT | paper app cards on a desk with pixel workers, or a near-black UI launch look | AI and software shorts |
| Tilt-Shift Miniature (`tilt-shift`), Low-poly Isometric Island (`lowpoly-island`), Memphis Diorama (`memphis-diorama`), 2.5D Pixel Art (`hd-2d`) BOTH (3D for the first, second and fourth) | tiny toy worlds | cute, cosy, small-scale stories |
| Shadow Puppetry (`shadow-puppet`), Red Paper-cut (`papercut-red`), Stained Glass (`stained-glass`) YT | lit translucent or cut-paper folk looks | festival, myth and heritage topics |

Left out on purpose because they need real footage, real data or CAD files we do not have: archive-lighttable, caption-news, countdown, lidar-survey, map-explainer, microscope, satellite-briefing, security-xray, thermal-camera, visual-investigation, newsreel, silent-film, kino-montage, news-package, telestrator, teardown, white-model, glass-product, white-noise-style dark pieces (backrooms, dark-documentary, spy-titles, scratch-film). The rest (art-deco, ascii-crt, double-exposure, firefly-pointillism, gilded-illumination, impasto, one-bit-dither, printed-long-take, urban-sketch, crayon-world) are code-only but low fit for us: use them only when a topic asks for that exact look.

**Using a Lemo style (never rendered yet for either channel):** clone the repo into a scratch folder, read `DIRECTOR.md`, `TECHNIQUE.md` and the style's `STYLE.md`, take grammar only (no demo stories, characters or voice tracks, no brand names), render vertical with `--size 1080x1920`, make ONE short from one idea, use our audio and our overrides (bright look, captions only, abrupt end, vary every video). It needs ffmpeg 7+; if a build fails, looks wrong at QA or takes over about 60 minutes, make the video in Stickman instead and say so. Log the first successful one in `studio/PUBLISHED.md`.

### Neon Pit (Claude-vs-engineer chat shorts, our own style)
Best for AI/prompt humour, relatable work-life chat comedy and two-friend banter. Engine: three.js in headless Chrome (`studio/tools/capture.mjs`, `studio/src`). Bright park variant for banter: `studio/variants/neonpit-park/` (two rounded-box friends on a green park with path, trees and blocky clouds; `makeEngineer(opts)` takes skin, hair, tee, pant, specs, hairBlocks).

**Style grammar:** toy diorama in BRIGHT daylight (the original dark room is retired), shallow depth of field, light vignette, light grain. AI = chunky blocky slab with stubby legs, tall black rounded-rect eyes with a tiny highlight. Human = simple geometric character with dot eyes. Set = a bright, pleasant place with colour (park, sunny office, cafe, rooftop in daytime) and, for AI chats, a monitor with readable on-screen text. Camera: slight dutch roll and push-ins, at least ONE CUT PER SPOKEN LINE, angles and scenes that keep changing, cut to the monitor whenever the AI does something on screen (the visual gag), never hold one static shot or one single set for the whole video (the 382-days Neon Pit version was rejected for exactly that), and frame monitor shots close enough that on-screen text is readable on a phone with the caption not covering it. Two-character dialogue scenes use two-shots with both characters visible. Captions: small, sentence case, mid-frame, colour-coded by speaker, swear words censored with an asterisk on YouTube (sh*t). Sound: light bed; whoosh on cuts and soft pops only when the channel allows SFX (Instagram reels: no SFX).

**FIXED rules (set by the owner):**
- NO glow anywhere: bloom OFF (bloom 0, threshold 1.5), no emissive materials, no gem or halo on Claude, no neon sign or @handle text in the frame.
- Claude: ONE flat colour only, terracotta `#D97757` on body, legs and nubs. No second shade, no pink cheeks. Blocky slab, stubby legs, black rounded-rect eyes with a tiny white highlight, simple smile. Claude never changes between videos.
- Engineer: minimal geometric person standing on the floor WITH legs. Rounded-box head, rounded-box torso, arms, legs, shoes. NO spheres or circles for body parts, no sharp edges (small bevel on every box), no poly/faceted head, no lego look, no spikes. No glasses or hat unless the owner asks (a friend character the owner describes with specs may wear square specs built from thin boxes). Hair always simple rounded blocks. Black dot eyes, simple brows, small mouth. No logo or patch on clothes. Keep skin from blowing out under the key light (about `#E2A67C`); with bright lighting use `environmentIntensity` about 0.3, key about 2.4, hemisphere about 0.55.
- Captions: Inter 800 about 58-64px on a dark translucent rounded backing; engineer near-white, Claude (or second speaker) warm peach.

**VARY per video** (see CHARACTER CREATIVITY): head proportions, mouth/smile shape, hair built from rounded blocks (braids as stacked blocks, middle-part, mullet, mohawk, buns, afro as a cluster, ponytail, bob) and colour, clothes, pants and shoes, skin tone, room palette, light colours, platform and props, setting (park, home desk, sunny office, cafe, rooftop in daytime), monitor UI (terminal, chat, spreadsheet, dashboard, email), camera angles. Looks so far: `studio/LOOKLOG.md`. First video: square head, black block hair, navy tee, brown pants.

**Neon Pit comedy mechanics:** the engineer starts 'Claude, ...' and talks like a normal person (no 'bro', no filler, no AI-sounding lines); Claude stays calm and deadpan; add visual gags on the monitor and in the room so it is never just two characters talking. (What the story is about is decided in the channel skill.)

**Neon Pit build workflow:** put dialogue.wav, timing.json, env.json, narration.wav and script.json {"music":"bed"} in the data folder; adapt `src/shots.js` (poses, shots, gag timings EV), `src/core/app.js` (monitor UI), `src/core/chars.js` (look), `src/main.js` (captions). Check frames: `SOFTWARE_GL=1 QS='&res=0.4&aa=0&shadow=1024' FPS=24 node tools/capture.mjs frames review/f "t1,t2"`. Cues + mix: `node tools/capture.mjs cues` then `python3 tools/mix.py .` (skip the cues when no SFX is wanted and use the voice-plus-bed mix). Final render: `SOFTWARE_GL=1 QS='&res=1&aa=0&shadow=2048' FPS=24 node tools/capture.mjs video out.mp4` (about 25-30 min for ~520 frames, run in the background with nohup and poll; res 0.6 is an acceptable fallback). Do not use pkill -f with patterns that match your own command.

### Stickman (hand-drawn stick-figure comedy, our own take on a famous Shorts style)
Built from the owner's reference screenshots (a shower-scene short): see `studio/refs/stickman/ref1.png`, `ref2.png`, `ref3.png` in the repo and LOOK at them before building. Inspiration only: never copy a specific channel's characters, scenes or jokes. Best for escalating gags, 'what if' scenarios, everyday-life gags, absurd escalations and two-friend banter skits. This is the proven look: the owner approved the speed and changing frames of the Gary/doors, tadpole and `ep-382.js` videos.

**Style grammar:**
- **Background:** flat desaturated grey-green (sage) with subtle paper/film grain for indoor gags; for banter and anything else prefer a bright minimal OUTDOOR scene (pale sky, sun, two trees, grass, dirt path). Vary the tint per video but keep it pleasant.
- **Room / set:** drawn in the same wobbly thin black line as the characters; simple perspective floor tiles, one wall line, and one big hero prop that is the joke (shower, fridge, rocket, bed, toilet, elevator). Outlined props with flat fills in few colours. Minimal clutter, nothing realistic, no background text.
- **Characters:** thick uniform black noodle lines (about 6-8 px at 1080 wide) with a slight hand-wobble (redraw at 8-12 fps 'boil'). Large round or odd-shaped head with tiny dot or bean eyes, a bumpy nose, simple mouth; small oval or bean torso; thin noodle arms and legs; round mitten hands; oval shoes. Bodies white or light flat colour; no shading. Skin tone can be a flat colour on the head; specs and simple black hair allowed.
- **Expressions:** big and exaggerated: bulging eyes with tiny pupils, red veins, huge screaming mouth with tongue, sweat drops, shaking lines, puffed cheeks. Eyelids for disappointed or sad beats. Lip-sync the mouth to the voice envelope. For two-friend banter, frame BOTH characters in every shot and let the expressions carry the reaction.
- **Motion:** squash and stretch, quick snap poses, wobble and shake on impact, head tilts, bodies flopping. Hand-drawn particle squiggles (water streaks, foam clouds, steam curls, stink lines, impact stars). Strong colour only for the gag, everything else muted. Let each gag play out and settle for a beat before the next.
- **Camera:** 9:16, gentle pushes and small pans (zoom about 1.1-1.4 for two characters), punch-ins on single-character reactions, quick shake on hits; occasional pull-back reveal for the big visual gag (a proven viral move). Scene and shot changes follow the channel's pacing rules.
- **Captions:** big bold sans (Inter 900 or similar), white with a thick black outline, one to three words at a time, lower-middle, popping on each word; key word in a bright colour.
- **Sound:** lively friendly delivery; a light bouncy bed; whoosh/boing/pop/splash/thud on gags only when the channel allows SFX.
- **Make it ours:** each video gets a new hero prop, a new cast (CHARACTER CREATIVITY), a new background tint and a signature recurring gag (a tiny sidekick's reaction; NOT an on-screen counter).

**Build:** the engine is saved in the repo at `studio/src/stickman/` (`index.html` canvas engine with `draw(t)`, `scene.js`, `render.mjs`, `mkaudio8.py`). The newer engine `studio/src/stickman-gary` (`engine.js` helpers; `ep-doors.js`, `ep-382.js` and the Instagram episodes such as `ep-gf2.js` and `ep-scooter2.js` are examples written as scenes `[start, end, fn(t)]` or a single `draw(t)` with camera calls; audio assembler `studio/episodes/2026-11-06-382-fast/asm.py`). Copy it, change the scene, characters, captions and camera, keep improving it. Episode API pattern: `DUR`, `init(ctx,words)` (build line start/end from `words[].line`), `draw(t)`, `cues`. For episodes with a timing split read `data/meta.json` (dur, tb, brake). Narration and credit rules are unchanged.

## SHOT VOCABULARY AND CAMERA (tools; how many shots is decided by each channel)
- (1) wide establishing two-shot with both characters and the setting; (2) medium or close-up of whoever is speaking; (3) REACTION close-ups of the listener (eyes and mouth tell the joke); (4) a cutaway or insert gag (a prop, a phone screen, a thought bubble, the 'trigger' walking in, a neighbour or friend reacting); (5) a fast punch-in or whip-zoom on the reveal; (6) a pull-back reveal; (7) a change of location or angle if the story allows (bench, road, shop); (8) a macro insert into a body part or prop, then a giant overacted face; (9) a phone-screen insert with typing dots as the suspense beat; (10) an object cutaway standing in for a person; (11) a locked side-tracking ride shot with a blurred scrolling background (Polished Desi Toon); (12) a style-switch cutaway into a richer illustrated look for a flashback or fantasy, then back; (13) an overtake: a second vehicle or character enters the same frame and passes.
- Build many scenes `[start, end, fn(t)]`, each with its own camera call `cam(zoom, x, y, shake, t, fn)`, so cuts follow voice timing from `data/words.json`. Cut on each spoken line, on each emotional change and on the trigger moment. A whip pan between scenes can run at the timing boundary +/- 0.1 s.
- Acting size: huge eyes, tiny pupils, open jaws, pop-eyes, sweat and tear marks, slow push-in on a frozen face. The face is the punchline; the line only points at it.
- QA: the contact sheet must show visibly different frames across the video; if two neighbouring seconds look identical, add a cut or a camera move.

## VARY EVERY VIDEO (hard rule)
Every video changes colours, character dress and hairstyle, scene/background, props, monitor or gag UI, voices, tone and energy. Never reuse the previous combination; write it in the log. Fixed rules of each style still apply.

## CHARACTER CREATIVITY (hard rule, every video)
Be bold and inventive; characters must look different every video and have personality at a glance. Pick a new combination and log it in `studio/LOOKLOG.md`:
- **Head shape:** tall, wide, short and squat, rounded rectangle, bevelled trapezoid, pear, egg, potato, oversized or tiny head relative to body, jaw-heavy or chinless.
- **Smile / mouth:** wide grin, one-sided smirk, tiny dot, toothy grin, wobbly worried line, open shout, flat deadpan, tongue out, gap tooth. Change the mouth with the emotion beat.
- **Hairstyle:** braids, pigtails, middle-part, curtains, side-sweep, mullet, mohawk, afro, buns, ponytail, bob, bald with a single strand, buzz cut, bowl cut, big quiff, dreadlocks, beanie hair. Hair colour natural to bold. Young adult characters (about 26) never get old-man balding hair.
- **Extras:** eyebrows (bushy, one raised), nose, ears, body build, posture, clothing (hoodie, shirt and tie, apron, pyjamas, lab coat), shoes, skin tone.
- **Style limits still win:** inside Neon Pit, creativity stays within the fixed rules (rounded-box heads and hair blocks, no spheres, no glow, Claude always the same). Inside Stickman, heads can be round or any odd shape.
- Kalu is the main character of BOTH channels (owner directive 2026-11-08): wherever a human character is needed use Kalu, with Battery as his friend. Kalu always uses the KALU CANON look (square head, black plaid fedora, black sunglasses, black suit, deadpan); vary setting and props instead.

## OWNER'S LOOK-AND-FEEL RULES (apply to EVERY style on BOTH channels)
- **Bright, lively and pleasant.** Never a dark room: dark vibes kill the comedy. Default to a sunny, colourful, minimal setting (outdoors: sky, one or two trees, grass, a path; or a bright cheerful room). Night or dark only when the idea itself is night or a moody emotional piece needs it (Moody Mono).
- **Real enough to recognise (2026-11-07).** Places, vehicles and props must be recognisable at a glance and drawn with real detail (see POLISHED DESI TOON STYLES); 'too basic' drawings are rejected.
- **Both characters in frame.** In two-character scenes keep BOTH in the establishing and payoff shots; use gentle pushes, small pans and angle changes. Close-ups of one character are for a one-character piece or a deliberate reaction cut.
- **No extra on-screen info.** No text in the background, no signs, no handles, no 'tag your friend' cards, no thought clouds, no icons on bodies, no boards that repeat the dialogue, no counters or progress bars. Subtitles only, plus the one top setup line of the viral reel styles. (Small realistic prop text such as a newspaper masthead or a banknote value is allowed when the prop needs it.)
- **Audio: voices plus a light BGM only.** No sound effects unless the owner asks. Say punchline phrases quickly and together without a pause inside them; subtitle commas show where the rhythm splits.
- **Characters:** normal natural hair (black unless the owner says otherwise) unless CHARACTER CREATIVITY is deliberately varied; no old-man looks for young characters; reaction beats understated (disappointed, deadpan) rather than violent unless the owner asks.
- **Abrupt endings** are a funny trend: end right after the punchline reaction, no fade-out, no outro card.
- **Captions:** word-chunk captions timed to the voice, one accent colour on the key word, never covering the characters' faces.

## AUDIO-DRIVEN BUILD (all styles)
1. Generate each voice line once. Trim edges with ffmpeg `silenceremove`, compress only long inner pauses (`stop_periods=-1:stop_duration=0.22` or the per-line CAP method in `asm.py`), optional mild `atempo` to the speed the channel chose.
2. A builder script (`asm.py`, or `studio/src/stickman/mkaudio8.py`) places the lines on a timeline with gaps chosen per the channel brief, writes `timing.json`, word timing for captions (`words.json`), a lip-sync envelope per speaker where used, `meta.json` where an episode needs it, and the mix (`mix.wav`: voices plus a light bed; add SFX only when the channel allows). A voice-only mix (no BGM) is possible.
3. The scene reads that timing: camera cuts at line starts, reactions on exact times, captions chunked across each line proportionally to word length.
4. QA pitfall: envelope keys are named by line prefix; confirm the lip-sync lands on the SPEAKING character (check a frame mid-line).
5. For faceless-shorts engines without Whisper alignment, write `data/lines.json` and `data/words.json` from the timing (words spread by length) and copy the mix to `data/mix.wav`; the variants in `studio/variants/` show how.

## BGM presets (`studio/bgm.py`)
Presets: sneaky (pizzicato), sunny (bossa), lofi, chip (chiptune), tense (tense comedy); plus `make_epic` and `make_inspire`. Rotate them, never use the preset of the channel's previous video, keep the bed about 12-16% under the voices, duck it under shouts. Add new presets when a video needs a different mood.

## Voice toolkit: AI Awaaz (the ONLY voice engine since 2026-11-28; the channel skills decide script, emotion and how much to spend)
- **Plan: AI Awaaz "Voice Cloning" (Ai Awaaz clone Pro), bought by the owner on 2026-11-28, 150,000 characters** (144,065 left after the first tests). ElevenLabs is fully retired for every channel (YouTube and Instagram); do not use it, do not mention it in descriptions. Check the live balance first with the MCP tool `get_account` and put characters used and left in the report. Aim to use the whole allowance on real content (more reels, extra takes, more voices), never on junk tests. Unconfirmed whether it resets monthly; watch the balance.
- **Access:** the MCP server `aiawaaz` (tools: get_account, list_voices, generate_speech, enhance_for_v3). It has no public API: unattended scheduled tasks need the connector enabled for them. The output is a signed link `https://app.aiawaaz.io/app/listen/<id>?expires=...&signature=...` (valid about 7 days; also in AI Awaaz History); download with curl. The host app.aiawaaz.io must be in the environment's allowed network hosts (done for the chat on 2026-11-28; needed for every environment that renders voices). Max 10 audios a minute (wait 45-50 s if refused); V3 up to 5,000 characters per audio, other voices 2,000.
- **Defaults (owner, 2026-11-28):** V3 voices only (engine v3, the newest and most expressive; platform:5315 to 5342), speed 1.2 (slower only when the script needs it; never above about 1.3), full emotion tags on every line, a different fitting voice per reel and per character (28 V3 voices, list in `studio/channels/VOICES.md`). Tests are one short line (under about 120 characters).
- **Emotion tags (inline, count as characters):** `[sigh] [pause] [long-pause] [breath] [laugh] [chuckle]` and wraps `<whisper>..</whisper> <soft> <loud> <emphasis> <decrease-intensity>`. `enhance_for_v3` auto-adds tags (free) but write your own. There is no intensity slider; emotion = tags + wording + voice choice + punctuation. Examples: angry `<loud>I told you a hundred times,</loud> [pause] <emphasis>don't touch my charger!</emphasis>`; sad `<soft>I studied all night...</soft> [sigh] and the exam got cancelled. [long-pause] <decrease-intensity>All of it... for nothing.</decrease-intensity>`; scared `<whisper>Did you hear that?</whisper> [pause] <whisper>Something is moving...</whisper>`.
- **Generating:** `generate_speech(text, voice, speed=1.2, title)`; one clip per line per character (so each character keeps its voice), then trim head/tail silence, squeeze long inner pauses, assemble with 0.04-0.15 s gaps. The classic cost rule: 1 character of script = 1 character of plan, tags included; work out the cost before a big run. Retakes are allowed (max 3 per line, keep the best) because the allowance is large.
- **Hindi/Hinglish pronunciation:** write Hindi words in DEVANAGARI inside the text sent to the voice (English words may stay Latin; test the hard ones), Latin only for on-screen captions. Numbers: spell tricky ones in words. Emotion styles advertised on the site are for English voices, but V3 tags worked in Hindi on 2026-11-28 (owner liked the test audio).
- **Performance direction (owner directive: voices must be full of life, energy and emotion):** decide the emotion of each line and the change inside it; tag where the feeling shifts; write like people speak (fillers, stretched vowels, repeats, '...', '!'); vary loud, whisper and pauses inside one reel; pick a voice that fits the character; keep dynamics in the mix (no heavy compression on shouts, tighten silences only, half a second of air before a punchline).
- **Checks:** run `ffmpeg -af silencedetect=n=-35dB:d=0.12` to count speech bursts per line and catch a repeated word; compare duration and loudness (a whisper is quieter on purpose; keep it audible). Claude cannot hear audio: say so, and have the owner's ear confirm pronunciation and emotion where it matters.
- **Profanity:** test the strongest abuse word first; if the voice softens or skips it, replace the word, bleep it or restructure the joke.
- Older episodes under `studio/episodes` and PUBLISHED.md keep their original ElevenLabs notes as history only.

## Adding a new style
Add another stylesheet section here (grammar, fixed rules, what varies, when to use it, reference images in `studio/refs/<style>/`, engine or variant files in `studio/variants/<style>/`) and a row in the STYLE PICKER. Both channel skills pick it up automatically.