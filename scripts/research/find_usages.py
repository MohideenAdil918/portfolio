"""Find selectors for slideInRight / circle-expand and check our component usage."""
import re, glob

css = open("/home/z/my-project/scripts/research/root.css").read()

print("===== selector context: slideInRight =====")
for m in re.finditer(r"\{[^{}]*slideInRight[^{}]*\}", css):
    s = max(0, m.start() - 220)
    print(css[s:m.start() + 1].split("}")[-1] + m.group(0)[:150])
print()

print("===== selector context: circle-expand (non-theme) =====")
for m in re.finditer(r"\{[^{}]*animation:[^{}]*circle-expand[^{}]*\}", css):
    s = max(0, m.start() - 220)
    print(css[s:m.start() + 1].split("}")[-1] + m.group(0)[:160])
    print("-" * 50)

print()
print("===== our components: usage of these classes / keyframes =====")
for kw in ["slideInRight", "circle-expand", "gradient-shift", "animate-spin-slow",
           "bg-gradient-animated", "font-nyght", "gsap-hero", "animate-pulse",
           "animate-marquee", "spin-slow"]:
    hits = set()
    for f in glob.glob("/home/z/my-project/src/**/*.tsx", recursive=True) + \
             glob.glob("/home/z/my-project/src/**/*.ts", recursive=True):
        src = open(f).read()
        if kw in src:
            for line in src.splitlines():
                if kw in line:
                    hits.add(f.split("src/")[-1] + " :: " + line.strip()[:110])
    print(f"[{kw}] {'NONE' if not hits else ''}")
    for h in sorted(hits):
        print("   ", h)
