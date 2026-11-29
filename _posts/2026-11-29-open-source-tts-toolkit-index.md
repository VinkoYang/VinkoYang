---
layout: post
title: "Open-Source Text-to-Speech: A Practical Index of Ten Toolkits"
date: 2026-11-29
categories: ["Research & Scholarship"]
cover: "blog/open-source-tts-toolkit-index.webp"
tags: ["text-to-speech", "TTS", "voice-cloning", "open-source", "tools"]
---

Several of our projects need a voice, for example the conversational avatar in our VR learning system and spoken feedback in the virtual robotics lab. A paid cloud API is one way to get that voice. It is no longer the only reasonable choice, since a number of open-source text-to-speech (TTS) models can run on a local GPU machine.

This post is an index of ten open-source TTS projects. The list and the one-line "what it is good at" for each come from [a post by Aron厚玉 (@aronhouyu) on X](https://x.com/aronhouyu/status/2126211853298921859), published on November 27, 2026. I reorganized it for our lab and added one thing the original list gets partly wrong or leaves out: the license. Whether a model can be used in a paper demo, a class, or a commercial product depends on the license of the code and, separately, the license of the trained weights. I checked each repository on GitHub on November 29, 2026, and the license column below reflects what I found there.

## How to read this index

There are two kinds of information in this post, and they are not equally reliable.

- **Licenses and repository links** were checked directly against each GitHub repository. Licenses do change (Fish Speech updated its license in October 2026), so check again before you depend on one.
- **Capability claims** (languages supported, cloning from a few seconds of audio, latency in milliseconds) are summarized from the original post and the project READMEs. We have not benchmarked these ten models ourselves. Treat the numbers as the projects' own claims until you test them on your own text and hardware.

## The index at a glance

| # | Project | Repository | License (code / weights) | Use it for |
|---|---|---|---|---|
| 1 | Qwen3-TTS | [QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | Apache-2.0 (repository) | General-purpose default, voice design from a text description, streaming |
| 2 | CosyVoice | [QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice) | Apache-2.0 | Cross-lingual cloning, accents and dialects |
| 3 | Kokoro | [hexgrad/kokoro](https://github.com/hexgrad/kokoro) | Apache-2.0 | Fast English narration on CPU (82M parameters) |
| 4 | Chatterbox | [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) | MIT | Multilingual cloning with emotion control, low latency |
| 5 | IndexTTS | [index-tts/index-tts](https://github.com/index-tts/index-tts) | bilibili Model Use License | Dubbing where speech must fit an exact duration |
| 6 | Dia | [nari-labs/dia](https://github.com/nari-labs/dia) | Apache-2.0 | Two-speaker dialogue and podcast-style audio in one pass |
| 7 | Fish Speech | [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) | Fish Audio Community License | Wide language coverage, inline emotion tags |
| 8 | F5-TTS | [SWivid/F5-TTS](https://github.com/SWivid/F5-TTS) | MIT / CC-BY-NC | Smooth zero-shot cloning (flow matching) |
| 9 | GPT-SoVITS | [bilibili/GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) | MIT | A fixed custom voice, fine-tuned from a few minutes of audio |
| 10 | ChatTTS | [2noise/ChatTTS](https://github.com/2noise/ChatTTS) | AGPL-3.0+ / CC BY-NC 4.0 | Casual conversational speech with pauses and laughter |

## Notes on each project

**1. Qwen3-TTS (Alibaba Qwen team).** The repository describes streaming generation, free-form voice design, and voice cloning. Voice design means you describe the voice in plain language ("a calm older male voice, slightly slow") instead of supplying a reference clip. The original post calls it the all-round flagship and reports zero-shot cloning from about 3 seconds of audio and stable output in Chinese, English, Japanese, and Korean. If you only try one model from this list, start here.

**2. CosyVoice (Alibaba FunAudioLLM).** Its strength is cross-lingual cloning: a Chinese reference clip can produce English or Japanese speech in the same voice, and it handles several dialects and accents. The old `FunAudioLLM/CosyVoice` link now redirects to `QwenAudio/CosyVoice`.

**3. Kokoro.** A small model (82M parameters, per its Hugging Face name `Kokoro-82M`) that runs on an ordinary CPU. English quality is the reason to use it. For batch narration, such as reading a full set of lecture notes, it is the cheapest option here since it does not need a GPU.

**4. Chatterbox (Resemble AI).** MIT-licensed, with multilingual cloning and a control for how exaggerated the emotion is. The original post lists 23+ languages and 75 to 100 ms latency. The current README promotes a Multilingual V3 model (0.5B parameters) and separate single-language fine-tunes.

**5. IndexTTS (bilibili).** Emotion and speaker identity are controlled separately, and the output duration can be set precisely, which is what you need when speech has to line up with video cuts. The original post does not state a license. The repository uses the bilibili Model Use License, not an open-source license in the OSI sense. It requires a separate license from bilibili if your products have more than 100 million monthly active users or your annual revenue exceeds RMB 1 billion, and it restricts using the model to improve other AI models, except non-commercial ones. For academic use this is rarely a problem, but read it before building on it.

**6. Dia (Nari Labs).** Built for dialogue. You write a script with `[S1]` and `[S2]` speaker tags and get a two-person conversation in one pass, including non-verbal sounds such as `(laughs)` and natural pauses. This is the one to try for a scripted dialogue between two characters in a VR scene.

**7. Fish Speech.** The original post lists coverage of 80+ languages and calls it the best choice for less common languages. The README supports inline tags such as `[whisper]` and `[angry]` for emotion and prosody. Its license changed in October 2026 to the Fish Audio Community License: research and non-commercial use are free, commercial use is allowed only while annual revenue is below USD 500,000, and offering it as a hosted service requires a separate agreement.

**8. F5-TTS.** Based on flow matching, with fluent speech and good zero-shot voice similarity, and a large community of one-click install packages. The original post does not mention the license split, which matters here: the code is MIT, but the pre-trained models are CC-BY-NC because they were trained on the Emilia dataset. You can use the released weights for research, not for a commercial product.

**9. GPT-SoVITS.** The long-standing choice for a custom voice. After fine-tuning on a few minutes of one speaker's audio, similarity is high, which suits a fixed voice for a channel or a virtual character. The main repository is now `bilibili/GPT-SoVITS` (MIT), and `RVC-Boss/GPT-SoVITS` is a fork of it.

**10. ChatTTS.** Tuned for everyday conversation rather than announcer-style reading, with breathing, pauses, and laughter built in. The code is AGPL-3.0+ and the model is CC BY-NC 4.0, so it is for testing and research only.

## Which one to pick

For most lab tasks, the choice comes down to the job and the license:

- **A voice for a VR agent or robot that talks back in real time:** Qwen3-TTS or Chatterbox, since both stream and both have permissive licenses.
- **Long English narration without a GPU:** Kokoro.
- **A scripted conversation between two characters:** Dia.
- **One consistent custom voice (for example, a lab mascot or a course narrator):** GPT-SoVITS.
- **Speech in a language the others handle poorly:** Fish Speech, within its license terms.
- **Anything that may become a product or be licensed to a company:** stay with the Apache-2.0 and MIT options (Qwen3-TTS, CosyVoice, Kokoro, Chatterbox, Dia, GPT-SoVITS) and confirm the weights license on the model card, since the repository license does not always cover the weights.

## Before you clone anyone's voice

Every project on this list can clone a voice from a short recording. That capability comes with a cost. A cloned voice can be used to impersonate someone, and a few seconds of audio from a lecture video or a conference talk is enough. My advice to students is to clone only your own voice, or the voice of someone who has agreed in writing to that specific use. If cloned or synthetic voices are part of a user study, describe them in the IRB protocol and tell participants that the voice they hear is synthetic.

## Running these locally

Kokoro runs on a CPU. The others are expected to run on a GPU, and the memory they need varies by model and version, so check each README before you start. Most of the repositories ship a Python package or a web demo. Install each one in its own virtual environment, because their PyTorch and CUDA requirements differ and can conflict if you put them together.

If you test one of these models on a project and get numbers of your own (latency on our hardware, a listening test, word error rate after transcription), send them to me. That is more useful to the next student than the claims in any README, including the ones summarized here.
