// Phase G.1 cross-browser verification: Chromium, Firefox, and WebKit via
// Playwright. Covers all 14 sitemap routes + 404, desktop/mobile, light/dark,
// homepage typography/portrait, stage, explorers, terminal, certificate dialog,
// mobile menu, theme persistence, media, reduced motion, overflow and console
// errors. WebKit is not native Safari; emulation is not physical-device testing.
//
// Usage (production server running on 3100):
//   PLAYWRIGHT_MODULE=<path to playwright package> node scripts/phase-g1-browsers.mjs
// Optional:
//   BROWSERS=chromium,firefox,webkit
//   EVIDENCE_DIR=docs/evidence/phase-g1 (default)

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g1");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "browser-results.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const modulePath = process.env.PLAYWRIGHT_MODULE;
if (!modulePath) {
  console.error("Set PLAYWRIGHT_MODULE to the local playwright package directory");
  process.exit(1);
}
const require = createRequire(import.meta.url);
const playwright = require(modulePath);
const playwrightVersion = (() => {
  try {
    return require(path.join(modulePath, "package.json")).version;
  } catch {
    return "unknown";
  }
})();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const ENGINES = (process.env.BROWSERS ?? "chromium,firefox,webkit")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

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
const SITE_ROUTES = ["/", "/projects", "/credentials", "/github", "/resume", ...SLUGS.map((s) => `/projects/${s}`)];
const NOT_FOUND_ROUTE = "/does-not-exist";
const ALL_ROUTES = [...SITE_ROUTES, NOT_FOUND_ROUTE];

const results = [];
function check(engine, name, pass, detail = "") {
  results.push({
    engine,
    name: `${engine} ${name}`,
    pass: Boolean(pass),
    detail: String(detail).slice(0, 500),
  });
  console.log(`${pass ? "PASS" : "FAIL"} [${engine}] ${name}${detail ? ` :: ${String(detail).slice(0, 180)}` : ""}`);
}

const probe = `(() => {
  const de = document.documentElement;
  const body = document.body;
  const vw = window.innerWidth;
  const cw = de.clientWidth;
  const isVisible = (el) => {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  };
  const scrollerKind = (el) => {
    let cur = el.parentElement;
    while (cur && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      if (cs.overflowX === "auto" || cs.overflowX === "scroll") return "scrollable";
      if (cs.overflowX === "hidden" || cs.overflowX === "clip") return "clipped";
      cur = cur.parentElement;
    }
    return null;
  };
  const beyond = [];
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest(".sr-only")) continue;
    const cs = getComputedStyle(el);
    if (!isVisible(el) || cs.position === "fixed") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > cw + 1 || r.left < -1) {
      beyond.push({ tag: el.tagName, cls: String(el.className || "").slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), clip: scrollerKind(el) });
    }
  }
  const xScrollers = [];
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1.5) {
      xScrollers.push({ tag: el.tagName, cls: String(el.className || "").slice(0, 60), cw: el.clientWidth, sw: el.scrollWidth });
    }
  }
  const clippedText = [];
  for (const el of document.querySelectorAll("body *")) {
    if (!el.textContent || !el.textContent.trim() || el.closest(".sr-only")) continue;
    const cs = getComputedStyle(el);
    if (!isVisible(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.right > cw + 1) continue;
    if ((cs.overflowX === "hidden" || cs.overflowX === "clip") && el.scrollWidth > el.clientWidth + 1.5 && el.clientWidth > 0) {
      const hasBlockChild = Array.from(el.children).some((c) => c.getBoundingClientRect().width > el.clientWidth + 1.5);
      if (!hasBlockChild) clippedText.push({ tag: el.tagName, cls: String(el.className || "").slice(0, 60), cw: el.clientWidth, sw: el.scrollWidth });
    }
  }
  const h1 = document.querySelector("h1");
  const portrait = document.querySelector(".ph-portrait-img");
  const images = Array.from(document.images).map((img) => ({
    src: img.getAttribute("src"),
    complete: img.complete,
    nw: img.naturalWidth,
    loading: img.getAttribute("loading") || "",
  }));
  const videos = Array.from(document.querySelectorAll("video")).map((video) => ({
    poster: video.getAttribute("poster"),
    sources: Array.from(video.querySelectorAll("source")).map((s) => s.getAttribute("src")),
    controls: video.hasAttribute("controls"),
    preload: video.getAttribute("preload"),
    label: video.getAttribute("aria-label") || "",
  }));
  return {
    title: document.title,
    theme: de.dataset.theme,
    lang: de.lang,
    h1: document.querySelectorAll("h1").length,
    main: document.querySelectorAll("main").length,
    h1Text: h1 ? h1.textContent.trim().replace(/\\s+/g, " ").slice(0, 120) : "",
    h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
    bodyFont: body ? getComputedStyle(body).fontFamily : "",
    h1Lines: document.querySelectorAll(".ph-h1-line").length,
    portrait: portrait ? { complete: portrait.complete, nw: portrait.naturalWidth, alt: portrait.getAttribute("alt") || "" } : null,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    documentOverflow: de.scrollWidth - cw,
    bodyOverflow: body.scrollWidth - cw,
    innerWidth: vw,
    clientWidth: cw,
    beyondCount: beyond.length,
    beyond: beyond.slice(0, 4),
    xScrollers: xScrollers.slice(0, 4),
    clippedTextCount: clippedText.length,
    clippedText: clippedText.slice(0, 4),
    brokenImages: images.filter((i) => !i.complete || !i.nw).map((i) => i.src),
    imageCount: images.length,
    videos,
    hasEmptyMedia: Boolean(document.querySelector(".media-empty, .ph-nomedia")),
    fontsReady: document.fonts.status === "loaded",
    supportsLightDark: CSS.supports("color", "light-dark(#000,#fff)"),
  };
})()`;

