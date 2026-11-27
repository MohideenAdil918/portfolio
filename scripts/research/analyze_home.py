"""Analyze parthh.in home.js chunk: extract classNames, components, animations."""
import re, sys

js = open('/home/z/my-project/scripts/research/home.js', encoding='utf-8').read()

print('=== className literals (backtick style) ===')
seen = []
for m in re.finditer(r'className:`([^`]{1,220})`', js):
    c = m.group(1)
    if c not in seen:
        seen.append(c)
print(f'{len(seen)} unique:')
for c in seen:
    print(' -', c)

print()
print('=== gsap usage contexts ===')
for m in re.finditer(r'gsap', js):
    s = max(0, m.start()-120)
    print(repr(js[s:m.start()+160]))
    print('---')
