"""Analyze ProjectsSection + Footer chunks."""
import re

def analyze(path, label, show_texts=True, max_c=100):
    js = open(path, encoding='utf-8').read()
    print(f'########## {label} ({len(js)} chars) ##########')
    seen = []
    for m in re.finditer(r'className:`([^`]{1,180})`', js):
        c = m.group(1)
        if c not in seen:
            seen.append(c)
    print(f'--- classNames ({len(seen)}) ---')
    for c in seen[:max_c]:
        print(' -', c)
    if show_texts:
        print('--- JSX string children ---')
        texts = []
        for m in re.finditer(r'children:`([^`]{2,120})`', js):
            t = m.group(1)
            if t not in texts and not t.startswith('${'):
                texts.append(t)
        for t in texts[:100]:
            print(' *', t)
    print()

analyze('/home/z/my-project/scripts/research/ProjectsSection-DRNDyoDA.js', 'ProjectsSection', show_texts=True, max_c=70)
analyze('/home/z/my-project/scripts/research/Footer-CJUw6SFP.js', 'Footer', show_texts=True, max_c=60)
