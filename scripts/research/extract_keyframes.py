"""Extract ALL @keyframes, @font-face, and custom animation classes from root.css."""
import re

css = open('/home/z/my-project/scripts/research/root.css', encoding='utf-8').read()
print('total css size:', len(css))

# extract all @keyframes blocks (balanced braces)
def extract_blocks(text, marker):
    out = []
    i = 0
    while True:
        i = text.find(marker, i)
        if i < 0: break
        # walk back to '@'
        start = text.rfind('@', max(0, i-20), i+1)
        # find balanced braces
        j = text.find('{', i)
        depth = 0
        k = j
        while k < len(text):
            if text[k] == '{': depth += 1
            elif text[k] == '}':
                depth -= 1
                if depth == 0:
                    out.append(text[start:k+1])
                    break
            k += 1
        i = k
    return out

kf = extract_blocks(css, '@keyframes')
print(f'--- @keyframes ({len(kf)}) ---')
for b in kf:
    print(b)
    print()

ff = extract_blocks(css, '@font-face')
print(f'--- @font-face ({len(ff)}) ---')
for b in ff:
    print(b)
    print()
