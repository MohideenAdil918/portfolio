# Bento Grid Specification

## Overview
- **Target file:** `src/components/portfolio/bento.tsx`
- **Interaction model:** hybrid (live clock RAF, click tabs, WebGL globe, clipboard confetti, scroll-driven parallax phones)

## Differences to Fix
1. **Identity Cell:**
   - Name: `Parth` + `Sharma` (italic serif)
   - Location: `Noida, IN • {time}`
   - Social links: `https://linkedin.com/in/ksparth128`, `https://github.com/ksparth12`, `https://x.com/ksparth12`
2. **Contact Cell:**
   - Email: `hello@parthh.in`
3. **Founder Cell:**
   - Heading: `Founder of Rune` (instead of `Fluxmart`)
   - 3 Phone mockups (desktop parallax & mobile static fan): render actual screenshots inside the titanium iPhone bezel (`RuneHub1.PNG`, `Rune1.PNG`, `RuneLearn1.PNG`) instead of `PhoneMock` CSS wireframes!
   - Preserve exact bezel styling, notch, side buttons, and scroll-driven `useScroll`/`useSpring` transforms (`yOuter`, `rotateL`, `rotateR`, `yCenter`).
