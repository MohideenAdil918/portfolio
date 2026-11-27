#!/usr/bin/env python3
"""Extract ordered visible text from parthh.in homepage, block by block."""
import re, html

raw = open('/home/z/my-project/scripts/research/parth.html', encoding='utf-8', errors='ignore').read()
body = raw[raw.find('<body'):]
# strip scripts/styles/svg inner
body = re.sub(r'<script[^>]*>.*?</script>', ' ', body, flags=re.S)
body = re.sub(r'<style[^>]*>.*?</style>', ' ', body, flags=re.S)

# Replace block tags with markers so we keep order & hierarchy
block_tags = ['h1','h2','h3','h4','p','a','button','span','li','time','figcaption','div','section','footer','nav','header','main']
for t in block_tags:
    body = re.sub(rf'<{t}[^>]*>', f'\n[{t}]', body)
    body = re.sub(rf'</{t}>', f'\n[/{t}]', body)

text = re.sub(r'<[^>]+>', ' ', body)
lines = []
for ln in text.split('\n'):
    ln = html.unescape(ln).strip()
    ln = re.sub(r'\s+', ' ', ln)
    if ln and ln not in ('[p]','[/p]','[span]','[/span]','[div]','[/div]','[a]','[/a]','[li]','[/li]','[button]','[/button]'):
        lines.append(ln)

# collapse consecutive duplicates
out = []
for ln in lines:
    if not out or out[-1] != ln:
        out.append(ln)
print('\n'.join(out[:260]))
