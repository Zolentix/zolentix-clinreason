# ClinReason — Redesign Migration Plan

## A. FEATURE CONTRACT

Every feature below must work identically after the reskin. Check each off during Phase 5.

| # | Feature | File(s) | Notes |
|---|---------|---------|-------|
| 1 | **Dashboard view** — stats row (conditions, interactions, red flags, drug names), quick actions, engine capabilities grid, last analysis result | `page.tsx` DashboardView | Stats are hardcoded: 120, 155, 53, 170+. After reskin use real counts from JSON. |
| 2 | **Patient view** — AIChat guided intake + manual textarea + language selector (auto/en/fr/it) + sample cases loader | `page.tsx` PatientView, `AIChat.tsx`, `samples.ts` | 10-stage chat flow: complaint→duration→severity→radiation→vitals→history→meds→allergies→risks→ready. 18 symptom chips, 15 common drugs. Paste-full-case shortcut. |
| 3 | **Anatomy view** — AnatomyViewer3D with 6 layer toggles + hover labels + selection info panel + camera presets + auto-rotate | `page.tsx` AnatomyViewWrapper, `AnatomyViewer3D.tsx` | react-three-fiber + drei + three.js. GLB models: bones.glb, muscles.glb, ligaments.glb. Procedural organs (17), vascular lines (18), nervous lines (22). 1,225+ structures. `dynamic(() => import(…), { ssr: false })`. |
| 4 | **Analysis view** — 4 tabs (overview, differential, medsafety, assessment), language switcher, risk score, red flags, differential list with confidence bars, med safety alerts | `page.tsx` AnalysisView | Requires a report from handleAnalyse(). |
| 5 | **Assessment view** — full report display: overall note, red flags, differential, med safety | `page.tsx` AssessmentView | Same report data as Analysis, different layout. |
| 6 | **Search view** — search conditions + interactions, two dataset tabs | `page.tsx` SearchView | Fetches from `/api/knowledge/conditions` and `/api/knowledge/interactions`. |
| 7 | **Tracking view** — medication / nutrition / exercise tracker | `page.tsx` TrackingView | Local React state only, no persistence. |
| 8 | **Settings view** — read-only settings display | `page.tsx` SettingsView | Theme, notifications, default language, clinical mode. All display-only. |
| 9 | **Sidebar nav** — 8 views, 60px wide | `sidebar-nav.tsx` | MAIN: Dashboard, Patient, Anatomy, Analysis, Assessment, Knowledge. BOTTOM: Tracking, Settings. |
| 10 | **API: /api/analyze** — POST, runs full pipeline | `api/analyze/route.ts`, `pipeline.ts` | Validates min 10 chars. Returns ClinReport. |
| 11 | **API: /api/localise** — POST, translates report | `api/localise/route.ts`, `localise.ts` | Maps condition/term names to fr/it. |
| 12 | **API: /api/knowledge/conditions** — GET | `api/knowledge/conditions/route.ts` | Returns conditions.json (117 entries). |
| 13 | **API: /api/knowledge/interactions** — GET | `api/knowledge/interactions/route.ts` | Returns interactions.json (158 entries). |
| 14 | **AI Pipeline** — parseIntake → screenRedFlags → generateDifferential → checkMedSafety → localiseReport | `pipeline.ts`, `intake.ts`, `redflags.ts`, `differential.ts`, `medsafety.ts`, `localise.ts` | Fully deterministic, no external API calls. 170+ drug names extracted, 46+ symptom patterns, 15 body systems, 15 speciality next-step maps. |
| 15 | **i18n** — en/fr/it strings + auto-detection | `strings.ts` | `detectLang()` counts fr/it regex matches. `t(lang, key)` for UI strings. |
| 16 | **3D models loading** — bones.glb, muscles.glb, ligaments.glb | `public/models/` | Also credits.json, index.json. Used by AnatomyViewer3D via useGLTF. |
| 17 | **BodyMap 2D SVG** — 10 body regions, 6 system toggles | `BodyMap.tsx` | Used in PatientView alongside AnatomyViewer3D. |
| 18 | **Sample cases** — 3 multilingual demo cases | `samples.ts` | chest-pain (en), gi-bleed (en), headache-fr (fr). Labels in en/fr/it. |

