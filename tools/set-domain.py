#!/usr/bin/env python3
"""Replace the placeholder web address everywhere (canonical, sitemap, social preview, robots).
Usage:  python3 tools/set-domain.py https://www.yourdomain.com
        (GitHub Pages without a custom domain: https://YOUR-GITHUB-NAME.github.io)
"""
import os, sys
OLD = "https://www.ethiclooptech.com"
if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Give your full https address, e.g.  python3 tools/set-domain.py https://www.yourdomain.com")
new = sys.argv[1].rstrip("/")
root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
n = 0
for d, _, files in os.walk(root):
    if "/tools/vendor" in d or ".git" in d.split(os.sep): continue
    for f in files:
        if f.endswith((".html", ".xml", ".txt", ".js", ".webmanifest", ".md")):
            p = os.path.join(d, f); s = open(p, encoding="utf-8").read()
            if OLD in s: open(p, "w", encoding="utf-8").write(s.replace(OLD, new)); n += 1; print("updated", os.path.relpath(p, root))
print(f"Done: {n} files now use {new}")
