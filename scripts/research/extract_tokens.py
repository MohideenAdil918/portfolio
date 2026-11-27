"""Extract :root and .dark variable blocks from root.css."""
import re

css = open('/home/z/my-project/scripts/research/root.css', encoding='utf-8').read()

def block_at(start):
    b = css.find('{', start)
    depth = 0; k = b
    while k < len(css):
        if css[k] == '{': depth += 1
        elif css[k] == '}':
            depth -= 1
            if depth == 0: break
        k += 1
    return css[start:k+1]

for sel in [':root', '.dark']:
    for m in re.finditer(re.escape(sel) + r'(?![\w-])', css):
        blk = block_at(m.start())
        if '--' in blk and len(blk) < 20000:
            print(f'===== {sel} block ({len(blk)} chars) =====')
            print(blk[:8000])
            print()
            break
