"""Shared page shell for How We Talk to Machines."""
import os
SITE_URL = "https://howwetalktomachines.org"
REPO = "https://github.com/claireszewczyk/research-repo-open"
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,400..900;1,400..700'
         '&family=IBM+Plex+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap">')

NAV = [("/", "Home"), ("/research/", "Research"), ("/notes/", "Lab Notes"), ("/story/", "The Story"), ("/story/#about", "About")]


def page(SITE, path, title, desc, body, current, head_extra=""):
    cur = ' aria-current="page"'
    nav = "".join(f'<a href="{h}"{cur if h == current else ""}>{t}</a>' for h, t in NAV)
    html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:type" content="website"><meta name="theme-color" content="#0A1F66">
<link rel="icon" type="image/png" href="/favicon.png">{FONTS}<link rel="stylesheet" href="/assets/site.css">
<link rel="canonical" href="{SITE_URL}{path}"><link rel="alternate" type="application/rss+xml" title="Lab Notes" href="/feed.xml">{head_extra}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap bar">
<a class="brand" href="/" aria-label="How We Talk to Machines, home"><img src="/logo.png" alt="How We Talk to Machines" width="113" height="38"></a>
<nav class="nav" aria-label="Primary">{nav}</nav>
</div></header>
<main id="main">{body}</main>
<footer class="foot"><div class="wrap">
<div class="fgrid">
<div><p class="big">Every prompt is a <em>choice.</em></p><p style="color:#9FB2E6;margin-top:14px;max-width:26em">Independent research on AI systems and the people who talk to them. Nulls included.</p></div>
<div><h4>Read</h4><ul><li><a href="/research/">All research</a></li><li><a href="/notes/">Lab Notes</a></li><li><a href="/story/">The Story, in 11 chapters</a></li></ul></div>
<div><h4>Elsewhere</h4><ul><li><a href="{REPO}">Code and data on GitHub</a></li><li><a href="https://claireszewczyk.com">Claire Szewczyk</a></li><li><a href="/story/#about">Principles and funding</a></li></ul></div>
</div>
<div class="legal">Not peer reviewed unless a page says otherwise. Nothing here is medical, legal or financial advice. Research uses public, anonymised data.</div>
</div></footer>
</body></html>
"""
    os.makedirs(f"{SITE}{path}", exist_ok=True)
    open(f"{SITE}{path}index.html", "w").write(html)


