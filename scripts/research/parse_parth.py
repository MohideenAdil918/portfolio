#!/usr/bin/env python3
"""Parse parthh.in HTML: sections, text content, class names, asset links."""
import re, html, json, collections

raw = open('/home/z/my-project/scripts/research/parth.html', encoding='utf-8', errors='ignore').read()

# CSS + JS links
css_links = re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"', raw)
print("CSS FILES:")
for c in css_links: print("  ", c)

# Headings and nav text to understand section order
text = re.sub(r'<script[^>]*>.*?</script>', ' ', raw, flags=re.S)
text = re.sub(r'<style[^>]*>.*?</style>', ' ', text, flags=re.S)

# Extract all heading tags in order
heads = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', text, flags=re.S)
print("\nHEADINGS (in order):")
for tag, inner in heads[:80]:
    t = html.unescape(re.sub(r'<[^>]+>', ' ', inner))
    t = re.sub(r'\s+', ' ', t).strip()
    if t: print(f"  [{tag}] {t[:110]}")

# aria-labels / section ids
ids = re.findall(r'<(?:section|div|nav|footer|header)[^>]*?id="([^"]+)"', raw)
print("\nELEMENT IDS:", collections.OrderedDict.fromkeys(ids).keys())

# All distinct class token frequencies (top 60)
cls = re.findall(r'class="([^"]+)"', raw)
tokens = collections.Counter()
for c in cls:
    for tk in c.split(): tokens[tk] += 1
print("\nTOP CLASS TOKENS:")
for tk, n in tokens.most_common(60): print(f"  {n:4d}  {tk}")

# anchor hrefs (nav)
hrefs = re.findall(r'<a[^>]*href="(#[^"]+|/[^"]*)"[^>]*>', raw)
print("\nINTERNAL LINKS:", list(collections.OrderedDict.fromkeys(hrefs))[:30])

# image srcs
imgs = re.findall(r'(?:src|srcSet)="([^"]+\.(?:png|jpe?g|svg|webp|gif))"', raw)
uniq = []
for i in imgs:
    first = i.split(' ')[0].split(',')[0]
    if first not in uniq: uniq.append(first)
print("\nIMAGES (first 25):")
for i in uniq[:25]: print("  ", i[:120])
