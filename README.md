# Aditya Verma — Portfolio (`aditya-portfolio-next`)

Personal engineering portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **GSAP**, and **Lenis** — structured as a lean 6-chapter editorial showcase (`5,898px` total scroll height on `1536×700`, zero horizontal overflow).

## Architecture (6 Chapters)

All active components live in `src/components/oryzo/` and read structured content from `src/data/content.ts`:

1. **Hero (`OryzoSunlitHero.tsx`)** — Sunlit studio desk backdrop (`public/oryzo/hero-desk-clean.jpg`), display wordmark, pitch, and cycling `16:9` dark-mode project reel.
2. **Selected Systems (`OryzoSunlitFeatures.tsx` + `ProjectInlineLab.tsx`)** — 4 core builds with animated shutter transitions, per-project KPIs, and inline interactive labs:
   - **01 Med-Verify Pro** — Clinical claim verifier & generic medicine finder *(with inline Breaker Lab)*
   - **02 RepoLens** — Live codebase & PR onboarding agent powered by Gemini long-context caching
   - **03 Cruux** — Abstractive summarization pipeline (`Qwen + BART · QLoRA` + FastAPI Studio)
   - **04 Kinetic Canvas** — C-backed Garbage Collection Visualizer *(with inline GC Heap Lab)*
3. **Pure Java Case Study (`OryzoTectonicCream.tsx`)** — Parting tectonic reveal highlighting **Recall** (`0.25 ms`, `~18 MB`, `54/54` tests) and the EduNiketan internship.
4. **Architecture Stack (`OryzoProductStage.tsx` + `StackLayerDiagram.tsx`)** — Cursor-tilted 4-layer isometric stack diagram (`Full-Stack`, `Cloud & OS`, `Applied AI`).
5. **CV Spread (`OryzoPaperSection.tsx`)** — Balanced 2-column resume spread with color-graded portrait (`public/aditya-portrait.jpg`), education, leadership, honours, certifications, and copyable `citation.bib`.
6. **Footer (`OryzoFooterExact.tsx` + `FooterSignalCanvas.tsx`)** — Subtle signal-trace canvas, copyable URL card, and direct `mailto:` composer.

## Project Assets (`public/projects/`)

All project previews are captured in **dark mode** at `2880×1720` (`2×` Retina):
- `medverify.png` — Med-Verify Pro
- `repolens.png` — RepoLens (`API online v0.1.0`)
- `cruux.png` — Cruux / Prism Studio
- `gc_visualizer.png` — Garbage Collection Visualizer (matte profiler UI, Mark & Sweep mid-collection)
- `smart_contact_dashboard.png` — Recall (Pure Java CRM)

## Optimizations Applied

- `next.config.ts`: AVIF/WebP image optimization (`minimumCacheTTL: 30d`), `compress: true`, `poweredByHeader: false`.
- Removed unused heavy dependencies (`three`, `@types/three`, `split-type`) and 18 unused legacy pre-redesign components under `src/components/`.
- Single-chapter GSAP + ScrollTrigger entrance motion respecting `prefers-reduced-motion`; rAF-throttled header auto-inversion; lightweight `0.84s` preloader.
- Generated `opengraph-image.tsx`, `robots.ts`, and `sitemap.ts` via Next.js App Router metadata conventions.

## Commands

```bash
npm install
npm run dev     # Start dev server (http://localhost:3000)
npm run lint    # ESLint checks
npm run build   # Production build
npm run start   # Serve production build (e.g., npm run start -- -p 3005)
```

## Contact

- **Aditya Verma** — B.Tech CSE (AI & ML Minor), Lovely Professional University (`Class of 2028`)
- Email: `adive00001@gmail.com` · GitHub: [Aditya-0x](https://github.com/Aditya-0x) · LinkedIn: [adivee](https://www.linkedin.com/in/adivee)
