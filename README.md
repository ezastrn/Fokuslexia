# Fokuslexia (v0.1 Semifinal Interactive Web Prototype)

**Competition:** STACK 2026 (GDGoC ITB)  
**Team:** NICHE PEOPLE (Universitas Brawijaya, Malang)  
**Selected Case:** Case 2: Stronger Communities and Everyday Services  
**Live GitHub Pages Target:** `https://ezastrn.github.io/Fokuslexia/`

Fokuslexia is a local, zero-server neurodivergent reading ergonomics studio built to help dyslexic and ADHD readers process dense everyday public-service web articles and text-based PDFs using WCAG 2.2 SC 1.4.12 typography spacing, warm low-glare reading themes, and keyboard-first Line and Paragraph Focus Mode.

---

## Honest Prototype Status & Scope Transparency

This repository currently hosts the **Semifinal Interactive Web UI Prototype (`v0.1-prototype`)**, running 100% client-side as a browser simulation for live judging preview and 1080p demo walkthroughs. It is **not** the finished Chrome Manifest V3 extension yet.

### Built & Verifiable Now (`v0.1-prototype`)
- **Dual-Layer Calm Bento Shell:** High-contrast dark workspace frame (`#18191C`) framing a rounded light workspace (`#F2F3F5`) and a strictly scoped low-glare Reading Surface (`--fx-*` custom properties).
- **`ReadingProfile` Manager:** Exact Proposal Section 4.3 TypeScript schema persisted locally in `window.localStorage` (designed for 1:1 parity with `chrome.storage.local` in the MV3 build).
- **3 One-Click Evidence-Based Presets:** `Dyslexia Spacing`, `ADHD Focus`, and `Warm Low-Glare`, plus 4 verified AAA reading themes (`Warm Cream`, `Soft Peach`, `High Contrast`, `Soft Dark`).
- **Live WCAG 2.2 SC 1.4.12 & BDA (2023) Monitor:** Deterministic real-time evaluation of line height (`>= 1.5x`), paragraph spacing (`>= 2.0em`), letter spacing (`>= 0.12em`), word spacing (`>= 0.16em`), and column width (`60-70ch` optimal inside `55-75ch` slider range).
- **Before / Split / After Reader Studio (3 Synthetic Fixtures):**
  1. **Web: BPJS Guide (`Pipeline A: Shadow DOM` simulation):** Synthetic Indonesian everyday public-service portal guide (3x24 working-hour inpatient claim verification procedure) with Indonesian/English sample toggle.
  2. **PDF: DJP Circular (`Pipeline B: pdf-reader.html` simulation):** Synthetic fixed-layout Indonesian tax filing guide (Forms 1770 S & 1770 SS) reflowed using the exact same `ReadingProfile`.
  3. **Scanned PDF (`Module 5: Safe Fallback` simulation):** Synthetic image-only scanned circular (`4 chars/page`, `62%` column variance) triggering the non-blocking fallback banner and one-click `Return to Native PDF Viewer`.
- **Interactive Focus Mode (`Off` / `Line` / `Paragraph`):**
  - **Paragraph Mode:** Dims inactive semantic blocks (`--fx-dim-opacity: 0.15-0.55`) with a `3px` active left indicator bar and zero layout shift.
  - **Line Mode:** Measures real rendered text lines via `Range.getClientRects()` and dynamically recalculates on font, spacing, width, or viewport changes via `ResizeObserver`.
  - **Keyboard & Pointer Navigation:** `ArrowUp`/`ArrowDown`, `J`/`K`, click/hover targeting, and `Esc` to exit Focus Mode or close dialogs.
- **Focus & Typography Lab:** Local browser-RAM paste sandbox with explicit empty, loading, and over-limit error states.
- **PDF Fallback Demo (Module 5):** Interactive heuristic simulator for text density (`>= 20 chars/page`) and column X-variance (`<= 35%`).
- **Architecture & Build Status View:** Filterable roadmap separating completed semifinal artifacts, planned Dec 1-16 MV3 deliverables, and 3 Final Day tasks (Dec 19).

