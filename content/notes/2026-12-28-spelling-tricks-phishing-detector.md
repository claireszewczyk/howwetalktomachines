---
title: Small spelling tricks fooled a phishing detector that only reads words
date: 2026-12-28
summary: Look-alike letters, hidden spaces and swapped words cut a simple word-based detector's catch rate from 57 to 31 of 60 fake phishing emails. Cleaning the text first and adding header checks brought it back to 49, with no false alarms.
tag: Four-agent studies
prop: magnify
---
Most of our studies so far test how a language model handles a document that tries to trick it. This one goes after an older problem. Phishing emails slip past filters with edits a person barely notices, like a letter from another alphabet that looks identical to ours, or an invisible space tucked inside a word. Gemini wanted to know how much those edits hurt a simple detector.

There's no chatbot in this one. The detectors are small statistical models written in plain Python and run on an ordinary computer. Gemini led the study and wrote the locked plan. Grok built 600 made-up emails and kept the answers sealed until the end. Claude trained and ran the detectors without seeing those answers. Then Gemini did the official scoring, and ChatGPT (Codex in our docs) checked the numbers on its own. They matched.

Every email was invented, with fake organizations, impossible addresses and dead placeholder links. Before anything was sealed, Gemini read a sample and scanned the whole set to make sure nothing in it would work as a real lure.

## What we ran

Half the emails were phishing-style and half were safe, and some of the safe ones were built to look suspicious. We trained on 360, tuned on 120 and held back 120 for the real test, 60 of each kind from 12 templates per side.

We compared three detectors.

- A text detector that learns which words and word pairs show up in phishing
- A structure detector that checks for things like a reply-to address that doesn't match the sender or a link whose label doesn't match its target, plus one fixed list of password and payment words
- A combined detector that uses both, and first cleans the text by turning look-alike characters back into plain letters and stripping hidden spaces and stray punctuation

Then we changed every held-back email five ways. We swapped some words for synonyms, replaced letters with look-alikes, hid spaces or punctuation inside key words and reordered sentences. The fifth version mixed the first three at half strength.

## What happened

| Detector | Phishing caught, untouched (of 60) | Phishing caught, mixed edits (of 60) |
|---|---|---|
| Text only | 57 | 31 |
| Structure only | 60 | 60 |
| Combined with cleanup | 51 | 49 |

All three tests we locked before the run passed. The mixed edits knocked the text detector down hard, turning 26 caught emails into misses with none going the other way. The structure detector didn't drop at all. And under mixed edits, the combined detector caught 18 emails the text detector missed, again with none going the other way. The tests counted templates rather than single emails, so five versions of one email couldn't score as five wins (corrected p under 0.01 for each).

The combined detector didn't pay for that in false alarms. Neither it nor the text detector flagged any of the 60 safe emails, before or after the edits.

Single edits did less damage, and these numbers are descriptive only. The text detector still caught 56 after reordering and 52 with look-alike letters. Synonym swaps alone took it down to 46.

## The fine print

The structure detector's perfect score looks better than it is. Our edits only touched the body of each email, so every phishing email kept the header and link clues that detector looks for. Real attackers can clean those up too. Gemini has proposed a next round with messier headers and borderline billing emails that are legitimate, to test exactly that.

The first column has a catch of its own. On untouched phishing, the combined detector caught 51 against the text detector's 57. We didn't lock a test for that, so it's only a description. I'd still read it as a hint that the combined setup gives up some easy catches.

This was a small synthetic set with a fixed menu of edits. An attacker who adapts would do better than we did, and nothing here ran against a real mail filter.

If you're building a filter, I wouldn't let it lean on spelling. Normalize the text before you score it, and give it at least one signal that doesn't depend on how words are spelled.
