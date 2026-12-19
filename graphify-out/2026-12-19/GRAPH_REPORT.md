# Graph Report - portfolio  (2026-12-19)

## Corpus Check
- Corpus is ~48,913 words - fits in a single context window. You may not need a graph.

## Summary
- 839 nodes · 1225 edges · 148 communities (70 shown, 78 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Dialog UI Primitives
- Sidebar & Form Inputs
- Bento Grid Section
- Avatar & Breadcrumb UI
- Dev Dependencies
- TypeScript Config
- Toast Notifications
- Command Menu
- Badge Checkbox HoverCard
- Runtime Dependencies
- shadcn Config
- Menubar UI
- Context Menu UI
- Dropdown Menu UI
- Page Layout & Sections
- Venture Showcase (Projects)
- Socket Demo & Card
- Pill Nav & Icons
- Form Helpers
- Scroll Scrub Fitting
- Voices Testimonials
- Hero & Root Layout
- About, Skills & Data
- Chart UI
- Drawer UI
- Select UI
- Sheet UI
- Navigation Menu UI
- Socket Server
- Footer & Gooey Blob
- LiveTouch Guestbook
- Phone & Screen Mocks
- Toggle UI
- Dev Script
- Mini-services Start
- Page Topology & Behaviors
- Asset Downloader
- Accordion UI
- Alert UI
- Popover UI
- Python Runtime Build
- ESLint Config
- DB Runtime Build Test
- Site Verify Script
- Prisma Client
- Build Script
- Mini-services Build
- Mini-services Install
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
- @radix-ui/react-select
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

## God Nodes (most connected - your core abstractions)
1. `cn()` - 232 edges
2. `compilerOptions` - 17 edges
3. `scripts` - 9 edges
4. `buttonVariants` - 9 edges
5. `Button()` - 8 edges
6. `profile` - 7 edges
7. `tailwind` - 6 edges
8. `aliases` - 6 edges
9. `include` - 6 edges
10. `dev.sh script` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Robots Crawler Policy` --conceptually_related_to--> `metadata`  [INFERRED]
  public/robots.txt → src/app/layout.tsx
- `Page Topology Specification` --references--> `Home()`  [INFERRED]
  docs/research/PAGE_TOPOLOGY.md → src/app/page.tsx
- `PillNav & Layout Specification` --references--> `RootLayout()`  [EXTRACTED]
  docs/research/components/pill-nav.spec.md → src/app/layout.tsx
- `Remaining Sections Specification` --references--> `About()`  [EXTRACTED]
  docs/research/components/remaining-sections.spec.md → src/components/portfolio/about.tsx
- `Bento Grid Specification` --references--> `Bento()`  [EXTRACTED]
  docs/research/components/bento.spec.md → src/components/portfolio/bento.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Portfolio Research & Component Spec Suite** — docs_research_behaviors_behaviors_spec, docs_research_page_topology_page_topology, docs_research_components_bento_spec_bento_spec, docs_research_components_hero_spec_hero_spec, docs_research_components_pill_nav_spec_pill_nav_spec, docs_research_components_projects_spec_projects_spec, docs_research_components_remaining_sections_spec_remaining_spec [EXTRACTED 1.00]

## Communities (148 total, 78 thin omitted)

### Community 0 - "Dialog UI Primitives"
Cohesion: 0.07
Nodes (32): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle() (+24 more)

### Community 1 - "Sidebar & Form Inputs"
Cohesion: 0.07
Nodes (35): Input(), Separator(), Sidebar(), SidebarContent(), SidebarContext, SidebarContextProps, SidebarFooter(), SidebarGroup() (+27 more)

### Community 2 - "Bento Grid Section"
Cohesion: 0.08
Nodes (20): Bento Grid Specification, Bento(), CobeGlobe, ResendCube, FlagIndia(), FlagUAE(), GlassCode(), GlassIconProps (+12 more)

### Community 3 - "Avatar & Breadcrumb UI"
Cohesion: 0.10
Nodes (27): Avatar(), AvatarFallback(), AvatarImage(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage() (+19 more)

### Community 4 - "Dev Dependencies"
Cohesion: 0.06
Nodes (31): bun-types, eslint, eslint-config-next, devDependencies, bun-types, eslint, eslint-config-next, tailwindcss (+23 more)

### Community 5 - "TypeScript Config"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts (+20 more)

### Community 6 - "Toast Notifications"
Cohesion: 0.12
Nodes (24): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+16 more)

### Community 7 - "Command Menu"
Cohesion: 0.14
Nodes (16): Command(), CommandDialog(), CommandEmpty(), CommandGroup(), CommandInput(), CommandItem(), CommandList(), CommandSeparator() (+8 more)

### Community 8 - "Badge Checkbox HoverCard"
Cohesion: 0.10
Nodes (10): Badge(), badgeVariants, Checkbox(), HoverCardContent(), Progress(), ResizableHandle(), ResizablePanelGroup(), Slider() (+2 more)

### Community 9 - "Runtime Dependencies"
Cohesion: 0.11
Nodes (19): embla-carousel-react, dependencies, embla-carousel-react, @radix-ui/react-accordion, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-toggle, react-markdown (+11 more)

### Community 10 - "shadcn Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 11 - "Menubar UI"
Cohesion: 0.12
Nodes (11): Menubar(), MenubarCheckboxItem(), MenubarContent(), MenubarItem(), MenubarLabel(), MenubarRadioItem(), MenubarSeparator(), MenubarShortcut() (+3 more)

### Community 12 - "Context Menu UI"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 13 - "Dropdown Menu UI"
Cohesion: 0.12
Nodes (9): DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent() (+1 more)

### Community 14 - "Page Layout & Sections"
Cohesion: 0.19
Nodes (12): PillNav & Layout Specification, Remaining Sections Specification, RootLayout(), About(), CommandMenu(), Footer(), LiveTouch(), PillNav() (+4 more)

### Community 15 - "Venture Showcase (Projects)"
Cohesion: 0.13
Nodes (5): Venture Showcase Specification, cardSpring, Projects(), showcase, ShowcaseProject

### Community 16 - "Socket Demo & Card"
Cohesion: 0.18
Nodes (11): Message, User, Card(), CardAction(), CardContent(), CardDescription(), CardFooter(), CardHeader() (+3 more)

### Community 17 - "Pill Nav & Icons"
Cohesion: 0.23
Nodes (11): NavGuestbookIcon(), NavHeaderDivider(), NavLabsIcon(), NavLinksIcon(), NavThemeIcon(), NavUsesIcon(), MORE_ICONS, NAV_ICONS (+3 more)

### Community 18 - "Form Helpers"
Cohesion: 0.20
Nodes (11): FormControl(), FormDescription(), FormFieldContext, FormFieldContextValue, FormItem(), FormItemContext, FormItemContextValue, FormLabel() (+3 more)

### Community 19 - "Scroll Scrub Fitting"
Cohesion: 0.21
Nodes (7): E(), fit_in(), fit_out(), Lin(), P3(), IN: f(t) rises 0->1. Grid-search D per model, return best., OUT: f(t) falls 1->0. Model: f = 1 - Pn(1 - E(t/D)) style. timeline time goes S…

### Community 20 - "Voices Testimonials"
Cohesion: 0.17
Nodes (4): avatarHues, Voice, voices, voicesIntro

### Community 21 - "Hero & Root Layout"
Cohesion: 0.18
Nodes (6): Hero Specification, Robots Crawler Policy, metadata, EXPO_OUT, Hero(), profile

### Community 22 - "About, Skills & Data"
Cohesion: 0.27
Nodes (6): aboutCarousel, aboutIntro, nav, skillset, skillsIntro, socials

### Community 23 - "Chart UI"
Cohesion: 0.25
Nodes (9): ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartTooltipContent(), getPayloadConfigFromPayload(), THEMES (+1 more)

### Community 24 - "Drawer UI"
Cohesion: 0.18
Nodes (6): DrawerContent(), DrawerDescription(), DrawerFooter(), DrawerHeader(), DrawerOverlay(), DrawerTitle()

### Community 25 - "Select UI"
Cohesion: 0.18
Nodes (7): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger()

### Community 26 - "Sheet UI"
Cohesion: 0.18
Nodes (7): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTitle()

### Community 27 - "Navigation Menu UI"
Cohesion: 0.22
Nodes (9): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+1 more)

### Community 28 - "Socket Server"
Cohesion: 0.28
Nodes (8): createSystemMessage(), createUserMessage(), generateMessageId(), httpServer, io, Message, User, users

### Community 29 - "Footer & Gooey Blob"
Cohesion: 0.29
Nodes (3): GooeyBlob, footerColumns, footerIntro

### Community 30 - "LiveTouch Guestbook"
Cohesion: 0.25
Nodes (3): guestAvatars, track, curtainsIntro

### Community 31 - "Phone & Screen Mocks"
Cohesion: 0.38
Nodes (3): screenAccent, ScreenMock(), ScreenType

### Community 32 - "Toggle UI"
Cohesion: 0.43
Nodes (5): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants

### Community 33 - "Dev Script"
Cohesion: 0.57
Nodes (5): log_step_end(), log_step_start(), dev.sh script, start_mini_services(), wait_for_service()

### Community 34 - "Mini-services Start"
Cohesion: 0.33
Nodes (3): main(), mini-services-start.sh script, start.sh script

### Community 35 - "Page Topology & Behaviors"
Cohesion: 0.40
Nodes (5): Behaviors Specification (parthh.in), Circular View Transition Theme Toggle, Edge Guardrails Pattern, Page Topology Specification, Home()

### Community 37 - "Asset Downloader"
Cohesion: 0.50
Nodes (4): ASSETS, downloadOne(), main(), PUBLIC_DIR

### Community 38 - "Accordion UI"
Cohesion: 0.40
Nodes (3): AccordionContent(), AccordionItem(), AccordionTrigger()

### Community 39 - "Alert UI"
Cohesion: 0.50
Nodes (4): Alert(), AlertDescription(), AlertTitle(), alertVariants

### Community 41 - "Python Runtime Build"
Cohesion: 0.80
Nodes (4): has_python_sources(), install_pyproject(), install_requirements(), python-runtime-build.sh script

### Community 42 - "ESLint Config"
Cohesion: 0.50
Nodes (3): __dirname, eslintConfig, __filename

### Community 44 - "DB Runtime Build Test"
Cohesion: 0.50
Nodes (3): DB_PUSH_CALLS, PATH, database-runtime-build.sh script

## Knowledge Gaps
- **201 isolated node(s):** `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script`, `$schema`, `style` (+196 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **78 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Avatar & Breadcrumb UI` to `Dialog UI Primitives`, `Sidebar & Form Inputs`, `Toast Notifications`, `Command Menu`, `Badge Checkbox HoverCard`, `Menubar UI`, `Context Menu UI`, `Dropdown Menu UI`, `Socket Demo & Card`, `Form Helpers`, `Chart UI`, `Drawer UI`, `Select UI`, `Sheet UI`, `Navigation Menu UI`, `Toggle UI`, `Accordion UI`, `Alert UI`, `Popover UI`?**
  _High betweenness centrality (0.261) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Dependencies` to `Dev Dependencies`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `date-fns`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `framer-motion`, `gsap`, `@hookform/resolvers`, `input-otp`, `lucide-react`, `@mdxeditor/editor`, `next`, `next-auth`, `next-intl`, `next-themes`, `canvas-confetti`, `prisma`, `@prisma/client`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `react`, `react-day-picker`, `react-dom`, `react-hook-form`, `@react-three/fiber`, `@reactuses/core`, `recharts`, `sharp`, `simple-icons`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `@tanstack/react-query`, `@tanstack/react-table`, `three`, `@types/three`, `uuid`, `vaul`, `z-ai-web-dev-sdk`, `zod`, `zustand`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `CommandDialog()` connect `Command Menu` to `Avatar & Breadcrumb UI`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **What connects `build.sh script`, `NEXT_TELEMETRY_DISABLED`, `database-runtime-build.sh script` to the rest of the system?**
  _201 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dialog UI Primitives` be split into smaller, more focused modules?**
  _Cohesion score 0.06829268292682927 - nodes in this community are weakly interconnected._
- **Should `Sidebar & Form Inputs` be split into smaller, more focused modules?**
  _Cohesion score 0.06585365853658537 - nodes in this community are weakly interconnected._
- **Should `Bento Grid Section` be split into smaller, more focused modules?**
  _Cohesion score 0.07657657657657657 - nodes in this community are weakly interconnected._