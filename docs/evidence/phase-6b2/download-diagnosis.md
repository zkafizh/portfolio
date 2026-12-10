# Phase 6B.2 — CV download diagnosis (no code change)

## Root cause (confirmed by direct reproduction)
- Unauthenticated GET /cv/Muhammad-Azka-Hafizh-CV-Public.pdf on the protected preview returns HTTP 302 -> https://vercel.com/sso-api?url=<preview pdf url> (Vercel Deployment Protection, text/plain + SSO cookie). Browsers follow the redirect and save the SSO login HTML as the download ("login.html").
- This affects ANY static asset download on a protected deployment when the click happens outside an authenticated session (e.g. link opened in a browser/profile without the Vercel auth cookie, or after cookie expiry). Page navigation works for the owner because they are authenticated in that browser tab context; the download subresource/anchor still needs the same auth cookie on the same origin/profile.
- Code verified correct: anchor href=/cv/Muhammad-Azka-Hafizh-CV-Public.pdf, download=Muhammad-Azka-Hafizh-CV-Public.pdf (browser-resolved absolute URL confirmed in harness Edge). Localhost fetch: 200 application/pdf. Authenticated preview fetch (vercel curl bypass): 200 application/pdf, valid %PDF-, 1 page. Production (no protection) will behave like localhost.

## Fix options (owner choice; protection stays ON by default)
A. Authenticated-session test (no config change): in the SAME browser profile signed into Vercel, open the preview /resume and click Download CV. Works if cookies valid. If it still saves HTML, clear cookies for *.vercel.app, re-authenticate via the preview URL, retry immediately.
B. Temporary bypass for testing (requires owner approval in dashboard): Settings -> Deployment Protection -> Protection Bypass for Automation: generate a secret, visit https://<preview>/ ?_vercel_share_secret=<secret> once in your browser to set the bypass cookie, then download. Never put the secret in URLs shared publicly, commits, or chat. Delete/rotate after testing.
C. Accept preview limitation; verify download on production after 6C promotion (public origin, no auth wall). Preview content itself is already verified correct via authenticated fetch.

## Recommendation
Option A first (zero config change). If the owner's authenticated click still yields login.html, that indicates the download request is not carrying auth cookies (profile mismatch / incognito / cookie blocked) — then use B temporarily, or proceed to 6C where the issue cannot occur.

## Status
- Code change: NONE required. No commit, no redeploy.
- Verified: localhost browser download attributes + fetch; authenticated preview PDF bytes (1 page, %PDF-).
- Pending owner verification: authenticated in-browser click on preview (option A/B above).
- Production V1 untouched.
