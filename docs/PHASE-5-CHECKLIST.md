# Phase 5 recovery checklist

Started 2026-12-09 from `portfolio-v2` at `8f583d4` (Phase 4 complete).

Remaining roadmap (preserved): 5A CV/resume → 5B SEO/OG/sitemap/robots → 5C visual polish → 5D media showcase → 6 final audit + approved deployment.

## 5A — Professional CV and web résumé

- [x] Audit profile/projects/case studies/credentials; search for owner CV sources (none found; Jababeka undocumented → omitted pending owner confirmation).
- [x] Add typed single-source resume module (`content/resume.ts`) derived from profile/projects/credentials.
- [x] Generate deterministic one-page A4 PDF (`scripts/generate-csv.py` → `public/cv/Muhammad-Azka-Hafizh-CV.pdf`) and local DOCX deliverable (`local-deliverables/`, gitignored).
- [x] Add `/resume` page (Field Notes/Signal) with education, skills, selected projects, experience, selected credentials, contact links.
- [x] Homepage hero “Resume” link (primary Work CTA preserved); footer Resume link.
- [x] Publication gate: `pdfPublished=false` — PDF available on request until owner approves the file.
- [x] Privacy review: extracted-text and metadata inspection; no phone/address/IDs/credential IDs.


### 5A.1–5A.2 — Three-variant CVs and final polish

- [x] Three one-page variants (ATS / Modern / Public) as PDF+DOCX in gitignored `local-deliverables/CV/`; generator `scripts/generate-cv-variants.py`.
- [x] Owner-confirmed facts: GPA 3.63/4.00, Jababeka Scholarship, TOEFL Prediction 583.
- [x] Recruiter polish: headline without implied employment, natural summary, 23pt name / 10pt body, 4 projects, concise links.
- [x] Final corrections: Git & GitHub restored to skills; “Co-developed” for PPM/Campus Canteen; “Supported sponsorship outreach” for Muharram Fest 2026 (secured sponsorships unverified).
- [x] Public CV approved and published: `public/cv/Muhammad-Azka-Hafizh-CV-Public.pdf`, `pdfPublished=true`, Download CV button on `/resume`. ATS/Modern/DOCX stay private/gitignored.

## 5B — SEO and discoverability

- [x] Dynamic `app/sitemap.ts` (home, projects, credentials, GitHub, resume + 8 case studies) and `app/robots.ts` (allow all, disallow `/api/`, sitemap + host).
- [x] Default `app/opengraph-image.tsx` (1200×630 PNG, Field Notes dark) for home and routes without their own social image.
- [x] Completed `/projects` metadata (canonical + OG/Twitter); case-study OG/Twitter with real media verified.
- [x] JSON-LD: site-wide `Person` (layout) and per-project `CreativeWork` (case studies) via `components/json-ld.tsx`.
- [x] Verified: sitemap/robots/OG-image 200; titles/canonicals/JSON-LD present on all key routes; no overflow; harness cleanup clean.

### 5B verification — 2026-12-10

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/sitemap.xml`, `/robots.txt`, `/opengraph-image` in route table |
| HTTP | sitemap 200 with 13 URLs; robots 200; OG image 200 `image/png`; CV PDF 200 `application/pdf` |
| Browser (single harness Edge) | Person JSON-LD on all routes; CreativeWork on case studies; canonicals correct; overflow none; no orphan Edge after batch |

Deferred to 5C: visual polish. Deferred to 6: independent audit + approved deployment. No push/merge/deploy performed.
### 5A verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/resume` static |
| PDF | 1 page A4, selectable text, 4 links (mailto/GitHub/LinkedIn/portfolio); no Jababeka/GPA/IDs |
| Routes | `/resume` 200; PDF 200 (direct file); regressions clean |
| axe | 0 violations (1440 all tested routes; 390 resume/home) |
| Overflow | None at 320/390/768/1024/1366/1440 (home + resume) |
| Lighthouse | Home 100/100 mobile+desktop (mobile LCP 0.91s, TBT 51ms); Resume 100/100 (mobile LCP 0.76s, TBT 34ms); a11y/BP/SEO 100, CLS 0 |
| DOCX | `local-deliverables/Muhammad-Azka-Hafizh-CV.docx` (gitignored, owner deliverable) |

Deferred to 5B: SEO/metadata/OG/sitemap/robots/JSON-LD. Deferred to 6: independent audit + approved deployment.

## Resource management (mandatory)

- Peak observed memory during 5A verification: ~80% used (free ~3.0–3.3 GB of 15.6 GB); the 85% pause gate was never triggered in the re-verification batches.
- Browser instances: 1 harness-owned Edge launched and closed per batch (sequential), plus Lighthouse's own short-lived Edge per run — all verified closed after each run ("clean after run"). No orphans remain.
- Temporary servers: only the preserved preview on :3100 (restarted once after it had exited; still running). No fallback/cache test servers remain.
- Remaining portfolio processes: preview server on :3100 only. No Edge/Chromium test processes.
- Rule for all future phases: sequential tests only, one browser at a time, `scripts/browser-test-harness.mjs` with try/finally cleanup, memory check before heavy batches, pause above 85%.