---

## B. DESIGN TOKENS (from clinreason_3.html)

### Colour palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper` | `#F5F0EB` | Page background |
| `--ink` | `#1A1A18` | Primary text, dark surfaces |
| `--teal` | `#1A5653` | Brand accent, links, active states |
| `--teal-light` | `#2D8A86` | Secondary accent, hover states |
| `--red` | `#D94F3B` | Alerts, red flags, emergency badges |
| `--cream` | `#FAF6F1` | Alternate section backgrounds |
| `--warm-gray` | `#9B958D` | Secondary text, labels |
| `--rule` | `rgba(26,26,24,0.12)` | Borders, dividers |

### Typography

| Role | Font | Weight | Use |
|------|------|--------|-----|
| Display / headings | Playfair Display | 400 (italic), 700, 900 | Hero titles, section headings, stat numbers |
| Body text | Inter | 300, 400, 500, 600 | Paragraphs, UI labels, descriptions |
| Code / labels | JetBrains Mono | 300, 400, 500 | Monospace labels, tags, badges, pipeline output |

**Load via next/font** (not @import). Google Fonts: `Playfair_Display`, `Inter`, `JetBrains_Mono`.

### Design patterns from HTML

- **Paper texture**: `body::before` SVG noise overlay at 3.5% opacity
- **Cursor glow**: radial-gradient teal circle following mouse
- **Section numbers**: giant outline numbers (`-webkit-text-stroke: 1px var(--rule); color: transparent`)
- **Split blocks**: 2-column grid with rule divider between text-col and visual-col
- **Diagnostic mockup card**: dark `var(--ink)` background, tilted -2deg, 3D hover parallax
- **Severity badges**: pill shapes — critical (red bg), moderate (amber bg), low (teal bg)
- **Knowledge strips**: horizontal rows with category | title | count | bar chart
- **Pipeline steps**: vertical timeline with numbered dots and teal→red gradient line
- **Reveal animations**: `translateY(30px) → 0` on intersection
- **Marquee**: infinite horizontal scroll of capability labels
- **Molecule canvas**: 3D rotating molecular structure overlay at 7% opacity

---

## C. SECTION MAP — Design HTML → Real Feature

| Design Section | HTML Location | Real Feature | Action |
|---|---|---|---|
| **Nav** | `<nav>` | Fixed nav with logo + section links | Keep. Add "Open App" link to /app route. |
| **Hero** | `.hero` | Landing hero with counter + CTA | LIVE counter: show `117` (conditions.json length). CTA → `/app`. Keep anatomy SVG. Keep molecule canvas. |
| **Marquee** | `.marquee-strip` | Scrolling capabilities | Keep. Remove "Lab Result Interpretation" and "Treatment Recommendations" (not implemented). |
| **01 — Diagnostic Engine** | `.editorial-section#diagnosis` | Diagnostic demo | **EMBED LIVE DEMO**: sample case dropdown → call `/api/analyze` → render real red flags + differentials in dark tilted card. |
| **02 — Core Capabilities** | `.full-bleed-teal` | 6 capability cards | Keep cards 01-03 as-is (real features). **REWRITE cards 04-06** (see Copy to Fix). |
| **03 — Body Systems** | `.anatomy-section#anatomy` | Body systems with anatomy visual | **REPLACE flat SVG** with `<AnatomyViewer3D>` or keep SVG for landing (3D is heavy). Use **real counts** from conditions.json by system. **DELETE "Accuracy %" figures**. |
| **04 — Drug Interactions** | `.drug-section#drugs` | Interaction table | **POPULATE from `/api/knowledge/interactions`** with severity badges and search filter. |
| **Knowledge section** | `.knowledge-section` | Knowledge base strips | **USE REAL COUNTS** per category from conditions.json + interactions.json. |
| **05 — Engine Pipeline** | `.pipeline-section#pipeline` | 5-step pipeline | **MAP TO REAL PIPELINE**: 1. parseIntake, 2. screenRedFlags, 3. generateDifferential, 4. checkMedSafety, 5. localiseReport. |
| **Trust section** | `.trust-section` | "Trusted by…" logos | **DELETE ENTIRELY** — Johns Hopkins, Mayo Clinic etc. are NOT real affiliations. |
| **06 — Intelligence Layer** | `.editorial-section` (section 06) | "Powered by Gemini AI" | **REWRITE**: No Gemini. Describe the real deterministic pipeline. 3 languages (not 8+). Remove Kinyarwanda demo. Terminal card → real `/api/analyze` call. |
| **CTA section** | `.cta-section#cta` | Call to action | CTA button → `/app`. Rewrite "private beta" to "Open the app". |
| **Footer** | `<footer>` | Site footer | Remove "Prisma" (not used). Remove "HIPAA Compliant" (not implemented). Add "Decision support only — not a diagnostic device." |

