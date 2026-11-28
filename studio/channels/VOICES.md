# Voice rule (owner, 2026-11-21): applies to ALL THREE channels
The voice is the most important part of every video. It must sound like a real person, with the emotion inside the voice itself, never a flat read.

## Engine and settings
- ElevenLabs eleven_v4 via Zapier (text_to_speech), one file per line, mp3_44100_128.
- Settings if the action exposes them: stability LOW (about 0.3 to 0.45, "creative") so emotion and variation come through; similarity about 0.75; style 0.3 to 0.6 for acted lines; speed 1.0 (adjust pace with atempo afterwards, not with flat tags). If the action does not expose a setting, carry the emotion through tags and punctuation instead.
- Normal pitch by default (owner rule). Deep or girlish only if the script needs it.

## Acting inside the voice (use to the max)
- Give every line its own performance tag in square brackets at the start, and extra tags mid-line where the feeling shifts. Examples: [whispers], [softly], [murmurs], [hesitant], [shy], [embarrassed], [nervous], [sighs], [voice breaking], [excited], [slightly angry], [deadpan], [sarcastic], [laughs], [gasps].
- Vary volume and energy inside one reel: a romantic line is soft and close; a shy engineer asking Claude a silly question murmurs in a feeble, quiet voice so nobody else hears; an angry line is sharp but still natural; a punchline is one continuous confident take.
- Use natural human sound: small breaths, a pause before a shy word, a trailing-off end, a crack on an emotional word, stumbles for nervousness. Keep them short; no dead air in the final mix.
- Write the text the way people speak (fillers, half sentences, repeated starts) and use ellipses and dashes for hesitation. Hindi in Devanagari for correct pronunciation.
- Quiet lines must stay audible: whisper and murmur are about intimacy, not volume loss. Normalise loudness in the mix (quiet lines about 6 dB below normal speech, never inaudible).

## Choosing voices
- Pick a different, fitting voice per character per reel from the ElevenLabs library (check Hindi/English/regional natives); not fixed unless the owner fixes it.
- For a new voice, generate a short test of the hardest line (the softest and the loudest), listen to its loudness envelope and length, and retake once if it sounds flat, robotic or hitched. Send audio-only samples to the owner when he is picky.
- Educational account (Professor Kaalu): warm, clear, energetic teacher voice, still expressive (curiosity, surprise, wonder); for rage-bait banter reels use distinct casual young-friend voices (Kalu, Battery) with real emotion. Kalu account: casual young-friend voices with real emotion. YouTube: friendly and expressive, advertiser-safe.

## Process
- Generate each line separately, trim head and tail silence, squeeze long inner pauses, assemble with 0.04 to 0.12 s gaps.
- Check ElevenLabs credits before a run; if credits or the Zapier task limit fail, do not post a flat fallback voice.

## AI Awaaz voice rules (owner, 2026-11-28; applies when AI Awaaz is used)
- Engine: always the newest and most expressive one = V3 voices (engine "v3", platform:5315 to 5342). Non-V3 voices only if a script needs a language V3 lacks. There is no separate "emotion intensity" setting; emotion is driven by the tags, so use them at full strength (see below).
- Speed: 1.2 by default (owner picked it after a 1.1/1.2/1.3 test). Go slower only when a script needs it (sad, whisper, scary or calm moments); never faster than about 1.3 so viewers can follow.
- Emotion at max: every line gets tags. [laugh] [chuckle] [sigh] [breath] [pause] [long-pause], and wraps <loud> <emphasis> <whisper> <soft> <decrease-intensity>. Mix loud, whisper and pauses inside one reel. Tags count as characters.
- Variety: use many different voices, not a favourite few. 28 V3 voices: female Ananya 5315, Meera 5319, Ishita 5320, Kavya 5329, Nisha 5330, Diya 5336, Sneha 5337, Aditi 5338, Simran 5339; male Kabir 5316, Aarav 5317, Vikram 5318, Arjun 5321, Rudra 5322, Ishaan 5323, Shaurya 5324, Siddharth 5325, Aditya 5326, Kunal 5327, Chirag 5328, Nikhil 5331, Yash 5332, Veer 5333, Naksh 5334, Pranav 5335, Om 5340, Rana 5341, Manav 5342. Pick a fresh, fitting voice per reel and per character; log the voice used in studio/PUBLISHED.md. Voice character notes are not written yet: describe each voice here after a first listen.
- Credits: plan has 150,000 characters (144,065 left on 2026-11-28). Aim to use the monthly allowance fully on real content (more reels, extra variants, second takes); do not burn it on junk tests. Unconfirmed whether it resets monthly; check get_account regularly.
- Tests: keep test audio SHORT (one line, under about 120 characters, one voice) so no credits are wasted.
- Downloads need app.aiawaaz.io allowed in the environment's network settings (allowed for the chat session on 2026-11-28; the daily task environment needs it too).
