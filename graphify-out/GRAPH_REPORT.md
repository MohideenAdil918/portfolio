# Graph Report - portfolio  (2026-12-21)

## Corpus Check
- 151 files · ~55,380 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 961 nodes · 1552 edges · 160 communities (80 shown, 80 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `22ecc541`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- carousel.tsx
- sidebar.tsx
- globe.tsx
- cn
- scripts
- compilerOptions
- use-toast.ts
- command.tsx
- dropdown-menu.tsx
- dependencies
- components.json
- pill-nav.tsx
- context-menu.tsx
- bento.tsx
- process.tsx
- drawer.tsx
- frontend.tsx
- menubar.tsx
- form.tsx
- fit_scrub.py
- useContent
- Robots Crawler Policy
- coverage.tsx
- chart.tsx
- navigation-menu.tsx
- select.tsx
- resend-cube.tsx
- data.ts
- server.ts
- phone-mock.tsx
- asset
- designs-gallery.tsx
- toggle-group.tsx
- dev.sh
- mini-services-start.sh
- glass-icons.tsx
- download-assets.mjs
- utils.ts
- footer.tsx
- .zscripts/python-runtime-build.sh
- eslint.config.mjs
- tests/database-runtime-build.sh
- verify-site.sh
- db.ts
- build.sh
- mini-services-build.sh
- mini-services-install.sh
- class-variance-authority
- clsx
- cmdk
- cobe
- date-fns
- @dnd-kit/core
- @dnd-kit/sortable
- @dnd-kit/utilities
- framer-motion
- gsap
- popover.tsx
- @hookform/resolvers
- input-otp
- @mdxeditor/editor
- next
- lucide-react
- next.config.ts
- next-intl
- next-themes
- canvas-confetti
- next-auth
- @prisma/client
- @radix-ui/react-alert-dialog
- @radix-ui/react-aspect-ratio
- @radix-ui/react-avatar
- @radix-ui/react-checkbox
- @radix-ui/react-collapsible
- @radix-ui/react-context-menu
- @radix-ui/react-dialog
- @radix-ui/react-dropdown-menu
- @radix-ui/react-hover-card
- @radix-ui/react-label
- @radix-ui/react-menubar
- @radix-ui/react-navigation-menu
- @radix-ui/react-radio-group
- prisma
- alert.tsx
- @radix-ui/react-separator
- @radix-ui/react-slider
- @radix-ui/react-slot
- @radix-ui/react-switch
- @radix-ui/react-progress
- @radix-ui/react-toast
- @radix-ui/react-toggle-group
- @radix-ui/react-scroll-area
- react
- react-day-picker
- @radix-ui/react-tabs
- react-hook-form
- @react-three/fiber
- @reactuses/core
- recharts
- sharp
- simple-icons
- sonner
- tailwind-merge
- tailwindcss-animate
- @tanstack/react-query
- @radix-ui/react-tooltip
- three
- react-dom
- uuid
- vaul
- z-ai-web-dev-sdk
- zod
- zustand
- postcss.config.mjs
- guard-bypass.sh
- tailwind.config.ts
- tests/python-runtime-build.sh
- python-runtime-container.sh
- .zscripts/database-runtime-build.sh
- @tanstack/react-table
- Behaviors Specification — parthh.in
- Bento Grid Specification
- Hero Specification
- PillNav & Layout Specification
- Venture Showcase (Projects) Specification
- Skills, About, Voices, LiveTouch & Footer Specifications
- AGENTS.md
- Page Topology — parthh.in
- @types/three
- data.ar.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 232 edges
2. `useContent()` - 33 edges
3. `useUi()` - 31 edges
4. `getLang()` - 17 edges
5. `compilerOptions` - 17 edges
6. `getUi()` - 16 edges
7. `asset()` - 14 edges
8. `scripts` - 13 edges
9. `useLang()` - 13 edges
10. `buttonVariants` - 9 edges

## Surprising Connections (you probably didn't know these)
- `AlertDialogOverlay()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogHeader()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogTitle()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (160 total, 80 thin omitted)

### Community 0 - "carousel.tsx"
Cohesion: 0.07
Nodes (32): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle() (+24 more)

### Community 1 - "sidebar.tsx"
Cohesion: 0.05
Nodes (41): Separator(), Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTitle() (+33 more)

### Community 2 - "globe.tsx"
Cohesion: 0.16
Nodes (13): CobeGlobe, FlagIndia(), FlagUAE(), CobeGlobe(), GLOW_DARK, GLOW_LIGHT, glowForTheme(), LABELS (+5 more)

### Community 3 - "cn"
Cohesion: 0.09
Nodes (30): AccordionContent(), AccordionItem(), AccordionTrigger(), Avatar(), AvatarFallback(), AvatarImage(), BreadcrumbEllipsis(), BreadcrumbItem() (+22 more)

### Community 4 - "scripts"
Cohesion: 0.05
Nodes (39): bun-types, eslint, eslint-config-next, @opennextjs/cloudflare, devDependencies, bun-types, eslint, eslint-config-next (+31 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts (+20 more)

### Community 6 - "use-toast.ts"
Cohesion: 0.12
Nodes (24): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+16 more)

### Community 7 - "command.tsx"
Cohesion: 0.14
Nodes (16): Command(), CommandDialog(), CommandEmpty(), CommandGroup(), CommandInput(), CommandItem(), CommandList(), CommandSeparator() (+8 more)

### Community 8 - "dropdown-menu.tsx"
Cohesion: 0.12
Nodes (9): DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent() (+1 more)

### Community 9 - "dependencies"
Cohesion: 0.11
Nodes (19): embla-carousel-react, dependencies, embla-carousel-react, @radix-ui/react-accordion, @radix-ui/react-popover, @radix-ui/react-select, @radix-ui/react-toggle, react-markdown (+11 more)

### Community 10 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 11 - "pill-nav.tsx"
Cohesion: 0.29
Nodes (8): NavGuestbookIcon(), NavHeaderDivider(), NavLabsIcon(), NavLinksIcon(), NavThemeIcon(), NavUsesIcon(), MORE_ICONS, NAV_ICONS

### Community 12 - "context-menu.tsx"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 13 - "bento.tsx"
Cohesion: 0.31
Nodes (9): ContactCell(), FounderCell(), GlobeCell(), PhilosophyCell(), phone(), PhoneRow(), DesignCard(), useLang() (+1 more)

### Community 14 - "process.tsx"
Cohesion: 0.36
Nodes (6): Faq(), ICONS, Process(), SplitWords(), refHeading, refSection

### Community 15 - "drawer.tsx"
Cohesion: 0.18
Nodes (6): DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay(), DrawerTitle()

### Community 16 - "frontend.tsx"
Cohesion: 0.16
Nodes (12): Message, User, Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader() (+4 more)

### Community 17 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar(), MenubarCheckboxItem(), MenubarContent(), MenubarItem(), MenubarLabel(), MenubarRadioItem(), MenubarSeparator(), MenubarShortcut() (+3 more)

### Community 18 - "form.tsx"
Cohesion: 0.20
Nodes (11): FormControl(), FormDescription(), FormFieldContext, FormFieldContextValue, FormItem(), FormItemContext, FormItemContextValue, FormLabel() (+3 more)

### Community 19 - "fit_scrub.py"
Cohesion: 0.21
Nodes (7): E(), fit_in(), fit_out(), Lin(), P3(), IN: f(t) rises 0->1. Grid-search D per model, return best., OUT: f(t) falls 1->0. Model: f = 1 - Pn(1 - E(t/D)) style. timeline time goes S…

### Community 20 - "useContent"
Cohesion: 0.17
Nodes (11): About(), Card(), Carousel3D(), chipDisplay, extraIcons, Bento(), CommandMenu(), EXPO_OUT (+3 more)

### Community 22 - "coverage.tsx"
Cohesion: 0.38
Nodes (5): Coverage(), GRID_X, GRID_Y, LAND, NEIGHBOURS

### Community 23 - "chart.tsx"
Cohesion: 0.25
Nodes (9): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), THEMES (+1 more)

### Community 24 - "navigation-menu.tsx"
Cohesion: 0.22
Nodes (9): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+1 more)

### Community 25 - "select.tsx"
Cohesion: 0.18
Nodes (7): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger()

### Community 26 - "resend-cube.tsx"
Cohesion: 0.33
Nodes (3): ResendCube, CubeMesh(), roundedTileGeometry()

### Community 27 - "data.ts"
Cohesion: 0.13
Nodes (14): aboutCarousel, aboutIntro, coverage, faqIntro, faqs, footerColumns, footerIntro, nav (+6 more)

### Community 28 - "server.ts"
Cohesion: 0.28
Nodes (8): createSystemMessage(), createUserMessage(), generateMessageId(), httpServer, io, Message, User, users

### Community 29 - "phone-mock.tsx"
Cohesion: 0.38
Nodes (4): PhoneMock(), screenAccent, ScreenMock(), ScreenType

### Community 30 - "asset"
Cohesion: 0.19
Nodes (11): ClockCell(), IdentityCell(), MarqueeRow(), RibbonMarquee(), asset(), ASSET_BASE, DESIGN_IMG_BASE, designs (+3 more)

### Community 31 - "designs-gallery.tsx"
Cohesion: 0.38
Nodes (5): DesignsGallery(), homeDesigns(), NativeScroller(), PinnedTrack(), Design

### Community 32 - "toggle-group.tsx"
Cohesion: 0.43
Nodes (5): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants

### Community 33 - "dev.sh"
Cohesion: 0.57
Nodes (5): log_step_end(), log_step_start(), dev.sh script, start_mini_services(), wait_for_service()

### Community 34 - "mini-services-start.sh"
Cohesion: 0.33
Nodes (3): main(), mini-services-start.sh script, start.sh script

### Community 35 - "glass-icons.tsx"
Cohesion: 0.60
Nodes (4): GlassCode(), GlassIconProps, GlassPin(), GlassSvg()

### Community 37 - "download-assets.mjs"
Cohesion: 0.50
Nodes (4): ASSETS, downloadOne(), main(), PUBLIC_DIR

### Community 38 - "utils.ts"
Cohesion: 0.10
Nodes (10): Badge(), badgeVariants, Checkbox(), HoverCardContent(), Progress(), ResizableHandle(), ResizablePanelGroup(), Slider() (+2 more)

### Community 39 - "footer.tsx"
Cohesion: 0.33
Nodes (4): Footer(), GooeyBlob, Signature(), profile

### Community 41 - ".zscripts/python-runtime-build.sh"
Cohesion: 0.80
Nodes (4): has_python_sources(), install_pyproject(), install_requirements(), python-runtime-build.sh script

### Community 42 - "eslint.config.mjs"
Cohesion: 0.50
Nodes (3): __dirname, eslintConfig, __filename

### Community 44 - "tests/database-runtime-build.sh"
Cohesion: 0.50
Nodes (3): DB_PUSH_CALLS, PATH, database-runtime-build.sh script

### Community 67 - "next.config.ts"
Cohesion: 0.50
Nodes (3): DEMO_ASSET_DIRS, DEMO_SLUGS, nextConfig

### Community 87 - "alert.tsx"
Cohesion: 0.50
Nodes (4): Alert(), AlertDescription(), AlertTitle(), alertVariants

### Community 148 - "Behaviors Specification — parthh.in"
Cohesion: 0.50
Nodes (3): Behaviors Specification — parthh.in, Global Behaviors, Per-Section Interaction Models

### Community 149 - "Bento Grid Specification"
Cohesion: 0.50
Nodes (3): Bento Grid Specification, Differences to Fix, Overview

### Community 150 - "Hero Specification"
Cohesion: 0.50
Nodes (3): Differences to Fix, Hero Specification, Overview

### Community 151 - "PillNav & Layout Specification"
Cohesion: 0.50
Nodes (3): Differences to Fix, Overview, PillNav & Layout Specification

### Community 152 - "Venture Showcase (Projects) Specification"
Cohesion: 0.50
Nodes (3): Differences to Fix, Overview, Venture Showcase (Projects) Specification

### Community 153 - "Skills, About, Voices, LiveTouch & Footer Specifications"
Cohesion: 0.50
Nodes (3): Differences to Fix, Overview, Skills, About, Voices, LiveTouch & Footer Specifications

### Community 326 - "data.ar.ts"
Cohesion: 0.06
Nodes (64): AppPage(), apps, LIVE_APPS, Params, STORE_SLUG, BlogPage(), generateMetadata(), generateMetadata() (+56 more)

## Knowledge Gaps
- **270 isolated node(s):** `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script`, `$schema`, `style` (+265 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **80 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `carousel.tsx`, `sidebar.tsx`, `toggle-group.tsx`, `utils.ts`, `command.tsx`, `dropdown-menu.tsx`, `use-toast.ts`, `context-menu.tsx`, `drawer.tsx`, `frontend.tsx`, `menubar.tsx`, `form.tsx`, `alert.tsx`, `chart.tsx`, `navigation-menu.tsx`, `select.tsx`, `popover.tsx`?**
  _High betweenness centrality (0.255) - this node is a cross-community bridge._
- **Why does `useUi()` connect `bento.tsx` to `data.ar.ts`, `command.tsx`, `footer.tsx`, `pill-nav.tsx`, `useContent`, `coverage.tsx`, `asset`, `designs-gallery.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `@tanstack/react-table`, `scripts`, `@types/three`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `date-fns`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `gsap`, `@hookform/resolvers`, `input-otp`, `@mdxeditor/editor`, `next`, `lucide-react`, `next-intl`, `next-themes`, `canvas-confetti`, `next-auth`, `@prisma/client`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-radio-group`, `prisma`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-progress`, `@radix-ui/react-toast`, `@radix-ui/react-toggle-group`, `@radix-ui/react-scroll-area`, `react`, `react-day-picker`, `@radix-ui/react-tabs`, `react-hook-form`, `@react-three/fiber`, `@reactuses/core`, `recharts`, `sharp`, `simple-icons`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `@tanstack/react-query`, `@radix-ui/react-tooltip`, `three`, `react-dom`, `uuid`, `vaul`, `z-ai-web-dev-sdk`, `zod`, `zustand`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script` to the rest of the system?**
  _270 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `carousel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06829268292682927 - nodes in this community are weakly interconnected._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.054693877551020405 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08717948717948718 - nodes in this community are weakly interconnected._