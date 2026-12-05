# NO LAUGH TAGS + MAXIMUM EMOTION (owner 2026-12-05, ALL accounts, Instagram and YouTube)
- NEVER use [chuckle], [laugh] or any giggle/laughter tag, and never write 'हा हा', 'हीही' or similar laugh sounds in dialogue. The owner finds them unnecessary and fake. Use [sigh] [breath] [gasp] [pause] [long-pause] and the wraps <emphasis> <loud> <soft> <whisper> <build-intensity> <decrease-intensity> instead. A laugh is allowed ONLY if the owner's own idea explicitly needs a laugh, and then as a real written laugh line, not a stray tag.
- Every line stays at MAXIMUM emotion and variation (see below). Run tools/emotion_check.py on the raw clips; regenerate FLAT lines; scan the text for [chuckle]/[laugh] before generating (grep). Any older mention of chuckle/laugh below is retired.

# >>> OWNER DIRECTIVE 2026-12-05 (BINDING, all accounts: Professor Kaalu, Kalu jokes, FunWithKen YouTube, any Instagram or YouTube account) <<<
The owner found the dialogue "dull, plain, AI-sounding, no human emotion, no variation". From now on:
1. MODEL: always the newest and most expressive AI Awaaz model. Today that is V3 "AI Awaaz Expressive" (list_models, 2026-12-05: v1 Fast, v2 Studio, v3 Expressive). Call `list_models` at the start of every run; if a newer model id than v3 appears and is allowed, use it, otherwise V3. Never v1 or v2 for dialogue.
2. MAXIMUM EMOTION AND MAXIMUM VARIATION, every line, every reel. Write a one-line DIRECTION per line first (emotion + intensity 1-5 + physical state), and make neighbouring lines DIFFERENT in energy: whisper next to shout, slow next to fast, laugh next to sigh. No two consecutive lines with the same tag pattern, speed or energy.
3. TAG STACKING: at least 3 acting devices per line (opening breath/sigh; a mid-line [pause]; <emphasis> or <loud> on the key word; <soft>/<whisper> for asides; <build-intensity> into a reveal; <decrease-intensity> for a deadpan drop; trailing "..." for hesitation). Use ellipses, dashes, repeated words ("छह? छह पैसे?"), fillers (अरे, ओहो, हम्म, मतलब, यार), stutters and cracks.
4. SPEED VARIES PER LINE (not one speed for the reel): excited reactions and panic 1.2-1.3, normal explanation 1.1-1.15, secrets, sadness, dramatic reveals and deadpan 0.95-1.05. Default pair stays Kalu = Rudra (platform:5322), Battery = Veer (platform:5333) unless the owner changes it; other characters get distinct fresh voices.
5. EXPLAINER LINES MUST ACT TOO (the 2026-12-05 gas reel had flat Rudra explainer lines: pitch spread only 2-3.5 semitones). Narration is a performance: curiosity, wonder, mock-seriousness, delight at the trick, conspiratorial whispers, a big shout on the wow number. Break long sentences into short punchy ones with their own emotion.
6. TWO TAKES for the hook, every reaction and the payoff (different tag placement and speed); keep the one with the larger pitch spread and loudness range.
7. MEASURED GATE (Claude cannot hear): run `python3 studio/tools/emotion_check.py <raw clips>` on every reel. A clip is FLAT if pitch spread < 4.0 semitones or loudness range < 9 dB; regenerate flat lines with stronger direction (more tags, shorter sentences, different speed) until none is flat; the reel's mean-pitch spread across lines must be >= 2 st and mean-loudness spread >= 4 dB. If a line stays flat after 3 attempts, post anyway but say which line in the report so the owner can judge by ear. Speech-to-text for doubled words: studio/tools/stt.py / stt_hi.py.
8. Tell the owner in the report which lines were boosted and how (so they can compare by ear).

# Voice rule (owner, 2026-11-21, updated 2026-11-28): applies to ALL channels
The voice is the most important part of every video. It must sound like a real person, with the emotion inside the voice itself, never a flat read.

## Engine and settings
- AI Awaaz only (MCP server `aiawaaz`), V3 voices, speed 1.15 to 1.2 (1.15 is the current default, owner liked Rudra at that pace), one file per line per character. ElevenLabs is retired everywhere (owner, 2026-11-28). Full toolkit: `studio/TOOLKIT-FULL.md` section "Voice toolkit: AI Awaaz".
- Normal pitch by default (owner rule). Deep or girlish only if the script needs it.

## Acting inside the voice (use to the max)
- Give every line its own performance with tags: [sigh] [pause] [long-pause] [breath] and wraps <whisper> <soft> <loud> <emphasis> <decrease-intensity>. Change the tag where the feeling shifts inside a line.
- Vary volume and energy inside one reel: a romantic line is soft and close; a shy engineer asking Claude a silly question murmurs in a quiet voice so nobody else hears; an angry line is sharp.
- Use natural human sound: small breaths, a pause before a shy word, a trailing-off end, a crack on an emotional word, stumbles for nervousness. Keep them short; no dead air in the final mix.
- Write the text the way people speak (fillers, half sentences, repeated starts) and use ellipses and dashes for hesitation. Hindi in Devanagari for correct pronunciation.
- Quiet lines must stay audible: whisper and murmur are about intimacy, not volume loss. Normalise loudness in the mix (quiet lines about 6 dB below normal speech, never inaudible).