async function attachEvents(page, tracker) {
  page.on("console", (msg) => {
    const text = msg.text();
    if (msg.type() === "error") tracker.errors.push(text);
    if ((msg.type() === "error" || msg.type() === "warning") && /hydrat/i.test(text)) tracker.hydration.push(text);
  });
  page.on("pageerror", (err) => tracker.errors.push(`pageerror: ${String(err)}`));
  page.on("response", (res) => {
    if (res.url().startsWith(BASE) && res.status() >= 400) {
      tracker.badResponses.push({ url: res.url().replace(BASE, ""), status: res.status() });
    }
  });
  page.on("request", (req) => {
    if (req.url().includes("_rsc") && req.url().includes("/resume")) {
      tracker.requests.push(req.url().replace(BASE, ""));
    }
  });
}

async function primeLazyImages(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const imgs = Array.from(document.images);
    for (const img of imgs) {
      if (img.complete && img.naturalWidth > 0) continue;
      img.scrollIntoView({ block: "center" });
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        if (img.complete) return finish();
        img.addEventListener("load", finish, { once: true });
        img.addEventListener("error", finish, { once: true });
        setTimeout(finish, 900);
      });
      await sleep(25);
    }
    window.scrollTo(0, 0);
    await sleep(50);
  });
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), null, { timeout: 9000 }).catch(() => {});
  await sleep(50);
}

function cleanErrorsForRoute(route, errors) {
  if (route !== NOT_FOUND_ROUTE) return errors;
  return errors.filter((e) => !/404|Failed to load resource|Not Found/i.test(e));
}

function cleanBadResponsesForRoute(route, responses) {
  if (route !== NOT_FOUND_ROUTE) return responses;
  return responses.filter((r) => !(r.url === NOT_FOUND_ROUTE && r.status === 404));
}

async function newContextPage(browser, options = {}) {
  const {
    width = 1440,
    height = 900,
    mobile = false,
    theme = null,
    reducedMotion = null,
    seedTheme = true,
  } = options;
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    ...(reducedMotion ? { reducedMotion } : {}),
  });
  if (seedTheme && theme) {
    await context.addInitScript((mode) => {
      try {
        window.localStorage.setItem("portfolio-theme", mode);
      } catch {}
    }, theme);
  }
  const page = await context.newPage();
  const tracker = { errors: [], hydration: [], badResponses: [], requests: [] };
  await attachEvents(page, tracker);
  return { context, page, tracker };
}

async function routeSweep(browser, engine) {
  const matrix = [];
  const problems = [];
  const alwaysErrors = [];
  const alwaysHydration = [];

  for (const layout of [
    { key: "desktop", width: 1440, height: 900, mobile: false },
    { key: "mobile", width: 390, height: 844, mobile: true },
  ]) {
    for (const theme of ["light", "dark"]) {
      const { context, page, tracker } = await newContextPage(browser, {
        width: layout.width,
        height: layout.height,
        mobile: layout.mobile,
        theme,
      });
      const comboProblems = [];
      const checkMedia = theme === "light";
      for (const route of ALL_ROUTES) {
        tracker.errors.length = 0;
        tracker.hydration.length = 0;
        tracker.badResponses.length = 0;
        tracker.requests.length = 0;
        const response = await page.goto(`${BASE}${route}`, { waitUntil: "load", timeout: 45000 });
        await page.evaluate(() => document.fonts.ready).catch(() => {});
        await sleep(120);
        if (checkMedia) await primeLazyImages(page);
        const info = await page.evaluate(probe);
        const status = response?.status() ?? 0;
        const errors = cleanErrorsForRoute(route, tracker.errors);
        const badResponses = cleanBadResponsesForRoute(route, tracker.badResponses);
        const resumePrefetch = tracker.requests.length;
        const expectedStatus = route === NOT_FOUND_ROUTE ? 404 : 200;
        const homeTypography =
          route !== "/" ||
          (/newsreader/i.test(info.h1Font) &&
            /geist/i.test(info.bodyFont) &&
            info.h1Lines === 2 &&
            info.portrait?.complete === true &&
            info.portrait?.nw > 0);
        const canonicalOk = route === NOT_FOUND_ROUTE || Boolean(info.canonical);
        const videoBad = info.videos.filter(
          (v) => !v.poster || v.sources.length === 0 || v.sources.some((s) => !s) || !v.controls || !v.label || v.preload !== "none",
        );
        const entry = {
          engine,
          layout: layout.key,
          theme,
          route,
          status,
          title: info.title,
          h1: info.h1,
          main: info.main,
          h1Text: info.h1Text,
          h1Font: info.h1Font,
          bodyFont: info.bodyFont,
          h1Lines: info.h1Lines,
          portrait: info.portrait,
          canonical: info.canonical,
          description: info.description,
          documentOverflow: info.documentOverflow,
          bodyOverflow: info.bodyOverflow,
          beyondCount: info.beyondCount,
          beyond: info.beyond,
          xScrollers: info.xScrollers,
          clippedTextCount: info.clippedTextCount,
          clippedText: info.clippedText,
          imageCount: info.imageCount,
          mediaChecked: checkMedia,
          brokenImages: checkMedia ? info.brokenImages : [],
          resumePrefetchRequests: resumePrefetch,
          videos: info.videos,
          hasEmptyMedia: info.hasEmptyMedia,
          consoleErrors: errors.slice(0, 3),
          hydrationWarnings: tracker.hydration.slice(0, 3),
          badResponses: badResponses.slice(0, 3),
          pass:
            status === expectedStatus &&
            info.h1 === 1 &&
            info.main === 1 &&
            Boolean(info.title) &&
            info.theme === theme &&
            info.documentOverflow <= 0 &&
            info.bodyOverflow <= 0 &&
            info.beyondCount === 0 &&
            info.xScrollers.length === 0 &&
            info.clippedTextCount === 0 &&
            info.imageCount >= 0 &&
            (!checkMedia || info.brokenImages.length === 0) &&
            videoBad.length === 0 &&
            homeTypography &&
            canonicalOk &&
            Boolean(info.description) &&
            errors.length === 0 &&
            tracker.hydration.length === 0 &&
            badResponses.length === 0 &&
            (route !== "/" || resumePrefetch === 0),
        };
        matrix.push(entry);
        alwaysErrors.push(...errors.map((e) => ({ route: `${layout.key}/${theme}${route}`, error: e })));
        alwaysHydration.push(...tracker.hydration.map((e) => ({ route: `${layout.key}/${theme}${route}`, error: e })));
        if (!entry.pass) {
          comboProblems.push({
            route,
            status,
            h1: info.h1,
            main: info.main,
            title: info.title,
            theme: info.theme,
            docOverflow: info.documentOverflow,
            bodyOverflow: info.bodyOverflow,
            beyond: info.beyond.slice(0, 2),
            xScrollers: info.xScrollers,
            clipped: info.clippedText,
            brokenImages: info.brokenImages,
            videoBad,
            homeTypography,
            canonicalOk,
            description: Boolean(info.description),
            errors: errors.slice(0, 2),
            hydration: tracker.hydration.slice(0, 2),
            badResponses: badResponses.slice(0, 2),
          });
        }
      }
      problems.push(...comboProblems);
      check(
        engine,
        `${layout.key} ${theme}: all 15 routes render with status, h1/main, theme, canonical/description, 0 overflow/clipping/broken media/console/hydration errors`,
        comboProblems.length === 0,
        JSON.stringify(comboProblems.slice(0, 3)),
      );
      await context.close();
    }
  }

  check(engine, "homepage emits zero /resume RSC prefetch requests in all 4 viewport/theme combos", matrix.filter((r) => r.route === "/").every((r) => r.resumePrefetchRequests === 0), JSON.stringify(matrix.filter((r) => r.route === "/").map((r) => ({ layout: r.layout, theme: r.theme, resumePrefetchRequests: r.resumePrefetchRequests }))));
  check(
    engine,
    "homepage typography (Newsreader + Geist), two hero lines, portrait loaded and fonts ready in all 4 viewport/theme combos",
    matrix
      .filter((r) => r.route === "/")
      .every(
        (r) =>
          /newsreader/i.test(r.h1Font) &&
          /geist/i.test(r.bodyFont) &&
          r.h1Lines === 2 &&
          r.portrait?.complete &&
          r.portrait?.nw > 0,
      ),
    JSON.stringify(matrix.filter((r) => r.route === "/").map((r) => ({ layout: r.layout, theme: r.theme, h1Font: r.h1Font, bodyFont: r.bodyFont, portrait: r.portrait }))),
  );
  check(engine, "console and hydration errors across all route visits: 0", alwaysErrors.length === 0 && alwaysHydration.length === 0, JSON.stringify({ errors: alwaysErrors.slice(0, 4), hydration: alwaysHydration.slice(0, 4) }));

  const passed = matrix.filter((r) => r.pass).length;
  console.log(`[${engine}] route matrix ${passed}/${matrix.length} passed`);
  return {
    matrix,
    summary: { total: matrix.length, passed, failed: matrix.length - passed },
  };
}

