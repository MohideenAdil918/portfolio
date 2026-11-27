"""Extract exact rule blocks for parthh.in custom classes from root.css."""
import re

css = open('/home/z/my-project/scripts/research/root.css', encoding='utf-8').read()

targets = ['animate-fade-up','animate-spin-border','animate-gradient-x','text-colorfull',
           'animate-marquee','animate-spin-slow','bg-gradient-animated','gradient-animated',
           'work-text','hover-circle','book-call','flower','nav-pill','liquid-glass',
           'x-pill','pill-label','active-pill','font-nyght','font-clash','font-outfit',
           'font-cabinet','font-fjalla','gsap-animated','gsap-hero','tagline-part',
           'name-container','scrollbar-thin','marquee-vertical','portfolio-page-shell',
           'project-card','animate-pulse','wensity']

def class_rules(cls):
    """Find rule blocks whose selector mentions the class."""
    results = []
    # split css into top-level rules (naive but works for this file)
    i = 0
    n = len(css)
    while i < n:
        b = css.find('{', i)
        if b < 0: break
        # selector = text from previous } or ;
        start = max(css.rfind('}', 0, b), css.rfind(';', 0, b)) + 1
        sel = css[start:b].strip()
        # balanced body
        depth = 0; k = b
        while k < n:
            if css[k] == '{': depth += 1
            elif css[k] == '}':
                depth -= 1
                if depth == 0: break
            k += 1
        body = css[b:k+1]
        rule = sel + body
        if f'.{cls}' in sel and len(rule) < 3000:
            results.append(rule)
        i = k + 1
    return results

for t in targets:
    rules = class_rules(t)
    if rules:
        print(f'===== .{t} ({len(rules)} rules) =====')
        for r in rules[:6]:
            print(r.strip())
            print()
