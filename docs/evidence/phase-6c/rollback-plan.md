# Rollback plan (verified target preserved)
1. Vercel dashboard -> zkafizh-portfolio -> Deployments -> dpl_FbjRGSJwBKpQKnVmtWdiiMjYcM1t (V1, main f7ec795) -> Promote to Production. (CLI equivalent: vercel promote <deployment-url> — only with explicit owner approval.)
2. Verify https://zkafizh-portfolio.vercel.app serves V1 title again.
3. Do NOT force-reset main; document divergence (main 4a981f8 ahead of restored V1 deployment) and request approval before further Git changes.
Failed V2 deployment (if ever rolled back): dpl_EdmZFBJMFarnEjAFYC74ZcxZiBWJ.
