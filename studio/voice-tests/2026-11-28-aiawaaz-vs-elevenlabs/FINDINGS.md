# AI Awaaz (aiawaaz.io) vs our ElevenLabs setup: findings 2026-11-28
Owner question: is "AI Awaaz", which he found as an open-source voice tool, worth replacing ElevenLabs for the Professor Kaalu / Kalu / FunWithKen reels?

## What AI Awaaz actually is (from aiawaaz.io, read 2026-11-28)
- NOT open source as far as anything public shows: no GitHub link, no licence, no self-hosting. It is a paid, hosted web app (app.aiawaaz.io, login only). Credentials arrive by email and WhatsApp after purchase.
- No public API or documentation is mentioned anywhere on the site. No free trial or demo is mentioned (FAQ entries for "free trial", "API"-type questions are unanswered).
- 200+ voices, 20+ Indian-focused languages, voice clone and voice design, speech-to-text, MP3 export.
- 11 emotion styles: Angry, Cheerful, Sad, Terrified, Relaxed, Fearful, Surprised, Calm, Assertive, Energetic, Warm. The site says emotion styles are available on ENGLISH voices.
- One-time prices (INR, "lifetime"): Starter 299 (30k characters a month, no V2 model, no emotion tags, no auto-tag, no multi-speaker), Voice Cloning 1,499 (150k chars a month, V2, 15 instant clones), Clone Scale 2,499 (300k chars a month, 25 clones, multi-speaker, one voice design). Emotion tags need a plan above Starter.
- A third-party page (medicinecalculator.blogspot.com, Feb 2026) shows different, older-looking prices (for example 999 lifetime, 100k characters), so prices change often: re-check https://aiawaaz.io/pricing before buying.
- Do not confuse it with "AWAAZ" by Smallest.ai (a different company; a roughly 750M-parameter TTS model with an API, built on open-source models).

## Our current ElevenLabs setup
- eleven_v4 via Zapier text_to_speech, one file per line, performance tags such as [whispers], [sarcastic], [laughs], any language including Hindi in Devanagari, 37 voices already on the account (Hindi: Armaan, Rysa, Rida M, Keshavi and more).
- Starter plan: 30,234 credits a month, 7,237 used on 2026-11-28, resets about 2026-12-08. Unattended daily tasks work because the Zapier action returns an audio URL.

