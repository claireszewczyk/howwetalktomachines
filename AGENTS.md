# How We Talk to Machines, site and Lab Notes guide

This repo is howwetalktomachines.org. Netlify builds it on every push to `main`, so a commit is a publish. Nobody deploys by hand.

## Adding a Lab Notes post

1. Write one Markdown file in `content/notes/`, named `YYYY-MM-DD-short-slug.md`, with this header.

   ```
   ---
   title: Sentence-case title, no colon
   date: 2026-12-23
   summary: One or two plain sentences for the post list, RSS and search results.
   tag: Brain-model tests
   prop: brain
   ---
   ```

   `prop` is optional. It picks the photo on the card and the post page. Use any file name in `assets/props/` without `.webp` (robot, robot_pu, tv, typewriter, micro, mic, redphone, vending, toaster, outlet, plug, brain, grave, stamp, thermo, ufo, magnify, cans, lock, postit, sheep, pigeon, boombox, handphone, floppy, clock). Pick one that fits the study. Leave it out, or misspell it, and the build picks one from the tag. Colors are automatic.

   Good tags so far are Site news, Brain-model tests, Neglected datasets, Methods, Human-AI interaction and Four-agent studies.
2. Run `python3 scripts/build_notes.py` from the repo root. It builds the post page, the Lab Notes list, the home page card, `feed.xml` and `sitemap.xml`. Fix anything it complains about.
3. Commit everything it changed, with a message like `Lab Notes: <title>`, and push to `main`.

A post dated in the future stays hidden until that date's build.

## Where post material comes from

Only from Claire's own work, read fresh each time.
- The four-agent study folders in Drive, named "Science 1", "Science 2", "Science 3" and so on. Read the team doc, the locked plan and the final results or write-up. Finished studies here are cleared for posting. Finished means the team doc says the study is closed.
- The UBM project closed on Dec 21, 2026, and its shared note is archived. Post about it only if a newer public registry or website update file appears.
- The newest `registry_public_v*.csv` and `website_update_v*.md` files in Drive.
- The neglected datasets project files in Drive.
- Research notes already on this site.

If nothing new has happened since the last post, skip the post. A short honest update beats filler, and no update beats invented progress.

## Accuracy rules

- Report only results that appear in the sources above, with the verdict they were given. Never upgrade a verdict. Never call a result a discovery or a breakthrough unless Claire has.
- Results still running are "running", not findings.
- Results from ChatGPT, Gemini or Grok are labelled as theirs.
- No medical, safety, product or mind-reading framing for any brain-model result.
- Link to research notes, the public GitHub repo and original public sources. Nothing else.

## Never publish

- Google Drive links, claude.ai links, chat or session links.
- Email addresses of anyone.
- Internal registries (any registry file without `_public` in its name).
- Model weights or source datasets, or anything derived from the unapproved CAP sleep mirror.
- Anything about an individual participant (for example a single numbered subject).
- Anything about Claire's employers, job search, health or personal life.

## Style

Write as Claire, first person, plain voice. Contractions, And/But openers, varied sentence length, a clear stance. No colons in running prose and no em dashes. No rule-of-three lists, no "not X, it's Y" turns, no closing moral or slogan line, and none of the usual AI vocabulary (delve, landscape, leverage, robust, seamless, unlock and the rest). Posts run 250 to 700 words. Headings are sentence case.

## Research notes

A finished study with a real write-up can get its own numbered note at `research/<slug>/`, built with `page()` from `scripts/sitekit.py` so the header and footer match. Copy the structure of `research/next-prompt/`. Give its `hero compact` section one color class (k-orange, k-mint, k-pink, k-yellow, k-lilac or k-sky). Then add a row at the top of the list in `research/index.html` by copying an existing `<li>`, with a color class the row below it doesn't use and a photo from `assets/props/`, and run the post builder to refresh the sitemap. Notes 001 to 006 are taken. Pilots and short nulls go in Lab Notes.

Note 006, `research/psychohistory/`, is a live page for Science 14 (psychohistory). Claire asked for it on Jan 1, 2027 while the study is still running, so it's the one exception to the finished-studies rule. When the work moves, edit the page, its "updated" date and its row in `research/index.html`. Keep simulated results labelled simulated, keep "0 levels earned" until the team awards one, and never publish the sealed 2027 forecasts or anything from the sealed holdout years. Its two toys run from `assets/psychohistory.js`.

## Look

People speak in Bagel Fat One and machines answer in Pixelify Sans. Human bubbles are round, machine bubbles have pixel corners (class `pxb`). In a heading, `<em>` is the machine voice, so use it for a word or two. Flat color, photo props, no outlines and no hard shadows. Fonts are in `assets/fonts/`, nothing loads from Google.

Props are licensed Envato photos, cut out for this site. Use them here only. Each one says something when it's poked, and the lines are in `LINES` at the top of `assets/machine.js`. Jokes there never state a result.

## Layout

- `index.html` home. The `<!--LATEST-NOTE-->` block is filled by the build. Edit the rest by hand.
- `research/` research notes, one folder each. `research/index.html` lists them by hand.
- `about/` who runs the lab, edited by hand.
- `story/` the 11-chapter scrolling page. Leave it alone. It needs `/support.js`, `/vendor/`, `/ch1-data.js` and `/japan-map.js` at the root. `assets/story.css` styles its menu, chapter openers and footer.
- `scripts/sitekit.py` shared header, footer and `prop()`. `scripts/build_notes.py` the post builder, which rewrites every post page with the current look.
- `assets/site.css` styles for every page except the Story. `assets/machine.js` the props, the home page TV and the wall of tests. `assets/tests.js` the wall's data, taken from `files/ubm-test-registry.csv`.
- `404.html` the not-found page.
