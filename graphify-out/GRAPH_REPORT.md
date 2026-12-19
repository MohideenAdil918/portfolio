# Graph Report - portfolio  (2026-12-19)

## Corpus Check
- 136 files · ~48,227 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 869 nodes · 1277 edges · 156 communities (77 shown, 79 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c27f4f4c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- alert-dialog.tsx
- sidebar.tsx
- globe.tsx
- cn
- devDependencies
- compilerOptions
- use-toast.ts
- command.tsx
- dropdown-menu.tsx
- dependencies
- components.json
- pill-nav.tsx
- context-menu.tsx
- resend-cube.tsx
- app/page.tsx
- carousel.tsx
- frontend.tsx
- sheet.tsx
- form.tsx
- fit_scrub.py
- glass-icons.tsx
- bento.tsx
- designs-gallery.tsx
- chart.tsx
- livetouch.tsx
- select.tsx
- navigation-menu.tsx
- data.ts
- server.ts
- footer.tsx
- breadcrumb.tsx
- input-otp.tsx
- toggle-group.tsx
- dev.sh
- mini-services-start.sh
- popover.tsx
- download-assets.mjs
- utils.ts
- @radix-ui/react-select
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
- @hookform/resolvers
- input-otp
- lucide-react
- @mdxeditor/editor
- next
- next-auth
- next.config.ts
- next-intl
- next-themes
- canvas-confetti
- prisma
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
- @radix-ui/react-scroll-area
- alert.tsx
- @radix-ui/react-separator
- @radix-ui/react-slider
- @radix-ui/react-slot
- @radix-ui/react-switch
- @radix-ui/react-tabs
- @radix-ui/react-toast
- @radix-ui/react-toggle-group
- @radix-ui/react-tooltip
- react
- react-day-picker
- react-dom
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
- @tanstack/react-table
- three
- @types/three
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
- Behaviors Specification — parthh.in
- Bento Grid Specification
- Hero Specification
- PillNav & Layout Specification
- Venture Showcase (Projects) Specification
- Skills, About, Voices, LiveTouch & Footer Specifications
- AGENTS.md
- Page Topology — parthh.in

## God Nodes (most connected - your core abstractions)
1. `cn()` - 232 edges
2. `asset()` - 18 edges
3. `compilerOptions` - 17 edges
4. `scripts` - 9 edges
5. `buttonVariants` - 9 edges
6. `Button()` - 8 edges
7. `profile` - 7 edges
8. `tailwind` - 6 edges
9. `aliases` - 6 edges
10. `include` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Robots Crawler Policy` --conceptually_related_to--> `metadata`  [INFERRED]
  public/robots.txt → src/app/layout.tsx
- `MarqueeRow()` --calls--> `asset()`  [EXTRACTED]
  src/components/portfolio/ribbon.tsx → src/lib/asset.ts
- `AccordionItem()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionTrigger()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (156 total, 79 thin omitted)

### Community 0 - "alert-dialog.tsx"
Cohesion: 0.10
Nodes (18): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle() (+10 more)

### Community 1 - "sidebar.tsx"
Cohesion: 0.07
Nodes (34): Separator(), Sidebar(), SidebarContent(), SidebarContext, SidebarContextProps, SidebarFooter(), SidebarGroup(), SidebarGroupAction() (+26 more)

### Community 2 - "globe.tsx"
Cohesion: 0.20
Nodes (10): CobeGlobe, FlagIndia(), FlagUAE(), CobeGlobe(), LABELS, LOCATION_COORDS, projectMarker(), toPhi() (+2 more)

### Community 3 - "cn"
Cohesion: 0.07
Nodes (35): Avatar(), AvatarFallback(), AvatarImage(), DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay() (+27 more)

### Community 4 - "devDependencies"
Cohesion: 0.06
Nodes (31): bun-types, eslint, eslint-config-next, devDependencies, bun-types, eslint, eslint-config-next, tailwindcss (+23 more)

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
Nodes (19): embla-carousel-react, dependencies, embla-carousel-react, @radix-ui/react-accordion, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-toggle, react-markdown (+11 more)

### Community 10 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 11 - "pill-nav.tsx"
Cohesion: 0.24
Nodes (11): NavGuestbookIcon(), NavHeaderDivider(), NavLabsIcon(), NavLinksIcon(), NavThemeIcon(), NavUsesIcon(), MORE_ICONS, NAV_ICONS (+3 more)

### Community 12 - "context-menu.tsx"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 13 - "resend-cube.tsx"
Cohesion: 0.33
Nodes (3): ResendCube, CubeMesh(), roundedTileGeometry()

### Community 14 - "app/page.tsx"
Cohesion: 0.16
Nodes (7): Bento(), CommandMenu(), EXPO_OUT, Hero(), MarqueeRow(), RibbonMarquee(), qualities

### Community 15 - "carousel.tsx"
Cohesion: 0.19
Nodes (13): Carousel(), CarouselApi, CarouselContent(), CarouselContext, CarouselContextProps, CarouselItem(), CarouselNext(), CarouselOptions (+5 more)

### Community 16 - "frontend.tsx"
Cohesion: 0.15
Nodes (13): Message, User, Button(), Card(), CardAction(), CardContent(), CardDescription(), CardFooter() (+5 more)

### Community 17 - "sheet.tsx"
Cohesion: 0.18
Nodes (7): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTitle()

### Community 18 - "form.tsx"
Cohesion: 0.20
Nodes (11): FormControl(), FormDescription(), FormFieldContext, FormFieldContextValue, FormItem(), FormItemContext, FormItemContextValue, FormLabel() (+3 more)

### Community 19 - "fit_scrub.py"
Cohesion: 0.21
Nodes (7): E(), fit_in(), fit_out(), Lin(), P3(), IN: f(t) rises 0->1. Grid-search D per model, return best., OUT: f(t) falls 1->0. Model: f = 1 - Pn(1 - E(t/D)) style. timeline time goes S…

### Community 20 - "glass-icons.tsx"
Cohesion: 0.60
Nodes (4): GlassCode(), GlassIconProps, GlassPin(), GlassSvg()

### Community 21 - "bento.tsx"
Cohesion: 0.20
Nodes (8): Robots Crawler Policy, metadata, RootLayout(), ClockCell(), FounderCell(), IdentityCell(), asset(), profile

### Community 22 - "designs-gallery.tsx"
Cohesion: 0.08
Nodes (17): metadata, DesignCard(), DesignsGallery(), SectionHeading(), PhoneMock(), cardSpring, Projects(), screenAccent (+9 more)

### Community 23 - "chart.tsx"
Cohesion: 0.25
Nodes (9): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), THEMES (+1 more)

