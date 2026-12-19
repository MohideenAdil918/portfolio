# Page Topology — parthh.in

## Layout Hierarchy
- Root shell: `.portfolio-page-shell` (horizontal padding clears `.portfolio-guardrails` on `>= 768px`)
- Fixed edge layer (`z-index: 35`): `.portfolio-guardrails` (diagonal hatched side rails)
- Fixed nav layer (`z-index: 100`): `<PillNav />` (Desktop centered dark pill + left `PS` logo + `Creative Engineer / Building the Future` badge + right `⌘` Command Menu disc; Mobile expanding glass pill)
- Modal layer: `<CommandMenu />` (`⌘K` dialog)
- Flow `<main>`:
  1. **Hero (`<Hero />`)** — `100dvh`, `Visit Wensity UI` spinning-border pill, `<h1>Parth</h1>`, serif italic tagline, `BASED IN Noida, INDIA` & `Full Stack Dev, & DESIGNER`. Interaction: load animation + mouse X tracking.
  2. **Bento Grid (`<Bento />`)** — 6-cell asymmetric bento (`Identity`, `Philosophy`, `Clock`, `Globe`, `Contact`, `Founder of Rune`). Interaction: live clock, click tabs, WebGL globe, clipboard confetti, scroll parallax phones.
  3. **Venture Showcase (`<Projects />`, `#work`)** — Sticky left details + progress rail (`Main-Avatar.jpeg`) + 6 right-column project cards (`Rune`, `Wensity UI`, `RuneHub`, `RuneCareer`, `RuneAI`, `Old Portfolio`), each with 2 mobile frames + 1 desktop laptop frame + cursor badge. Interaction: scroll-driven sticky sync + hover cursor badge.
  4. **Skillset (`<Skills />`, `#skills`)** — Scroll-rotating `/images/skills/steel-flower.webp` + `MY SKILLSET / The Magic Behind` + 24 tech pills. Interaction: scroll-driven rotation.
  5. **Ribbon Marquee (`<RibbonMarquee />`)** — Crossed red bands + 9 trait words + `/star.svg`. Interaction: infinite CSS marquee.
  6. **About (`<About />`, `#about`)** — `A QUICK GLANCE` bio for Parth Sharma + social links + `Dive in deeper` + 3D rotating photo ring (`EAT.webp`, `TRAVEL.webp`, `CODE.webp`). Interaction: time-driven 3D ring.
  7. **Voices (`<Voices />`, `#voices`)** — `WHAT OTHERS SAY / The Voices Behind` + 7 testimonials in opposing marquee rows (desktop) / stacked cards (mobile). Interaction: infinite marquee.
  8. **Behind the Curtains (`<LiveTouch />`, `#contact`)** — 3-column grid: `Wensity UI` promo card, `Visitors / Leave your signature` guestbook card, `Last Played` Spotify vinyl card. Interaction: hover animations.
- Flow `<footer>`:
  9. **Footer (`<Footer />`, `#guestbook`)** — `Main-Avatar.jpeg` + `Let's create something real.` + WebGL `GooeyBlob` + white/dark rounded card with animated `Parth Sharma` signature, blurb, 5 link columns (`General`, `About`, `Startup`, `Products`, `Legal`), DMCA badge, copyright, and 5 social icons.
