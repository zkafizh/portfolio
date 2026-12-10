# Phase 6B.1 owner-review fixes

## 1. MAS Darunnajah location — PASS (local, pending deploy verify)
- Root cause: stale "Karawang, West Java" in typed source + generator.
- Fix: content/profile.ts location -> "South Jakarta, Indonesia"; scripts/generate-cv-variants.py same. Regenerated all 3 variants (PDF+DOCX), copied Public to public/cv/. Verified: 1 page each, "South Jakarta" present, old MAS-Karawang line absent, %PDF- signature OK. ATS/Modern/DOCX remain gitignored in local-deliverables/CV/.

## 2. CV download (login.html) — ROOT CAUSE CONFIRMED, owner-browser verify pending
- Button is a plain same-origin relative anchor (/cv/<file> download="<file>") — correct implementation, no fetch/blob.
- On the protected Vercel Preview, unauthenticated requests get the Deployment Protection auth HTML; browser saves that HTML as the download (hence login.html). Localhost serves 200 application/pdf directly (verified: correct filename attr, %PDF-, 1 page, South Jakarta).
- Mitigation applied: none to protection (kept ON per instructions). No code change needed for production (public, no auth wall) — download will work there. On preview it works only inside an authenticated browser session.
- PENDING OWNER VERIFICATION: click Download CV inside the authenticated preview session; expect Muhammad-Azka-Hafizh-CV-Public.pdf. Automated harness cannot hold Vercel auth cookies, so this is honestly NOT claimed verified here.

## 3. Navigation scroll — PASS (browser-verified locally)
- Reproduced in harness Edge: from home bottom (y=11858), clicks landed at /projects y=3658, /github y=2006, /credentials y=2790 (Resume y=0). Cause: Next.js scroll restoration to the target #main layout position + smooth-scroll CSS.
- Fix: components/scroll-to-top.tsx — on pathname change without hash, instant scroll to top; hash anchors (View gallery, skip link) and Back/Forward untouched. Mounted in app/layout.tsx.
- After fix (same harness): Projects/GitHub/Credentials/Resume all y=0; gallery anchor still lands #case-evidence (y=3175). Mobile menu uses same NavLink path.

## 4. LinkedIn — PENDING OWNER CONFIRMATION
- All surfaces use https://www.linkedin.com/in/zkafizh/ (profile.ts single source -> resume, contact, footer, JSON-LD sameAs). Matches owner records (linkedin pdf.pdf: linkedin.com/in/zkafizh).
- Probes: www.linkedin.com/in/zkafizh/ -> HTTP 999 (LinkedIn anti-bot/block page, not a 404); linkedin.com/in/zkafizh/ -> 200 but reCAPTCHA interstitial. So the "error" is consistent with LinkedIn botwall/login-wall behaviour, not evidence of a wrong username.
- No URL invented/changed. ACTION: owner to confirm exact canonical profile URL (and whether www vs non-www matters). If owner reports a different vanity URL, one-line fix in content/profile.ts propagates everywhere.

## Regression
- typecheck/lint/build pass (see session). axe/overflow unchanged by fixes (scroll component is inert aside from position; CV text only). Preview noindex/robots/sitemap behaviour unchanged (env-gated).