## Choosing voices
- Pick a different, fitting voice per character per reel from the 28 AI Awaaz V3 voices (list below); not fixed unless the owner fixes it.
- For a new voice, generate a short test of the hardest line (the softest and the loudest), check its loudness envelope and length, and retake once if it sounds flat, robotic or hitched. Send audio to the owner when a voice is new.
- Educational account (Professor Kaalu): warm, clear, energetic teacher voice, still expressive (curiosity, surprise, wonder); for rage-bait banter reels use distinct casual young-friend voices (Kalu, Battery and friends/couples).

## Process
- Generate each line separately, trim head and tail silence, squeeze long inner pauses, assemble with 0.04 to 0.15 s gaps.
- Check get_account before a run; if characters or the connector fail, do not post a flat fallback voice.

## AI Awaaz voice rules (owner, 2026-11-28; applies when AI Awaaz is used)
- Engine: always the newest and most expressive one = V3 voices (engine "v3", platform:5315 to 5342). Non-V3 voices only if a script needs a language V3 lacks. There is no separate "emotion intensity" setting; emotion is driven by the tags, so use them at full strength (see below).
- Speed: 1.2 by default (owner picked it after a 1.1/1.2/1.3 test). Go slower only when a script needs it (sad, whisper, scary or calm moments); never faster than about 1.3 so viewers can follow.
- Emotion at max: every line gets tags. [sigh] [breath] [pause] [long-pause], and wraps <loud> <emphasis> <whisper> <soft> <decrease-intensity>. Mix loud, whisper and pauses inside one reel. Tags count as characters.
- Variety: use many different voices, not a favourite few. 28 V3 voices: female Ananya 5315, Meera 5319, Ishita 5320, Kavya 5329, Nisha 5330, Diya 5336, Sneha 5337, Aditi 5338, Simran 5339; male Kabir 5316, Aarav 5317, Vikram 5318, Arjun 5321, Rudra 5322, Ishaan 5323, Shaurya 5324, Siddharth 5325, Aditya 5326, Kunal 5327, Chirag 5328, Nikhil 5331, Yash 5332, Veer 5333, Naksh 5334, Pranav 5335, Om 5340, Rana 5341, Manav 5342. Pick a fresh, fitting voice per reel and per character; log the voice used in studio/PUBLISHED.md. Voice character notes are not written yet: describe each voice here after a first listen.
- Credits: plan has 150,000 characters (144,065 left on 2026-11-28). Aim to use the monthly allowance fully on real content (more reels, extra variants, second takes); do not burn it on junk tests. Unconfirmed whether it resets monthly; check get_account regularly.
- Tests: keep test audio SHORT (one line, under about 120 characters, one voice) so no credits are wasted.
- Downloads need app.aiawaaz.io allowed in the environment's network settings (allowed for the chat session on 2026-11-28; the daily task environment needs it too).

## Use AI Awaaz to the fullest (owner, 2026-11-29)
AI Awaaz replaced ElevenLabs everywhere. Always use the newest, most expressive V3 voices at maximum expression and maximum emotion: tags on every line, loud/whisper/pause contrasts inside one reel, real breaths, cracks and laughs, a different voice per character. Spend the monthly characters on real content and extra takes, not junk tests.

## Tonality for hooks (2026-11-29)
See HOOK-BANK.md: decide the hook's emotion first, write a tonality note in the script, map it to V3 tags (<soft>, <whisper>, <slow>, <emphasis>, <loud>, <build-intensity>, <decrease-intensity>, [pause], [breath], [sigh]). New V3 tags found 2026-11-29: <slow>, <fast>, <build-intensity> (enhance_for_v3 adds them).


## Owner picks (2026-11-29, Professor Kaalu)
- Kalu = Rudra (V3, platform:5322), Battery = Veer (V3, platform:5333). Owner likes Rudra's fast, nice delivery: keep speed 1.15 with these voices. Reel v3 hook used: HOOK-BANK #1 (tone: soft secret, then loud payoff).

## ACTING PROTOCOL v2 (owner, 2026-11-29: "dialogues lack emotion; must feel like a real human")
The first Kalu reel had tags on only 4 of 9 lines and flat plain sentences. That is below the bar. From now on:
1. Write a one-line DIRECTION per line before generating (emotion + intensity 1-5 + physical state: tired, smug, panicked, holding a laugh, fake calm). Put it in lines.json as a third field; log it.
2. EVERY line carries at least 2 acting devices, never the same pattern twice in a row: opening breath/sigh, a mid-line [pause] or trailing "...", <emphasis>/<loud> on the key word, <soft>/<whisper> for aside or shame, <decrease-intensity> for a deadpan fade.
3. Write like speech, not like a script: fillers (अरे, हम्म, ओह, मतलब, यार), false starts ("मैं... मैं बोल रहा था"), repeated words for shock ("छह? छह पैसे?"), interruptions with em-dash, a laugh that breaks a word. Short beats, broken grammar.
4. Contrast inside the reel: at least one loud/peak line, one quiet/murmur line, one pause of 0.3 to 0.6 s before the punchline. Deadpan characters get dry low-intensity delivery with one crack; excitable characters get big swings.
5. Start from `enhance_for_v3` (free) then HAND-EDIT: add the missing breaths/fillers and move tags to where the feeling shifts. Never ship its output untouched.
6. Key lines (hook, punchline, reaction): generate 2 takes with different tag placement, keep the one whose loudness envelope has more dynamic range and no hitch; the other is the fallback. Budget is ample (130K characters).
7. Mix: keep natural dynamics (light compression only), no over-trimming of breaths (CAP at least 0.16 s for inner pauses), speed 1.15 except tense/sad lines (1.0 to 1.1). Leave 0.4 to 0.7 s before the punchline.
8. Claude cannot hear: QA by envelope dynamic range (loud/quiet ratio per line), length vs text, and silencedetect; flag in the report which lines the owner should judge by ear.
