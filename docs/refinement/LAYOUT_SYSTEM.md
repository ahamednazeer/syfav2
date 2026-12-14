# SYFA — Layout, Typography, Motion & Component Systems

## 1. Layout System (`LAYOUT_SYSTEM.md`)
- **Container & Rhythm:** `1280px` max width, responsive horizontal gutters (`clamp(1.125rem, 3.2vw, 2.75rem)`), `8px` spacing scale.
- **Open Editorial Heroes:** `/projects`, `/courses`, `/about`, and `/contact` sit unboxed directly on `#FFFFFF` separated by a `1px solid rgba(17, 19, 24, 0.09)` bottom hairline rule (eliminating the repetitive rounded beige box).
- **Studio Obsidian Detail & Training Heroes:** `/projects/[slug]`, `/courses/[slug]`, `/internships`, `/industrial-training`, `/in-plant-training`, and `/workshops` use a deep `#111318` editorial canvas with a `4px` discipline-colored top accent hairline, `1.28fr / 0.82fr` desktop split, and tightened vertical rhythm so primary CTAs sit cleanly above the `900px` desktop fold.

## 2. Typography System (`TYPOGRAPHY_SYSTEM.md`)
- **Display:** `Bricolage Grotesque` (600–800, tracking `-0.025em` to `-0.035em`, fluid display scales).
- **Body:** `DM Sans` (400–600, `16.5px` base, `1.62` line-height, `65ch` max measure).
- **Technical Mono:** `JetBrains Mono` (strictly for unboxed `12px` uppercase section indices, stack tags, review stages, and schematic telemetry — zero decorative eyebrow pills).

## 3. Motion System (`MOTION_SYSTEM.md`)
Built strictly against `animate/SKILL.md` and `review-animations/SKILL.md` (Emil Kowalski philosophy) in `src/styles/motion.css`:
- **Exact Easing Curves:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- **Sub-300ms UI Budgets:** `--motion-micro: 140ms`, `--motion-hover: 200ms`, `--motion-component: 280ms`.
- **Restraint:** Removed unnecessary scroll-fade reveals on standard homepage headings; gated all hover-lifts inside `@media (hover: hover) and (pointer: fine)`; gentler `prefers-reduced-motion` preserving opacity/color feedback while dropping movement; zero `transition: all`.
- **Physics Playground (`PhysicsPlayground.tsx`):** Dedicated `.stage-topbar`, `.stage-canvas-wrap`, and `.stage-dock` prevent nodes from ever overlapping UI controls; 6 compact non-overlapping nodes on `<560px` mobile; `IntersectionObserver` + `document.visibilitychange` automatic off-screen pause.

## 4. Component Guidelines (`COMPONENT_GUIDELINES.md`)
- **Architectural Cards (`.poster-card`):** Pure `#FFFFFF` surface, `1px solid rgba(17, 19, 24, 0.09)` border, `18px` radius, `8px` discipline dot + monospace tag, daylight `#F7F6F2` schematic stage, aligned flex column body, and bottom-pinned `margin-top: auto` action row.
- **Quick-Preview Modal (`ProjectModal.tsx`):** Studio Obsidian header with `4px` discipline top accent, daylight schematic preview, 3 keyboard-navigable tabs, and a soft bottom scroll-fade above the sticky footer.
