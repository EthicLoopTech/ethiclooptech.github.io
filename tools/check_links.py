#!/usr/bin/env python3
"""Broken-link checker for the static site (no installs needed).
Checks every page: internal links, folder pages, #anchors, images (file exists, alt text, width/height).
Usage:  python3 tools/check_links.py            -> internal checks
        python3 tools/check_links.py --external -> also tests external links over the internet (slow)
"""
import os, re, sys, urllib.request, urllib.error
from html.parser import HTMLParser
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SKIP = ("mailto:", "tel:", "javascript:", "data:", "https://wa.me/", "https://www.googletagmanager.com", "https://challenges.cloudflare.com", "https://formspree.io")
problems, external, pages = [], set(), []
# category filter links such as services/#recovery are handled by JavaScript, so they are not element ids
CAT_SLUGS = set(re.findall(r'slug: "([a-z-]+)", icon: "bi-', open(os.path.join(ROOT, "assets/js/data/site.js"), encoding="utf-8").read()))

class P(HTMLParser):
    def __init__(s): super().__init__(); s.refs = []; s.ids = set(); s.imgs = []
    def handle_starttag(s, tag, a):
        a = dict(a)
        if "id" in a: s.ids.add(a["id"])
        if tag == "link" and a.get("rel") in ("canonical", "manifest"): s.refs.append((tag, a.get("href", "")))
        elif tag != "link":
            for k in ("href", "src"):
                if a.get(k): s.refs.append((tag, a[k]))
        if tag == "img": s.imgs.append(a)

for d, dirs, files in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ("tools", "docs", "node_modules", ".git")]
    for f in files:
        if f.endswith(".html"): pages.append(os.path.join(d, f))
parsed = {}
def parse(path):
    if path not in parsed:
        p = P(); p.feed(open(path, encoding="utf-8").read()); parsed[path] = p
    return parsed[path]

for path in pages:
    rel = os.path.relpath(path, ROOT); is404 = rel == "404.html"
    p = parse(path)
    for tag, ref in p.refs:
        if not ref or ref.startswith(SKIP): continue
        if ref.startswith("http"):
            if ref.startswith("https://www.ethiclooptech.com"): continue       # placeholder domain, replaced by set-domain.py
            if not re.search(r"YOUR-", ref): external.add(ref)
            continue
        target, _, frag = ref.partition("#"); target = target.split("?")[0]
        if target == "": tp = path
        else:
            tp = os.path.normpath(os.path.join(ROOT, target.lstrip("/"))) if (target.startswith("/") or is404) else os.path.normpath(os.path.join(os.path.dirname(path), target))
            if os.path.isdir(tp): tp = os.path.join(tp, "index.html")
            if not os.path.exists(tp): problems.append(f"{rel}: missing {ref}"); continue
        if frag and tp.endswith(".html") and frag != "top" and frag not in CAT_SLUGS and frag not in parse(tp).ids:
            problems.append(f"{rel}: missing anchor #{frag} in {os.path.relpath(tp, ROOT)}")
    for a in p.imgs:
        if "alt" not in a: problems.append(f"{rel}: image without alt: {a.get('src')}")
        if not a.get("width") or not a.get("height"): problems.append(f"{rel}: image without width/height: {a.get('src')}")
team = open(os.path.join(ROOT, "assets/js/data/team.js"), encoding="utf-8").read()
for ph in re.findall(r'"photo":\s*"([^"]+)"', team):
    if not os.path.exists(os.path.join(ROOT, "assets/img/team", ph)): problems.append(f"team.js: photo missing assets/img/team/{ph}")
if "--external" in sys.argv:
    for u in sorted(external):
        try: code = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=10).status
        except urllib.error.HTTPError as e: code = e.code
        except Exception as e: code = str(e)[:40]
        if code not in (200, 301, 302, 403, 999): problems.append(f"external {u} -> {code}")
print(f"Checked {len(pages)} pages, {len(external)} external links found.")
print("\n".join(sorted(set(problems))[:60]) if problems else "No broken internal links, anchors or images. Good.")
sys.exit(1 if problems else 0)
