# SYFA Design System — Kinetic Playground (Approved)

## 1. Visual Identity & Personality
- **Brand Archetype:** Tactile Pop-Modernist Creative Technology Collective — youthful, joyful, museum-store modern, technically credible without looking like an enterprise dashboard or developer console.
- **Core Surface Contrast:** Crisp Gallery Chalk (`#FFFFFF`) and Soft Alabaster (`#F6F5F0`) anchored by Rich Jet (`#111111`) ink and curated saturated discipline color-blocks.

## 2. Three-Layer Token Architecture (`src/styles/tokens.css`)

### Primitive Palette (WCAG AA/AAA Verified)
| Token | Hex | Paired Ink | Contrast | Primary Role |
| :--- | :--- | :--- | :--- | :--- |
| `--p-chalk` | `#FFFFFF` | `#111111` | 18.8:1 | Main gallery canvas |
| `--p-alabaster` | `#F6F5F0` | `#111111` | 17.3:1 | Warm tactile stage & enquiry surfaces |
| `--p-jet` | `#111111` | `#FFFFFF` | 18.8:1 | Primary typography, brand island, dark poster/footer |
| `--p-ultramarine` | `#2451FF` | `#FFFFFF` | 5.68:1 | Primary CTA pill, Full-Stack / Cloud track |
| `--p-mint` | `#00C882` | `#111111` | 8.62:1 | AI & ML track, IPT block |
| `--p-marigold` | `#FFBA08` | `#111111` | 11.04:1 | Python / IoT track, Internship block, secondary CTA |
| `--p-coral` | `#FF4D5E` | `#111111` | 5.82:1 | Cybersecurity & Mobile track (jet ink ONLY on `#FF4D5E`) |
| `--p-coral-deep` | `#D92638` | `#FFFFFF` | 4.91:1 | White-text coral accents & error states |
| `--p-iris` | `#7C4DFF` | `#FFFFFF` | 4.81:1 | Applied AI / Web Systems track |

## 3. Typography System (`next/font/google`)
- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600, 700, 800; tight `-0.04em` tracking; monumental fluid scales `clamp(2.85rem, 7.2vw, 6.2rem)`).
- **Body (`--font-body`):** `DM Sans` (weights 400, 500, 700; 17px base; 1.62 line-height; max measure `65ch`).
- **Technical Mono (`--font-mono`):** `JetBrains Mono` (used strictly inside progressive-disclosure architecture & sprint modules, never as decorative chrome).

## 4. Signature Components & Interaction Patterns
1. **3-Island Floating Header:** Left jet brand badge pill, center alabaster navigation pill (`Projects`, `Courses`, `Training`, `About`), right ultramarine `"Talk to a Mentor"` CTA pill; collapses to a 2-pill mobile header (`SYFA` + `Menu`) with full-screen focus-trapped drawer.
2. **Off-Screen Skip Link (Fixed from Review):** Visually hidden (`clip-path: inset(50%)` / off-canvas) until `:focus-visible`, ensuring zero mid-scroll bleed.
3. **Interactive Physics Canvas (`PhysicsPlayground`):** Pointer-reactive & click-ripple floating software module nodes (`Studio Mix`, `AI Mode`, `Web Mode`, `Cyber Mode`, `Shuffle Physics`); crisp static composition under `prefers-reduced-motion`; concise `Live Studio Mix` pill on `390px` mobile.
4. **Collectible Color-Blocked Project Posters & Storyboard Modal:** Unified vibrant pop-modernist art direction across all projects; clicking any poster opens a visual storyboard modal with a bespoke visual header in `Visual Overview`, followed by `Under the Hood` and `College Review Ready` tabs, plus deep link to `/projects/[slug]`.
5. **Color-Shifting Course Playground:** Selecting any technical track smoothly shifts the entire showcase container palette harmoniously while maintaining strict WCAG AA contrast.

## 5. Accessibility & Motion Standards
- Minimum `44×44px` hit targets on all buttons, pills, tabs, and inputs.
- Visible `:focus-visible` outlines (`3px solid` high-contrast ring).
- Zero `transition: all`; compositor-safe `transform`/`opacity` animations only; full `@media (prefers-reduced-motion: reduce)` support.
