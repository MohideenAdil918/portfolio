# Graph Report - portfolio  (2026-12-19)

## Corpus Check
- 132 files · ~48,011 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 862 nodes · 1260 edges · 158 communities (79 shown, 79 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `39863588`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- carousel.tsx
- sidebar.tsx
- bento.tsx
- cn
- devDependencies
- compilerOptions
- use-toast.ts
- command.tsx
- badge.tsx
- dependencies
- components.json
- menubar.tsx
- context-menu.tsx
- dropdown-menu.tsx
- page.tsx
- projects.tsx
- frontend.tsx
- pill-nav.tsx
- form.tsx
- fit_scrub.py
- breadcrumb.tsx
- asset
- data.ts
- chart.tsx
- drawer.tsx
- select.tsx
- sheet.tsx
- resend-cube.tsx
- server.ts
- footer.tsx
- utils.ts
- phone-mock.tsx
- toggle-group.tsx
- dev.sh
- mini-services-start.sh
- glass-icons.tsx
- download-assets.mjs
- accordion.tsx
- alert.tsx
- input-otp.tsx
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
- tabs.tsx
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
- @radix-ui/react-progress

## God Nodes (most connected - your core abstractions)
1. `cn()` - 232 edges
2. `asset()` - 17 edges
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
  src/components/portfolio/ribbon.tsx → src/lib/utils.ts
- `AccordionItem()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionTrigger()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts
- `AccordionContent()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/accordion.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (158 total, 79 thin omitted)

### Community 0 - "carousel.tsx"
Cohesion: 0.07
Nodes (32): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle() (+24 more)

### Community 1 - "sidebar.tsx"
Cohesion: 0.07
Nodes (35): Input(), Separator(), Sidebar(), SidebarContent(), SidebarContext, SidebarContextProps, SidebarFooter(), SidebarGroup() (+27 more)

### Community 2 - "bento.tsx"
Cohesion: 0.15
Nodes (11): CobeGlobe, FlagIndia(), FlagUAE(), CobeGlobe(), LABELS, LOCATION_COORDS, projectMarker(), toPhi() (+3 more)

### Community 3 - "cn"
Cohesion: 0.08
Nodes (30): Avatar(), AvatarFallback(), AvatarImage(), Checkbox(), NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem() (+22 more)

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

### Community 9 - "dependencies"
Cohesion: 0.11
Nodes (19): embla-carousel-react, dependencies, embla-carousel-react, @radix-ui/react-accordion, @radix-ui/react-popover, @radix-ui/react-select, @radix-ui/react-toggle, react-markdown (+11 more)

### Community 10 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 11 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar(), MenubarCheckboxItem(), MenubarContent(), MenubarItem(), MenubarLabel(), MenubarRadioItem(), MenubarSeparator(), MenubarShortcut() (+3 more)

### Community 12 - "context-menu.tsx"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 13 - "dropdown-menu.tsx"
Cohesion: 0.12
Nodes (9): DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent() (+1 more)

### Community 14 - "page.tsx"
Cohesion: 0.14
Nodes (9): Bento(), CommandMenu(), DesignsGallery(), EXPO_OUT, Hero(), Projects(), MarqueeRow(), RibbonMarquee() (+1 more)

### Community 15 - "projects.tsx"
Cohesion: 0.17
Nodes (3): cardSpring, showcase, ShowcaseProject

### Community 16 - "frontend.tsx"
Cohesion: 0.18
Nodes (11): Message, User, Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader() (+3 more)

### Community 17 - "pill-nav.tsx"
Cohesion: 0.20
Nodes (13): NavGuestbookIcon(), NavHeaderDivider(), NavLabsIcon(), NavLinksIcon(), NavThemeIcon(), NavUsesIcon(), MORE_ICONS, NAV_ICONS (+5 more)

### Community 18 - "form.tsx"
Cohesion: 0.20
Nodes (11): FormControl(), FormDescription(), FormFieldContext, FormFieldContextValue, FormItem(), FormItemContext, FormItemContextValue, FormLabel() (+3 more)

### Community 19 - "fit_scrub.py"
Cohesion: 0.21
Nodes (7): E(), fit_in(), fit_out(), Lin(), P3(), IN: f(t) rises 0->1. Grid-search D per model, return best., OUT: f(t) falls 1->0. Model: f = 1 - Pn(1 - E(t/D)) style. timeline time goes S…

### Community 20 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (6): BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator()

### Community 21 - "asset"
Cohesion: 0.18
Nodes (11): Robots Crawler Policy, metadata, RootLayout(), ClockCell(), FounderCell(), IdentityCell(), Skills(), profile (+3 more)

### Community 22 - "data.ts"
Cohesion: 0.15
Nodes (8): About(), aboutCarousel, aboutIntro, Design, DESIGN_IMG_BASE, designs, designsIntro, socials

### Community 23 - "chart.tsx"
Cohesion: 0.25
Nodes (9): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), THEMES (+1 more)

