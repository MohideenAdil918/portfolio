# Hero Specification

## Overview
- **Target file:** `src/components/portfolio/hero.tsx`
- **Interaction model:** load animation (`expo.out` 2s title slide-up, staggered blur-fade taglines, `animate-spin-border` pill) + mouse X letter-spacing spring tracking

## Differences to Fix
1. Top spinning-border pill (`XFollowPill` -> `WensityPill`):
   - Text: `"Visit Wensity UI"` (currently `"Open source work"`)
   - Link: `https://ui.wensity.com` (`aria-label="Visit Wensity UI"`)
   - Icon: Wensity mark SVG (`viewBox="0 0 64 64"`, `<path d="M12 44L28 12H44L28 44H12Z" fill="currentColor" /><path d="M20 52L36 20H52L36 52H20Z" fill="#cd1c18" />`) instead of GitHub icon.
2. Centerpiece `<h1>`: `"Parth"` (via `profile.firstName`).
3. Taglines: `"I design and build products that"` + `"deliver real impact."`.
4. Bottom left: `"BASED IN Noida,"` / `"INDIA"`.
5. Bottom right: `"Full Stack Dev,"` / `"& DESIGNER"`.
