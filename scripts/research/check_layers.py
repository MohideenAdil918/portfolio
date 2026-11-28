"""Check @layer usage, all :root blocks, and dark-only tokens our components might need."""
import re, glob

css = open("/home/z/my-project/scripts/research/root.css").read()

print("===== @layer wrappers in root.css =====")
print(re.findall(r"@layer[\w\s,]*\{", css)[:10] or "NONE")
print()

print("===== all :root / html blocks =====")
for m in re.finditer(r"(:root[^{}]*|html[^{}]*?)\{([^{}]*)\}", css):
    sel, body = m.group(1), m.group(2)
    if "--" in body and len(body) > 80:
        print(f"SEL: {sel[:80]}")
        print(f"BODY ({len(body)} chars): {body[:600]}")
        print("-" * 60)
print()

print("===== our components: tokens usage check =====")
allsrc = ""
for f in glob.glob("/home/z/my-project/src/**/*.tsx", recursive=True) + \
         glob.glob("/home/z/my-project/src/**/*.ts", recursive=True):
    allsrc += open(f).read()
for kw in ["animate-ping", "code-frame", "code-header", "code-viewport", "github-level",
           "circuit", "bracket-stop", "animate-slideInRight", "page-transition",
           "theme-transition-css", "gsap-hero-subtitle", "gsap-hero-description",
           "gsap-hero-badge", "gsap-hero-divider", "gsap-hero-initial"]:
    print(f"[{kw}]: {'USED' if kw in allsrc else 'not used'}")