---

## D. MOCKUP FEATURES NOT BACKED BY CODE

These exist in the design HTML but have NO corresponding implementation. They must be removed or rewritten.

1. **"12,847 Conditions Mapped"** → Real count: **117** conditions in conditions.json
2. **"12,000+ conditions"** in Section 01 copy → Real: **117**
3. **"Bayesian probability"** → Engine uses weighted pattern matching, not Bayesian inference
4. **Card 04 "Evidence Synthesis"** — "PubMed, UpToDate, institutional protocols" → Real: static guideline strings in `differential.ts` (ESC, BTS, NICE, BSG, KDIGO, etc.)
5. **Card 05 "Vitals Integration"** — "Continuous monitoring feeds" → Real: one-time regex extraction from text (`extractVitals`)
6. **Card 06 "Team Collaboration"** — "Shared diagnostic workspaces, real-time sync" → No collaboration exists
7. **Trust strip** — Johns Hopkins, Mayo Clinic, Cleveland Clinic, Mount Sinai, Mass General → **FABRICATED**, delete entirely
8. **"Powered by Gemini AI"** → No AI model. Engine is fully deterministic rule-based.
9. **"8+ Languages"** including Kinyarwanda, Swahili, Spanish, Portuguese, Arabic, Mandarin → Real: **3** (en, fr, it)
10. **"12K+ ICD-10 Codes"** → conditions.json has icd10 field but only 117 entries
11. **"HIPAA Compliant"** → No HIPAA implementation
12. **"Built with Prisma"** → No Prisma, no database
13. **Knowledge strip counts**: 1,842 / 1,240 / 2,100 / 960 / 780 / 8,400 → Real totals by system below
14. **Body Systems counts**: Neuro 240 / Cardiac 180 / GI 320 / MSK 552 → Real counts below
15. **"Accuracy" percentages**: 89% / 94% / 91% / 87% → No accuracy measurement exists
16. **"Diagnostic Engine v3.2"** → No versioning
17. **Oncology category** (2,100 protocols) → 0 oncology conditions in the database

---

## E. COPY TO FIX

Exact text replacements needed during Phase 4 (Landing Page):

