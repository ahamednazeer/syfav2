# Production Implementation Plan — SYFA (Kinetic Playground)

## 1. Architecture & Technology Stack
- **Framework:** Next.js 15 App Router + React 19 + TypeScript (strict mode).
- **Styling:** Layered CSS Custom Properties (`src/styles/tokens.css`, `src/styles/globals.css`, `src/styles/pages.css`) preserving 100% fidelity to the approved Kinetic Playground prototype without generic component-library homogenization.
- **Fonts:** `next/font/google` (`Bricolage_Grotesque`, `DM_Sans`, `JetBrains_Mono`) with `display: 'swap'` for zero CLS.
- **SEO & Metadata:** Per-route `Metadata`, Open Graph tags, `src/app/sitemap.ts`, `src/app/robots.ts`, and semantic JSON-LD (`EducationalOrganization` / `Course`).
- **Backend-Ready Boundary:** `POST /api/enquiry` Route Handler with strict server-side payload validation, returning structured local preview receipts (never sending external messages or faking live CRM submission).

## 2. Complete Route Structure (Distinct Compositions Per Page)
| Route | Composition & Purpose |
| :--- | :--- |
| `/` | Approved Kinetic Playground homepage: inline-pill hero, interactive physics canvas, featured collectible posters + storyboard modal, color-shifting course playground, mentorship story, training color-blocks, contextual enquiry, FAQ. |
| `/projects` | Multi-facet Project Discovery Studio (domain color-pills, degree stream filter, difficulty filter, live search, empty state) + staggered collectible posters + quick modal preview & full detail links. |
| `/projects/[slug]` | Full color-blocked sculptural hero, **interactive clickable System Architecture Explorer** (what you build + external viva examiner questions), major modules, stack, **4-stage University Review Roadmap**, pre-filled enquiry CTA, related builds. |
| `/courses` | Color-shifting Track Playground + **Interactive Side-by-Side Course Comparison Strip** (compare up to 3 courses) + full catalog of 8 practical technical tracks. |
| `/courses/[slug]` | Discipline-colored studio opener, **interactive Sprint-by-Sprint Build Roadmap**, capstone preview, prerequisites, honest format note (zero fake fees), pre-filled enrollment CTA. |
| `/internships` | Asymmetric editorial showcase for 4–8 week mentored software internships, real Git/PR sprint workflow, domain tracks, eligibility, honest outcomes. |
| `/industrial-training` | Semester-break multi-week engineering immersion layout with interactive weekly lab cadence visualizer. |
| `/in-plant-training` | Focused 5–15 day college IPT studio schedule explorer (`Day 1–2` → `Final Demo & Documentation`). |
| `/workshops` | Dual-track Student Weekend Clinics vs. College Department / Placement Cell Campus Bootcamps with interactive topic selector & campus proposal pre-fill. |
| `/about` | Studio manifesto, 4-pillar Line-by-Line Engineering Philosophy, target audience clarity, transparent provisional studio facts (zero fabricated claims). |
| `/contact` | Dedicated conversational Student Enquiry Studio supporting `?type=...&topic=...` URL pre-fill, validated against `/api/enquiry`, provisional contact desk. |

## 3. Multi-Agent Execution & Verification Milestones
1. **Milestone 1 — Foundation & Data:** Scaffold Next.js, tokens, unified pop-modernist artwork library, physics canvas, structured data (`projects.ts`, `courses.ts`, `programs.ts`).
2. **Milestone 2 — Shared UI & Core Commercial Pages:** 3-island Header, Graphic Footer, Storyboard Modal (with visual header!), Contextual Enquiry Form, Homepage, Projects Catalogue & Details, Courses Catalogue & Details.
3. **Milestone 3 — Training, About, Contact, API & SEO:** Internships, Industrial Training, In-Plant Training, Workshops, About, Contact, `/api/enquiry`, `sitemap.ts`, `robots.ts`.
4. **Milestone 4 — Visual Quality Gates & Independent Critic:** `tsc --noEmit` + `next build` → headless Edge screenshots across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) → Independent Visual Critic review → Refinement Pass → Final QA & Verification Report (`docs/QA_REPORT.md`).
