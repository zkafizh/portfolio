# Phase 5C preflight audit (5B verification)

Date: 2026-12-10 · Checkpoint basis: c2c56fa

## Canonicals / domain
- metadataBase and all canonicals use https://zkafizh-portfolio.vercel.app. Sitemap lists exactly 13 intended URLs (home + projects + credentials + github + resume + 8 case studies), all on the production domain.

## Indexing by environment (fixed in this preflight)
- Production (VERCEL_ENV=production): indexable; robots allows /, disallows /api/, declares sitemap + host; sitemap lists 13 URLs.
- Preview/development/local: robots.txt disallows all, layout emits noindex,nofollow, sitemap is empty. Verified locally (no VERCEL_ENV): robots Disallow:/, empty sitemap urlset, meta robots noindex,nofollow present.
- Rationale: prevents duplicate/preview indexing; production remains indexable.

## Metadata / OG / Twitter / JSON-LD
- Titles/descriptions unique per route (verified in 5B browser batch). OG/Twitter resolve; case studies use real media; default OG image 1200x630.
- JSON-LD Person (name, url, email, affiliation, sameAs GitHub/LinkedIn/Instagram) and CreativeWork (title, lede, url, author, image) contain only verified public information. No credential IDs, phone, or addresses.

## Credential image privacy audit (OpenCV QR decode + vision crops)
- Dicoding (2): QR + printed URL decode to the already-published verification URLs (dicoding.com/certificates/...). Intentional public verification — KEPT. Same IDs already published as verificationUrl in content/credentials.ts.
- Thunderbird: QR decodes (on 2x upscale) to http://bit.ly/3Kor86L?r=qr — an opaque shortlink with no documented purpose. MASKED in preview + thumb derivatives; re-decode now fails.
- IBM x2, SUHU, Linuxhackingid, PUMA, IMPHNEN, Zahirul x3: no decodable QR. No handwritten signatures visible in audited crops (bottom-edge samples checked; full previews previously signature-redacted in Phase 3D).
- Credential IDs (ALM-COURSE_*, LHI-*) remain in source payloads by design as public verification identifiers; not newly exposed here.

## Public CV / private variants
- public/cv/Muhammad-Azka-Hafizh-CV-Public.pdf: 200 application/pdf, byte-identical to approved deliverable.
- ATS/Modern/DOCX probes: 404. local-deliverables/ gitignored; backups not in public/.

## Corrections committed separately before visual work
- Env-aware robots/sitemap/noindex; Thunderbird QR masked in both derivatives.
