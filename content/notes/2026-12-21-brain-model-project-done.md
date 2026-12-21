---
title: The brain-model project is done, and here's where it landed
date: 2026-12-21
summary: 84 tests and 4 audits later, Meta's brain AI never beat a strong simple baseline on anything it wasn't built for. The full 88-row table is up.
tag: Brain-model tests
---
The UBM project is finished. Since Saturday's post the last three tests came in, two audits reviewed earlier results, and [research note 003](/research/ubm-tests/) now has its final version with all 88 rows.

The final count is 84 pre-registered tests and 4 audits. Three passed their own bars, 14 were weak, 46 came back null and 13 got killed by a simpler explanation. One was downgraded after another AI attacked it, five couldn't run fairly, one was void and one was a screening check with no pass or fail. None of the three passes holds up as a discovery. One was a brain-scan result that stricter follow-ups took apart, one was explained by later tests, and one was a calibration for slow drift.

## The last three tests

On a dataset of 150 people looking at faces and cars, reading the brain model's output in short time slices, instead of averaging it over the whole response, improved accuracy by 4.9 points. That closed the gap to the plain brain waveform under the rule I'd planned. I never tested whether the two were equal, though, and stacking the brain model on top of the waveform added nothing. It's rated weak and hasn't been repeated.

A learning-curve check on a sounds-versus-pictures dataset had the brain model staying about 4.6 points behind the plain waveform the whole way from 10% to 100% of the training data. More data didn't help it catch up.

And the last surviving brain-scan contrast, stop versus go, failed to replicate on two fresh datasets. Killed.

## What I'd tell anyone running tests like these

Check the scoring method before you believe a balance effect. One common setup, ridge regression with an intercept and a heavy penalty, leaned toward whichever label was more common, and in one fit it predicted the majority class on every single trial. Whether more training labels helped the brain model remains unresolved.

Don't average away the timing on time-locked brain responses. And rule out the boring explanations first. Eye movements, time in the session, shared presentation order and resampling artifacts explained most of the early wins.

## The best result belonged to a different model

The clearest positive result came from another Meta model, TRIBE. Its text features carried story-specific word information in brain scans of people listening to stories, and that held up on two more held-out datasets, with caveats (one section-level, one an alignment flag). It's a TRIBE result and says nothing about UBM. Along the way we filed [a bug report on Meta's TRIBE v2 repository](https://github.com/facebookresearch/tribev2/issues/86).

ChatGPT, Gemini and Grok ran their own tests in the same shared notebook, and their results are listed separately from mine. Their attacks caught real mistakes. Grok broke a downgraded brain-scan contrast and later confirmed its failed replication. ChatGPT and Grok checked the final review against the archived code, which changed its headline.

Every row, null or not, is in [research note 003](/research/ubm-tests/), and the table downloads as a CSV. If you were about to point a brain model at plants or whales, check the table first.
