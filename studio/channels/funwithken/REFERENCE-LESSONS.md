# FunWithKen: lessons from the Professor Kaalu reference reels (owner 2026-12-05: "learn from the reference videos of the Professor Kaalu account")
Sources (read the originals when building a matching Short): channels/professor-kaalu/REFERENCES.md (11 owner reels, 2026-11-29), REFERENCES-2.md (kirikaczmarek "What does it taste like?" and facesoffilth "Underwear bleach secret", frames in refs/explainer-refs-2/), refs/FLAT2D-STYLE-SPEC.md + refs/dm-reels-2026-12-04/ (flat 2D favourites). Claude cannot hear audio; audio notes come from measurements.

## What the loved reels do (and what we copy, per element)
| Element | Reference behaviour | FunWithKen rule |
|---|---|---|
| Hook | an awkward universal question or "everyone blames X, truth is the opposite", on screen in the first second | HOOK-BANK #1/#6/#9/#10 in this shape; title card in the first second (torn paper or poster text) |
| Reframe | "this is a SCIENCE question" / "honestly? GENIUS" turns gross or taboo into clever | always include the flip: the weird thing is nature's design; that is the wow moment |
| Structure | numbered parts (Factory #1/#2/#3, Myth #1/#2), one chapter tag each | 3-4 parts for 30-60 s; one chapter tag per part (small mono tag, no pill) |
| Chapter change | new pastel/tint background per chapter, a torn-paper or slide wipe; VHS REWIND glitch at "let's rewind" | `explain.js tint()` per chapter, `rewind()` once max; calm motion limits still apply |
| Layout | presenter fixed bottom-left acting every beat, big visual fills the upper 60 % (A); or no presenter, objects only on one gradient (B) | choose per family: a presenter in family A/F look, or objects-only in families B/D; presenter never freezes |
| Visual metaphors | personified parts with faces (bacteria bodyguards in police caps, sad pineapple, blushing gingerbread man), ID badge gag, shield, clothesline, smoothie/energy drink/marathon metaphors | `faceOn()` on objects; one metaphor per beat; humour is visual + deadpan understatement |
| Numbers | round % bubbles beside the part (-70%, <1%), pH gauge, 24/7 clock, one number per beat | `bubble()`, `gauge()`; amber only for the beat's wow number |
| Labels | leader line to a tiny name label | `leader()` (label is text; no outlined box) |
| Key phrase | gold poster headline slams in on the spoken word; GREEN banner = works, RED banner = bad | NEW in explain.js: `poster()` and `banner()` (flat filled strip, no outline, max one on screen, meaning only) |
| Captions | heavy white sans with black outline, 1-5 words, new group about every 1 s, key word YELLOW, no box | explain.js CLEAN `caption()` does exactly this (amber key word) |
| Stamps | DON'T MAKE THAT FACE! / NOPE! / GENIUS! / NOT MY FAULT! | `stamp()` max 1 per Short, attached to an object |
| Pace | something new every 1-2.5 s; voice almost pause-free, melodic, about 3 words/s; steady quiet bed (ours: none) | cut/animate every 1-2.5 s; V3 voice with tags; real silence only after the hook |
| Close | myth-bust, "when to worry/see a doctor", comment prompt, one-line takeaway ("Class dismissed.") | allowed: myth-bust, safety line, short share/comment prompt, one-line takeaway; no moral card |
| Minimal boards (the 11 reels) | tag + category furniture, one active element highlighted, mono source line, one hero colour on one subject, icon-array stats (8 in 10), step cards | one idea per screen, max 3 elements, big type, empty space; source line on every fact Short |

## Clean-mode clarification (supersedes the blanket "no boxes" wording where it is stricter)
The owner dislikes UNNECESSARY outline boxes on text. Allowed filled shapes: the meaning banner (green/red), the gold poster text, ONE stamp, and the faint grouping tint. Never: outlined cards, chips or pills behind ordinary words, caption pills, drop-shadow panels.

## How to use in a run
Plan line must name which reference(s) the Short copies "structure/pacing/camera, not content" (refs/REFERENCE-MAP.md protocol). Taboo-lane Shorts (VARIETY-AND-TOPICS.md section 5) follow the kirikaczmarek/facesoffilth recipe with our sourced facts, cartoon-only visuals and a 30-60 s cap.
