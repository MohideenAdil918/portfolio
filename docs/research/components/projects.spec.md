# Venture Showcase (Projects) Specification

## Overview
- **Target file:** `src/components/portfolio/projects.tsx`
- **Interaction model:** scroll-driven sticky left panel + IntersectionObserver active sync + progress rail + scrubbed card entrance + hover cursor badge

## Differences to Fix
1. **6 Real Projects in `src/lib/data.ts`:**
   - `Rune` (`https://rune.codes`) — `runemain.png`, `Rune1.PNG`, `Rune2.PNG`
   - `Wensity UI` (`https://ui.wensity.com`) — `wensityui.webp`, `Mobile_Wensity1.webp`, `Mobile_Wensity2.webp`, `imageFit: "contain"`
   - `RuneHub` (`https://rune.codes/hub`) — `runehub.png`, `RuneHub1.PNG`, `RuneHub2.PNG`
   - `RuneCareer` (`https://rune.codes/career`) — `runecareer.png`, `RuneCareer1.PNG`, `RuneCareer2.PNG`
   - `RuneAI` (`https://ai.rune.codes`) — `1runeai.png`, `Mobile_RuneAI1.PNG`, `Mobile_RuneAI2.PNG`, `imageFit: "fill"`
   - `Old Portfolio` (`https://old.parthh.in`) — `1Portfolio.png`, `Mobile_Porto1.PNG`, `Mobile_Porto2.png`
2. **Real Screenshots in Cards:**
   - Left 2 phone frames render `project.mobile1` and `project.mobile2` inside titanium phone bezels (`height: 190.41px`).
   - Right laptop frame renders `project.image` with `object-${project.imageFit} object-top`.
3. **Tech Pill Icons:**
   - Handle `_dark` / `_light` switching (`dark:hidden` / `hidden dark:block`), `nextjs_icon_dark` (`invert dark:invert-0`), and `RuneLogo` (`dark:invert`) cleanly!
4. **Progress Rail Avatar & Color Map:**
   - Avatar bubble renders `/images/my-image/Main-Avatar.jpeg` instead of `"AM"`.
   - Support `"orange"` color key (for RuneAI) in `colorMap` / `DetailsPanel`.
   - `"See more projects"` links to `https://github.com/ksparth12`.
