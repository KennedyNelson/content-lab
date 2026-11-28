# Voice test script: ElevenLabs vs AI Awaaz (2026-11-28)
Same lines on both tools. Listen for: does the emotion come from the VOICE (not just volume), natural breaths and pauses, clean Hindi pronunciation, numbers and tech words, no robotic hitch, cuts at line ends.
Score each line 1 to 5 on: emotion, naturalness, pronunciation.

AI Awaaz emotion styles (from its site): Angry, Cheerful, Sad, Terrified, Relaxed, Fearful, Surprised, Calm, Assertive, Energetic, Warm. The site says they are available on English voices only, and emotion tags need a plan above Starter (V2 model). Exact tag syntax is not published: use the app's emotion dropdown or tag helper and pick the style in the "AI Awaaz style" column.

## Part A: English (voice used on ElevenLabs: Alice, eleven_v4)
| ID | What it tests | AI Awaaz style | Text (plain, paste into AI Awaaz) | ElevenLabs version (tags) |
|---|---|---|---|---|
| E1 | cheerful hook | Cheerful | Hey everyone! Guess what? In the next ten seconds, you're going to learn something that will blow your mind! | [cheerful] Hey everyone! Guess what? [excited] In the next ten seconds, you're going to learn something that will blow your mind! |
| E2 | surprise / gasp | Surprised | Wait, what?! A day on Venus is longer than its entire year?! | [gasps] Wait, what?! [stunned] A day on Venus is longer than its entire year?! |
| E3 | sad, voice breaking | Sad | I studied all night... and the exam got cancelled. All of it... for nothing. | [sadly] I studied all night... [voice breaking] and the exam got cancelled. [sighs] All of it... for nothing. |
| E4 | anger | Angry | I told you a hundred times, don't touch my charger! | [angry] I told you a hundred times, [slightly shouting] don't touch my charger! |
| E5 | fear, whisper | Terrified | Did you hear that? Something is moving... behind the door. | [whispers, terrified] Did you hear that? [nervous] Something is moving... behind the door. |
| E6 | calm, soft | Calm | Take a slow breath. Nothing is rushing you. Just listen. | [softly, calm] Take a slow breath. [pause] Nothing is rushing you. Just listen. |
| E7 | warm | Warm | You did great today. Honestly, I'm proud of you. | [warmly] You did great today. [softly] Honestly... I'm proud of you. |
| E8 | assertive teacher | Assertive | This is the most asked question at Google, and here is the answer. | [confident, firm] This is the most asked question at Google, [pause] and here is the answer. |
| E9 | sarcasm (no matching AI Awaaz style) | none (closest: Assertive) | Oh wow. Another quick fix. That has never gone wrong before. | [sarcastic, deadpan] Oh wow. Another quick fix. [dry] That has never gone wrong before. |
| E10 | shy murmur (no matching style) | none (closest: Calm) | Um... can I ask a silly question? I won't tell anyone. | [shy, murmuring] Um... can I ask a silly question? [whispers] I won't tell anyone. |
| E11 | real laugh, then line | none | Haha, no way! Okay, okay, that is actually funny. | [laughs] Haha, no way! [chuckles] Okay, okay... that is actually funny. |

## Part B: Hindi (voice used on ElevenLabs: Rida M, eleven_v4; Devanagari for pronunciation)
| ID | What it tests | AI Awaaz style | Text | ElevenLabs version (tags) |
|---|---|---|---|---|
| H1 | cheerful hook | Cheerful | अरे वाह! आज तो कमाल हो गया! तुम्हें पता है, शुक्र ग्रह पर एक दिन उसके साल से भी लंबा होता है? | [cheerful] अरे वाह! आज तो कमाल हो गया! [excited] तुम्हें पता है, शुक्र ग्रह पर एक दिन उसके साल से भी लंबा होता है? |
| H2 | anger | Angry | मैंने तुमसे सौ बार कहा था, मेरा चार्जर मत छूना! | [angry] मैंने तुमसे सौ बार कहा था, [slightly shouting] मेरा चार्जर मत छूना! |
| H3 | sad | Sad | सारी रात पढ़ाई की... और परीक्षा ही रद्द हो गई। सब बेकार गया। | [sadly] सारी रात पढ़ाई की... [voice breaking] और परीक्षा ही रद्द हो गई। [sighs] सब बेकार गया। |
| H4 | fear, whisper | Terrified | सुना तुमने? दरवाज़े के पीछे... कुछ हिल रहा है। | [whispers, terrified] सुना तुमने? [nervous] दरवाज़े के पीछे... कुछ हिल रहा है। |
| H5 | sarcastic banter | none | अच्छा जी! तो आप ही सबसे समझदार हैं? वाह, क्या बात है! | [sarcastic] अच्छा जी! तो आप ही सबसे समझदार हैं? [dry] वाह, क्या बात है! |
| H6 | calm warm | Calm / Warm | गहरी साँस लो। कोई जल्दी नहीं है। बस सुनते रहो। | [softly, warmly] गहरी साँस लो। [pause] कोई जल्दी नहीं है। बस सुनते रहो। |

## Part C: hard words and numbers
| ID | What it tests | Text (both tools) |
|---|---|---|
| P1 | numbers, tech words (English) | Binary search finds one number among 1,000,000 in just 20 steps. That is why an Instagram search feels instant. |
| P2 | numbers, tech words (Hindi) | बाइनरी सर्च दस लाख नंबरों में से सिर्फ़ बीस स्टेप में एक नंबर ढूँढ लेता है। इसीलिए Instagram का सर्च इतना तेज़ लगता है। |
