# PillNav & Layout Specification

## Overview
- **Target files:** `src/app/layout.tsx`, `src/components/portfolio/pill-nav.tsx`, `src/components/portfolio/command-menu.tsx`
- **Interaction model:** click-driven + CSS hover mega-dropdown + GSAP hover timeline scrub (`0.3s expo.out` in / `0.5s expo.out` out) + View Transition theme toggle

## Differences to Fix
1. `src/app/layout.tsx`:
   - Add `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />`, `<link rel="apple-touch-icon" href="/favicon.svg" />`, `<link rel="manifest" href="/manifest.webmanifest" />`.
   - Update OpenGraph + Twitter metadata to match `parthh.in` (`@ksparth12`, `/og/og-image.png`).
2. `src/components/portfolio/pill-nav.tsx`:
   - Replace `PS` initials span with actual `<img src="/logos/updated/PS-WhiteBg-Circle.svg" className="object-contain dark:hidden" width={32} height={32} />` and `<img src="/logos/updated/PS-transparent-darkmode.svg" className="object-contain hidden dark:block" width={32} height={32} />` (desktop `32x32`, mobile `28x28`).
   - Update `profile` data in `src/lib/data.ts` so `Parth Sharma`, `Creative Engineer`, `Building the Future` render accurately.
