"""Find minified framer-motion call sites v=useScroll y=useTransform b=useSpring l=AnimatePresence f=confetti."""
import re

js = open('/home/z/my-project/scripts/research/home.js', encoding='utf-8').read()

def ctx(kw, n=6, before=120, after=260):
    print(f'=== {kw} ===')
    i = 0
    for m in re.finditer(re.escape(kw), js):
        s = max(0, m.start()-before)
        seg = js[s:m.start()+after]
        print(repr(seg))
        print('---')
        i += 1
        if i >= n: break
    if i == 0:
        print('(none)')
    print()

ctx('v({target', 4, 60, 220)      # useScroll({target
ctx('b(', 4, 100, 180)            # useSpring
ctx('<l', 4, 80, 200)             # AnimatePresence usage
ctx('f(', 3, 150, 260)            # confetti call
