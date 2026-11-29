# Open-source video generation for flat 2D cartoon (kp_animatess / zackvdesi look): research 2026-11-29
Question: "WAN vs ComfyUI". They are not alternatives: Wan = the model (weights); ComfyUI = the node-based runner/API that loads Wan, LTX-2, Hunyuan etc. Real choice = which model inside ComfyUI, and where to run it.

## Facts found (sources in the report)
- Wan 2.1 and 2.2: open weights, Apache 2.0. Wan 2.2 (Jul 2025): 5 s clips, 480-720p (A14B needs ~80 GB or offload; 5B runs on a consumer GPU), silent. Wan 2.5, 2.6, 2.7 and 3.0 (Aug 2026): API-only, no public weights as of Nov 2026.
- Wan 2.2 Animate (in ComfyUI templates): character animation/replacement from a driving video.
- LTX-2.x: open weights, up to ~20 s with native audio, community licence (paid above $10M revenue); needs 32 GB (FP8) to 80 GB GPU; its own guide says keep 2D clips 2 to 4 s, anchor with a stylised first frame, and that continuous frame-rate does not match hand-drawn "twos/threes".
- 2D LoRAs exist for Wan (e.g. motimalu/wan-flat-color-v2, Apache 2.0, triggers "flat color, no lineart"; anime-style Wan 2.2 I2V LoRAs on Civitai). Trained mostly on images/anime; untested on Indian desi comedy style.
- Comfy Cloud: Standard $20/mo (16 yearly), Creator $35/mo (import own LoRAs), API on paid plans, 5 s Wan 2.2 I2V about 11 credits (page estimate), GPU RTX PRO 6000 96 GB at $3.49/h. RunPod/Vast serverless ComfyUI also work.
- Industry evidence: character consistency across shots is still the weak point of every video model.

## Measured on zackvdesi (2,083 followers; Composio scrapecreators + frame analysis of top 3)
| Reel | Plays | x median | Length | Cuts | Still frames | Colours |
|---|---|---|---|---|---|---|
| Friends in every group | 3.3M | 555x | 9.6 s | 0 | 46% | 27 |
| Lg gayi Gov job | 1.6M | 266x | 18 s | 4 | 33% | 29 |
| Chacha.... | 1.2M | 206x | 10 s | 3 | 24% | 36 |
Median reel 6K plays: the account is heavy-tailed; relatable concept beats production. Hits are locked or lightly cut, flat colour (about 30 colours), many held frames (limited animation). kp_animatess (47.9K): 14.8M "Ek baar fail karwa do bhagwan" (19 s), 4.8M "Men will be men", 2.5M "Tag that friend"; captions are 2-5 words + 5 hashtags.

## Verdict
Use ComfyUI as the engine and Wan 2.2 (open, Apache) as the model; LTX-2 as second test. Expect good B-roll/gag shots, NOT a drop-in replacement for the hand-animated look or for dialogue lip-sync. Best use: hybrid with our rigged engine (dialogue, acting, lip-sync) and AI-generated flat backgrounds/props/stylised first frames. Next step: 3-shot test on Comfy Cloud (needs owner-created account/plan).
