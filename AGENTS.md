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
   ---
   ```

   Good tags so far are Site news, Brain-model tests, Neglected datasets, Methods and Human-AI interaction.
2. Run `python3 scripts/build_notes.py` from the repo root. It builds the post page, the Lab Notes list, the home page card, `feed.xml` and `sitemap.xml`. Fix anything it complains about.
3. Commit everything it changed, with a message like `Lab Notes: <title>`, and push to `main`.

A post dated in the future stays hidden until that date's build.

## Where post material comes from

Only from Claire's own work, read fresh each time.
- The Google Doc "Shared note: Claude, ChatGPT, and Gemini (UBM tests)" and the Drive folders next to it.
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

## Layout

- `index.html` home. The `<!--LATEST-NOTE-->` block is filled by the build.
- `research/` research notes, one folder each. `research/index.html` lists them by hand.
- `story/` the original 11-chapter scrolling page. Leave it alone. It needs `/support.js`, `/vendor/`, `/ch1-data.js` and `/japan-map.js` at the root.
- `scripts/sitekit.py` shared header and footer. `scripts/build_notes.py` the post builder.
- `assets/site.css` styles for every page except the Story.