### Explicitly Out of Scope in `v0.1-prototype` (Planned Dec 1-19)
- Live Chrome Extension `manifest.json` (MV3) injection onto external third-party browser tabs (planned Dec 1-16, 2026).
- Optical Character Recognition (OCR) for image-only scanned PDFs (intentionally deferred to prevent garbled reading order).
- AI passage summarization or external LLM API calls.
- Cloud user accounts, login screens, paywalls, or remote databases (Fokuslexia is permanently free / Rp 0).

---

## Zero-Server Privacy & Network Verification

Fokuslexia runs entirely on the user's device:
- **0 external API calls** and **0 telemetry/analytics scripts**.
- **0 external font CDN requests:** `Lexend` and `OpenDyslexic` `.woff2` files are bundled locally inside `public/fonts/`.
- **How to verify:** Run the app, open Chrome DevTools (`Network` tab), reload once, then switch views, toggle presets, drag sliders, paste text in the Lab, and trigger Module 5 fallback. Confirm **0 outbound third-party requests**.

---

## Local Setup & Commands

### Prerequisites
- Node.js 20+ (tested on Node.js `v22.14.0` and npm `10.9.2`)

### Install & Run
```bash
npm install
npm run dev
```

### Production Build & Local Preview
```bash
npm run build
npm run preview
```

### GitHub Pages Deployment
`vite.config.ts` is configured with `base: '/Fokuslexia/'`, and `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on pushes to `main` once GitHub Pages is set to **GitHub Actions** in repository settings.

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build and deploy workflow
├── public/
│   ├── favicon.svg                # Minimal geometric Fokuslexia mark
│   └── fonts/                     # Locally bundled Lexend & OpenDyslexic (SIL OFL 1.1)
├── src/
│   ├── components/                # AppShell, ControlPanel, WcagMonitorCard, Reader panes, Modals
│   ├── data/                      # Synthetic BPJS Web, DJP PDF, and Scanned PDF fixtures (ID/EN)
│   ├── hooks/                     # useReadingProfile (localStorage), useFocusNavigation
│   ├── lib/                       # Presets, WCAG 1.4.12 validator, Module 5 heuristics, Line rect engine
│   ├── styles/                    # Layered tokens, base accessibility, shell, controls, reader, views
│   ├── types/                     # ReadingProfile and SyntheticDocument TypeScript interfaces
│   └── views/                     # Reader Studio, Typography Lab, PDF Fallback Demo, Architecture & Status
├── DESIGN.md                      # Dual-Layer Calm Bento visual system and contrast specification
├── PRD.md                         # Semifinal prototype requirements and milestone workflow
└── vite.config.ts                 # Vite configuration with /Fokuslexia/ base path
```

---

## Third-Party Licenses & Font Attribution

- **Plus Jakarta Sans Font Family:** Licensed under the SIL Open Font License 1.1 (`public/fonts/LICENSE-PLUS-JAKARTA-SANS.txt`).
- **Lexend Font Family:** Licensed under the SIL Open Font License 1.1 (`public/fonts/LICENSE-LEXEND.txt`).
- **OpenDyslexic Font Family:** Licensed under the SIL Open Font License 1.1 (`public/fonts/LICENSE-OPENDYSLEXIC.txt`).
- **Core Runtime & Tooling:** React (MIT), TypeScript (Apache-2.0), Vite (MIT).
- All sample documents inside the prototype are synthetic everyday-service examples authored specifically for demonstration and contain no real personal or patient data.

---

## Material AI Assistance Disclosure

In alignment with STACK 2026 competition transparency rules and our Semifinal Proposal:
- AI coding assistance was used to accelerate Vite/React/TypeScript scaffolding, modular CSS design-token implementation, deterministic WCAG/heuristic helpers, and automated accessibility/contrast verification.
- Team NICHE PEOPLE (Universitas Brawijaya, Malang) defined the problem scope, neurodivergent ergonomic requirements, WCAG 2.2 SC 1.4.12 / BDA design rules, Module 5 fallback thresholds, synthetic Indonesian everyday-service scenarios, architectural boundaries, and conducted final verification and approval of all committed deliverables.
