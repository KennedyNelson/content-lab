# Owner's latest DM reference reels, analysed 2026-12-18 (sent by kennedynelson__ to the Professor Kaalu account)
HOW READ: Instagram messaging API listed the thread (newest first). The four newest shared reels were fetched with ScrapeCreators (caption, plays, likes, duration, full speech transcript) and the videos were downloaded in a Composio remote sandbox (the Claude sandbox cannot reach Instagram's CDN). There I extracted 1 frame/s, ran OCR on every second frame (on-screen text and its timing), measured background colour and accent colour per frame, and counted hard scene cuts. LIMITS (be honest in future sessions): I did NOT see the frames as pictures (no way to bring images back; Chrome was not connected), so shapes, character drawings and exact motion are inferred from OCR text, colours, cut counts and the speech; audio was transcribed but not heard (no pitch/music analysis). A 5th message (Dec 16, 12:25 UTC) had no readable reel link, so the 5th-newest reel analysed is already in dm-reels-2026-12-13. If you want pixel-level style notes, ask the owner to open Chrome and re-run with the browser method used in 2026-12-13.

| # | Reel | Account | Length | Plays / likes | Posted |
|---|---|---|---|---|---|
| 1 | What happens to hamstrings if you do Nordic curls for 6 weeks | prohybrid.athlete | 44 s | 12.6k / 393 | Dec 17 |
| 2 | What happens to your Achilles if you do short fast jumps for 12 weeks | prohybrid.athlete | 92 s | 168k / 6.7k | Dec 16 |
| 3 | What happens to sperm when you swallow it? (educational, personified) | knowlyhealth (labelled AI content) | 37 s | 298k / 4.1k | Dec 2026 |
| 4 | Why he falls asleep next to you (relationship psychology) | veiloria.app | 70 s | 1.54M / 93.8k | Nov |

## 1 and 2. prohybrid.athlete "What happens if you do X for N weeks?" (same blueprint system as 2026-12-13, now seen in full)
- **One continuous canvas, zero hard cuts.** Near-black navy (#0B1423) with a faint grid for the whole reel; everything animates inside it. Accent = one green (#20C080 family); red only for risk ("INJURY RISK"); nothing else.
- **Persistent HUD that never leaves:** top "WEEK 1/6" (progress dots) + the exercise name ("NORDIC CURLS"), and a counter that keeps rising ("TOTAL JUMPS 1 -> 3,600"). When the story jumps weeks the HUD jumps with it (WEEK 1/12 -> WEEK 12/12). Time passing = the structure.
- **Captions:** one word at a time, large, centred-left, no box, key words green. Scene labels in small caps mono under it (e.g. "ONE STUDY · PRESLAND ET AL. 2018", "ELITE FOOTBALLERS · TIMMINS ET AL. 2016").
- **Cards that explain:** SHORT FIBER = FEW UNITS vs LONG FIBER = MORE UNITS with a "SAME STRETCH" tag (a mechanism diagram); "FIG. 01 · STUDY" cards with giant +35 %, duration, group (21 MEN); two-bar comparisons (WITHOUT vs WITH NORDIC, 8,459 athletes); a ground-contact 0.37 s -> 0.31 s before/after; PROTOCOL card "10 x 10".
- **Honesty badges are part of the design:** a "LIKELY EXPLANATION · ILLUSTRATION" tag on the mechanism, "MORE LIKELY. LINK, NOT PROOF" on risk data, a spoken and written "Honest part: small study, 21 men" at the end. This makes the facts feel trustworthy; copy it.
- **Structure:** question hook -> study result -> WHY (spring/fiber metaphor) -> numbers -> the mistake and the fix ("sinking into your heels" vs "stay on the balls of your feet") -> honest caveat -> mid-reel soft CTA card ("THE FULL 12-WEEK SYSTEM · COMMENT ATHLETE") -> share line. Caption: hook line, study citations with authors/years, honest line, CTA. 92 s version got 168k plays; the 44 s got 12.6k (not comparable accounts' reach; do not infer length wins: our limit stays 60 s).

## 3. knowlyhealth "What happens to sperm when you swallow it?" (adult topic, 298k plays, AI-content label)
- **Flat bright cartoon, colour-per-scene:** magenta/pink (217,94,119) opening, bright lime green for the stomach scene, pale blue for the gut/anatomy diagram, maroon for the warning beat, pale pink for the final call to action. A hard cut about every 3-4 s (9 cuts in 37 s), plus a "REWIND" label and effect to go back to the diagram.
- **Personified characters** (the cells) travel through a labelled cross-section (mouth / esophagus / stomach), with cartoon sound-word pops ("GULP!", "WHEEE!", "DIVE!", "X_X"), a "wait... that's NOT an egg" gag. Mixed-case captions with CAPS key words ("mostly WATER", "protein gets CHOPPED", "STAY BEHIND", "often NO symptoms").
- **How it stays safe and useful:** nothing explicit is drawn (abstract, personified, anatomical diagram), clinical wording (gonorrhea, chlamydia, syphilis), a public-health payoff ("Get tested today. Link in bio.") and a playful share line ("send this to someone who swears it's for the protein"), disclaimer + sources in the caption ("Educational only, not medical advice"). Model for our adult-leaning everyday topics.
- Note on our rules: this reel uses sound-word pops; our CLEAN SCREEN rule still limits us to max 2 meaningful reaction stamps, so use at most "GULP!"-type stamps sparingly.

## 4. veiloria.app "Why he falls asleep next to you" (70 s, 1.54M plays, 93.8k likes: the strongest of the set)
- **Warm flat 2D couple world** as in the stopwatch reel (2026-12-13); the topic is emotional psychology with no studies cited.
- **Background colour changes with every beat** (rose -> purple -> blood-red for "the real reason" -> teal "FIGHT MODE: OFF" -> cream "he's on alert all day" -> indigo stress scene -> grey "LOST INTEREST?" -> green-teal list -> dark red "the deeper part" -> blue "accepted, respected"). Only 2 hard cuts in 70 s: colour/scene morphs, not cuts.
- **UI devices on screen:** an "ATTRACTION 100%" meter, a stress scene with three meters (PLANNING / WORKING / STRESS) filling from 50 % to 100 %, labelled state tags ("FIGHT MODE: OFF", "ON ALERT ALL DAY", "LOST INTEREST?", "MOST WOMEN MISS THIS"), a stacked checklist ("IMPRESS · STAY SHARP · PROVE IT · CARRY IT ALL" crossed out next to "WITH YOU").
- **Captions:** 1-4 words at a time, large, white/cream, lower or middle, no box, key phrases in caps on the labels.
- **Script shape (why it works):** hook claim with a counter-intuitive reframe ("the more he loves you, the sleepier he gets") -> kill the obvious explanation ("not boredom, attraction isn't fading") -> tease ("the real reason most women never see coming") -> reveal ("his body decides it can stop fighting the world") -> build with a concrete day (alert, planning, fixing, holding everything) -> "what most get wrong" -> contrast list -> "the deeper part" -> emotional conclusion ("the closest he'll ever let himself get") -> "Send this to him" share CTA. Soft brand plug only in the caption.

## Cross-reel recipe for Professor Kaalu
1. **Honesty badges** on every claim type: STUDY / ILLUSTRATION / LIKELY EXPLANATION / LINK, NOT PROOF / HONEST PART. Trust is a style element.
2. **Chapter colour:** change the background hue (or accent) per beat; the colour tells the viewer the topic changed (veiloria, knowlyhealth). Use calm transitions, not hard cuts.
3. **Persistent HUD or meter** for time/quantity: WEEK n/N + ticking counter (prohybrid), meters that fill (veiloria), RESISTANCE bar (kelestice).
4. **Mechanism diagram + metaphor** (spring, fibers with units, labelled cross-section).
5. **Share line + one CTA**, sources in the caption, disclaimer on health topics.
6. **Adult/sensitive:** personified or abstract visuals, anatomical diagram labels, clinical words, a useful health action at the end.
7. **Emotional-reframe hook** ("not boredom; the real reason is ...") is the top performer by plays (1.54M); use it for relatable human-behaviour topics.
