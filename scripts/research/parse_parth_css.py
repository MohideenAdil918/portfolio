#!/usr/bin/env python3
"""Extract design tokens + section-by-section text from parthh.in."""
import re, html

css = open('/home/z/my-project/scripts/research/root.css', encoding='utf-8', errors='ignore').read()

# 1. :root / theme variables
print("=== :root / .dark variables ===")
for m in re.finditer(r'(:root|\.dark|\.dark:root|@layer\s+base)[^{]*\{([^}]+)\}', css[:40000]):
    body = m.group(2)
    vars_ = re.findall(r'(--[\w-]+):\s*([^;]+);', body)
    if vars_:
        print(f"\n--- {m.group(1).strip()} ---")
        for k, v in vars_[:45]:
            print(f"  {k}: {v[:70]}")

# 2. custom font-faces
print("\n=== @font-face families ===")
for m in re.finditer(r'@font-face\s*\{([^}]+)\}', css):
    fam = re.search(r'font-family:\s*"?([^";]+)"?', m.group(1))
    if fam: print("  ", fam.group(1))

# 3. keyframes names
print("\n=== keyframes ===")
print(sorted(set(re.findall(r'@keyframes\s+([\w-]+)', css))))
