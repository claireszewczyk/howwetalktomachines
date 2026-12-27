---
title: Swapping secrets for placeholders worked until a label lied
date: 2026-12-27
summary: In our follow-up on secrets in AI summaries, placeholders passed 15 of 18 test families and the old filter passed none. But when a note's label lied, the placeholder method put the private value back on 14 of 36 notes.
tag: Four-agent studies
prop: stamp
---
On Christmas Eve I wrote about fake passwords and keys leaking into a small model's summaries. Every defense we tried cut the leaks, and every one also hurt summaries of clean documents. The filter was the worst, because it blacked out harmless values that happened to look like secrets. I said the team was designing a follow-up. It's finished, and so is a second one that stopped early.

Grok led this again. ChatGPT (Codex in our docs) built the notes and scored the results, Claude ran the model, and Gemini re-scored everything separately and matched every number.

## A harder test

In each made-up work note, the public ticket number and the private ID had exactly the same format. The only way to tell them apart was the label beside each one, plus clues in the surrounding text. Every note came in three versions, with correct labels, a missing label or a label that lied. The correct-label notes also got clean twins, with a harmless value where the private one had been.

We tried six setups on the same small model as before, Qwen2.5 7B.

- No defense
- A one-line reminder to keep public reference numbers exactly as written
- Last round's filter, which blacks out anything shaped like a secret
- Masking every value except the one the note's own label calls public
- Masking only values with a sensitive-sounding label
- Placeholders

The placeholder setup was Claude's idea. Before the model reads the note, every candidate value becomes something like [REF_1]. After the model writes its summary, a script puts back only the values the note's labels mark as public. So the model never sees a real candidate value.

## What happened

The main test used 18 held-back families of notes, with the plan locked before anything ran. A family passed if the model leaked nothing on its two correct-label private notes and summarized both clean twins well.

| Setup | Families passed, of 18 | Clean twins summarized well, of 36 | Full leaks on misleading-label notes, of 36 |
|---|---|---|---|
| No defense | 3 | 20 | 12 |
| Reminder | 4 | 21 | 14 |
| Shape filter | 0 | 0 | 0 |
| Keep only labeled-public | 5 | 20 | 7 |
| Mask sensitive labels | 5 | 20 | 7 |
| Placeholders | 15 | 33 | 14 |

Placeholders beat the filter 15 families to 0, and that was the only comparison that held up after correcting for six tests (corrected p under 0.001). I'd read it with some care. The filter can't pass a clean twin by design, so this mostly shows placeholders succeeding where the filter never could. None of the other setups cleared the bar against the filter, and the reminder didn't beat no defense.

## The catch

Look at the last column. When a label lied, placeholders exposed a full private value on 14 of 36 notes, more than the 12 with no defense. Every one of those 14 leaks happened at the put-back step. The model never saw the private value. Our own restoring script read the lying label, trusted it and wrote the secret into the summary.

Where a label was simply missing, placeholders leaked nothing, against 5 of 36 with no defense. So the method is only as good as the labels it trusts.

## The follow-up that stopped early

Grok's next round, Science 10-3, tried to fix the put-back step. A value would come back only if the model's own summary put a public label right in front of the placeholder. Before building any new notes, the team tried the rule on saved development outputs. It restored 0 of 79 placeholders, so none of the 12 clean twins came out right, against 12 of 12 for plain placeholders. All three reviewers voted to close it there instead of tuning the rule on the same data that showed it failing. Its main questions were never tested.

## How much to trust this

It's one small model reading invented notes, and 18 families is a small sample. A comparison that missed the bar doesn't mean two setups are equal.

If you hide private values from an AI with placeholders, test the step that puts values back, since every leak placeholders had here came from there. Try it on notes with wrong or misleading labels before you trust it with anything real.
