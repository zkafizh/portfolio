// Phase G independent functional, privacy, SEO, and security regression suite.
// Usage (with production server running on 3100):
//   node scripts/phase-g-functional.mjs
// Writes docs/evidence/phase-g/functional-results.json.

import fs from "node:fs";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "functional-results.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: String(detail).slice(0, 500) });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` :: ${String(detail).slice(0, 200)}` : ""}`);
}

const SLUGS = [
  "obsidian-agent-bridge",
  "survive-the-random-chaos",
  "cinematic-code-lyrics",
  "motion-graphics-agent-skill",
  "ppm-printing-service",
  "campus-canteen",
  "ai-agent-workspace",
  "coin-collector",
  "gas-leak-alert",
];

const browser = await openBrowser();
const { send, evaluate } = browser;
const cspViolations = [];

async function collectCsp(label) {
  const csp = await evaluate(`window.__cspViolations || []`);
  if (csp.length) cspViolations.push({ label, violations: csp });
}

async function fetchText(url) {
  const res = await fetch(url);
  return { res, text: await res.text() };
}

async function pressKey(key, code = key, vk = 0) {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
}

async function setInput(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event("input", { bubbles: true }));
    return true;
  })()`);
  await sleep(90);
}

async function setSelect(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
  await sleep(90);
}

async function clickChip(text) {
  await evaluate(`(() => {
    const b = Array.from(document.querySelectorAll(".chip")).find((x) => x.textContent.includes(${JSON.stringify(text)}));
    if (!b) return false;
    b.click();
    return true;
  })()`);
  await sleep(110);
}

async function waitForCondition(expression, timeoutMs = 8000, intervalMs = 100) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await evaluate(expression)) return true;
    await sleep(intervalMs);
  }
  return false;
}

try {
  await browser.send("Page.addScriptToEvaluateOnNewDocument", {
    source: `(() => {
      window.__cspViolations = [];
      window.addEventListener("securitypolicyviolation", (event) => {
        window.__cspViolations.push({ directive: event.violatedDirective, blocked: event.blockedURI, source: event.sourceFile });
      });
    })();`,
  });

  await send("Browser.grantPermissions", {
    origin: BASE,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });

  // -------------------------------------------------------------------
  // 1. HTTP layer: security headers, routes, CVs, private paths, prototypes
  // -------------------------------------------------------------------
  const homeRes = await fetch(`${BASE}/`);
  const requiredHeaders = [
    "content-security-policy",
    "x-content-type-options",
    "referrer-policy",
    "x-frame-options",
    "permissions-policy",
  ];
  const missingHeaders = requiredHeaders.filter((h) => !homeRes.headers.get(h));
  check("homepage sends CSP, nosniff, referrer, frame and permissions headers", missingHeaders.length === 0, `missing=${missingHeaders.join(",")}`);
  const csp = homeRes.headers.get("content-security-policy") ?? "";
  check("CSP restricts framing, objects, base and form targets", csp.includes("frame-ancestors 'none'") && csp.includes("object-src 'none'") && csp.includes("base-uri 'self'") && csp.includes("form-action 'self'"), csp.slice(0, 160));
  check("powered-by header is disabled", !homeRes.headers.get("x-powered-by"), homeRes.headers.get("x-powered-by") ?? "absent");

  const ogRes = await fetch(`${BASE}/opengraph-image`);
  const ogBuf = Buffer.from(await ogRes.arrayBuffer());
  const ogWidth = ogBuf.readUInt32BE(16);
  const ogHeight = ogBuf.readUInt32BE(20);
  check("generated Open Graph image is 1200x630 PNG", ogRes.status === 200 && (ogRes.headers.get("content-type") ?? "").includes("image/png") && ogWidth === 1200 && ogHeight === 630, `${ogRes.status} ${ogWidth}x${ogHeight}`);

  const allRoutes = ["/", "/projects", "/credentials", "/github", "/resume", ...SLUGS.map((s) => `/projects/${s}`)];
  const routeStatuses = [];
  for (const route of allRoutes) {
    const { res, text } = await fetchText(`${BASE}${route}`);
    routeStatuses.push({ route, status: res.status, bytes: text.length });
  }
  check("14 sitemap routes return 200", routeStatuses.every((r) => r.status === 200), JSON.stringify(routeStatuses.filter((r) => r.status !== 200)));

  const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expectedSitemap = new Set([
    "https://zkafizh-portfolio.vercel.app",
    "https://zkafizh-portfolio.vercel.app/projects",
    "https://zkafizh-portfolio.vercel.app/credentials",
    "https://zkafizh-portfolio.vercel.app/github",
    "https://zkafizh-portfolio.vercel.app/resume",
    ...SLUGS.map((s) => `https://zkafizh-portfolio.vercel.app/projects/${s}`),
  ]);
  check("sitemap lists exactly the 14 canonical URLs and no prototype routes", sitemapUrls.length === 14 && sitemapUrls.every((u) => expectedSitemap.has(u)) && !sitemapXml.includes("prototype"), `count=${sitemapUrls.length}`);
  const robotsTxt = await (await fetch(`${BASE}/robots.txt`)).text();
  check("robots allows public pages, disallows /api/, links sitemap and host", robotsTxt.includes("Allow: /") && robotsTxt.includes("Disallow: /api/") && robotsTxt.includes("Sitemap: https://zkafizh-portfolio.vercel.app/sitemap.xml") && robotsTxt.includes("Host: https://zkafizh-portfolio.vercel.app"), robotsTxt.replace(/\n/g, " | ").slice(0, 180));

  const notFoundRoutes = ["/does-not-exist", "/projects/not-a-slug", "/prototypes", "/prototypes/hybrid", "/prototypes/editorial", "/prototypes/showcase", "/prototypes/minimal", "/prototypes/review"];
  const notFoundStatuses = [];
  for (const p of notFoundRoutes) {
    const r = await fetch(`${BASE}${p}`);
    notFoundStatuses.push({ p, status: r.status });
  }
  check("invalid routes, invalid slugs and all prototype routes return 404", notFoundStatuses.every((r) => r.status === 404), JSON.stringify(notFoundStatuses));
  const notFoundHtml = await (await fetch(`${BASE}/does-not-exist`)).text();
  check("404 page has honest copy, home action and useful links", notFoundHtml.includes("This page") && notFoundHtml.includes("Back to home") && notFoundHtml.includes("/projects") && notFoundHtml.includes("/credentials"), "");

  const cv = await fetch(`${BASE}/cv/Muhammad-Azka-Hafizh-CV-Public.pdf`);
  const cvBuf = Buffer.from(await cv.arrayBuffer());
  check("public CV returns 200 application/pdf with PDF signature", cv.status === 200 && (cv.headers.get("content-type") ?? "").includes("pdf") && cvBuf.subarray(0, 5).toString() === "%PDF-", `bytes=${cvBuf.length}`);
  const privatePaths = [
    "/cv/Muhammad-Azka-Hafizh-CV.pdf",
    "/cv/CV.pdf",
    "/cv/Muhammad-Azka-Hafizh-CV-ATS.pdf",
    "/cv/Muhammad-Azka-Hafizh-CV-Modern.pdf",
    "/cv/Muhammad-Azka-Hafizh-CV-Private.pdf",
    "/cv/Muhammad-Azka-Hafizh-CV-ATS.docx",
    "/local-deliverables/CV/Muhammad-Azka-Hafizh-CV-ATS.pdf",
    "/.credentials-staging/ibm-introduction-large-language-models-preview.webp",
  ];
  const privateStatuses = [];
  for (const p of privatePaths) {
    const r = await fetch(`${BASE}${p}`);
    privateStatuses.push({ p, status: r.status });
  }
  check("private CV variants and staging assets return 404", privateStatuses.every((r) => r.status === 404), JSON.stringify(privateStatuses));

  // Privacy and restricted-name scan across every public route.
  const privacyMatches = [];
  const restrictedMatches = [];
  for (const route of allRoutes) {
    const { text } = await fetchText(`${BASE}${route}`);
    if (/\+\d[\d\s-]{8,}/.test(text) || /08[0-9]{8,}/.test(text)) privacyMatches.push({ route, kind: "phone-like" });
    for (const needle of ["C:\\Users", "C:/Users", ".credentials-staging", "local-deliverables", "auth.json", ".env.local", "GITHUB_TOKEN", "VERCEL_OIDC", "CV-ATS", "CV-Modern", "CV-Private"]) {
      if (text.includes(needle)) privacyMatches.push({ route, needle });
    }
    if (/finspace|qr[\s-]?flow/i.test(text)) restrictedMatches.push(route);
  }
  check("public HTML contains no phone, local paths, credential stores or private CV names", privacyMatches.length === 0, JSON.stringify(privacyMatches.slice(0, 6)));
  check("public HTML never names restricted repositories", restrictedMatches.length === 0, restrictedMatches.join(","));

  // GitHub API contract + live data.
  const apiRes = await fetch(`${BASE}/api/github`);
  const apiHeaders = {
    cache: apiRes.headers.get("cache-control") ?? "",
    vercelCache: apiRes.headers.get("x-vercel-cache") ?? "",
    age: apiRes.headers.get("age") ?? "",
    csp: Boolean(apiRes.headers.get("content-security-policy")),
  };
  const apiData = await apiRes.json();
  const apiKeys = Object.keys(apiData).sort().join(",");
  const apiRepoFields = new Set(
    apiData.repositories.flatMap((r) => Object.keys(r)),
  );
  const allowedRepoFields = ["id", "name", "description", "htmlUrl", "homepage", "primaryLanguage", "stars", "forks", "topics", "isFork", "isArchived", "createdAt", "updatedAt", "pushedAt", "license", "defaultBranch"];
  const unexpectedFields = [...apiRepoFields].filter((k) => !allowedRepoFields.includes(k));
  check("API response exposes only profile/repositories/statistics/status keys", apiKeys === "profile,repositories,statistics,status", apiKeys);
  check("API repositories contain only normalized public fields", unexpectedFields.length === 0 && apiData.repositories.every((r) => /^https:\/\/github\.com\/zkafizh\//.test(r.htmlUrl)), JSON.stringify(unexpectedFields));
  check("API live dataset has 6 eligible repos and 2 stars on originals", apiData.status.source === "live" && apiData.repositories.length === 6 && apiData.statistics.totalStarsOriginals === 2 && apiData.statistics.publicRepos === 6, JSON.stringify(apiData.statistics));
  check("API never includes restricted or private repository names", !/finspace|qr-flow|qrflow/i.test(JSON.stringify(apiData.repositories)), "");
  const apiCacheOk =
    apiHeaders.cache.includes("public") &&
    (apiHeaders.cache.includes("s-maxage=3600") ||
      apiHeaders.vercelCache.length > 0);
  check("API sets public cache-control/CDN caching and security headers", apiCacheOk && apiHeaders.csp, JSON.stringify(apiHeaders));

  // -------------------------------------------------------------------
  // 2. SEO / Open Graph / JSON-LD in rendered HTML
  // -------------------------------------------------------------------
  const ogChecks = [];
  const seoRoutes = ["/", "/projects", "/credentials", "/github", "/resume", ...SLUGS.map((s) => `/projects/${s}`)];
  for (const route of seoRoutes) {
    const html = await (await fetch(`${BASE}${route}`)).text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
    const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? "";
    const twitterImage = html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1] ?? "";
    const expectedCanonical = `https://zkafizh-portfolio.vercel.app${route === "/" ? "" : route}`;
    const hasJsonLd = html.includes('type="application/ld+json"');
    const isNoindex = html.includes('name="robots" content="noindex');
    let ogImageOk = false;
    if (ogImage) {
      const localPath = new URL(ogImage).pathname;
      const r = await fetch(`${BASE}${localPath}`);
      ogImageOk = r.status === 200 && (r.headers.get("content-type") ?? "").startsWith("image/");
    }
    ogChecks.push({
      route,
      ok: Boolean(title && description && canonical === expectedCanonical && ogImage && twitterImage && ogImageOk && hasJsonLd && !isNoindex),
      title,
      canonical,
      ogImage,
    });
  }
  check("all 14 routes have canonical, description, OG/Twitter image and are indexable", ogChecks.every((c) => c.ok), JSON.stringify(ogChecks.filter((c) => !c.ok).slice(0, 4)));
  const svgOg = ogChecks.filter((c) => /\.svg(\?|$)/.test(c.ogImage));
  check("no route advertises an SVG Open Graph image", svgOg.length === 0, JSON.stringify(svgOg.map((c) => ({ route: c.route, image: c.ogImage }))));
  const cinematicOg = ogChecks.find((c) => c.route === "/projects/cinematic-code-lyrics")?.ogImage ?? "";
  check("raster-media case study keeps its real poster as OG image", cinematicOg.endsWith("/images/cinematic-poster.webp"), cinematicOg);
  const homeHtmlAll = await (await fetch(`${BASE}/`)).text();
  const jsonLdBlocks = [...homeHtmlAll.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let jsonLdValid = false;
  try {
    jsonLdValid = jsonLdBlocks.length > 0 && jsonLdBlocks.every((b) => Boolean(JSON.parse(b)));
  } catch {
    jsonLdValid = false;
  }
  check("homepage JSON-LD blocks parse as valid JSON", jsonLdValid, `blocks=${jsonLdBlocks.length}`);

  // Internal link crawl and external link hygiene.
  const internalHrefs = new Set();
  const externalProblems = [];
  for (const route of seoRoutes) {
    const html = await (await fetch(`${BASE}${route}`)).text();
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
      const tag = match[0];
      const href = match[1];
      if (href.startsWith("/") && !href.startsWith("//")) {
        internalHrefs.add(href.split("#")[0].split("?")[0] || "/");
      }
      if (href.startsWith("javascript:")) externalProblems.push({ route, href });
      if (tag.includes('target="_blank"') && !(tag.includes("noopener") && /noreferrer/.test(tag))) {
        externalProblems.push({ route, href, rel: "missing noopener/noreferrer" });
      }
      if (/^http:\/\//i.test(href)) externalProblems.push({ route, href, rel: "insecure http" });
    }
  }
  internalHrefs.delete("");
  const linkStatuses = [];
  for (const href of [...internalHrefs].sort()) {
    if (href.startsWith("/_next/")) continue;
    const r = await fetch(`${BASE}${href}`, { redirect: "manual" });
    linkStatuses.push({ href, status: r.status });
  }
  check("every internal link in rendered pages resolves without redirects or errors", linkStatuses.every((l) => l.status === 200), JSON.stringify(linkStatuses.filter((l) => l.status !== 200).slice(0, 8)));
  check("external/new-tab links are https with noopener and noreferrer; no javascript: URLs", externalProblems.length === 0, JSON.stringify(externalProblems.slice(0, 5)));

  // -------------------------------------------------------------------
  // 3. Browser: fold contract, themes, hydration, CSP
  // -------------------------------------------------------------------
  for (const vp of [
    { name: "desktop 1440x900", width: 1440, height: 900, dpr: 1, mobile: false },
    { name: "laptop 1366x768", width: 1366, height: 768, dpr: 1, mobile: false },
    { name: "tablet 768x1024", width: 768, height: 1024, dpr: 1, mobile: false },
    { name: "mobile 390x844", width: 390, height: 844, dpr: 2, mobile: true },
    { name: "mobile 360x780", width: 360, height: 780, dpr: 2, mobile: true },
  ]) {
    await browser.setViewport(vp.width, vp.height, vp.dpr, vp.mobile);
    await browser.navigate(`${BASE}/`);
    await browser.setTheme("light");
    await sleep(180);
    const fold = await evaluate(`(() => {
      const vh = window.innerHeight;
      const pick = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), inFold: r.top >= 0 && r.bottom <= vh + 0.5 };
      };
      const work = document.querySelector("#work").getBoundingClientRect();
      return {
        vh,
        name: pick(".ph-hero-top .ph-kicker"),
        h1: pick("#ph-hero-title"),
        portrait: pick(".ph-portrait"),
        primaryCta: pick('.ph-hero-actions a[href="#work"]'),
        resume: pick('.ph-hero-actions a[href="/resume"]'),
        cv: pick('.ph-hero-actions a[href$="CV-Public.pdf"]'),
        workTop: Math.round(work.top),
        csp: window.__cspViolations?.length ?? 0,
      };
    })()`);
    check(`fold ${vp.name}: identity, headline, portrait, primary CTA, web resume and public CV visible`, fold.name?.inFold && fold.h1?.inFold && fold.portrait?.inFold && fold.primaryCta?.inFold && fold.resume?.inFold && fold.cv?.inFold, JSON.stringify(fold));
    check(`fold ${vp.name}: selected work starts inside first viewport and no CSP violations`, fold.workTop < fold.vh && fold.csp === 0, `workTop=${fold.workTop} vh=${fold.vh} csp=${fold.csp}`);
  }
  await collectCsp("home-fold");

  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await evaluate(`document.querySelector('.ph-top .ph-theme [data-theme-option="dark"]').click(); true`);
  await sleep(160);
  const darkState = await evaluate(`({ attr: document.documentElement.dataset.theme, mode: document.documentElement.dataset.themeMode, stored: localStorage.getItem("portfolio-theme"), meta: document.querySelectorAll('meta[name="theme-color"]').length, content: document.querySelector('meta[name="theme-color"]')?.content, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth })`);
  check("theme switches to dark, persists, updates a single theme-color meta", darkState.attr === "dark" && darkState.mode === "dark" && darkState.stored === "dark" && darkState.meta === 1 && darkState.content === "#11100D" && darkState.overflow === 0, JSON.stringify(darkState));
  await browser.reload();
  check("dark theme survives reload without flash and stays single-meta", (await evaluate(`document.documentElement.dataset.theme === "dark" && document.querySelectorAll('meta[name="theme-color"]').length === 1 && document.querySelector('meta[name="theme-color"]')?.content === "#11100D"`)));
  await browser.setScheme("light");
  await evaluate(`document.querySelector('.ph-top .ph-theme [data-theme-option="system"]').click(); true`);
  await sleep(160);
  const sysLight = await evaluate(`({ attr: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme"), content: document.querySelector('meta[name="theme-color"]')?.content })`);
  check("system mode resolves and follows OS light preference", sysLight.attr === "light" && sysLight.stored === "system" && sysLight.content === "#F7F3EA", JSON.stringify(sysLight));
  await browser.setScheme("dark");
  await sleep(160);
  check("system mode reacts live to OS dark preference change", (await evaluate(`document.documentElement.dataset.theme === "dark" && document.querySelector('meta[name="theme-color"]')?.content === "#11100D"`)));
  await browser.setScheme("light");
  await browser.setTheme("light");
  // Client-side navigation preserves theme.
  await evaluate(`document.querySelector('.ph-nav a[href="/projects"]').click(); true`);
  await sleep(700);
  check("theme persists across client-side navigation", (await evaluate(`location.pathname === "/projects" && document.documentElement.dataset.theme === "light" && !window.__cspViolations?.length`)), await evaluate(`location.pathname`));

  // -------------------------------------------------------------------
  // 4. Terminal restrictions, XSS safety, copy email
  // -------------------------------------------------------------------
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  const submitCommand = async (command) => {
    await setInput("#ph-terminal-input", command);
    await evaluate(`document.querySelector(".ph-term-form").requestSubmit(); true`);
    await sleep(80);
    return evaluate(`({ log: document.querySelector(".ph-term-log").textContent, input: document.querySelector("#ph-terminal-input").value, focused: document.activeElement === document.querySelector("#ph-terminal-input") })`);
  };
  let state = await submitCommand("help");
  check("terminal help returns the exact command set and keeps focus", state.log.includes("whoami · study · focus · status · contact · github · clear") && state.input === "" && state.focused, JSON.stringify(state));
  for (const [cmd, expected] of [
    ["whoami", "Muhammad Azka Hafizh"],
    ["study", "President University · Informatics"],
    ["focus", "AI automation · Game systems · Creative tooling"],
    ["status", "Open to internships and freelance work"],
    ["contact", "hafizhziyad@gmail.com"],
    ["github", "github.com/zkafizh"],
  ]) {
    const out = await submitCommand(cmd);
    check(`terminal ${cmd} returns verified value`, out.log.includes(expected), out.log.slice(-80));
  }
  const upper = await submitCommand("WHOAMI");
  check("terminal normalizes commands to lowercase", upper.log.includes("Muhammad Azka Hafizh"), "");
  const unknown = await submitCommand("Nope");
  check("terminal answers unknown commands honestly", unknown.log.includes("command not found: nope"), "");
  await submitCommand('<img src=x onerror="window.__xss=1">');
  const xssState = await evaluate(`({ xss: window.__xss === 1, injected: Boolean(document.querySelector(".ph-term-log img")), text: document.querySelector(".ph-term-log").textContent })`);
  check("terminal renders hostile input as inert text (no HTML execution)", !xssState.xss && !xssState.injected && xssState.text.includes("<img"), JSON.stringify({ xss: xssState.xss, injected: xssState.injected }));
  const maxLen = await evaluate(`document.querySelector("#ph-terminal-input").maxLength`);
  check("terminal input enforces the 32-character command limit", maxLen === 32, String(maxLen));
  const cleared = await submitCommand("clear");
  check("terminal clear resets the log", cleared.log.trim() === "", JSON.stringify(cleared));

  const mailto = await evaluate(`document.querySelector(".ph-email")?.getAttribute("href")`);
  check("contact email link is a mailto to the verified address", mailto === "mailto:hafizhziyad@gmail.com", mailto ?? "missing");
  await evaluate(`(() => { const b = document.querySelector('.ph-contact-actions button[data-copied]'); b.scrollIntoView({ block: "center", behavior: "instant" }); return true; })()`);
  await sleep(160);
  const pt = await evaluate(`(() => { const r = document.querySelector('.ph-contact-actions button[data-copied]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: pt.x, y: pt.y, button: "none" });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: pt.x, y: pt.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: pt.x, y: pt.y, button: "left", clickCount: 1 });
  await sleep(220);
  const copied = await evaluate(`(() => { const b = document.querySelector('.ph-contact-actions button[data-copied]'); return { copied: b.getAttribute("data-copied"), text: b.textContent, live: b.querySelector('[aria-live]')?.textContent }; })()`);
  check("copy email gives copied state and live-region announcement", copied.copied === "true" && copied.text.includes("Copied") && copied.live.includes("copied"), JSON.stringify(copied));

  // -------------------------------------------------------------------
  // 5. Homepage project stage: a11y, search, keyboard, all nine mappings
  // -------------------------------------------------------------------
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
  await pressKey("/", "Slash", 191);
  await sleep(100);
  check("`/` shortcut focuses project search", await evaluate(`document.activeElement === document.querySelector("#ph-stage-search")`));
  const ariaBase = await evaluate(`(() => {
    const tablist = document.querySelector('.ph-tabs[role="tablist"]');
    const tabs = Array.from(document.querySelectorAll('.ph-tabs [role="tab"]'));
    const selected = tabs.filter((t) => t.getAttribute("aria-selected") === "true");
    const tabbable = tabs.filter((t) => t.getAttribute("tabindex") === "0");
    const panel = document.querySelector('#ph-stage-panel[role="tabpanel"]');
    return {
      orientation: tablist?.getAttribute("aria-orientation"),
      label: tablist?.getAttribute("aria-label"),
      tabs: tabs.length,
      selected: selected.length,
      tabbable: tabbable.length,
      controls: tabs.every((t) => t.getAttribute("aria-controls") === "ph-stage-panel"),
      labelledby: panel?.getAttribute("aria-labelledby") === selected[0]?.id,
      describedby: document.querySelector("#ph-stage-search")?.getAttribute("aria-describedby") === "ph-stage-count",
    };
  })()`);
  check("stage uses ARIA tablist/tabpanel wiring with a single roving tab stop", ariaBase.orientation === "vertical" && ariaBase.tabs === 9 && ariaBase.selected === 1 && ariaBase.tabbable === 1 && ariaBase.controls && ariaBase.labelledby && ariaBase.describedby, JSON.stringify(ariaBase));
  await setInput("#ph-stage-search", "game");
  const gameCount = await evaluate(`({ tabs: document.querySelectorAll(".ph-tabs [role=tab]").length, count: document.querySelector("#ph-stage-count").textContent, live: document.querySelector("#ph-stage-count")?.getAttribute("aria-live") })`);
  check("stage search filters by discipline and announces a live count", gameCount.tabs === 2 && gameCount.count.includes("2 of 9") && gameCount.live === "polite", JSON.stringify(gameCount));
  await setInput("#ph-stage-search", "mobile academic");
  const multi = await evaluate(`({ tabs: document.querySelectorAll(".ph-tabs [role=tab]").length, title: document.querySelector(".ph-plate-title")?.textContent })`);
  check("stage multi-token search narrows to Campus Canteen", multi.tabs === 1 && multi.title === "Campus Canteen", JSON.stringify(multi));
  await pressKey("Escape", "Escape", 27);
  await sleep(100);
  check("Escape in a non-empty stage search clears the query", await evaluate(`document.querySelector("#ph-stage-search").value === "" && document.querySelectorAll(".ph-tabs [role=tab]").length === 9`));
  await setInput("#ph-stage-search", "zzzz");
  const empty = await evaluate(`({ title: document.querySelector(".ph-plate-empty-title")?.textContent, button: Array.from(document.querySelectorAll(".ph-plate-empty button")).some((b) => b.textContent.includes("Clear search")) })`);
  check("stage empty state is honest and offers a clear action", empty.title?.includes("No build matches") && empty.button, JSON.stringify(empty));
  await evaluate(`document.querySelector(".ph-plate-empty button").click(); true`);
  await sleep(150);
  const clearedStage = await evaluate(`({ value: document.querySelector("#ph-stage-search").value, focused: document.activeElement === document.querySelector("#ph-stage-search"), tabs: document.querySelectorAll(".ph-tabs [role=tab]").length })`);
  check("stage clear restores all 9 tabs and returns focus to search", clearedStage.value === "" && clearedStage.focused && clearedStage.tabs === 9, JSON.stringify(clearedStage));
  await evaluate(`document.querySelector('.ph-tabs [aria-selected="true"]').focus(); true`);
  await pressKey("ArrowDown", "ArrowDown", 40);
  await sleep(100);
  const arrowDown = await evaluate(`({ selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id, focused: document.activeElement?.id, title: document.querySelector(".ph-plate-title")?.textContent })`);
  check("stage ArrowDown moves selection and focus to the next project", arrowDown.selected === "ph-tab-survive-the-random-chaos" && arrowDown.focused === "ph-tab-survive-the-random-chaos" && arrowDown.title === "Survive the Random Chaos", JSON.stringify(arrowDown));
  await pressKey("ArrowUp", "ArrowUp", 38);
  await sleep(100);
  check("stage ArrowUp wraps selection back to the first project", (await evaluate(`document.querySelector('.ph-tabs [aria-selected="true"]')?.id === "ph-tab-obsidian-agent-bridge" && document.activeElement?.id === "ph-tab-obsidian-agent-bridge"`)));
  await pressKey("End", "End", 35);
  await sleep(100);
  const endState = await evaluate(`({ selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id, title: document.querySelector(".ph-plate-title")?.textContent, noMedia: Boolean(document.querySelector(".ph-nomedia")), metric: document.querySelector(".ph-metric-value")?.textContent })`);
  check("stage End selects Gas Leak Alert and shows its honest no-media state", endState.selected === "ph-tab-gas-leak-alert" && endState.noMedia && endState.metric === "Simulated", JSON.stringify(endState));
  await pressKey("Home", "Home", 36);
  await sleep(100);
  check("stage Home returns to the first project", (await evaluate(`document.querySelector(".ph-plate-title")?.textContent === "Obsidian Agent Bridge"`)));

  const tabIds = await evaluate(`Array.from(document.querySelectorAll(".ph-tabs [role=tab]")).map((t) => ({ id: t.id, slug: t.id.replace("ph-tab-", ""), title: t.querySelector(".ph-tab-title").textContent }))`);
  check("stage renders all 9 project tabs", tabIds.length === 9, tabIds.map((t) => t.slug).join(", "));
  const badTabs = [];
  for (const tab of tabIds) {
    await evaluate(`document.getElementById(${JSON.stringify(tab.id)}).click(); true`);
    await sleep(120);
    const info = await evaluate(`(() => {
      const panel = document.querySelector("#ph-stage-panel");
      const link = Array.from(panel.querySelectorAll("a")).find((a) => a.textContent.includes("Read case study"));
      const media = panel.querySelector(".ph-figure-frame img, .ph-figure-frame video");
      return { title: panel.querySelector(".ph-plate-title")?.textContent, href: link?.getAttribute("href"), hasMedia: Boolean(media), noMedia: Boolean(panel.querySelector(".ph-nomedia")) };
    })()`);
    const expectedNoMedia = tab.slug === "gas-leak-alert";
    if (info.title !== tab.title || info.href !== `/projects/${tab.slug}` || info.hasMedia === expectedNoMedia || info.noMedia !== expectedNoMedia) {
      badTabs.push({ tab: tab.slug, info });
    }
  }
  check("all 9 stage selections link to the matching case study with real media or no-media state", badTabs.length === 0, JSON.stringify(badTabs));
  await collectCsp("home-stage");

  // -------------------------------------------------------------------
  // 6. Mobile stage, mobile menu, focus trap, reduced motion
  // -------------------------------------------------------------------
  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  const mobileStage = await evaluate(`(() => {
    const tabs = Array.from(document.querySelectorAll(".ph-tabs [role=tab]"));
    const rects = tabs.map((t) => t.getBoundingClientRect());
    return {
      tabs: tabs.length,
      columns: new Set(rects.map((r) => Math.round(r.left))).size,
      minW: Math.round(Math.min(...rects.map((r) => r.width))),
      minH: Math.round(Math.min(...rects.map((r) => r.height))),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      xScrollers: Array.from(document.querySelectorAll("body *")).filter((el) => { const cs = getComputedStyle(el); return (cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1; }).length,
    };
  })()`);
  check("mobile stage uses two columns, 44px+ targets, zero overflow and no scrollers", mobileStage.tabs === 9 && mobileStage.columns === 2 && mobileStage.minH >= 43.5 && mobileStage.minW >= 100 && mobileStage.overflow === 0 && mobileStage.xScrollers === 0, JSON.stringify(mobileStage));
  await evaluate(`document.getElementById("ph-tab-cinematic-code-lyrics").scrollIntoView({ block: "center", behavior: "instant" }); document.getElementById("ph-tab-cinematic-code-lyrics").click(); true`);
  await sleep(350);
  check("mobile stage tap updates the evidence plate", (await evaluate(`document.querySelector(".ph-plate-title")?.textContent === "Cinematic Code Lyrics"`)));
  await evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
  await evaluate(`document.querySelector(".ph-menu-btn").click(); true`);
  await sleep(280);
  const menuOpen = await evaluate(`(() => {
    const panel = document.querySelector("#site-menu");
    return {
      exists: Boolean(panel),
      dialog: panel?.getAttribute("role") === "dialog" && panel?.getAttribute("aria-modal") === "true",
      labelled: Boolean(panel?.getAttribute("aria-label")),
      focusInside: panel ? panel.contains(document.activeElement) : false,
      mainInert: document.getElementById("main")?.hasAttribute("inert") ?? false,
      footerInert: document.getElementById("site-footer")?.hasAttribute("inert") ?? false,
      bodyOverflow: document.body.style.overflow,
      links: panel ? panel.querySelectorAll("a").length : 0,
      themeButtons: panel ? panel.querySelectorAll("[data-theme-option]").length : 0,
    };
  })()`);
  check("mobile menu is a labelled modal dialog with inert background and scroll lock", menuOpen.exists && menuOpen.dialog && menuOpen.labelled && menuOpen.focusInside && menuOpen.mainInert && menuOpen.footerInert && menuOpen.bodyOverflow === "hidden" && menuOpen.links >= 10 && menuOpen.themeButtons === 3, JSON.stringify(menuOpen));
  // Focus trap: move focus to the last focusable, Tab should wrap to first.
  const trap = await evaluate(`(() => {
    const panel = document.querySelector("#site-menu");
    const focusable = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
    focusable[focusable.length - 1].focus();
    return { first: focusable[0] === document.activeElement ? "first" : "other", count: focusable.length };
  })()`);
  await pressKey("Tab", "Tab", 9);
  await sleep(80);
  const wrapForward = await evaluate(`(() => {
    const panel = document.querySelector("#site-menu");
    const focusable = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
    return document.activeElement === focusable[0];
  })()`);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, modifiers: 8 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, modifiers: 8 });
  await sleep(80);
  const wrapBackward = await evaluate(`(() => {
    const panel = document.querySelector("#site-menu");
    const focusable = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
    return document.activeElement === focusable[focusable.length - 1];
  })()`);
  check("mobile menu traps Tab and Shift+Tab inside the panel", trap.count >= 12 && wrapForward && wrapBackward, JSON.stringify({ count: trap.count, wrapForward, wrapBackward }));
  await evaluate(`document.querySelector('#site-menu [data-theme-option="dark"]').click(); true`);
  await sleep(150);
  check("mobile menu theme switch applies dark and persists", (await evaluate(`document.documentElement.dataset.theme === "dark" && localStorage.getItem("portfolio-theme") === "dark"`)));
  await pressKey("Escape", "Escape", 27);
  await sleep(180);
  const menuClosed = await evaluate(`({ exists: Boolean(document.querySelector("#site-menu")), focusOnTrigger: document.activeElement === document.querySelector(".ph-menu-btn"), mainInert: document.getElementById("main")?.hasAttribute("inert"), bodyOverflow: document.body.style.overflow })`);
  check("Escape closes mobile menu and restores focus, inert and scroll", !menuClosed.exists && menuClosed.focusOnTrigger && !menuClosed.mainInert && menuClosed.bodyOverflow !== "hidden", JSON.stringify(menuClosed));
  await browser.setTheme("light");
  await evaluate(`document.querySelector(".ph-menu-btn").click(); true`);
  await sleep(200);
  await evaluate(`document.querySelector(".ph-sheet-close").click(); true`);
  await sleep(160);
  check("Close button closes menu and returns focus to trigger", await evaluate(`!document.querySelector("#site-menu") && document.activeElement === document.querySelector(".ph-menu-btn")`));
  await collectCsp("mobile-menu");

  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  const reduced = await evaluate(`(() => {
    const line = document.querySelector(".ph-h1-line");
    const cs = getComputedStyle(line);
    const html = getComputedStyle(document.documentElement);
    const de = document.documentElement;
    return {
      duration: cs.animationDuration,
      transition: getComputedStyle(document.querySelector(".ph-btn")).transitionDuration,
      scroll: html.scrollBehavior,
      visible: getComputedStyle(document.querySelector(".ph-hero-title")).visibility !== "hidden" && document.querySelector(".ph-hero-title").getBoundingClientRect().height > 0,
      overflow: de.scrollWidth - de.clientWidth,
    };
  })()`);
  check("reduced motion collapses animations/transitions and disables smooth scrolling", /^(1e-05s|1e-5s|0\.01ms|0s)$/.test(reduced.duration) && /^(1e-05s|1e-5s|0\.01ms|0s)$/.test(reduced.transition) && reduced.scroll === "auto" && reduced.visible && reduced.overflow === 0, JSON.stringify(reduced));
  await send("Emulation.setEmulatedMedia", { features: [] });

  // -------------------------------------------------------------------
  // 7. Projects explorer
  // -------------------------------------------------------------------
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/projects`);
  await browser.setTheme("light");
  check("projects explorer renders all 9 rows", (await evaluate(`document.querySelectorAll(".pl-item").length`)) === 9, "");
  await setInput("#project-search", "canteen");
  const pSearch = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, title: document.querySelector(".pl-title")?.textContent, count: document.querySelector(".result-count").textContent })`);
  check("projects search narrows to Campus Canteen with live count", pSearch.rows === 1 && pSearch.title?.includes("Campus Canteen") && pSearch.count.includes("1 of 9"), JSON.stringify(pSearch));
  await setInput("#project-search", "");
  await clickChip("Game");
  const pFilter = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, titles: Array.from(document.querySelectorAll(".pl-title")).map((x) => x.textContent.trim()), pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent })`);
  check("projects Game filter shows 2 game projects and pressed state", pFilter.rows === 2 && pFilter.pressed === "Game" && pFilter.titles.some((t) => t.includes("Survive")) && pFilter.titles.some((t) => t.includes("Coin")), JSON.stringify(pFilter));
  await clickChip("All");
  await setSelect("#project-sort", "name");
  const pSort = await evaluate(`Array.from(document.querySelectorAll(".pl-title")).map((x) => x.textContent.trim()).slice(0, 3)`);
  check("projects A–Z sort orders by title", pSort[0].startsWith("3D Coin Collector") && pSort[1].startsWith("AI Agent Workspace"), JSON.stringify(pSort));
  await setSelect("#project-sort", "featured");
  await setInput("#project-search", "zzzz");
  const pEmpty = await evaluate(`({ title: document.querySelector(".empty-title")?.textContent, rows: document.querySelectorAll(".pl-item").length, reset: Boolean(Array.from(document.querySelectorAll(".empty-state button")).find((b) => b.textContent.includes("Reset"))) })`);
  check("projects empty state appears and offers reset", pEmpty.title === "No projects match." && pEmpty.rows === 0 && pEmpty.reset, JSON.stringify(pEmpty));
  await evaluate(`document.querySelector(".empty-state button").click(); true`);
  await sleep(140);
  const pReset = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, focused: document.activeElement === document.querySelector("#project-search"), query: document.querySelector("#project-search").value })`);
  check("projects reset restores 9 rows and focus to search", pReset.rows === 9 && pReset.focused && pReset.query === "", JSON.stringify(pReset));
  const projectHrefs = await evaluate(`Array.from(new Set(Array.from(document.querySelectorAll('.pl-title a')).map((a) => a.getAttribute("href"))))`);
  check("projects explorer exposes all 9 case-study links", projectHrefs.length === 9 && projectHrefs.every((h) => SLUGS.includes(h.replace("/projects/", ""))), projectHrefs.join(","));
  await collectCsp("projects");

  // -------------------------------------------------------------------
  // 8. All nine case studies
  // -------------------------------------------------------------------
  const caseProblems = [];
  for (const slug of SLUGS) {
    await browser.navigate(`${BASE}/projects/${slug}`);
    await sleep(100);
    const info = await evaluate(`(() => ({
      title: document.querySelector("h1")?.textContent?.trim(),
      h1: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      sections: document.querySelectorAll(".cs-section").length,
      recordRows: document.querySelectorAll(".cs-record-row").length,
      media: Boolean(document.querySelector(".cs-media-frame img, .cs-media-frame video, .cs-hero-media .media-empty")),
      related: document.querySelectorAll(".cs-related-card").length,
      pager: document.querySelectorAll(".cs-pager-link").length,
      breadcrumb: document.querySelectorAll(".cs-crumbs a").length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }))()`);
    if (info.h1 !== 1 || info.main !== 1 || info.sections < 5 || info.recordRows < 7 || !info.media || info.related < 2 || info.pager !== 2 || info.breadcrumb !== 2 || info.overflow > 0 || !info.title || !info.canonical?.endsWith(`/projects/${slug}`)) {
      caseProblems.push({ slug, info });
    }
    if (slug === "ai-agent-workspace") {
      const ai = await evaluate(`({
        metrics: document.querySelectorAll(".cs-metrics > div").length,
        overview: document.querySelectorAll(".cs-overview > div").length,
        heroDiagram: Boolean(document.querySelector('.cs-media-frame img[src*="ai-workspace-architecture"]')),
        galleryItems: document.querySelectorAll(".cs-gallery-item").length,
      })`);
      check("AI Agent Workspace renders metrics, overview and the architecture hero diagram once", ai.metrics >= 3 && ai.overview >= 2 && ai.heroDiagram && ai.galleryItems === 0, JSON.stringify(ai));
    }
    if (slug === "gas-leak-alert") {
      const gas = await evaluate(`({ empty: Boolean(document.querySelector(".cs-hero-media .media-empty")), text: document.querySelector(".cs-hero-media .media-empty")?.textContent })`);
      check("Gas Leak Alert uses an honest no-media placeholder", gas.empty && gas.text.includes("simulation boundary"), JSON.stringify(gas));
    }
    if (slug === "cinematic-code-lyrics" || slug === "motion-graphics-agent-skill" || slug === "campus-canteen") {
      const media = await evaluate(`({ img: Boolean(document.querySelector(".cs-media-frame img")), naturalWidth: document.querySelector(".cs-media-frame img")?.naturalWidth ?? 0 })`);
      check(`${slug} case study renders real raster media`, media.img && media.naturalWidth > 0, JSON.stringify(media));
    }
  }
  check("all 9 case studies render template, record, related, pager, breadcrumb, canonical and zero overflow", caseProblems.length === 0, JSON.stringify(caseProblems));
  await collectCsp("case-studies");

  // -------------------------------------------------------------------
  // 9. Credentials explorer and certificate dialog
  // -------------------------------------------------------------------
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("light");
  const credBase = await evaluate(`({ rows: document.querySelectorAll(".cr-item").length, count: document.querySelector(".result-count").textContent })`);
  check("credentials renders all 12 documented records", credBase.rows === 12 && credBase.count.includes("12 of 12"), JSON.stringify(credBase));
  await setInput("#credential-search", "IBM");
  check("credentials search filters to 2 IBM records", (await evaluate(`document.querySelectorAll(".cr-item").length`)) === 2, "");
  await setInput("#credential-search", "");
  await clickChip("Business & professional");
  const credFilter = await evaluate(`({ rows: document.querySelectorAll(".cr-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent, count: document.querySelector(".result-count").textContent })`);
  check("credentials category filter narrows results with live count", credFilter.rows > 0 && credFilter.rows < 12 && credFilter.pressed.includes("Business & professional") && credFilter.count.includes("of 12"), JSON.stringify(credFilter));
  await clickChip("All");
  await setInput("#credential-search", "zzzz");
  const credEmpty = await evaluate(`({ title: document.querySelector(".empty-title")?.textContent, reset: Boolean(document.querySelector(".empty-state button")) })`);
  check("credentials empty state appears with reset", credEmpty.title === "No credentials match." && credEmpty.reset, JSON.stringify(credEmpty));
  await evaluate(`document.querySelector(".empty-state button").click(); true`);
  await sleep(140);
  check("credentials reset restores 12 records", (await evaluate(`document.querySelectorAll(".cr-item").length`)) === 12, "");

  await evaluate(`(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.scrollIntoView({ block: "center", behavior: "instant" }); b.focus(); b.click(); return true; })()`);
  await waitForCondition(`(() => { const img = document.querySelector(".cert-image"); return Boolean(img && img.complete && img.naturalWidth > 0); })()`, 8000, 100);
  const dialog = await evaluate(`(() => {
    const panel = document.querySelector(".cert-panel");
    return {
      open: Boolean(panel),
      role: document.querySelector(".cert-overlay")?.getAttribute("role"),
      modal: document.querySelector(".cert-overlay")?.getAttribute("aria-modal"),
      labelled: Boolean(document.querySelector("#certificate-dialog-title")),
      title: document.querySelector("#certificate-dialog-title")?.textContent,
      count: document.querySelector(".cert-count")?.textContent,
      focusInside: panel ? panel.contains(document.activeElement) : false,
      bodyOverflow: document.body.style.overflow,
      imageLoaded: document.querySelector(".cert-image")?.complete && document.querySelector(".cert-image")?.naturalWidth > 0,
    };
  })()`);
  check("certificate dialog opens with semantics, image, count, focus and scroll lock", dialog.open && dialog.role === "dialog" && dialog.modal === "true" && dialog.labelled && dialog.title && dialog.count.includes("1 of 12") && dialog.focusInside && dialog.bodyOverflow === "hidden" && dialog.imageLoaded, JSON.stringify(dialog));
  // Tab trap inside dialog: focus last visible button then Tab -> wraps inside panel.
  const dialogTrap = await evaluate(`(() => {
    const panel = document.querySelector(".cert-panel");
    const focusable = Array.from(panel.querySelectorAll('button:not([disabled]), a[href]')).filter((el) => el.offsetParent !== null);
    focusable[focusable.length - 1].focus();
    return { count: focusable.length };
  })()`);
  await pressKey("Tab", "Tab", 9);
  await sleep(80);
  check("certificate dialog keeps Tab focus inside the panel", await evaluate(`document.querySelector(".cert-panel").contains(document.activeElement)`), JSON.stringify(dialogTrap));
  await pressKey("ArrowRight", "ArrowRight", 39);
  await sleep(450);
  check("certificate ArrowRight navigates to the next record", (await evaluate(`document.querySelector(".cert-count")?.textContent`)) === "2 of 12", "");
  await pressKey("ArrowLeft", "ArrowLeft", 37);
  await sleep(450);
  check("certificate ArrowLeft returns to the first record", (await evaluate(`document.querySelector(".cert-count")?.textContent`)) === "1 of 12", "");
  await pressKey("Escape", "Escape", 27);
  await sleep(180);
  const dialogClosed = await evaluate(`({ open: Boolean(document.querySelector(".cert-overlay")), focusOnTrigger: document.activeElement?.textContent?.includes("Preview") ?? false, bodyOverflow: document.body.style.overflow })`);
  check("Escape closes certificate dialog and restores trigger focus and scroll", !dialogClosed.open && dialogClosed.focusOnTrigger && dialogClosed.bodyOverflow !== "hidden", JSON.stringify(dialogClosed));
  await collectCsp("credentials-dialog");

  // Mobile credential dialog footer navigation.
  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("light");
  await evaluate(`(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`);
  await sleep(650);
  const mobileDialog = await evaluate(`(() => {
    const overlay = document.querySelector(".cert-overlay").getBoundingClientRect();
    const panel = document.querySelector(".cert-panel").getBoundingClientRect();
    return {
      open: Boolean(document.querySelector(".cert-panel")),
      panelInViewport: panel.width <= window.innerWidth + 0.5 && panel.height <= window.innerHeight + 0.5,
      mobileNext: Array.from(document.querySelectorAll(".cert-nav.is-mobile")).some((b) => b.offsetParent !== null),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  })()`);
  check("mobile certificate dialog fits viewport and shows footer navigation", mobileDialog.open && mobileDialog.panelInViewport && mobileDialog.mobileNext && mobileDialog.overflow === 0, JSON.stringify(mobileDialog));
  await pressKey("Escape", "Escape", 27);
  await sleep(150);
  await collectCsp("credentials-mobile");

  // -------------------------------------------------------------------
  // 10. GitHub explorer (live)
  // -------------------------------------------------------------------
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/github`);
  await browser.setTheme("light");
  const ghBase = await evaluate(`({
    rows: document.querySelectorAll(".gh-item").length,
    count: document.querySelector(".result-count").textContent,
    freshness: document.querySelector(".gh-freshness")?.textContent,
    featured: document.querySelectorAll(".gh-featured-item").length,
    featuredLinks: Array.from(document.querySelectorAll(".gh-featured-item")).map((el) => el.querySelector('a[href^="/projects/"]')?.getAttribute("href") ?? null),
    bars: document.querySelectorAll(".gh-bars li").length,
    stats: document.querySelectorAll(".gh-stats > div").length,
  })`);
  check("GitHub live page shows 6 repositories, 3 featured repos, stats and language bars", ghBase.rows === 6 && ghBase.count.includes("6 of 6") && ghBase.freshness.includes("GitHub API") && ghBase.featured === 3 && ghBase.bars > 0 && ghBase.stats === 5, JSON.stringify({ ...ghBase, freshness: ghBase.freshness?.slice(0, 60) }));
  check("featured repository case-study links map to existing project routes", ghBase.featuredLinks.every((h) => h && SLUGS.includes(h.replace("/projects/", ""))), JSON.stringify(ghBase.featuredLinks));
  await setInput("#repo-search", "obsidian");
  const ghSearch = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, name: document.querySelector(".gh-name")?.textContent })`);
  check("GitHub search filters to obsidian-agent-bridge", ghSearch.rows === 1 && ghSearch.name === "obsidian-agent-bridge", JSON.stringify(ghSearch));
  await setInput("#repo-search", "");
  await clickChip("Forks");
  const ghForks = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent, empty: Boolean(document.querySelector(".empty-state")), emptyTitle: document.querySelector(".empty-title")?.textContent })`);
  check("GitHub Forks filter shows an honest empty state", ghForks.pressed.includes("Forks") && ghForks.rows === 0 && ghForks.empty && ghForks.emptyTitle === "No repositories match.", JSON.stringify(ghForks));
  await evaluate(`document.querySelector(".empty-state button").click(); true`);
  await sleep(140);
  await setSelect("#repo-language", "JavaScript");
  const ghLang = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, name: document.querySelector(".gh-name")?.textContent })`);
  check("GitHub language filter narrows to JavaScript", ghLang.rows === 1 && ghLang.name === "cinematic-code-lyrics", JSON.stringify(ghLang));
  await setSelect("#repo-language", "all");
  await setSelect("#repo-sort", "name");
  const ghSort = await evaluate(`Array.from(document.querySelectorAll(".gh-name")).map((x) => x.textContent.trim())`);
  const sortedGh = [...ghSort].sort((a, b) => a.localeCompare(b));
  check("GitHub A–Z sort orders repositories by name", JSON.stringify(ghSort) === JSON.stringify(sortedGh), ghSort.join(", "));
  check("GitHub page does not render restricted repository names", !/finspace|qr-flow|qrflow/i.test(await evaluate(`document.body.textContent`)), "");
  await collectCsp("github");

  // -------------------------------------------------------------------
  // 11. Resume, 404, sitemap, internal routes
  // -------------------------------------------------------------------
  await browser.navigate(`${BASE}/resume`);
  await browser.setTheme("light");
  const resume = await evaluate(`({
    sections: document.querySelectorAll(".page-section").length,
    school: document.querySelector(".res-entry h3")?.textContent,
    projects: document.querySelectorAll(".res-project").length,
    credentials: document.querySelectorAll(".res-credential").length,
    download: document.querySelector('a[href$="CV-Public.pdf"]')?.getAttribute("href"),
    title: document.querySelector("h1")?.textContent,
  })`);
  check("resume renders 5 sections, 5 selected projects, credentials, public CV link and school", resume.sections === 5 && resume.school === "President University" && resume.projects === 5 && resume.credentials > 0 && resume.download?.endsWith("CV-Public.pdf") && resume.title?.includes("Muhammad Azka"), JSON.stringify(resume));
  await collectCsp("resume");

  const internalStatuses = [];
  for (const p of allRoutes) {
    const r = await fetch(`${BASE}${p}`);
    internalStatuses.push({ p, status: r.status });
  }
  check(`all ${allRoutes.length} internal routes return 200`, internalStatuses.every((s) => s.status === 200), JSON.stringify(internalStatuses.filter((s) => s.status !== 200)));

  check("no CSP violations observed in any audited browser flow", cspViolations.length === 0, JSON.stringify(cspViolations.slice(0, 4)));
  const unexpectedConsole = browser.consoleErrors.filter((e) => !/favicon|Download the React DevTools/i.test(e));
  check("no console errors or hydration warnings during browser flows", unexpectedConsole.length === 0, JSON.stringify(unexpectedConsole.slice(0, 5)));
} finally {
  const summary = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    total: results.length,
    passed: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass).length,
    checks: results,
    cspViolations,
    consoleMessages: [...browser.consoleErrors].slice(0, 20),
  };
  fs.writeFileSync(OUT, JSON.stringify(summary, null, 2));
  await browser.close();
  console.log(`TOTAL ${summary.passed}/${summary.total} passed, ${summary.failed} failed`);
  if (summary.failed > 0) process.exitCode = 1;
}
