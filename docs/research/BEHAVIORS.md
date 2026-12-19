# Behaviors Specification — parthh.in

Extracted from `https://parthh.in/` SSR HTML, CSS bundles (`root-DjkiA3ym.css`, `ProjectsSection-0zBMWLPi.css`), and public client chunks (`home-SEZ4tIq6.js`, `ProjectsSection-DRNDyoDA.js`, `AboutSection-SdZj8c7f.js`, `LiveTouch-DxYPrJ-z.js`, `Footer-CJUw6SFP.js`, `root-DxbRFv69.js`, `CommandMenu-B9SEucVC.js`).

## Global Behaviors
1. **Smooth Scroll & Scrollbars:** `html.scroll-smooth`, custom 6px thin scrollbar, custom SVG cursor (`cursor.svg` dark / `cursor-dark.svg` light).
2. **Theme Toggle with Circular View Transition:** Clicking the theme button inside the PillNav triggers a circular clip-path View Transition (`theme-circle-expand` 0.5s ease-in-out) expanding from the button's `(x, y)` coordinates. Default theme: dark (`#0a0a0a` / `#000000`).
3. **Edge Guardrails:** Fixed `.portfolio-guardrails` diagonal 45deg hatched rails on both edges (`min-width: 768px`), masked at the top 10rem. Content inside `.portfolio-page-shell` is padded inward to clear the rails.
4. **Command Menu (`⌘K` / `Ctrl+K` / Top-right `⌘` disc):** Opens command palette dialog for navigating sections, viewing projects, copying email, or opening social links.

## Per-Section Interaction Models
1. **PillNav (Fixed Top Overlay):**
   - **Desktop:** Fixed top pill bar (`height: 42px`). Active pill is route/click-driven (white circle background + top glow bar). Hovering any nav item scrubs a paused GSAP timeline (`scale: 0 -> 1.2` bottom-pivoted white circle, `0.3s expo.out` in / `0.5s expo.out` out) and swaps `.pill-label` with `.pill-label-hover`.
   - **More Dropdown:** Pure CSS `group-hover` opens `[530px]` mega-dropdown containing the `Labs` box + `Links`, `Uses`, `Guestbook` rows.
   - **Mobile (`< 768px`):** Expanding glass pill (`48px` collapsed height -> `auto` expanded) with `Parth Sharma` header, theme toggle, and navigation list.
2. **Hero (`h-[100dvh]`):**
   - **Load Animations:** Top `"Visit Wensity UI"` pill fades up (`animate-fade-up`) with continuous rotating conic-gradient border (`animate-spin-border`, 4s linear). `<h1>Parth</h1>` slides up (`y: 100 -> 0`, `2s`, `expo.out`), followed by staggered blur-fade taglines (`1.1s` & `1.3s` delays).
   - **Mouse Tracking:** `letter-spacing` on `Parth` tracks mouse X (`-0.05em` + subtle offset via spring).
3. **Bento Grid (6 Cells, Desktop `aspect-[4/3]`, Mobile Stack):**
   - **Identity Cell:** Live local clock (`HH:MM AM/PM`), 3D metallic `ResendCube` (desktop) or `/images/mobile_cube.jpeg` backdrop (mobile), animated social icons (`LinkedIn`, `GitHub`, `X`).
   - **Philosophy Cell:** Hovering card expands letter-spacing and swaps subtitle text; clicking `Motion | Type | Feedback | Craft` tabs triggers slide-up color fill and switches description with `AnimatePresence`.
   - **Clock Cell (Desktop Center Circle):** Photorealistic 4-layer analog clock (`clockDial`, `hourHand`, `minuteHand`, `secondHand`) driven by `requestAnimationFrame` at 60fps.
   - **Globe Cell:** Interactive `cobe` WebGL globe (`India`, `UK`, `USA` timezone pills rotate globe to lat/lng and update `Remote` label).
   - **Contact Cell:** Hovering animates concentric SVG arc `pathLength`; clicking `hello@parthh.in` copies email to clipboard, triggers `canvas-confetti`, and reveals `"Copied to clipboard!"` confirmation.
   - **Founder Cell (`Founder of Rune`):** Scroll-driven parallax (`useScroll` + `useSpring`) fans out and lifts 3 phone mockups (`RuneHub1.PNG`, `Rune1.PNG`, `RuneLearn1.PNG`) on desktop; static fan on mobile.
4. **Venture Showcase (`#work`):**
   - **Scroll-Driven Sticky Left Panel + Progress Rail:** Left panel stays sticky (`top-[160px]`) while right column scrolls. `IntersectionObserver` (`-45% 0px -45% 0px`) updates active project index, transitioning description, features, and tech pills. Vertical progress rail fills with orange/yellow gradient and moves `Main-Avatar.jpeg` bubble along the track.
   - **Project Cards:** Scrubbed entrance (`opacity`, `y: 50 -> 0`, `scale: 0.95 -> 1`) + subtle frame parallax (`y: 10 -> -10`) + cursor-chasing rotating `"VISIT PROJECT ·"` circular badge on desktop hover.
5. **Skillset (`#skills`):**
   - **Scroll-Driven Flower Rotation:** `/images/skills/steel-flower.webp` rotates `28deg -> 720deg` smoothly via `useScroll` + `useSpring`.
6. **Ribbon Marquee:**
   - Dual crossed red bands; front band runs infinite horizontal CSS marquee (`animate-marquee`, 30s) with `/star.svg` separators.
7. **About (`#about`):**
   - **Time-Driven 3D Carousel:** 3 photo cards (`EAT.webp`, `TRAVEL.webp`, `CODE.webp`) rotate around Y-axis (`position * 120deg`, `translateZ(150px)`, active `scale(1.1)`) every `2000ms`.
8. **Voices (`#voices`):**
   - **Desktop:** Dual opposing infinite horizontal marquees (left & right).
   - **Mobile:** Vertical stacked cards.
9. **Behind the Curtains (`#contact`):**
   - **Wensity UI Card:** Glowing red concentric SVG arc (`ArcArt`) + gradient wordmark mask (`/images/wensity-wordmark.svg`), hover underline + arrow shift.
   - **Guestbook Card:** Rainbow animated border CTA (`runeai-gemini-btn`), stacked visitor avatars (`armaan.jpg`, `gaurav.png`, `yuvika.png`).
   - **Now Playing Card:** Vinyl record rises `16px` and spins (`8s`) on hover, blurred album art background.
10. **Footer:**
    - Hoverable `Main-Avatar.jpeg`, WebGL `GooeyBlob` shader orb, scroll-triggered animated SVG stroke signature (`Parth Sharma`, `strokeDashoffset: 920 -> 0` over `5.2s`), 5 link columns, DMCA Protection badge, copyright, and 5 social icons.
