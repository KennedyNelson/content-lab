# Content Lab (repo KennedyNelson/content-lab, formerly funwithken-videos)
The single source of truth for all four accounts. Skills are thin pointers to the folders below; the old repo name/path (funwithken-videos) may still appear in old text: use KennedyNelson/content-lab and /home/claude/content-lab. Anything new that other projects should have (tools, sounds, components, rules) is saved here and committed. Project memory is not shared between projects; this repo is.

**Shared look/motion/sound rules for every account: `STYLE-SYSTEM.md` (new 2026-11-29, read it before building any video). Hook choice: `HOOK-BANK.md`.**

## Account split (owner, 2026-11-29)
- **kalujokes (Kis Kadar Kaali)** = comedy only: jokes, relatability, fun, dark humour, crude humour, embarrassing conversations and scenarios, spicy "masaledar" comedy with a relatability factor. Creative invented-world stories with an emotional ending are welcome. Learnings: `kalujokes/DM-REEL-LEARNINGS.md`.
- **professor-kaalu (Professor Kaalu)** = informational only: facts, space, science, coding questions, puzzles (rage-bait banter is allowed only when it carries real knowledge). No pure jokes reels.
- funwithken (YouTube Shorts) = informational, modern, trendy, relatable; kaizenken = owner on camera.

## Accounts (folder = account name)
| Folder | Account | Purpose | Posting | Status 2026-11-21 |
|---|---|---|---|---|
| `kalujokes/` | Instagram kaalujokes (Composio kaalu.boi, ID 28634952752843590; username mai_kaala_hu) | spicy, dark, very relatable animated comedy reels | daily task, 8 pm IST | PAUSED by owner |
| `professor-kaalu/` | Instagram Professor Kaalu (professor_kaalu, formerly professor.jhaatuke, ID 28743020845381144) | exciting educational reels: puzzles, coding questions, crazy facts, what-if, plus rage-bait banter mixed with real knowledge | daily task (paused) | renamed 2026-11-28; task PAUSED |
| `funwithken/` | YouTube Shorts FunWithKen | informational, modern, trendy, relatable | daily task, 9 am IST | LIVE again (trial of a few days) |
| `kaizenken/` | owner's own channel (on camera) | talking-head videos Claude edits | owner posts manually | project kaizenKen, no task |
| `project-kaizen/` | Project Kaizen clothing brand (projectkaizen.in, IG @projectkaizenclo) | promo videos, product images, banners, flyers, pamphlets | owner posts manually | set up 2026-11-21, brand kit provisional |
| `sports-community/` | owner's sports community (name not decided) | event and recruitment reels, banners, flyers, pamphlets, photos | owner posts manually | set up 2026-11-21, everything provisional |

Each account folder has: STYLE-SHEET.md (how it looks/sounds, from approved work), RULES.md (current rules only), references/ (clips and contact sheets), plus HANDOFF.md / PROCESS.md / LEGACY-SKILL.md where they exist.

## Shared files
- `HOOK-BANK.md` the 10 proven hooks + tonality guide, used on every account (YouTube Shorts, YouTube videos, Instagram).
- `HOOKS.md` hook rule (mandatory on YouTube and Professor Kaalu, optional on kalujokes).
- `VOICES.md` expressive realistic AI Awaaz V3 acting for all accounts.
- `../design/` image/banner/flyer/pamphlet kit, `../MOTION-GUIDE.md` animation libraries; `../TOOLS.md` tools and install notes; `../EFFECTS-GUIDE.md` which video effect to use for which moment (talking-head edits and any account; pack in `../effects/`, licences in `../ASSETS.md`); `../TOOLKIT-FULL.md` the full animation toolkit text (style picker, build, voices, BGM) archived from the old skill; `../PUBLISHED.md` recent log of every post (older: `../PUBLISHED-ARCHIVE.md`), name the account on each line; `../LEMO-INDEX.md`, `../STYLE-LIBRARY.md`, `../styles-pack/`, `../sfx_library/`, `../refs/`, `../src/`, `../episodes/`.

## How Claude works (flow)
Scheduled task prompt (one page) -> clone this repo -> read the account folder + HOOKS.md + VOICES.md -> research -> script -> audio first -> picture -> QA -> post with that account's ID -> log in PUBLISHED.md -> report. Skills are short pointers; where an old skill text or LEGACY-SKILL.md disagrees with a file here, the files here win.
Rule: when the owner approves or rejects something, update that account's STYLE-SHEET.md in the same session. A newer owner note beats an older line; delete the older line.
Safety: every Instagram post names the exact ig_user_id of its account (Professor Kaalu is Composio's default account, so never rely on the default) and checks the returned username afterwards.


**Audio rule (owner 2026-11-29):** no baked-in background music on any reel. Voice + minimal sfx only; the owner adds a fitting track from Instagram's audio library when posting (or leaves it silent).
