#!/usr/bin/env python3
"""Dump complete DOM tree of parth.html: tags, classes, text, images."""
import re
from html.parser import HTMLParser

HTML = open('/home/z/my-project/scripts/research/parth.html', encoding='utf-8').read()

VOID = {'area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr'}

class Tree(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.lines = []
        self.skip = 0  # inside script/style/svg path data
    def handle_starttag(self, tag, attrs):
        if tag in ('script','style'):
            self.skip += 1
            return
        if tag in VOID:
            a = dict(attrs)
            extra = ''
            if tag == 'img':
                extra = f" src={a.get('src','')[:80]} alt={a.get('alt','')[:40]!r}"
            if a.get('class'):
                self.lines.append('  '*self.depth + f"<{tag}> .{a['class'][:150]}{extra}")
            return
        a = dict(attrs)
        cls = a.get('class','')
        ident = f"#{a['id']}" if a.get('id') else ''
        href = f" href={a['href']}" if a.get('href') else ''
        line = f"<{tag}{ident}{href}>"
        if cls:
            line += f" .{cls[:200]}"
        self.lines.append('  '*self.depth + line)
        self.depth += 1
    def handle_endtag(self, tag):
        if tag in ('script','style'):
            self.skip -= 1
            return
        if tag in VOID:
            return
        self.depth = max(0, self.depth-1)
    def handle_data(self, data):
        if self.skip:
            return
        t = data.strip()
        if t and self.depth:
            t = re.sub(r'\s+', ' ', t)[:160]
            self.lines.append('  '*self.depth + f'"{t}"')

p = Tree()
p.feed(HTML)
# body only: find where body starts
out = '\n'.join(p.lines)
idx = out.find('<body')
print(out[idx:] if idx >= 0 else out)
