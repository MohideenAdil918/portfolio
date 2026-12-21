# Graph Report - portfolio  (2026-12-21)

## Corpus Check
- 151 files · ~55,710 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 959 nodes · 1551 edges · 152 communities (72 shown, 80 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a4e60fd6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- alert-dialog.tsx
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
- data.ar.ts
- context-menu.tsx
- carousel.tsx
- drawer.tsx
- frontend.tsx
- menubar.tsx
- form.tsx
- fit_scrub.py
- useContent
- Robots Crawler Policy
- chart.tsx
- navigation-menu.tsx
- resend-cube.tsx
- data.ts
- server.ts
- designs.ts
- toggle-group.tsx
- dev.sh
- mini-services-start.sh
- download-assets.mjs
- utils.ts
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
- lang-provider.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 232 edges
2. `useContent()` - 33 edges
3. `useUi()` - 31 edges
4. `getLang()` - 17 edges
5. `compilerOptions` - 17 edges
6. `getUi()` - 16 edges
7. `asset()` - 14 edges
8. `useLang()` - 13 edges
9. `scripts` - 13 edges
10. `buttonVariants` - 9 edges

## Surprising Connections (you probably didn't know these)
- `AlertDialogContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogDescription()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogHeader()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogOverlay()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (152 total, 80 thin omitted)

### Community 0 - "alert-dialog.tsx"
Cohesion: 0.11
Nodes (19): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle() (+11 more)

### Community 1 - "sidebar.tsx"
Cohesion: 0.05
Nodes (42): Input(), Separator(), Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay() (+34 more)

### Community 2 - "globe.tsx"
Cohesion: 0.16
Nodes (13): CobeGlobe, FlagIndia(), FlagUAE(), CobeGlobe(), GLOW_DARK, GLOW_LIGHT, glowForTheme(), LABELS (+5 more)

### Community 3 - "cn"
Cohesion: 0.08
Nodes (34): AccordionContent(), AccordionItem(), AccordionTrigger(), Avatar(), AvatarFallback(), AvatarImage(), BreadcrumbEllipsis(), BreadcrumbItem() (+26 more)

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

### Community 11 - "data.ar.ts"
Cohesion: 0.11
Nodes (17): aboutCarouselAr, aboutIntroAr, coverageAr, designsIntroAr, designTaglinesAr, faqIntroAr, faqsAr, footerColumnsAr (+9 more)

### Community 12 - "context-menu.tsx"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 13 - "carousel.tsx"
Cohesion: 0.19
Nodes (13): Carousel(), CarouselApi, CarouselContent(), CarouselContext, CarouselContextProps, CarouselItem(), CarouselNext(), CarouselOptions (+5 more)

### Community 15 - "drawer.tsx"
Cohesion: 0.18
Nodes (6): DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay(), DrawerTitle()

### Community 16 - "frontend.tsx"
Cohesion: 0.18
Nodes (11): Message, User, Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader() (+3 more)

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
Cohesion: 0.05
Nodes (57): About(), Card(), Carousel3D(), chipDisplay, extraIcons, Bento(), ClockCell(), ContactCell() (+49 more)

### Community 23 - "chart.tsx"
Cohesion: 0.25
Nodes (9): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), THEMES (+1 more)

### Community 24 - "navigation-menu.tsx"
Cohesion: 0.22
Nodes (9): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+1 more)

### Community 26 - "resend-cube.tsx"
Cohesion: 0.33
Nodes (3): ResendCube, CubeMesh(), roundedTileGeometry()

### Community 27 - "data.ts"
Cohesion: 0.14
Nodes (13): aboutCarousel, aboutIntro, coverage, faqIntro, faqs, footerColumns, footerIntro, nav (+5 more)

### Community 28 - "server.ts"
Cohesion: 0.28
Nodes (8): createSystemMessage(), createUserMessage(), generateMessageId(), httpServer, io, Message, User, users

### Community 30 - "designs.ts"
Cohesion: 0.25
Nodes (7): ASSET_BASE, Design, DESIGN_IMG_BASE, designs, designsIntro, showcase, ShowcaseProject

### Community 32 - "toggle-group.tsx"
Cohesion: 0.43
Nodes (5): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants

### Community 33 - "dev.sh"
Cohesion: 0.57
Nodes (5): log_step_end(), log_step_start(), dev.sh script, start_mini_services(), wait_for_service()

### Community 34 - "mini-services-start.sh"
Cohesion: 0.33
Nodes (3): main(), mini-services-start.sh script, start.sh script

### Community 37 - "download-assets.mjs"
Cohesion: 0.50
Nodes (4): ASSETS, downloadOne(), main(), PUBLIC_DIR

### Community 38 - "utils.ts"
Cohesion: 0.08
Nodes (13): Badge(), badgeVariants, Checkbox(), HoverCardContent(), InputOTP(), InputOTPGroup(), InputOTPSlot(), Progress() (+5 more)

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

### Community 326 - "lang-provider.tsx"
Cohesion: 0.07
Nodes (50): AppPage(), apps, LIVE_APPS, Params, BlogPage(), generateMetadata(), generateMetadata(), PostPage() (+42 more)

## Knowledge Gaps
- **269 isolated node(s):** `Params`, `apps`, `LIVE_APPS`, `en`, `ar` (+264 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **80 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `alert-dialog.tsx`, `sidebar.tsx`, `toggle-group.tsx`, `utils.ts`, `command.tsx`, `dropdown-menu.tsx`, `use-toast.ts`, `context-menu.tsx`, `carousel.tsx`, `drawer.tsx`, `frontend.tsx`, `menubar.tsx`, `form.tsx`, `chart.tsx`, `alert.tsx`, `navigation-menu.tsx`, `popover.tsx`?**
  _High betweenness centrality (0.256) - this node is a cross-community bridge._
- **Why does `useUi()` connect `useContent` to `lang-provider.tsx`, `command.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `@tanstack/react-table`, `scripts`, `@types/three`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `date-fns`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `gsap`, `@hookform/resolvers`, `input-otp`, `@mdxeditor/editor`, `next`, `lucide-react`, `next-intl`, `next-themes`, `canvas-confetti`, `next-auth`, `@prisma/client`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-radio-group`, `prisma`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-progress`, `@radix-ui/react-toast`, `@radix-ui/react-toggle-group`, `@radix-ui/react-scroll-area`, `react`, `react-day-picker`, `@radix-ui/react-tabs`, `react-hook-form`, `@react-three/fiber`, `@reactuses/core`, `recharts`, `sharp`, `simple-icons`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `@tanstack/react-query`, `@radix-ui/react-tooltip`, `three`, `react-dom`, `uuid`, `vaul`, `z-ai-web-dev-sdk`, `zod`, `zustand`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `Params`, `apps`, `LIVE_APPS` to the rest of the system?**
  _269 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `alert-dialog.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05279034690799397 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.07536231884057971 - nodes in this community are weakly interconnected._