### Community 24 - "livetouch.tsx"
Cohesion: 0.22
Nodes (4): guestAvatars, LiveTouch(), track, curtainsIntro

### Community 25 - "select.tsx"
Cohesion: 0.18
Nodes (7): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger()

### Community 26 - "navigation-menu.tsx"
Cohesion: 0.22
Nodes (9): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+1 more)

### Community 27 - "data.ts"
Cohesion: 0.16
Nodes (11): About(), Skills(), ASSET_BASE, aboutCarousel, aboutIntro, nav, navMore, philosophyItems (+3 more)

### Community 28 - "server.ts"
Cohesion: 0.28
Nodes (8): createSystemMessage(), createUserMessage(), generateMessageId(), httpServer, io, Message, User, users

### Community 29 - "footer.tsx"
Cohesion: 0.25
Nodes (4): Footer(), GooeyBlob, footerColumns, footerIntro

### Community 30 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (6): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator()

### Community 31 - "input-otp.tsx"
Cohesion: 0.40
Nodes (3): InputOTP(), InputOTPGroup(), InputOTPSlot()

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
Nodes (13): AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants, Checkbox(), HoverCardContent(), Progress() (+5 more)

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

## Knowledge Gaps
- **216 isolated node(s):** `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script`, `$schema`, `style` (+211 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **79 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `alert-dialog.tsx`, `sidebar.tsx`, `use-toast.ts`, `command.tsx`, `dropdown-menu.tsx`, `context-menu.tsx`, `carousel.tsx`, `frontend.tsx`, `sheet.tsx`, `form.tsx`, `chart.tsx`, `select.tsx`, `navigation-menu.tsx`, `breadcrumb.tsx`, `input-otp.tsx`, `toggle-group.tsx`, `popover.tsx`, `utils.ts`, `alert.tsx`?**
  _High betweenness centrality (0.246) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `devDependencies`, `@radix-ui/react-select`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `date-fns`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `gsap`, `@hookform/resolvers`, `input-otp`, `lucide-react`, `@mdxeditor/editor`, `next`, `next-auth`, `next-intl`, `next-themes`, `canvas-confetti`, `prisma`, `@prisma/client`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `react`, `react-day-picker`, `react-dom`, `react-hook-form`, `@react-three/fiber`, `@reactuses/core`, `recharts`, `sharp`, `simple-icons`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `@tanstack/react-query`, `@tanstack/react-table`, `three`, `@types/three`, `uuid`, `vaul`, `z-ai-web-dev-sdk`, `zod`, `zustand`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `CommandDialog()` connect `command.tsx` to `cn`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script` to the rest of the system?**
  _216 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `alert-dialog.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06882591093117409 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06775510204081632 - nodes in this community are weakly interconnected._