async function interactions(browser, engine) {
  // Desktop interactions.
  const desktop = await newContextPage(browser, { width: 1440, height: 900, theme: null, seedTheme: false });
  const { context: dctx, page, tracker } = desktop;
  const dErrors = [];
  const dHydration = [];
  const flush = () => {
    if (tracker.errors.length) dErrors.push(...tracker.errors.splice(0));
    if (tracker.hydration.length) dHydration.push(...tracker.hydration.splice(0));
  };

  try {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
    await page.reload({ waitUntil: "networkidle" });
    // Homepage typography and portrait.
    const home = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const portrait = document.querySelector(".ph-portrait-img");
      const em = h1?.querySelector("em");
      return {
        h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
        bodyFont: getComputedStyle(document.body).fontFamily,
        lines: document.querySelectorAll(".ph-h1-line").length,
        emStyle: em ? getComputedStyle(em).fontStyle : "",
        portrait: portrait ? { complete: portrait.complete, nw: portrait.naturalWidth, src: portrait.currentSrc || portrait.src } : null,
        fonts: Array.from(document.fonts).filter((f) => f.status === "loaded").map((f) => f.family),
      };
    });
    check(engine, "desktop homepage uses Newsreader display, italic accent, Geist UI and loaded portrait", /newsreader/i.test(home.h1Font) && /geist/i.test(home.bodyFont) && home.lines === 2 && home.emStyle === "italic" && home.portrait?.complete && home.portrait?.nw > 0, JSON.stringify(home));

    // Stage: all 9 selections + mappings + media/no-media.
    await page.waitForSelector(".ph-tabs [role=tab]");
    const tabsCount = await page.locator(".ph-tabs [role=tab]").count();
    const stageProblems = [];
    const titles = new Set();
    for (const slug of SLUGS) {
      await page.locator(`#ph-tab-${slug}`).click();
      await sleep(140);
      const info = await page.evaluate(() => {
        const selected = document.querySelector('.ph-tabs [role="tab"][aria-selected="true"]');
        const panel = document.querySelector("#ph-stage-panel");
        const img = document.querySelector(".ph-figure img");
        const primary = document.querySelector(".ph-plate-actions a.ph-btn-primary");
        return {
          selectedId: selected?.id || "",
          panelLabelledBy: panel?.getAttribute("aria-labelledby") || "",
          title: document.querySelector(".ph-plate-title")?.textContent?.trim() || "",
          href: primary?.getAttribute("href") || "",
          nomedia: Boolean(document.querySelector(".ph-nomedia")),
          mediaSrc: img?.getAttribute("src") || "",
          imageOk: img ? img.complete && img.naturalWidth > 0 : null,
        };
      });
      if (info.title) titles.add(info.title);
      const expectedOk =
        info.selectedId === `ph-tab-${slug}` &&
        info.panelLabelledBy === `ph-tab-${slug}` &&
        info.href === `/projects/${slug}` &&
        Boolean(info.title) &&
        (slug === "gas-leak-alert" ? info.nomedia && !info.mediaSrc : info.imageOk === true);
      if (!expectedOk) stageProblems.push({ slug, ...info });
    }
    check(engine, "interactive stage has 9 tabs and selecting each maps to its case study, title, tabpanel and real/no-media state", tabsCount === 9 && titles.size === 9 && stageProblems.length === 0, JSON.stringify({ tabsCount, titles: titles.size, stageProblems: stageProblems.slice(0, 3) }));

    // Stage keyboard + search + empty/clear/focus.
    await page.locator("#ph-tab-obsidian-agent-bridge").click();
    await page.locator("#ph-tab-obsidian-agent-bridge").focus();
    await page.keyboard.press("ArrowDown");
    await sleep(120);
    const arrow = await page.evaluate(() => ({
      selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id,
      tabindexes: Array.from(document.querySelectorAll('.ph-tabs [role="tab"]')).map((t) => t.getAttribute("tabindex")),
    }));
    await page.keyboard.press("End");
    await sleep(100);
    const endSel = await page.evaluate(() => document.querySelector('.ph-tabs [aria-selected="true"]')?.id);
    await page.keyboard.press("Home");
    await sleep(100);
    const homeSel = await page.evaluate(() => document.querySelector('.ph-tabs [aria-selected="true"]')?.id);
    const rovingOk =
      arrow.selected === "ph-tab-survive-the-random-chaos" &&
      arrow.tabindexes.filter((v) => v === "0").length === 1 &&
      arrow.tabindexes.filter((v) => v === "-1").length === 8 &&
      endSel === "ph-tab-gas-leak-alert" &&
      homeSel === "ph-tab-obsidian-agent-bridge";
    check(engine, "stage roving tabindex and ArrowDown/End/Home keyboard navigation", rovingOk, JSON.stringify({ arrow, endSel, homeSel }));

    await page.evaluate(() => document.activeElement?.blur());
    await page.keyboard.press("/");
    await sleep(100);
    const slashFocus = await page.evaluate(() => document.activeElement?.id);
    await page.fill("#ph-stage-search", "game");
    await sleep(140);
    const gameTabs = await page.locator(".ph-tabs [role=tab]").count();
    const gameCount = await page.locator("#ph-stage-count").textContent();
    await page.fill("#ph-stage-search", "zzzz");
    await sleep(140);
    const empty = await page.evaluate(() => ({
      tabs: document.querySelectorAll(".ph-tabs [role=tab]").length,
      title: document.querySelector(".ph-plate-empty-title")?.textContent?.trim() || document.querySelector(".ph-plate-empty")?.textContent?.trim().slice(0, 80) || "",
      button: Boolean(document.querySelector(".ph-plate-empty button")),
    }));
    if (empty.button) await page.locator(".ph-plate-empty button").click();
    await sleep(140);
    const cleared = await page.evaluate(() => ({
      tabs: document.querySelectorAll(".ph-tabs [role=tab]").length,
      focus: document.activeElement?.id || "",
      query: document.querySelector("#ph-stage-search")?.value,
    }));
    await page.fill("#ph-stage-search", "game");
    await sleep(80);
    await page.press("#ph-stage-search", "Escape");
    await sleep(80);
    const escapeClear = await page.evaluate(() => ({ query: document.querySelector("#ph-stage-search")?.value, tabs: document.querySelectorAll(".ph-tabs [role=tab]").length }));
    check(engine, "stage `/` shortcut, search filter, live count, empty state, clear focus restoration and Escape clear", slashFocus === "ph-stage-search" && gameTabs === 2 && /2 of 9/i.test(gameCount || "") && empty.tabs === 0 && empty.button && cleared.tabs === 9 && cleared.focus === "ph-stage-search" && cleared.query === "" && escapeClear.query === "" && escapeClear.tabs === 9, JSON.stringify({ slashFocus, gameTabs, gameCount, empty, cleared, escapeClear }));

    // Terminal commands + bounded history.
    await page.fill("#ph-terminal-input", "help");
    await page.locator(".ph-term-run").click();
    await sleep(100);
    const help = await page.evaluate(() => ({
      log: document.querySelector(".ph-term-log")?.textContent || "",
      focus: document.activeElement?.id || "",
    }));
    await page.fill("#ph-terminal-input", "whoami");
    await page.press("#ph-terminal-input", "Enter");
    await sleep(60);
    const who = await page.locator(".ph-term-log").textContent();
    await page.fill("#ph-terminal-input", "zzzz");
    await page.press("#ph-terminal-input", "Enter");
    await sleep(60);
    const unknown = await page.locator(".ph-term-log").textContent();
    if (help.log.includes("contact · github · clear") && help.focus === "ph-terminal-input" && (who || "").includes("Muhammad Azka") && (unknown || "").includes("command not found")) {
      // clear first so the history bound counts only the burst below
      await page.fill("#ph-terminal-input", "clear");
      await page.press("#ph-terminal-input", "Enter");
      await sleep(60);
    }
    for (let i = 0; i < 55; i += 1) {
      await page.fill("#ph-terminal-input", `x${i}`);
      await page.press("#ph-terminal-input", "Enter");
    }
    await sleep(120);
    const bounded = await page.evaluate(() => ({
      entries: document.querySelectorAll(".ph-term-log .ph-term-row").length,
      first: document.querySelector(".ph-term-log .ph-term-row .ph-term-cmd")?.textContent || "",
      last: Array.from(document.querySelectorAll(".ph-term-log .ph-term-row .ph-term-cmd")).at(-1)?.textContent || "",
      focus: document.activeElement?.id || "",
    }));
    await page.fill("#ph-terminal-input", "clear");
    await page.press("#ph-terminal-input", "Enter");
    await sleep(80);
    const afterClear = await page.locator(".ph-term-log .ph-term-row").count();
    check(engine, "terminal help/whoami/unknown/clear works, retains focus, and history is bounded to 50 entries", help.log.includes("contact · github · clear") && help.focus === "ph-terminal-input" && (who || "").includes("Muhammad Azka") && (unknown || "").includes("command not found") && bounded.entries === 50 && bounded.last === "x54" && bounded.focus === "ph-terminal-input" && afterClear === 0, JSON.stringify({ helpOk: help.log.includes("contact · github · clear"), helpFocus: help.focus, bounded, afterClear }));

    // Projects explorer: search/filter/sort/keyboard/empty/reset.
    await page.goto(`${BASE}/projects`, { waitUntil: "networkidle" });
    const pRows0 = await page.locator(".pl-item").count();
    await page.fill("#project-search", "canteen");
    await sleep(120);
    const pSearch = await page.evaluate(() => ({ rows: document.querySelectorAll(".pl-item").length, title: document.querySelector(".pl-title")?.textContent?.trim() || "", count: document.querySelector(".result-count")?.textContent || "" }));
    await page.fill("#project-search", "");
    await sleep(100);
    await page.locator(".chip", { hasText: "Game" }).first().click();
    await sleep(120);
    const pGame = await page.evaluate(() => ({ rows: document.querySelectorAll(".pl-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent?.trim() || "", titles: Array.from(document.querySelectorAll(".pl-title")).map((e) => e.textContent?.trim() || "") }));
    await page.locator(".chip", { hasText: "All" }).first().click();
    await sleep(100);
    await page.locator(".chip", { hasText: "Web" }).first().focus();
    await page.keyboard.press("Enter");
    await sleep(120);
    const pKeyboard = await page.evaluate(() => ({ rows: document.querySelectorAll(".pl-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent?.trim() || "" }));
    await page.locator(".chip", { hasText: "All" }).first().click();
    await sleep(100);
    await page.selectOption("#project-sort", "name");
    await sleep(120);
    const pSort = await page.locator(".pl-title").allTextContents();
    await page.selectOption("#project-sort", "featured");
    await page.fill("#project-search", "zzzz");
    await sleep(140);
    const pEmpty = await page.evaluate(() => ({ title: document.querySelector(".empty-title")?.textContent || "", rows: document.querySelectorAll(".pl-item").length, reset: Boolean(Array.from(document.querySelectorAll(".empty-state button")).find((b) => (b.textContent || "").includes("Reset"))) }));
    if (pEmpty.reset) await page.locator(".empty-state button").click();
    await sleep(160);
    const pReset = await page.evaluate(() => ({ rows: document.querySelectorAll(".pl-item").length, focus: document.activeElement?.id || "", query: document.querySelector("#project-search")?.value }));
    check(engine, "projects explorer search, chip filter, keyboard activation, A–Z sort, empty/reset focus", pRows0 === 9 && pSearch.rows === 1 && pSearch.title.includes("Campus Canteen") && pSearch.count.includes("1 of 9") && pGame.rows === 2 && pGame.pressed === "Game" && pGame.titles.some((t) => t.includes("Survive")) && pGame.titles.some((t) => t.includes("Coin")) && pKeyboard.rows > 0 && pKeyboard.pressed === "Web" && pSort[0]?.trim().startsWith("3D Coin Collector") && pSort[1]?.trim().startsWith("AI Agent Workspace") && pEmpty.title === "No projects match." && pEmpty.rows === 0 && pEmpty.reset && pReset.rows === 9 && pReset.focus === "project-search" && pReset.query === "", JSON.stringify({ pRows0, pSearch, pGame, pKeyboard, pSort: pSort.slice(0, 3), pEmpty, pReset }));

    // Credentials explorer + certificate dialog desktop.
    await page.goto(`${BASE}/credentials`, { waitUntil: "networkidle" });
    const cRows0 = await page.locator(".cr-item").count();
    await page.fill("#credential-search", "zzzz");
    await sleep(140);
    const cEmpty = await page.evaluate(() => ({ rows: document.querySelectorAll(".cr-item").length, title: document.querySelector(".empty-title")?.textContent || "", reset: Boolean(document.querySelector(".empty-state button")) }));
    if (cEmpty.reset) await page.locator(".empty-state button").click();
    await sleep(160);
    const cReset = await page.evaluate(() => ({ rows: document.querySelectorAll(".cr-item").length, focus: document.activeElement?.id || "" }));
    await page.locator(".chip").nth(1).click();
    await sleep(140);
    const cFilter = await page.evaluate(() => ({ rows: document.querySelectorAll(".cr-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent?.trim() || "" }));
    await page.locator(".chip", { hasText: "All" }).first().click();
    await sleep(140);
    const previewBtn = page.locator(".cr-actions button", { hasText: "Preview" }).first();
    await previewBtn.click();
    await sleep(750);
    const dialog1 = await page.evaluate(() => {
      const panel = document.querySelector(".cert-panel");
      const img = document.querySelector(".cert-image");
      const focusables = panel ? Array.from(panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null) : [];
      return {
        open: Boolean(document.querySelector(".cert-overlay")),
        role: document.querySelector(".cert-overlay")?.getAttribute("role") || "",
        modal: document.querySelector(".cert-overlay")?.getAttribute("aria-modal") || "",
        title: document.querySelector("#certificate-dialog-title")?.textContent?.trim() || "",
        count: document.querySelector(".cert-count")?.textContent?.trim() || "",
        focusInside: panel?.contains(document.activeElement) || false,
        imageLoaded: img ? img.complete && img.naturalWidth > 0 : false,
        focusables: focusables.length,
        bodyOverflow: document.body.style.overflow,
      };
    });
    await page.keyboard.press("ArrowRight");
    await sleep(350);
    const dialog2 = await page.evaluate(() => ({ title: document.querySelector("#certificate-dialog-title")?.textContent?.trim() || "", count: document.querySelector(".cert-count")?.textContent?.trim() || "" }));
    // Focus trap: focus last and Tab should wrap to first.
    await page.evaluate(() => {
      const panel = document.querySelector(".cert-panel");
      const focusables = Array.from(panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
      focusables[focusables.length - 1]?.focus();
    });
    await page.keyboard.press("Tab");
    await sleep(80);
    const dialogTrap = await page.evaluate(() => {
      const panel = document.querySelector(".cert-panel");
      const focusables = Array.from(panel.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
      return { wrapped: document.activeElement === focusables[0], focusInside: panel?.contains(document.activeElement) || false };
    });
    await page.keyboard.press("Escape");
    await sleep(180);
    const dialogClosed = await page.evaluate(() => ({
      open: Boolean(document.querySelector(".cert-overlay")),
      focusPreview: (document.activeElement?.textContent || "").includes("Preview"),
      bodyOverflow: document.body.style.overflow,
    }));
    check(engine, "credentials explorer search/reset/category filter and certificate dialog open/image/ArrowRight/focus trap/Escape restore", cRows0 === 12 && cEmpty.rows === 0 && cEmpty.title === "No credentials match." && cEmpty.reset && cReset.rows === 12 && cReset.focus === "credential-search" && cFilter.rows > 0 && cFilter.rows < 12 && cFilter.pressed !== "All" && dialog1.open && dialog1.role === "dialog" && dialog1.modal === "true" && Boolean(dialog1.title) && dialog1.focusInside && dialog1.imageLoaded && dialog1.bodyOverflow === "hidden" && dialog2.title !== dialog1.title && dialogTrap.wrapped && dialogClosed.open === false && dialogClosed.focusPreview && dialogClosed.bodyOverflow !== "hidden", JSON.stringify({ cRows0, cEmpty, cReset, cFilter, dialog1, dialog2, dialogTrap, dialogClosed }));

    // GitHub explorer (live or fallback must still be a valid explorer).
    await page.goto(`${BASE}/github`, { waitUntil: "networkidle" });
    const gRows0 = await page.locator(".gh-item").count();
    const gFresh = await page.locator(".gh-freshness").textContent();
    await page.fill("#repo-search", "obsidian");
    await sleep(140);
    const gSearch = await page.evaluate(() => ({ rows: document.querySelectorAll(".gh-item").length, name: document.querySelector(".gh-name")?.textContent?.trim() || "" }));
    await page.fill("#repo-search", "");
    await sleep(100);
    await page.locator(".chip", { hasText: "Forks" }).first().click();
    await sleep(140);
    const gForks = await page.evaluate(() => ({ rows: document.querySelectorAll(".gh-item").length, title: document.querySelector(".empty-title")?.textContent || "", reset: Boolean(document.querySelector(".empty-state button")) }));
    if (gForks.reset) await page.locator(".empty-state button").click();
    await sleep(160);
    const gReset = await page.evaluate(() => ({ rows: document.querySelectorAll(".gh-item").length, focus: document.activeElement?.id || "" }));
    await page.locator(".chip", { hasText: "Originals" }).first().focus();
    await page.keyboard.press("Enter");
    await sleep(120);
    const gKey = await page.evaluate(() => ({ pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent?.trim() || "", rows: document.querySelectorAll(".gh-item").length }));
    check(engine, "GitHub explorer rows, freshness label, search, Forks empty/reset and keyboard filter", gRows0 >= 4 && Boolean(gFresh && /GitHub API|Snapshot/i.test(gFresh)) && gSearch.rows === 1 && gSearch.name.includes("obsidian-agent-bridge") && gForks.rows === 0 && gForks.title === "No repositories match." && gForks.reset && gReset.rows === gRows0 && gReset.focus === "repo-search" && gKey.pressed.startsWith("Originals") && gKey.rows > 0, JSON.stringify({ gRows0, gFresh, gSearch, gForks, gReset, gKey }));

    // Case-study media (real media + honest no-media).
    await page.goto(`${BASE}/projects/cinematic-code-lyrics`, { waitUntil: "networkidle" });
    await primeLazyImages(page);
    const cin = await page.evaluate(() => {
      const video = document.querySelector("video");
      return {
        video: video ? {
          src: video.currentSrc || video.querySelector("source")?.getAttribute("src") || "",
          poster: video.getAttribute("poster") || "",
          controls: video.hasAttribute("controls"),
          preload: video.getAttribute("preload"),
          label: video.getAttribute("aria-label") || "",
        } : null,
        imgs: Array.from(document.querySelectorAll(".cs-hero-media img, .cs-gallery-item img")).map((x) => ({ complete: x.complete, nw: x.naturalWidth, src: x.getAttribute("src") })),
        broken: Array.from(document.images).filter((x) => !x.complete || !x.naturalWidth).length,
      };
    });
    await page.goto(`${BASE}/projects/gas-leak-alert`, { waitUntil: "networkidle" });
    const gas = await page.evaluate(() => ({
      empty: Boolean(document.querySelector(".media-empty, .ph-nomedia")),
      text: document.querySelector(".media-empty, .ph-nomedia")?.textContent?.trim().slice(0, 120) || "",
    }));
    check(engine, "case-study media: Cinematic video/source/poster and real images load; Gas Leak shows honest no-media state", Boolean(cin.video) && cin.video.src.includes("cinematic-preview.mp4") && Boolean(cin.video.poster) && cin.video.controls && cin.video.preload === "none" && Boolean(cin.video.label) && cin.imgs.length > 0 && cin.imgs.every((i) => i.complete && i.nw > 0) && cin.broken === 0 && gas.empty && gas.text.length > 0, JSON.stringify({ cin, gas }));

    // Theme switch + reload persistence.
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.locator(".ph-top .ph-theme [data-theme-option='dark']").click();
    await sleep(140);
    const darkImmediate = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
    await page.reload({ waitUntil: "networkidle" });
    const darkReload = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
    await page.locator(".ph-top .ph-theme [data-theme-option='light']").click();
    await sleep(120);
    const lightImmediate = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
    check(engine, "theme switch to dark/light applies and persists across reload", darkImmediate.theme === "dark" && darkImmediate.stored === "dark" && darkReload.theme === "dark" && darkReload.stored === "dark" && lightImmediate.theme === "light" && lightImmediate.stored === "light", JSON.stringify({ darkImmediate, darkReload, lightImmediate }));
    flush();
  } finally {
    await dctx.close();
  }

  // Mobile menu, theme persistence, mobile certificate dialog.
  const mobile = await newContextPage(browser, { width: 390, height: 844, mobile: true, theme: null, seedTheme: false });
  const { context: mctx, page: mp, tracker: mtracker } = mobile;
  const mErrors = [];
  const mHydration = [];
  const mflush = () => {
    if (mtracker.errors.length) mErrors.push(...mtracker.errors.splice(0));
    if (mtracker.hydration.length) mHydration.push(...mtracker.hydration.splice(0));
  };
  try {
    await mp.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await mp.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
    await mp.reload({ waitUntil: "networkidle" });
    const mHome = await mp.evaluate(() => {
      const h1 = document.querySelector("h1");
      const portrait = document.querySelector(".ph-portrait-img");
      return {
        h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
        lines: document.querySelectorAll(".ph-h1-line").length,
        portraitOk: portrait ? portrait.complete && portrait.naturalWidth > 0 : false,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cols: (() => {
          const tabs = Array.from(document.querySelectorAll(".ph-tabs [role=tab]")).map((t) => t.getBoundingClientRect());
          return { count: tabs.length, columns: new Set(tabs.map((r) => Math.round(r.left))).size };
        })(),
      };
    });
    await mp.locator(".ph-menu-btn").click();
    await sleep(260);
    const menu = await mp.evaluate(() => {
      const panel = document.querySelector("#site-menu");
      const focusables = panel ? Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null) : [];
      return {
        exists: Boolean(panel),
        role: panel?.getAttribute("role") || "",
        modal: panel?.getAttribute("aria-modal") || "",
        labelled: Boolean(panel?.getAttribute("aria-label")),
        focusInside: panel?.contains(document.activeElement) || false,
        mainInert: document.getElementById("main")?.hasAttribute("inert") ?? false,
        footerInert: document.getElementById("site-footer")?.hasAttribute("inert") ?? false,
        bodyOverflow: document.body.style.overflow,
        links: panel ? panel.querySelectorAll("a").length : 0,
        themeButtons: panel ? panel.querySelectorAll("[data-theme-option]").length : 0,
        focusables: focusables.length,
      };
    });
    // Trap forward: focus last, Tab wraps to first.
    await mp.evaluate(() => {
      const panel = document.querySelector("#site-menu");
      const f = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      f[f.length - 1]?.focus();
    });
    await mp.keyboard.press("Tab");
    await sleep(80);
    const trap = await mp.evaluate(() => {
      const panel = document.querySelector("#site-menu");
      const f = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      return document.activeElement === f[0];
    });
    await mp.locator('#site-menu [data-theme-option="dark"]').click();
    await sleep(140);
    const menuTheme = await mp.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
    await mp.keyboard.press("Escape");
    await sleep(180);
    const menuClosed = await mp.evaluate(() => ({
      exists: Boolean(document.querySelector("#site-menu")),
      focusTrigger: document.activeElement === document.querySelector(".ph-menu-btn"),
      mainInert: document.getElementById("main")?.hasAttribute("inert") ?? false,
      bodyOverflow: document.body.style.overflow,
    }));
    await mp.reload({ waitUntil: "networkidle" });
    const mobilePersist = await mp.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
    check(engine, "mobile homepage typography/portrait/overflow, menu modal/trap/theme/scroll lock/Escape restore and theme persistence", /newsreader/i.test(mHome.h1Font) && mHome.lines === 2 && mHome.portraitOk && mHome.overflow <= 0 && mHome.cols.count === 9 && mHome.cols.columns === 2 && menu.exists && menu.role === "dialog" && menu.modal === "true" && menu.labelled && menu.focusInside && menu.mainInert && menu.footerInert && menu.bodyOverflow === "hidden" && menu.links >= 10 && menu.themeButtons === 3 && trap && menuTheme.theme === "dark" && menuTheme.stored === "dark" && !menuClosed.exists && menuClosed.focusTrigger && !menuClosed.mainInert && menuClosed.bodyOverflow !== "hidden" && mobilePersist.theme === "dark" && mobilePersist.stored === "dark", JSON.stringify({ mHome, menu, trap, menuTheme, menuClosed, mobilePersist }));

    // Mobile certificate dialog fit + footer navigation.
    await mp.goto(`${BASE}/credentials`, { waitUntil: "networkidle" });
    await mp.locator(".cr-actions button", { hasText: "Preview" }).first().click();
    await sleep(700);
    const mDialog = await mp.evaluate(() => {
      const panel = document.querySelector(".cert-panel");
      const img = document.querySelector(".cert-image");
      const r = panel?.getBoundingClientRect();
      const navs = Array.from(document.querySelectorAll(".cert-pager .cert-nav")).map((b) => ({ display: getComputedStyle(b).display, rect: b.getBoundingClientRect() }));
      return {
        open: Boolean(document.querySelector(".cert-overlay")),
        vw: document.documentElement.clientWidth,
        vh: window.innerHeight,
        panel: r ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height } : null,
        title: document.querySelector("#certificate-dialog-title")?.textContent?.trim() || "",
        count: document.querySelector(".cert-count")?.textContent?.trim() || "",
        imageOk: img ? img.complete && img.naturalWidth > 0 : false,
        mobileNavs: navs.filter((n) => n.display !== "none").length,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    const nextBtn = mp.locator('.cert-pager button[aria-label="Next certificate"]');
    if (await nextBtn.count()) {
      await nextBtn.click();
      await sleep(350);
    }
    const mDialog2 = await mp.evaluate(() => ({ title: document.querySelector("#certificate-dialog-title")?.textContent?.trim() || "", count: document.querySelector(".cert-count")?.textContent?.trim() || "" }));
    await mp.keyboard.press("Escape");
    await sleep(180);
    const mDialogClosed = await mp.evaluate(() => ({
      open: Boolean(document.querySelector(".cert-overlay")),
      focusPreview: (document.activeElement?.textContent || "").includes("Preview"),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    }));
    const fits = mDialog.panel && mDialog.panel.left >= -1 && mDialog.panel.top >= -1 && mDialog.panel.right <= mDialog.vw + 1 && mDialog.panel.bottom <= mDialog.vh + 1;
    check(engine, "mobile certificate dialog opens/loads image fits viewport with footer nav, Next changes certificate, Escape restores focus", mDialog.open && fits && mDialog.imageOk && mDialog.mobileNavs >= 2 && mDialog.overflow <= 0 && mDialog2.title !== mDialog.title && mDialogClosed.open === false && mDialogClosed.focusPreview && mDialogClosed.overflow <= 0, JSON.stringify({ mDialog, fits, mDialog2, mDialogClosed }));
    mflush();
  } finally {
    await mctx.close();
  }

  check(engine, "desktop and mobile interaction flows produced 0 console, page, or hydration errors", dErrors.length === 0 && dHydration.length === 0 && mErrors.length === 0 && mHydration.length === 0, JSON.stringify({ desktopErrors: dErrors.slice(0, 3), desktopHydration: dHydration.slice(0, 3), mobileErrors: mErrors.slice(0, 3), mobileHydration: mHydration.slice(0, 3) }));

  // Reduced motion.
  const rm = await newContextPage(browser, { width: 1440, height: 900, theme: "light", reducedMotion: "reduce" });
  try {
    await rm.page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const reduced = await rm.page.evaluate(() => {
      const line = document.querySelector(".ph-h1-line");
      const title = document.querySelector(".ph-hero-title");
      const btn = document.querySelector(".ph-btn");
      return {
        animation: line ? getComputedStyle(line).animationDuration : "",
        transition: btn ? getComputedStyle(btn).transitionDuration : "",
        scroll: getComputedStyle(document.documentElement).scrollBehavior,
        visible: Boolean(title && getComputedStyle(title).visibility !== "hidden" && title.getBoundingClientRect().height > 0),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        activeAnimations: document.getAnimations().filter((a) => a.playState === "running").length,
      };
    });
    const collapsed = /^(1e-05s|1e-5s|0\.01ms|0s|0\.00001s)$/;
    check(engine, "prefers-reduced-motion collapses animation/transition, sets scroll-behavior auto and keeps content visible with no overflow", collapsed.test(reduced.animation) && collapsed.test(reduced.transition) && reduced.scroll === "auto" && reduced.visible && reduced.overflow <= 0, JSON.stringify(reduced));
    check(engine, "reduced-motion view produced 0 console or hydration errors", rm.tracker.errors.length === 0 && rm.tracker.hydration.length === 0, JSON.stringify({ errors: rm.tracker.errors.slice(0, 3), hydration: rm.tracker.hydration.slice(0, 3) }));
  } finally {
    await rm.context.close();
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  playwrightVersion,
  engines: {},
  results,
  notes: "Chromium/Firefox/WebKit are Playwright browser builds. WebKit is not native Safari; browser emulation is not physical-device testing.",
};

try {
  for (const name of ENGINES) {
    if (!playwright[name]) throw new Error(`unknown engine ${name}`);
    const browser = await playwright[name].launch({ headless: true });
    const version = browser.version();
    report.engines[name] = { version };
    console.log(`=== ${name} ${version} ===`);
    const before = results.length;
    try {
      const sweep = await routeSweep(browser, name);
      report.engines[name].routes = sweep.summary;
      report.engines[name].routeMatrix = sweep.matrix;
      await interactions(browser, name);
    } catch (error) {
      check(name, "engine suite completed without runner error", false, String(error.stack ?? error).slice(0, 500));
      report.engines[name].runnerError = String(error.stack ?? error);
    }
    const engineResults = results.slice(before);
    report.engines[name].checks = {
      total: engineResults.length,
      passed: engineResults.filter((r) => r.pass).length,
      failed: engineResults.filter((r) => !r.pass).length,
    };
    await browser.close();
  }
  report.summary = {
    total: results.length,
    passed: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass).length,
    routeMatrixTotal: Object.values(report.engines).reduce((s, e) => s + (e.routes?.total ?? 0), 0),
    routeMatrixPassed: Object.values(report.engines).reduce((s, e) => s + (e.routes?.passed ?? 0), 0),
  };
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(`SUMMARY ${JSON.stringify(report.summary)}`);
  if (report.summary.failed > 0) process.exitCode = 1;
} catch (error) {
  report.error = String(error.stack ?? error);
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  throw error;
}
