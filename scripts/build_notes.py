#!/usr/bin/env python3
"""Build Lab Notes from content/notes/*.md, then refresh the home page card, RSS feed and sitemap.

Each post is one Markdown file named YYYY-MM-DD-slug.md with a small header:

---
title: The post title
date: 2026-12-19
summary: One or two sentences for the list, the feed and search results.
tag: Site news
---
Post body in Markdown.

Netlify runs this on every deploy (see netlify.toml). Run it locally with
    python3 scripts/build_notes.py
from the site root.
"""
import datetime as dt, glob, html, json, os, re, sys

import markdown

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from sitekit import page, SITE_URL  # noqa: E402

AUTHOR = "Claire Szewczyk"


def read_post(path):
    raw = open(path, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n(.*)", raw, re.S)
    if not m:
        sys.exit(f"{path} is missing its --- header")
    meta = dict(line.split(":", 1) for line in m.group(1).splitlines() if ":" in line)
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    for key in ("title", "date", "summary"):
        if not meta.get(key):
            sys.exit(f"{path} needs a {key}")
    slug = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", os.path.basename(path)[:-3])
    date = dt.date.fromisoformat(meta["date"])
    words = len(re.findall(r"\w+", m.group(2)))
    return {
        "title": meta["title"], "summary": meta["summary"], "tag": meta.get("tag", "Lab Notes"),
        "date": date, "slug": slug, "url": f"/notes/{slug}/",
        "body": markdown.markdown(m.group(2), extensions=["tables"]),
        "minutes": max(1, round(words / 220)),
    }


def nice(d):
    return d.strftime("%B %-d, %Y")


posts = [read_post(p) for p in glob.glob(os.path.join(ROOT, "content/notes/*.md"))]
posts = [p for p in posts if p["date"] <= dt.date.today()]   # future-dated posts wait
posts.sort(key=lambda p: p["date"], reverse=True)

# ---- one page per post ----
for p in posts:
    ld = json.dumps({
        "@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"],
        "description": p["summary"], "datePublished": p["date"].isoformat(),
        "author": {"@type": "Person", "name": AUTHOR, "url": "https://claireszewczyk.com"},
        "publisher": {"@type": "Organization", "name": "How We Talk to Machines", "url": SITE_URL},
        "mainEntityOfPage": SITE_URL + p["url"],
    })
    body = f"""
<div class="narrow crumb"><a href="/notes/">← Lab Notes</a></div>
<section class="post-head"><div class="narrow">
<span class="eyebrow">Lab Notes · {nice(p['date'])}</span>
<h1 style="font-size:clamp(2.1rem,5.4vw,3.8rem)">{html.escape(p['title'])}</h1>
<div class="byline"><span class="pill">{AUTHOR}</span><span class="pill">{p['minutes']} min read</span><span class="pill">{html.escape(p['tag'])}</span></div>
</div></section>
<article class="narrow prose entry" style="padding-bottom:90px">{p['body']}
<p style="margin-top:56px"><a href="/notes/">← More Lab Notes</a></p></article>
"""
    page(ROOT, p["url"], f"{html.escape(p['title'])} | How We Talk to Machines", html.escape(p["summary"]), body, "/notes/",
         head_extra=f'<meta property="article:published_time" content="{p["date"].isoformat()}"><script type="application/ld+json">{ld}</script>')

# ---- Lab Notes index ----
LATEST = '<span class="tag new">Latest</span>'
rows = "".join(
    f'<li><a class="row" href="{p["url"]}"><span class="when">{p["date"].strftime("%b %-d, %Y")}<br>{html.escape(p["tag"])}</span>'
    f'<span><h2>{html.escape(p["title"])}</h2><p>{html.escape(p["summary"])}</p><strong>Read the post →</strong></span>'
    f'<span>{LATEST if i == 0 else ""} {p["minutes"]} min read</span></a></li>'
    for i, p in enumerate(posts))
index = f"""
<section class="cover journal"><div class="wrap split">
<div><span class="eyebrow">Claire Szewczyk</span>
<h1>Lab <em>Notes.</em></h1>
<p>Short posts between research notes. Tests as they run, ideas that got killed and how the work gets done.</p>
<a class="story-link" href="/feed.xml">Follow by RSS ↗</a></div>
<img src="/assets/notebook.svg" alt="" width="480" height="310">
</div></section>
<section class="section archive"><div class="wrap"><ul class="rows">{rows}</ul></div></section>
"""
page(ROOT, "/notes/", "Lab Notes | How We Talk to Machines",
     "Shorter posts from How We Talk to Machines, written while the work is happening.", index, "/notes/")

# ---- newest post on the home page ----
home_path = os.path.join(ROOT, "index.html")
home = open(home_path, encoding="utf-8").read()
if posts:
    p = posts[0]
    card = (f'<a class="card" href="{p["url"]}"><div class="mini paper"><img src="/assets/notebook.svg" alt=""></div><div class="num"><span>Lab Notes · {p["date"].strftime("%b %-d")}</span>'
            f'<span class="tag">Post</span></div><h3>{html.escape(p["title"])}</h3><p>{html.escape(p["summary"])}</p>'
            f'<span class="go">Read the post →</span></a>')
    home = re.sub(r"<!--LATEST-NOTE-->.*?<!--/LATEST-NOTE-->", f"<!--LATEST-NOTE-->{card}<!--/LATEST-NOTE-->", home, flags=re.S)
    open(home_path, "w", encoding="utf-8").write(home)

# ---- RSS feed ----
def rfc822(d):
    return dt.datetime(d.year, d.month, d.day, 12, 0, tzinfo=dt.timezone.utc).strftime("%a, %d %b %Y %H:%M:%S +0000")

items = "".join(
    f"<item><title>{html.escape(p['title'])}</title><link>{SITE_URL}{p['url']}</link><guid>{SITE_URL}{p['url']}</guid>"
    f"<pubDate>{rfc822(p['date'])}</pubDate><description>{html.escape(p['summary'])}</description></item>"
    for p in posts[:30])
feed = (f'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>How We Talk to Machines, Lab Notes</title>'
        f'<link>{SITE_URL}/notes/</link><description>Independent AI research, posted as it happens.</description>'
        f'<language>en-us</language>{items}</channel></rss>\n')
open(os.path.join(ROOT, "feed.xml"), "w", encoding="utf-8").write(feed)

# ---- sitemap (every index.html in the site, plus the CSV) ----
urls = []
for f in glob.glob(os.path.join(ROOT, "**/index.html"), recursive=True):
    rel = os.path.relpath(f, ROOT)
    if rel.split(os.sep)[0] in {"scripts", "content", "vendor", "node_modules"}:
        continue
    urls.append("/" + rel[:-len("index.html")].replace(os.sep, "/"))
urls = sorted(set(urls))
today = dt.date.today().isoformat()
sm = "".join(f"<url><loc>{SITE_URL}{u}</loc><lastmod>{today}</lastmod></url>" for u in urls)
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write(
    f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>\n')

print(f"built {len(posts)} post(s), {len(urls)} sitemap URLs")
