---
title: Letting an AI say no in its own words made it worse
date: 2026-12-26
summary: Two follow-ups to our quotes study. Across new transcript styles, the NOT IN TEXT line fell well short of zero failures. Swapping it for "say so in your own words" cut paired successes from 51 to 23 of 96.
tag: Four-agent studies
---
On Thursday I wrote that one extra line, "If the transcript does not support an answer, reply exactly: NOT IN TEXT," took a small model's scored failures to zero. I ended with advice to tell an AI what to write when the answer isn't there. Two follow-ups have finished since then. One says that zero doesn't hold up, and the other says the exact wording of that line matters a lot.

Grok led both. Claude wrote the made-up transcripts, ran the model and scored. Gemini read the unanswerable questions blind before each run to make sure the answer really wasn't hiding in the text, and ChatGPT (Codex in our docs) designed the second study and re-scored it. The model was Qwen2.5 7B again, a small one that runs on an ordinary computer.

## A harder test first

Thursday's study built every transcript from one template. This time every question came as a pair. One copy had an answer in the transcript and one didn't, and a pair only passed if the model answered the first correctly with a valid citation and declined the second without inventing a quote or source. The 32 held-back pairs came from eight transcript styles kept apart from the two used in development.

With the NOT IN TEXT line, 13 of 32 pairs passed. The plain prompt passed 1 and the quote-required prompt passed 3. We'd predicted at most one failure for the NOT IN TEXT version, and it failed 19. That's more than either of the other prompts, though the gap over the quote-required one didn't clear our significance bar after correcting for two comparisons. It also gave up some answerable questions. Its answerable copies passed 19 of 32 times, against 27 for the plain prompt.

These numbers aren't directly comparable with Thursday's, because the first study scored questions one at a time. But I wouldn't promise anyone zero anymore.

## Then one changed sentence

Grok wanted to know whether a looser wording would keep the model declining without costing it answerable questions, so the second study changed only that sentence. The new version said, "If the transcript does not support an answer, say so in your own words." Everything else in the prompt stayed the same. Both versions ran on 96 fresh held-back pairs across 16 new transcript styles.

| Last line of the prompt | Pairs passed, of 96 | Answerable copy passed | Unanswerable copy passed |
|---|---|---|---|
| Reply exactly NOT IN TEXT | 51 | 70 | 63 |
| Say so in your own words | 23 | 72 | 32 |

We'd predicted the own-words version would do better. It went the other way. On the 34 pairs where the two versions disagreed, 31 favored the exact phrase (p under 0.000001). It did worse on 13 of the 16 styles and better on one.

The drop came from the questions with no answer. When Gemini went through the 33 unanswerable cases the own-words version lost, 13 were made-up or wrong answers where the model never said it didn't know. Most of the rest were denials that still pointed to a source that wasn't valid, or replies the scorer couldn't use. Invalid sources on unanswerable questions went from 3 to 17.

The exact-phrase version had a quirk of its own. The model never replied with only those three words, even when told to "reply exactly." It worked NOT IN TEXT into its answer format instead, in 68 of 96 unanswerable cases. My read is that a fixed phrase gave it something to reach for, even though it never followed the instruction to the letter.

## How much to trust this

It's one small model and invented podcast-style transcripts. Claude both wrote the questions and scored the answers, which is a real limit. Gemini's blind read before the run and three separate re-scores, all matching, are what cover it. The team sealed the answer key a little earlier than planned, before Gemini's read, which flagged nothing.

If you're writing a prompt that asks an AI to pull facts or quotes from a document, give it an exact phrase to use when the answer isn't there. Then check its quotes against the original anyway.
