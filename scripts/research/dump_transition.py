"""Dump full :root body + all view-transition/theme-transition rules."""
import re

css = open("/home/z/my-project/scripts/research/root.css").read()

print("===== FULL light :root (1065 chars) =====")
for m in re.finditer(r":root\{(--background[^\}]*)\}", css):
    print(m.group(1))
print()

print("===== all view-transition / theme-transition rules =====")
for m in re.finditer(r"[^{}]*transition[^{}]*\{[^{}]*\}", css):
    t = m.group(0).strip()
    if "::view-transition" in t or "theme-transition" in t or "page-transition" in t:
        print(t[:500])
        print("-" * 60)