| Location | Current (mockup) | Replace with (real) |
|---|---|---|
| Hero counter | `12,847` | `117` |
| Hero counter label | "Conditions Mapped" | "Conditions Analysed" |
| Section 01 body | "12,000+ conditions" | "117 conditions across 15 medical systems" |
| Section 01 body | "Bayesian probability combined with clinical decision trees" | "Structured reasoning pipeline that cross-references symptoms against a curated medical knowledge base" |
| Card 04 title | "Evidence Synthesis" | "Guideline References" |
| Card 04 body | "Automated literature review pulling from PubMed, UpToDate, and institutional protocols" | "Each differential links to relevant clinical guideline sources — ESC, BTS, NICE, BSG, KDIGO, and more" |
| Card 05 title | "Vitals Integration" | "Vitals Parsing" |
| Card 05 body | "Continuous monitoring feeds directly into the reasoning engine…" | "Extracts blood pressure, heart rate, temperature, SpO2, and respiratory rate from unstructured clinical notes" |
| Card 06 title | "Team Collaboration" | "Multilingual Reports" |
| Card 06 body | "Shared diagnostic workspaces for multidisciplinary teams…" | "Full diagnostic output in English, French, and Italian with automatic language detection from clinical text" |
| Section 03 Neuro count | `240` conditions / `89%` accuracy | `13` conditions / DELETE accuracy |
| Section 03 Cardiac count | `180` / `94%` | `11` / DELETE |
| Section 03 GI count | `320` / `91%` | `18` / DELETE |
| Section 03 MSK count | `552` / `87%` | `7` / DELETE |
| Knowledge: Cardiology | `1,842` | `11` |
| Knowledge: Neurology | `1,240` | `13` |
| Knowledge: Oncology | `2,100` | DELETE ROW (0 conditions) |
| Knowledge: Pulmonary | `960` | `10` |
| Knowledge: Endocrine | `780` | `7` |
| Knowledge: Pharma / Interactions | `8,400` | `158` |
| Pipeline step 1 | "Symptom Ingestion" / "NLP Engine" | "Clinical Intake" / "parseIntake" |
| Pipeline step 2 | "Context Assembly" / "Profile Builder" | "Red Flag Screening" / "screenRedFlags" |
| Pipeline step 3 | "Differential Generation" / "Bayesian Core" | "Differential Diagnosis" / "generateDifferential" |
| Pipeline step 4 | "Validation & Refinement" / "Evidence Layer" | "Medication Safety" / "checkMedSafety" |
| Pipeline step 5 | "Clinical Output" / "Report Generator" | "Localisation" / "localiseReport" |
| Trust section | "Trusted by Johns Hopkins…" | **DELETE ENTIRE SECTION** |
| Section 06 heading | "Powered by Gemini AI" | "The Reasoning Engine" |
| Section 06 body | "integrates Google's Gemini AI…" | "ClinReason uses a deterministic 5-stage pipeline — no external AI model, no cloud calls. Every diagnosis is traceable through the same logic path." |
| Section 06 metric "8+" | "8+ Languages" | "3 Languages" |
| Section 06 metric "12K+" | "12K+ ICD-10 Codes" | "117 ICD-10 Mapped" |
| Section 06 terminal | Kinyarwanda input + SNOMED mapping | Real `/api/analyze` call with English sample case |
| Section 06 language chips | EN, FR, RW, SW | EN, FR, IT |
| CTA body | "Currently in private beta" | "Decision support only — not a diagnostic device" |
| CTA button | "Request Early Access" | "Open ClinReason" (links to /app) |
| Footer tech | "Next.js, TypeScript, Prisma" | "Next.js, TypeScript, Three.js" |
| Footer compliance | "HIPAA Compliant" | "Decision support only — not a diagnostic device" |

---

## F. REAL KNOWLEDGE BASE COUNTS

For reference in Phases 3-4:

```
conditions.json: 117 entries
interactions.json: 158 entries
redflags.json: 53 rules

Conditions by system:
  cardiac: 11
  vascular: 6
  respiratory: 10
  neuro: 13
  infectious: 14
  GI: 18
  renal: 8
  endocrine: 7
  obstetric: 4
  musculoskeletal: 7
  psychiatric: 3
  haematological: 3
  dermatological: 5
  ophthalmological: 2
  ENT: 6

DRUG_NAMES array: 170+ entries (intake.ts)
SYMPTOM_PATTERNS: 46 patterns (intake.ts)
Sample cases: 3 (samples.ts)
Languages: en, fr, it
Localised conditions: ~120 fr, ~120 it (localise.ts)
```

---

## G. PROTECTED PATHS (DO NOT MODIFY)

```
src/lib/**              ← pipeline logic, types, i18n, knowledge
src/app/api/**          ← API route handlers
public/models/**        ← GLB anatomy models
src/lib/knowledge/*.json ← conditions, interactions, redflags
next.config.mjs         ← build config
package.json            ← dependencies (may ADD, never remove)
```

---

## H. PHASE OVERVIEW

| Phase | Goal | Output |
|-------|------|--------|
| 1 — Inventory | Map code ↔ design | This file (MIGRATION.md) |
| 2 — Tokens & Shell | Design tokens in Tailwind + fonts via next/font + shared primitives | `tailwind.config.ts`, `globals.css`, layout.tsx updated. `npm run build` passes. |
| 3 — Real App Reskin | Move working app to `/app` route, restyle every view with new tokens | All 8 views restyled. All features from §A still working. |
| 4 — Landing Page | Build `/` from Section Map (§C) with real data | Landing page with LIVE components, real counts, no fabricated claims. |
| 5 — Proof | Verify protected paths unchanged, build passes, every feature works | Checklist of §A features verified. Diff of protected paths = 0. |
