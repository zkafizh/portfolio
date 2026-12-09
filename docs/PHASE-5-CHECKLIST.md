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

### 5A verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/resume` static |
| PDF | 1 page A4, selectable text, 4 links (mailto/GitHub/LinkedIn/portfolio); no Jababeka/GPA/IDs |
| Routes | `/resume` 200; PDF 200 (direct file); regressions clean |
| axe | 0 violations (1440 all tested routes; 390 resume/home) |
| Overflow | None at 320/390/768/1024/1366/1440 (home + resume) |
| Lighthouse | Home mobile 99 / desktop 100; Resume mobile 100 / desktop 100 (a11y/BP/SEO 100, CLS 0) |
| DOCX | `local-deliverables/Muhammad-Azka-Hafizh-CV.docx` (gitignored, owner deliverable) |

Deferred to 5B: SEO/metadata/OG/sitemap/robots/JSON-LD. Deferred to 6: independent audit + approved deployment.
