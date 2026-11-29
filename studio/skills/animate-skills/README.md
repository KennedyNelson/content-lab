# Animate skills (6 slash skills, MIT, source: github.com/maverickmaltin/claude-animate-skills, added 2026-11-30)
Install in any fresh session before use: `mkdir -p ~/.claude/skills && cp -r studio/skills/animate-skills/{graph,map-route,minimal-graphics,stick-figure,breakdown,zachdfilms} ~/.claude/skills/` then read the skill's SKILL.md and follow it (Playwright + ffmpeg render a 1080x1920 MP4 locally, free). The skills are in the repo, so scheduled tasks and every project can use them.
Owner decision 2026-11-30: use them for the appropriate accounts (below). They are extra tools in the COMMON TOOLBOX, not a replacement for the other styles.

| Skill | Makes | Used by |
|---|---|---|
| graph | animated chart from numbers | Professor Kaalu, FunWithKen (stats, comparisons, trend facts) |
| map-route | 3D map with route drawing itself (uses OpenStreetMap) | Professor Kaalu, FunWithKen (geography, travel, history facts) |
| minimal-graphics | idea explained with shapes and moving dots | Professor Kaalu, FunWithKen (concepts, mindset, how-it-works) |
| stick-figure | stick-figure cartoon explainer | Professor Kaalu, FunWithKen (explainers; Kalujokes stays on the Kalu engine) |
| breakdown | product pulled apart in 3D, every piece labelled, from a photo or name | PROJECT KAIZEN (product videos: tanks, tees, shorts) |
| zachdfilms | 3D what-if clip via Higgsfield (Seedance), about 80 credits per 5 s | only if the owner has Higgsfield credits (0 on 2026-11-30); do not use otherwise |

Rules that still apply on top of the skills (they only render visuals):
- Kis Kadar Kaali (kalujokes) does NOT use these: comedy skits stay on the Kalu/Battery engine.
- Add our own layer: AI Awaaz V3 voiceover with emotion (VOICES.md), word captions, hook (HOOKS.md), SFX where appropriate, caption + exactly 5 hashtags. Check what the skill's render does about audio and mux ours with ffmpeg.
- Vary styles: do not post the same skill template back to back (Instagram demotes near-duplicates); rotate with other kit styles.
- Project Kaizen: use the owner's REAL product photos only (SHOOTS.md, PRODUCTS.md); never invent a garment image; apply brand.css colours and the brand rules in RULES.md; owner approves, posts manually.
- Status: installed 2026-11-30, first test render pending; update this file with the result.
