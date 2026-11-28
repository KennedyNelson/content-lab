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
