"""Find framer-motion and confetti usage contexts in home.js."""
import re

js = open('/home/z/my-project/scripts/research/home.js', encoding='utf-8').read()

for kw in ['useScroll', 'useTransform', 'useSpring', 'AnimatePresence', 'confetti', 'motion.', 'useMotionValue', 'useInView', 'animate-ping']:
    hits = [m.start() for m in re.finditer(re.escape(kw), js)]
    print(f'{kw}: {len(hits)} hits')

print()
print('=== confetti context ===')
for m in re.finditer('confetti', js):
    s = max(0, m.start()-250)
    print(repr(js[s:m.start()+300]))
    print('---')

print()
print('=== useScroll context (first 3) ===')
n = 0
for m in re.finditer('useScroll', js):
    s = max(0, m.start()-150)
    print(repr(js[s:m.start()+250]))
    print('---')
    n += 1
    if n >= 3: break
