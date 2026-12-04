# FunWithKen: VARIETY, CLEAN BOARDS, HOOKS AND BOLD TOPICS (owner 2026-12-05, binding; wins over older lines in RULES/PROCESS/STYLE-SYSTEM sections 1-2)
Also read REFERENCE-LESSONS.md (element-by-element lessons from the loved Professor Kaalu reference reels) before choosing the look.
Owner feedback: "always using the stickman style for Kalu and Battery ... very boring"; "choose from the different style sheets we have stored"; "explanation board: more clean, no unnecessary outline boxes on the text"; "topics more surprising and awe-inspiring"; "very powerful starting hooks"; "use all installed tools"; adult-leaning / taboo-but-normal topics (sex education etc.) explained creatively.

## 1. STYLE FAMILIES and the rotation rule
Pick the style FAMILY from the idea, then the exact look from the files named. Never the same family as any of the last 3 Shorts (read studio/PUBLISHED.md, write `family:` in every log entry). The rigged stickman engine (family H) may be used at most 1 Short in 5, and never as the default.
| Family | Looks and where the rules are |
|---|---|
| A Flat cinematic 2D (desi toon, big faces, moving camera) | refs/FLAT2D-STYLE-SPEC.md, refs/dm-reels-2026-12-04/ANALYSIS.md, src/toon, styles-pack Flat Vector |
| B Clean kinetic board (text-on-board, no boxes) | src/stickman-gary/explain.js in CLEAN mode (default), animate-skills minimal-graphics, styles-pack Line-and-Dot Minimal, Remotion/HyperFrames kinetic type |
| C Hand-drawn (chalk, whiteboard, neon line) | styles-pack Chalkboard, Glow Sketch, animate-skills stick-figure (the skill's own look, not our engine) |
| D Toy and retro (pixel, brick, clay, PS2) | styles-pack Pixel Art, Toy Brick, Clay 3D Explainer, PS2 |
| E Data and maps | animate-skills graph, map-route |
| F Comic and illustration | styles-pack Comic Art, CGI Motion, STYLE-LIBRARY.md Painterly / Cinematic cel |
| G 3D what-if | styles-pack Clay 3D / CGI Motion; faceless-shorts Deep Dive 3D if that skill exists; AI clips only if rule 5 allows |
| H Rigged stickman engine (Kalu/Battery, src/stickman-gary/engine.js) | STYLE-SYSTEM.md section 1; limited use, see above |
Every Short must also contain at least TWO items from studio/EFFECTS-GUIDE.md / MOTION-GUIDE.md (e.g. kinetic type reveal, whip or push camera, light leak, speed ramp, parallax, draw-on line, split screen, freeze-frame stamp) chosen to fit, plus real SFX from studio/sfx_library. Say in the plan which family, which look, which effects.

## 2. CLEAN EXPLANATION BOARDS (explain.js CLEAN mode is the default since 2026-12-05)
- No outlined boxes, no card borders or shadows, no chips or pills behind words, no caption pills. Text sits directly on the board; the key word is a colour (blue on cream, soft blue on dark, amber for the one wow number). Cards are at most a barely-there tint, only when grouping is needed.
- Minimalism: one idea per screen, max 3 elements, big type, lots of empty space, simple line diagrams, one accent colour plus the wow colour. Teach with motion (draw-on, count-up, slide) not with decoration.
- Captions: plain text with a dark soft outline for legibility, key word coloured, no box.
- Allowed filled shapes (meaning only): the green/red `banner()`, the gold `poster()` headline, one `stamp()`, and a faint grouping tint. See REFERENCE-LESSONS.md for the full element table learned from the Professor Kaalu reference reels.
- Old outlined look only through `setClean(false)` for legacy episodes.

## 3. HOOKS: research first, 8 candidates, keep the strongest
1. Research with ALL installed tools before choosing the topic: Composio scrapecreators (YouTube Shorts search, sort popular, 3 queries; Instagram profiles of FOLLOW-LIST accounts), WebSearch (use mode extended for hard or very recent facts), and the opening 3 s of the top Shorts found. Log sources in script.json.
2. Write 8 candidate hooks (HOOK-BANK shapes plus: the most extreme true number, a forbidden-sounding question, "what nobody tells you about X", a shocking contrast). Score each 1 to 5 on shock, curiosity gap, relatability, truth. Keep one with score 4.5 or more, otherwise write 8 more. The hook states the strangest TRUE thing in the first 1.5 s; no greeting, no context first.
3. 0.5 to 0.7 s of real silence after the hook, then a payoff that delivers everything the hook promised, fast.

## 4. TOPICS: surprising, awe-inspiring, engaging (mix lanes, rotate, never repeat PUBLISHED)
A Mind-blowing wow facts (space, body, nature, history, tech) with a jaw-dropping true number.
B TABOO BUT NORMAL (adult education) at least 1 Short in 3, see section 5.
C Everyday mysteries (EVERYDAY-MYSTERIES.md).
D What-if questions.
E Relatable comedy (Kalu/Battery or other characters) at most 1 in 4.
Choose the topic with the best hook score and the strongest "wait, WHAT?" reaction; a safe average fact is not enough.

## 5. TABOO-BUT-NORMAL LANE (adult education), owner-approved 2026-12-05
Subjects people never talk about but should know, explained matter-of-factly, funny and creative: sex education basics, consent, puberty and periods, contraception myths and facts, STI awareness and testing, libido and hormones, why people have the sleep/relationship/body quirks nobody mentions (morning erections, wet dreams, hickeys, kissing germs, sweat/smell/hygiene, virginity myths, size myths, masturbation myths, menopause, fertility myths), relationship and attraction science.
GUARDRAILS (keeps it postable and responsible):
- Educational framing, accurate and sourced (WHO, NHS, Mayo Clinic, Planned Parenthood, ACOG, peer-reviewed papers; list in script.json). No medical advice beyond "see a doctor/clinic if...".
- Explained creatively with cartoon, abstract, personified or metaphor visuals (families A, B, C, D, F). NO nudity, no depiction of sexual acts, no real anatomy photos, no fetish or porn content, nothing involving minors in a sexual context, no shaming, no slurs. Innuendo stays light; humour targets myths and awkwardness, never people.
- Words: say the correct terms calmly (like a school nurse who is funny); keep the title and thumbnail text non-graphic so the video is not wrongly flagged.
- made_for_kids ALWAYS false. Description: one sentence "Educational, 18+ viewers" plus #Shorts. YouTube may age-restrict or limit ads on this lane; that is accepted by the owner. If a draft feels like it could be read as sexual content rather than education, rewrite it or pick another topic; if still unsure upload PRIVATE and report.
- Report each such Short to the owner with its sources.

## 6. TOOLS (use what is installed, pick per idea)
styles-pack (10 looks), animate-skills, Remotion, HyperFrames, effects pack (55 effects), engine and explain.js, ffmpeg, Playwright, sfx_library. AI generation connectors (Higgsfield, OpenArt): ONLY if `balance` / account shows credits at run time (on 2026-12-05 Higgsfield had 0 credits, free plan); never spend beyond what the plan includes; log what was spent. Otherwise code-drawn styles only.

## 7. PLAN LINE (write it in every run's report)
"family X (not in the last 3), look Y, effects A and B, hook score N/5 from <shape>, lane Z, sources ..."
