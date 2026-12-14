# SYFA — Mature Creative Direction, Art, Layout, Typography & Motion Specifications

## 1. Creative Direction (`CREATIVE_DIRECTION.md` Summary)
- **Positioning:** Contemporary hands-on software engineering education studio for CS & IT students—**Dropbox's expressive personality, Linear's layout discipline, Stripe's technical storytelling, and Framer's motion precision**, expressed through SYFA's own **Kinetic Playground** brand.
- **Colour Discipline (90 / 8 / 2):**
  - **Neutrals (~88%):** Pure Daylight Canvas `#FFFFFF`, Warm Studio Alabaster `#F7F6F2`, Elevated Hairline Border `rgba(17, 19, 24, 0.09)`, Deep Studio Charcoal `#111318`, Secondary Slate `#4B505B`, Muted Spec `#686E7B`.
  - **Surgical Accents (~12%):** Studio Cobalt `#2451FF` (primary interactive voltage), Studio Mint `#00B274`, Warm Marigold `#E59D00`, Signal Coral `#DC3545`, Studio Iris `#6842FF`.
  - **No Saturated Card Walls:** Project and course cards sit on clean `#FFFFFF` surfaces with `1px` hairline borders and a disciplined discipline accent dot + architectural illustration. Deep Studio Obsidian (`#111318`) and the interactive Course Playground serve as deliberate focal contrast anchors.

## 2. Art Direction System (`ART_DIRECTION_SYSTEM.md` Summary)
- **Medium:** Unified architectural technical vector schematics (`ProjectArtwork.tsx` `640×380`, `CourseArtwork.tsx` `360×260`, `PageHeroArtwork.tsx` `480×300`).
- **Visual Grammar:** Calm `#F7F6F2` studio canvas with `1px` architectural grid rails (`rgba(17,19,24,0.05)`), elevated `#FFFFFF` layered component planes with crisp `1px` borders and soft offset shadow (`rgba(17,19,24,0.06)`), precise `1.5px–2px` vector connectors, restrained 2-tone palette per artwork (Deep Charcoal `#111318` + 1 primary discipline hue + soft tint), and crisp monospace technical annotations (`MQTT`, `Grad-CAM`, `ACID`, `CI/CD`, `RAG`, `SHA-256`) strictly where meaningful.
- **Strict Ban:** Zero thick black cartoon frames filled with generic colored pills. Every project illustration visualizes its genuine engineering architecture.

## 3. Layout, Typography & Motion Systems
- **Layout:** `1280px` max container, open borderless editorial heroes on `#FFFFFF` with `1px` bottom hairline dividers, `16px–20px` card radii, single elevation declaration (`1px` hairline border by default; soft shadow on hover/modals), `8px` spacing scale.
- **Typography:** `Bricolage Grotesque` (600–800, tracking `-0.025em` to `-0.035em`, balanced display scale) + `DM Sans` (400–600, `16.5px` body, `1.62` line-height, `65ch` measure) + `JetBrains Mono` (strictly for technical labels, stack tags, review stages, and diagram telemetry). Zero decorative eyebrow pills above headings.
- **Motion (`animate` & `review-animations` compliant):**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
  - `--motion-micro: 140ms`, `--motion-hover: 200ms`, `--motion-component: 280ms`
  - Zero scroll-fade reveals on headings; strict `@media (hover: hover) and (pointer: fine)` gating; gentler `prefers-reduced-motion`; Physics Playground controls cleanly separated below the canvas with `IntersectionObserver` + `visibilitychange` off-screen pause.
