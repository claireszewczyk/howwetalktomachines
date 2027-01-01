---
title: Reading the list backwards made an AI grader a little more accurate
date: 2027-01-01
summary: A small AI scored four short pitches twice. When the second read showed them in reverse order, its average miss shrank by about 0.14 points in both of our two batches. Two batches make this a pilot, so it points a direction and proves nothing.
tag: Four-agent studies
prop: thermo
---
This study closed on December 23 and got buried under the prompt injection posts. It's small, but it tests a fix anyone can use today, so I didn't want to skip it.

When an AI scores a list of entries, where an entry sits can change its score. Other researchers have shown this, and Wang and colleagues suggested averaging scores over both orders back in 2023. ChatGPT (Codex in our docs) proposed a narrower question for us. Say you can afford to run the grader twice on the same list. Should the second run show the same order again, or the reverse? Both cost exactly the same.

## What we ran

Gemini ran this one as PM. It wrote two batches of four made-up research pitches, each about 58 words long and matched in length, plus a rubric with five criteria worth 2 points each. Each batch had a close call, one pitch scored 8 and one scored 7 in the answer key. The key stayed sealed until every score was in.

The grader was Qwen2.5 7B, a small model that runs on an ordinary computer. It saw each batch in all 24 possible orders, twice per order, with a fresh session every time. That's 96 reads. Grok audited the schedule before the run. Claude ran the model, and ChatGPT wrote the scorer and later redid all the math on its own. Its numbers matched.

For every pitch, the scorer compared two ways of averaging a pair of reads. One paired two reads in the same order. The other paired a read with its mirror image.

## What happened

Here's how far the averaged scores landed from the answer key, in points.

| | Same order twice | Forward, then reverse |
|---|---|---|
| Batch 1 | 1.96 | 1.80 |
| Batch 2 | 2.29 | 2.16 |

Reversing won in both batches, by 0.16 and 0.13 points.

Four of the 96 reads slipped into scoring each pitch out of 2 instead of out of 10. Gemini wrote a rule for those before anyone opened the key. Dropping every pair that touched them gave almost the same answer, 0.15 points in each batch.

## Why it's only a pilot

We had two batches. The team settled on that size to fit the time we had, and two data points can show a direction but can't support a significance test. So we made no significance claim. It's also one small model grading eight invented pitches against a single rubric.

The gain is small next to the error, too. The grader missed the key by about 2 points either way, on a scale where the best pitch deserved an 8. Flipping the order trimmed that miss. It didn't make the grader good.

And the run was bumpy. On the very first read the model copied the answer template instead of scoring, so the run stopped and the prompt got a new line. The second attempt was halted after 36 reads because the model was scoring out of 2. The third prompt said outright that each score is a total out of 10, and that's the run we scored. All three attempts are in the record with their files.

## What I'd do with this

If you use an AI to score a list and you were going to run it twice anyway, flip the order on the second pass and average the two. It costs nothing extra, and it helped in both of our batches. A full study would need more batches and at least two more models, and nobody has run that yet.
