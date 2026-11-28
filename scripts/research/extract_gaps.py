"""Find exact context of missing keyframes + class diffs vs our globals.css."""
import re

css = open("/home/z/my-project/scripts/research/root.css").read()

def show(pattern, label, width=340):
    print(f"===== {label} =====")
    for m in re.finditer(pattern, css):
        s = max(0, m.start() - 60)
        e = min(len(css), m.end() + width)
        print(css[s:e].replace("}", "}\n"))
        print("-" * 60)
    print()

# missing keyframes full definitions
for kf in ["slideInRight", "circle-expand", "gradient-shift", "ping", "pulse"]:
    m = re.search(r"@keyframes " + re.escape(kf) + r"\{(?:[^{}]*\{[^{}]*\})+[^{}]*\}", css)
    if m:
        print(f"@KEYFRAME {kf}: {m.group(0)}\n")

# where are they used (animation: usages)
print("===== animation usages of slideInRight / circle-expand / gradient-shift =====")
for kw in ["slideInRight", "circle-expand", "gradient-shift"]:
    for m in re.finditer(r"[^{}]*?" + kw + r"[^{}]*?\}", css):
        txt = m.group(0)
        if "keyframes" not in txt:
            print(f"[{kw}] {txt.strip()[:300]}")
    print()

# utility classes we may have wrong
print("===== utility class definitions (exact) =====")
for cls in [r"\.animate-spin-slow", r"\.bg-gradient-animated", r"\.font-nyght",
            r"\.gsap-hero-initial", r"\.animate-pulse", r"\.animate-marquee"]:
    for m in re.finditer(r"(?<![\w-])" + cls + r"\{[^{}]*\}", css):
        print(m.group(0))
print()

# gsap-hero-* full selector list
print("===== gsap hero selectors =====")
for m in re.finditer(r"[^{}]*gsap-hero[^{}]*\{[^{}]*\}", css):
    print(m.group(0)[:400])
