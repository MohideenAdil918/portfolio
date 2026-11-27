"""Analyze remaining parthh.in chunks: classNames, text, animations."""
import re

def analyze(path, label, show_texts=True):
    js = open(path, encoding='utf-8').read()
    print(f'########## {label} ({len(js)} chars) ##########')
    seen = []
    for m in re.finditer(r'className:`([^`]{1,200})`', js):
        c = m.group(1)
        if c not in seen:
            seen.append(c)
    print(f'--- classNames ({len(seen)}) ---')
    for c in seen:
        print(' -', c)
    if show_texts:
        print('--- JSX string children ---')
        texts = []
        for m in re.finditer(r'children:`([^`]{2,120})`', js):
            t = m.group(1)
            if t not in texts and not t.startswith('${'):
                texts.append(t)
        for t in texts[:80]:
            print(' *', t)
    print()

analyze('/home/z/my-project/scripts/research/AboutSection-SdZj8c7f.js', 'AboutSection')
analyze('/home/z/my-project/scripts/research/LiveTouch-DxYPrJ-z.js', 'LiveTouch')
