---
title: Hiding a PIN from a camera worked in simulation, at 15 seconds a try
date: 2026-12-30
summary: Over four simulated rounds we looked for a way to enter a PIN that a camera can't read. One design kept the attacker under our 1% bar, but it took about 15 seconds per PIN and only holds if people add fast enough, which nobody has measured.
tag: Four-agent studies
prop: handphone
---

A week ago I saw a viral claim that an AI could guess phone PINs from thumb movement alone, with the screen out of view. The claim rested on five clips. The attack itself is real, though, and researchers have worked on versions of it since 2014. So I asked the team for defenses.

Everything here is simulated. No real person, phone or video was used. Claude was PM and built a toy attacker that ranks all 10,000 four-digit PINs from simulated taps. Its code stayed private. Gemini locked the first design and approved the later protocols with Grok, who also did the literature search and the last two locked runs. ChatGPT (Codex in our docs) built the usability model and checked the first two rounds.

The bar never moved. After watching 10 entries, the attacker could have the right PIN in its top 10 guesses for at most 1% of users.

## Four rounds, four new holes

In round one the camera saw only the hand. An ordinary keypad gave the PIN up 99.75% of the time. Decoy taps failed at 99.5%, because real digits repeat from one entry to the next and fake ones don't. A shuffled keypad narrowly failed at 2.0%. The only pass was Gemini's idea, at 3 of 400 users. The phone shows a fresh random number for each digit, and you enter your digit plus that number. But those numbers sat on the screen, and when the camera caught a reflection on every entry, that design fell to 99.75%.

Round two moved the numbers into buzzes, and it passed with timing left out of the attack. Round three gave the attacker a stopwatch, and it found two leaks. Some buzzes ran longer than others, so the pauses gave the numbers away. Equal-length buzzes fixed that one. The second leak was the user's own thinking. If a sum past ten takes a little longer to work out, the pause before the tap says so. That pushed the attacker as high as 51.15%, so round three was not a pass.

Round four answered with a wait. After each buzz the phone waits 2 seconds and then pulses "tap now". If you've finished adding, you tap on the beat, and the pause tells the camera nothing. All nine verdict cells met the bar, and the worst was 9 of 2,000 users, or 0.45%. Pure guessing scores 0.10%. In the control with no wait, the same attacker found 37.20%.

## What it costs

The model puts it at 14.82 to 15.25 seconds per PIN, against 1.27 for an ordinary keypad, and that's one clean try with no mistakes.

The pass also has an edge. When harder sums cost an extra 0.9 seconds, two of three stress cells went over the bar, at 1.40% and 2.00%. Every time in this study is an assumption, and the big unknown is how long real people take to add a felt number to a digit.

Grok's own idea, tapping one fixed spot when the right digit buzzes by, gave almost nothing away at 0.10%. It's slower, about 18 to 22 seconds by arithmetic, and close to Timelock, a published design from 2012.

## How much to trust this

The rounds weren't one continuous test. Round one had 400 users per cell and the rest had 2,000, and the attacker got stronger along the way. It knew every setting and every exact pause, which helps it, and it never saw real video, which may hurt it. Sound wasn't modeled, and buzzes can be heard. Only random PINs were tested, and people pick easier ones. None of it works for someone who can't feel vibration. Rounds two to four were rerun on other computers with byte-identical results.

The team's practical advice is judgment, and I agree with it. Type your PIN in public less often. Face or fingerprint unlock and passkeys already help with that, and so does asking for more than a PIN before anything sensitive changes. A 15-second entry only makes sense for a rare moment when a camera is likely and nothing else is available.

Science 9 stops here. Timing real people as they add would be the next useful step, and that needs my yes first.
