# Skills, About, Voices, LiveTouch & Footer Specifications

## Overview
- **Target files:** `src/components/portfolio/skills.tsx`, `src/components/portfolio/about.tsx`, `src/components/portfolio/voices.tsx`, `src/components/portfolio/livetouch.tsx`, `src/components/portfolio/footer.tsx`

## Differences to Fix
1. **Skills (`skills.tsx`):**
   - Flower image path: `/images/skills/steel-flower.webp`.
   - Render `iconLight` (`dark:hidden`) + `icon` (`hidden dark:block`) for light/dark SVG pairs, matching `parthh.in`.
2. **About (`about.tsx`):**
   - Paragraphs & social links for Parth Sharma.
   - 3D Carousel cards render `/images/webp/EAT.webp`, `/images/webp/TRAVEL.webp`, `/images/webp/CODE.webp` (`object-cover`, rounded-3xl) instead of Lucide icon placeholders.
3. **Voices (`voices.tsx`):**
   - Exact 7 testimonials (`Gulshan Sharma`, `Shashank Kumar`, `Armaan Singh`, `Akshit Malik`, `Yuvika Bhat`, `Gaurav Pandey`, `Awdhesh Mishra`).
   - Avatar renders `<img src={v.avatar} ... />` (`/images/testimonials/*.png|jpg`) instead of initials circles!
4. **LiveTouch (`livetouch.tsx`):**
   - PromoCard: `Wensity` mark + `/images/wensity-wordmark.svg` mask, headline `"Components, blocks & templates."`, domain `"ui.wensity.com"`, link `"https://ui.wensity.com"`.
   - GuestbookCard: 3 real avatar images (`/images/testimonials/armaan.jpg`, `gaurav.png`, `yuvika.png`), button `"Sign Guestbook"` (`mailto:hello@parthh.in?subject=Guestbook` or `#contact`).
   - NowPlayingCard: Already matches `parthh.in` fallback track (`Another Story` by `Nicholas Hooper`).
5. **Footer (`footer.tsx`):**
   - Avatar next to `"Let's create"`: `/images/my-image/Main-Avatar.jpeg` (`80x80`, rounded-full).
   - Signature: `"Parth Sharma"`.
   - 5 link columns: `General`, `About`, `Startup` (`Rune`, `RuneHub`, `RuneLearn`, `RuneCareer`, `RuneAI`), `Products` (`Wensity`, `Wensity UI`), `Legal`.
   - DMCA badge + `"This site is protected. Read our Privacy Policy & Terms."`
   - Copyright: `"© 2026 PARTH SHARMA. ALL RIGHTS RESERVED."` + 5 social links (GitHub, LinkedIn, X, Telegram, Instagram).
