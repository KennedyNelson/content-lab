# kalujokes pipeline (Kis Kadar Kaali) - flow and topic choice (owner-confirmed 2026-11-29)
Account job: comedy only (relatable, dark, crude, embarrassing, spicy masaledar). Informational reels go to Professor Kaalu.

## 0. Research BEFORE any topic (mandatory, never skip)
1. Read the evidence already in the repo: DM-REEL-LEARNINGS.md, DM-REELS-BATCH2-LEARNINGS.md, ../../SWIPE.md, ../../PUBLISHED.md (what we already made).
2. Research accounts WITHOUT a browser (owner, 2026-11-29: never use Chrome for research). Method of the skill reels-niche-research, data from Composio (instant account, about $0.002 per account): `SCRAPECREATORS_LIST_INSTAGRAM_USER_POSTS` (handle; returns the 12 latest posts with ig_play_count, like_count, comment_count, caption, video_duration, date, code; cursor for more) and `SCRAPECREATORS_GET_INSTAGRAM_PROFILE` (follower_count). Pass session_id from COMPOSIO_SEARCH_TOOLS. Compute outlier multiple = ig_play_count / that account's median of its latest 12; above 3x is a signal, below 1.5x teaches nothing. Optional: `SCRAPECREATORS_GET_INSTAGRAM_MEDIA_TRANSCRIPT` (reels under 2 min) to read what was said, `SCRAPECREATORS_GET_INSTAGRAM_POST` for one reel. NOT on the free instant account: list-user-reels and following lists, so the follow list lives in FOLLOW-LIST.md (edit it when the owner adds accounts). Run the full pass about weekly (6 to 10 accounts from FOLLOW-LIST.md), and a quick pass of 3 accounts on every daily run; write findings to ../../SWIPE.md. Tested 2026-11-29: kp_animatess 47.9K followers, latest posts 26.6K and 4.8M plays.
3. Check what is trending now (WebSearch, current month) only for hooks and situations, not to copy videos.
4. Never use an idea already in PUBLISHED.md; never copy a script, voice or shot.

## 1. Topic choice
Pick one of four lanes, not the same lane twice in a row: (a) embarrassing real-life scenario (strong hook line from inside the situation, no spoiler), (b) dark/absurd premise, (c) invented-world story with an emotional or ironic ending (hook allowed), (d) friend/engineer/AI chat.
Pass test: a viewer would send it to a specific friend within 5 seconds; the whole joke is clear in one second; limits in LEGACY-SKILL section on humour limits hold. Write the opening line and the last beat first; if the last beat is weak, drop the topic. Tell the owner the research behind the pick in two lines (which reels or pattern it came from).

## 2. Build
Script (natural Hinglish/English, owner's wording wins if he gave the idea) -> audio first with AI Awaaz V3, max-emotion tags, per-line files (../VOICES.md) -> choose camera grammar (locked frame for one-beat, fast cuts for story) and a style from the whole library plus graphics tools (STYLE-SHEET.md, ../../TOOLS.md) -> render -> QA (frames, duplicated words, SFX only from sfx_library) -> caption (2-5 words + 5 hashtags) -> post only per RULES.md -> log in ../../PUBLISHED.md with style and voices used.

## Mandatory read-first list (added 2026-11-29, every run)
1. channels/STYLE-SYSTEM.md (incl. section 7 common toolbox) and STYLE-LIBRARY.md: pick the animation style per idea from the whole library.
2. refs/REFERENCE-MAP.md protocol: open the 2 to 3 closest reference entries and sheets for the chosen lane; state "refs used" in the plan and the report.
3. channels/VOICES.md ACTING PROTOCOL v2: a direction per line, at least 2 acting devices on every line, fillers/stumbles, hand-edit enhance_for_v3, two takes for key lines.
4. SFX: several library SFX per reel are required (QA gate).
5. OWNER'S FAVOURITE LOOK (2026-12-05): refs/FLAT2D-STYLE-SPEC.md + refs/dm-reels-2026-12-04/ANALYSIS.md (zackvdesi baba reel, kp_animatess, nikhiltoonz): flat 2D bright cartoon, one locked frame, face-only acting, top caption box, held deadpan, send-worthy ending. Prefer this look for dialogue gags; open the clips in refs/dm-reels-2026-12-04/ and compare the first rendered frame with them before QA passes. If the engine cannot reach it, say so in the report instead of shipping the stickman look as if it matched.
6b. HOOK RULE: channels/HOOKS.md universal rule (powerful first-second hook on every video, no spoiler).
6. SPICY/TABOO THEME (2026-12-05): read SPICY-TABOO-THEME.md. Roughly 1 in 3 reels is taboo / sex-education / adult-themed dark comedy with a powerful first-second hook (overrides the old no-hook default). Limits: no racism or group-demeaning jokes, no explicit sexual content.

**VOICE (owner 2026-12-05, all accounts): no [chuckle]/[laugh]/giggle tags ever; maximum emotion on every line; run tools/voice_lint.py and tools/emotion_check.py before building. See channels/VOICES.md top.**
