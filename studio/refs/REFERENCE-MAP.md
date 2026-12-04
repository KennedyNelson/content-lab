# Reference map: what we hold per account and how automations must use it (2026-11-29)

## What is stored where (honest status)
Instagram cannot be downloaded from the workspace. So most references are stored as WRITTEN ANALYSES (links, length, structure, what to copy), plus contact sheets/stills where the owner sent files. Raw video files in the repo: 7 (4 viral-reels, 2 neon-pit, 1 2d-song) in `studio/refs/`. Everything else is notes.

| Account | References held | Where |
|---|---|---|
| Kalu (kalujokes / Kis Kadar Kaali) | 18 DM reels from Billu Bakchod + 14 live-action DM reels (batch 2) + 4 named story refs (craftee_films x2, ashutoshwithclaude, agentpoly) + 8 followed accounts (FOLLOW-LIST) + 8 kp_animatess clips (sheet only) + 6 accounts / 60 reels with outlier numbers (SWIPE.md) + 4 viral reels (videos) + 1 neon-pit pair (videos) + 1 song reel (video) | channels/kalujokes/DM-REEL-LEARNINGS.md, DM-REELS-BATCH2-LEARNINGS.md, FOLLOW-LIST.md, SWIPE.md, refs/ |
| Professor Kaalu | 11 owner reels (ink.infra, gaingoat, namitkumardev, ashutoshwithclaude, agentpoly, craftee_films x2, getripping, after_hour.notes, blue.repclan, getprimefitapp) | channels/professor-kaalu/REFERENCES.md |
| FunWithKen | same 11 (mirror) + old YouTube refs in refs/stickman (3 stills), refs/neon-pit | channels/funwithken/REFERENCES.md |
| kaizenKen | 8 (7 shared with Professor + 1 talking-head reel, ashokreddyai) | channels/kaizenken/STYLE-SHEET.md |
| Project Kaizen, sports-community | none yet | n/a |
| DM reels batch 3 (2026-12-04, shared by all) | 10 reels from one screen recording; 4 clips + sheets stored in refs/dm-reels-2026-12-04/ (flat 2D favourite: zackvdesi baba reel) | refs/FLAT2D-STYLE-SPEC.md, refs/dm-reels-2026-12-04/ANALYSIS.md |

## How they are used today
The lessons were DEDUCED into the style sheets / learnings files (formulas, grammar, do/don't). The scheduled tasks read PIPELINE + STYLE-SHEET + RULES, so they get the deduced rules every run, but they do NOT open the individual reference notes or sheets each time. That is the gap.

## Best way to use references in automation (protocol, now in force)
1. DIGEST: each account keeps one short `REFERENCE-DIGEST` section (formats ranked, hooks, structures, do/don't, 10 to 15 lines) that every run reads first. Already effectively in kalujokes PIPELINE/STYLE-SHEET and professor-kaalu STYLE-SHEET.
2. MATCH: after choosing the idea/lane, the run opens the 2 or 3 closest reference entries (by lane/format tag) and the matching `refs/` sheet or still, and writes in its plan: "refs used: X, Y; copying: structure/pacing/camera, not content".
3. EVIDENCE: new references go to `refs/<account>/` as: contact sheet (`ffmpeg ... tile`), transcript (Composio GET_INSTAGRAM_MEDIA_TRANSCRIPT), and one row in the account's index table (handle, link, plays, outlier multiple, format tag, hook, structure, what to copy).
4. REFRESH: weekly browserless Composio pass (scrapecreators) over the follow list; add outliers (3x and up), drop stale ones.
5. REPORT: every run's report lists the references it drew on.