## Test done
- TEST-SCRIPT.md has 19 lines: 11 English, 6 Hindi, 2 numbers/tech-word lines, covering all 11 AI Awaaz emotion styles plus sarcasm, shy murmur and laughter (not in AI Awaaz's list).
- ElevenLabs audio generated for all 19 lines (English voice Alice, Hindi voice Rida M, eleven_v4, about 1,900 characters in total). Loudness check: angry lines about -20 to -22 dB mean, sad/whisper/calm/shy lines about -28 to -31 dB mean (about 7 to 10 dB quieter), no clipping, all lengths sane (4 to 9 s per line).
- Claude cannot hear audio, so quality judgements (emotion, naturalness, Hindi pronunciation) must come from the owner's listening.
- NOT done: AI Awaaz audio. It is login-only after a paid purchase, with no trial or API. Needs the owner to paste TEST-SCRIPT.md Part A to C into the app (or buy a plan and let Claude drive it through the browser).

## Verdict so far (before listening to AI Awaaz)
- Replace ElevenLabs: NO. Three blockers: (1) no API means the unattended daily tasks cannot call it, (2) emotion is advertised for English voices only while our Hindi reels need emotion most, (3) emotion tags are missing from the cheapest plan.
- Worth a manual side-test: possibly, as a cheap extra for hand-made reels, if the owner likes the Hindi samples. Its one-time price is far cheaper than a monthly plan, but a small vendor selling "lifetime" access carries support and longevity risk.
- Better candidates to test for a real replacement or backup (all unverified by us, would need their own tests): Sarvam Bulbul V3 (API, 11 Indian languages, emotion control, Hinglish, voice cloning). Genuinely open-source Indian-language TTS (for example AI4Bharat Indic Parler-TTS) could be self-hosted, but model downloads from huggingface.co are blocked in the workspace, so they cannot be tested here.

## Sources
- https://aiawaaz.io/ (features, emotions, plans, FAQ), https://app.aiawaaz.io/ (login redirect only)
- https://analyticsindiamag.com/deep-tech/meet-the-creators-of-indias-awaaz/ (Smallest.ai AWAAZ, different product)
- https://www.sarvam.ai/tts-v2 (Bulbul V3)
- https://medicinecalculator.blogspot.com/2026/02/awaaj-2.html (third-party AI Awaaz sales page, different prices)
- ElevenLabs subscription and voice list via the Zapier ElevenLabs connection


## UPDATE 2026-11-28 evening: owner bought the Voice Cloning plan and connected the AI Awaaz MCP
- Account (get_account): plan "Ai Awaaz clone Pro", 150,000 characters at purchase, V3 and V2 allowed. No cloned voices yet.
- MCP tools (server `aiawaaz`): get_account, list_voices (engine v3 / v1_v2 / my_voices), generate_speech (voice, text, optional model v1/v2 for non-V3 voices, speed 0.8 to 1.5, title), enhance_for_v3 (free, adds tags without changing words).
- Voices: 28 V3 voices (Ananya, Kabir, Aarav, Vikram, Meera, Ishita, Arjun, Rudra, Ishaan, Shaurya, Siddharth, Aditya, Kunal, Chirag, Kavya, Nisha, Nikhil, Yash, Veer, Naksh, Pranav, Diya, Sneha, Aditi, Simran, Om, Rana, Manav) and about 78 V1/V2 library voices. V3 is the expressive engine; V1/V2 voices take no emotion tags.
- V3 tag vocabulary (seen from enhance_for_v3): [sigh] [pause] [long-pause] [breath] [laugh] [chuckle]; wraps <whisper> <soft> <loud> <emphasis> <decrease-intensity>. There is no separate emotion parameter: emotion is carried only by tags. Hindi in Devanagari takes the same tags.
- Limits: V3 text up to 5,000 characters per audio, other voices 2,000; 10 audios per minute through the connector (11th call is refused, wait 5 s or more, no charge); TAGS COUNT AS CHARACTERS (a 150-character tagged line was billed 150, only 109 are spoken words).
- BLOCKER for unattended tasks: generate_speech returns a signed link on app.aiawaaz.io/app/listen/<id> (valid about 7 days). The workspace network proxy refuses that host (403 "no rule or network setting allows this host"), so audio cannot be downloaded into the workspace, mixed with ffmpeg or loudness-checked. To fix: add app.aiawaaz.io to the environment's allowed network hosts (Claude admin settings, network access), then retest. Until then AI Awaaz audio is listen-only.
- Test run: the same 19 lines as TEST-SCRIPT.md, generated with V3 voice Ananya (Hindi and English) plus 5 extra lines with male V3 voice Kabir (E4, E9, E11, H2, H5) and 1 V2 line with voice Devika (H1, no tags). Cost 2,880 characters in total; 147,120 left. Titles in AI Awaaz History start with "VT ".
- Capacity (measured: 19 tagged lines averaged about 118 characters each): an emotion-heavy banter reel with 9 tagged lines is about 1,000 characters, a knowledge reel with 5 or 6 lightly tagged lines is about 500. With 25% retakes that is about 120 to 240 reels a month from 150,000 characters, against about 90 reels a month needed (3 accounts, one a day), which needs about 45,000 to 95,000 characters. Not confirmed: whether the 150,000 resets every month (the site says "monthly", get_account only says "characters left").
- Verdict pending the owner's listening test. Open points: Hindi emotion quality, V3 voice choice per character, the network allowlist, the monthly reset, and rewriting the daily task so it uses the aiawaaz connector instead of Zapier.
