# AI Resume Analyzer — Implementation Plan

## Product scope

Build a responsive, premium career-tech SaaS prototype that works end-to-end without authentication or a paid backend. The primary path is PDF/DOCX upload → text extraction → editable review → target job input → transparent rule-based assessment → recommendations → history. The app also includes a resume builder, job matcher, career insights, and settings views backed by LocalStorage.

The analysis engine is deliberately deterministic and labeled **Rule-based demo analysis** when no server AI provider is configured. A server-only AI integration seam (`/api/analyze`) is included so a provider can be added later without exposing credentials in browser code. No score, skill, achievement, metric, or hiring claim is fabricated.

## Implementation approach

- React + TypeScript + Vite with a component-based structure.
- Tailwind CSS for utility styling, with a small global CSS layer for the dark visual system, charts, progress rings, and document preview.
- Lucide React for icons, Framer Motion for subtle entrance/transition motion, and Recharts for the score trend chart.
- `pdfjs-dist` extracts PDF text in the browser; `mammoth` extracts DOCX text in the browser. Unsupported, empty, and unreadable files are rejected with clear messages.
- LocalStorage stores preferences, analyses, resume drafts, and builder state. Export/clear actions are available in Settings.
- A small Express server endpoint reads provider credentials only from server environment variables. If unavailable, the client uses the clearly labeled local rule-based engine.

## Project structure

- `src/App.tsx`: application shell, navigation, route-like view state, and shared app data.
- `src/types.ts`: analysis, resume, job, and preference contracts.
- `src/lib/storage.ts`: LocalStorage persistence and import/export helpers.
- `src/lib/extractors.ts`: PDF/DOCX extraction and file validation.
- `src/lib/analyzer.ts`: deterministic transparent scoring, keyword matching, skill gaps, recommendations, and section rewrites.
- `src/components/`: reusable sidebar, buttons, cards, upload zone, score rings, charts, badges, and empty states.
- `src/views/`: dashboard, analyze, results, matcher, builder, history, insights, and settings.
- `server/index.ts`: secure optional AI endpoint and static production server.
- `public/manus-routes.json`: route manifest for the implemented top-level views.

## Design direction

### Candidate styles

- **Editorial command center** (0.06): a quiet dark workspace with a left navigation rail and report-like information hierarchy.
- **Glass dashboard** (0.05): layered translucent panels with luminous gradients and more visual spectacle.
- **Whiteboard studio** (0.08): light canvas, paper-like resume surfaces, and a brighter productivity feel.

Chosen: **Editorial command center**.

### Design Movement

Quiet luxury SaaS: dense enough for serious work, calm enough to make resume feedback feel actionable rather than judgmental.

### Core Principles

1. Explain every score before asking users to trust it.
2. Keep content readable and scannable with strong typographic rhythm.
3. Use accent color as a signal, not decoration.
4. Make every empty state point to a useful next action.

### Color Philosophy

The midnight navy foundation creates focus and reduces visual noise. Violet marks the product's intelligence and craft, blue marks navigation and comparison, mint indicates evidence-backed strength, and amber/red are reserved for work users can act on.

### Layout Paradigm

A persistent left rail anchors the workspace while each view uses a wide report canvas with asymmetric lead cards, compact side metrics, and full-width evidence sections instead of a generic centered dashboard grid.

### Signature Elements

- A slim violet-to-blue "signal line" under key headings.
- Score rings that pair a number with a plain-language label.
- Small uppercase section eyebrows and evidence chips that make the interface feel like an analyst's brief.

### Interaction Philosophy

Interactions should feel reversible and honest: previews before analysis, explicit demo-mode labeling, before/after rewrite cards, accept/reject controls, and local data controls that explain what is stored.

### Animation

Use short 180–320ms opacity/translate transitions, gentle card stagger on page entry, and score ring animation on results. Avoid perpetual motion and distracting parallax. Respect reduced-motion preferences.

### Typography System

Use Inter for UI and Manrope for display headings. Large headings are tight and confident; supporting copy stays muted and comfortably sized. Data labels use compact uppercase tracking.

### Brand Essence

A transparent resume workspace for job seekers who want useful evidence, not mystery scores. Personality: precise, encouraging, composed.

### Brand Voice

Headlines are direct and optimistic. CTAs are specific and active. Example lines: “Turn your resume into a clearer signal.” and “Show me where this role meets your experience.”

### Wordmark & Logo

A compact “RA” monogram inside a rounded square with a split diagonal signal mark, paired with the AI Resume Analyzer wordmark.

### Signature Brand Color

Signal violet `#7C6CF2` — distinctive enough to own, softened with the product's midnight navy so it reads premium rather than neon.

## Build workflow

Implement the full local workflow first, then wire all navigation views to shared data. Configure TypeScript diagnostics and the managed dev command on port 3000, verify the route manifest and production build, inspect the responsive layout through the managed preview, and save the completed implementation to the canonical repository checkpoint.
