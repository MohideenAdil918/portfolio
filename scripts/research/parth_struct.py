#!/usr/bin/env python3
"""Inspect key structural patterns of parthh.in homepage."""
import re

raw = open('/home/z/my-project/scripts/research/parth.html', encoding='utf-8', errors='ignore').read()

def chunk(pattern, n=1, ctx=900):
    ms = list(re.finditer(pattern, raw))
    if not ms:
        print(f"NOT FOUND: {pattern}"); return
    for m in ms[:n]:
        s = raw[m.start():m.start()+ctx]
        s = re.sub(r'\s+', ' ', s)
        print(f"\n### {pattern[:48]} @ {m.start()}\n{s[:ctx]}\n")

# header nav
chunk(r'<nav[^>]*>', 1, 1600)
# hero section
chunk(r'<h1[^>]*>', 1, 1800)
# projects section container
chunk(r'id="projects-section"', 1, 1400)
chunk(r'id="sticky-box"', 1, 1400)
# skills heading
chunk(r'MY SKILLSET', 1, 1200)
# marquee row classes
chunk(r'animate-marquee', 1, 700)
# footer
chunk(r'<footer', 1, 2000)