### Community 24 - "drawer.tsx"
Cohesion: 0.18
Nodes (6): DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay(), DrawerTitle()

### Community 25 - "select.tsx"
Cohesion: 0.18
Nodes (7): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger()

### Community 26 - "sheet.tsx"
Cohesion: 0.18
Nodes (7): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTitle()

### Community 27 - "resend-cube.tsx"
Cohesion: 0.33
Nodes (3): ResendCube, CubeMesh(), roundedTileGeometry()

### Community 28 - "server.ts"
Cohesion: 0.28
Nodes (8): createSystemMessage(), createUserMessage(), generateMessageId(), httpServer, io, Message, User, users

### Community 29 - "footer.tsx"
Cohesion: 0.25
Nodes (4): Footer(), GooeyBlob, footerColumns, footerIntro

### Community 30 - "utils.ts"
Cohesion: 0.10
Nodes (7): guestAvatars, LiveTouch(), track, HoverCardContent(), PopoverContent(), curtainsIntro, ASSET_BASE

### Community 31 - "phone-mock.tsx"
Cohesion: 0.38
Nodes (4): PhoneMock(), screenAccent, ScreenMock(), ScreenType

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

### Community 38 - "accordion.tsx"
Cohesion: 0.40
Nodes (3): AccordionContent(), AccordionItem(), AccordionTrigger()

### Community 39 - "alert.tsx"
Cohesion: 0.50
Nodes (4): Alert(), AlertDescription(), AlertTitle(), alertVariants

### Community 40 - "input-otp.tsx"
Cohesion: 0.40
Nodes (3): InputOTP(), InputOTPGroup(), InputOTPSlot()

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

### Community 87 - "tabs.tsx"
Cohesion: 0.40
Nodes (4): Tabs(), TabsContent(), TabsList(), TabsTrigger()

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
- **215 isolated node(s):** `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script`, `$schema`, `style` (+210 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **79 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `carousel.tsx`, `sidebar.tsx`, `use-toast.ts`, `command.tsx`, `badge.tsx`, `menubar.tsx`, `context-menu.tsx`, `dropdown-menu.tsx`, `frontend.tsx`, `form.tsx`, `breadcrumb.tsx`, `chart.tsx`, `drawer.tsx`, `select.tsx`, `sheet.tsx`, `utils.ts`, `toggle-group.tsx`, `accordion.tsx`, `alert.tsx`, `input-otp.tsx`, `tabs.tsx`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `devDependencies`, `@radix-ui/react-progress`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `date-fns`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `gsap`, `@hookform/resolvers`, `input-otp`, `lucide-react`, `@mdxeditor/editor`, `next`, `next-auth`, `next-intl`, `next-themes`, `canvas-confetti`, `prisma`, `@prisma/client`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `react`, `react-day-picker`, `react-dom`, `react-hook-form`, `@react-three/fiber`, `@reactuses/core`, `recharts`, `sharp`, `simple-icons`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `@tanstack/react-query`, `@tanstack/react-table`, `three`, `@types/three`, `uuid`, `vaul`, `z-ai-web-dev-sdk`, `zod`, `zustand`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script` to the rest of the system?**
  _215 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `carousel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06829268292682927 - nodes in this community are weakly interconnected._
- **Should `sidebar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06585365853658537 - nodes in this community are weakly interconnected._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08414634146341464 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._