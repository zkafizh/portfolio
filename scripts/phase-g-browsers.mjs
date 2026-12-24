// Phase G cross-browser verification via Playwright (Chromium available locally;
// Firefox/WebKit are probed and reported unavailable without installing).
// Usage (with production server running on 3100):
//   PLAYWRIGHT_MODULE=<path to playwright package> node scripts/phase-g-browsers.mjs
// Writes docs/evidence/phase-g/browser-results.json.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const OUT = path.join(process.cwd(), "docs", "evidence", "phase-g", "browser-results.json");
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

const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: String(detail).slice(0, 400) });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` :: ${String(detail).slice(0, 160)}` : ""}`);
}

const SLUGS = [
  "obsidian-agent-bridge", "survive-the-random-chaos", "cinematic-code-lyrics",
  "motion-graphics-agent-skill", "ppm-printing-service", "campus-canteen",
  "ai-agent-workspace", "coin-collector", "gas-leak-alert",
];
const routes = [
  "/", "/projects", "/credentials", "/github", "/resume",
  ...SLUGS.map((s) => `/projects/${s}`),
  "/does-not-exist",
];

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  playwrightVersion,
  browsers: {},
  chromium: { checks: results },
  notes: "Chromium is Playwright-bundled Chromium, separate from Edge CDP runs. WebKit is not native Safari; Firefox/WebKit binaries were not installed. Browser emulation is not physical-device testing.",
};

async function probeBrowser(name) {
  try {
    const options = { headless: true };
    if (name === "chromium" && process.env.CHROMIUM_EXECUTABLE) {
      options.executablePath = process.env.CHROMIUM_EXECUTABLE;
    }
    const browser = await playwright[name].launch(options);
    const version = browser.version();
    await browser.close();
    return { available: true, version };
  } catch (error) {
    const message = String(error.message ?? error)
      .split("\n")[0]
      .replaceAll(os.homedir(), "home:")
      .replaceAll(os.homedir().replaceAll("\\", "/"), "home:");
    return { available: false, error: message.slice(0, 240) };
  }
}

async function runChromium() {
  const browser = await playwright.chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
  });
  report.browsers.chromium = { available: true, version: browser.version() };
  const errors = [];

  async function newPage({ width, height, theme, mobile = false, seedTheme = true }) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: mobile ? 2 : 1,
      isMobile: mobile,
      hasTouch: mobile,
    });
    if (seedTheme) {
      await context.addInitScript((mode) => {
        try {
          window.localStorage.setItem("portfolio-theme", mode);
        } catch {}
      }, theme);
    }
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(String(err)));
    return { context, page };
  }

  // 1. Route sweep: desktop + mobile, light + dark.
  for (const layout of [
    { key: "desktop", width: 1440, height: 900, mobile: false },
    { key: "mobile", width: 390, height: 844, mobile: true },
  ]) {
    for (const theme of ["light", "dark"]) {
      const { context, page } = await newPage({ width: layout.width, height: layout.height, theme, mobile: layout.mobile });
      const problems = [];
      for (const route of routes) {
        errors.length = 0;
        await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
        const info = await page.evaluate(() => ({
          h1: document.querySelectorAll("h1").length,
          main: document.querySelectorAll("main").length,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          title: document.title,
          theme: document.documentElement.dataset.theme,
          scrollHeight: document.documentElement.scrollHeight,
        }));
        const relevantErrors = errors.filter((e) => !(route === "/does-not-exist" && /404/.test(e)));
        if (info.h1 !== 1 || info.main !== 1 || info.overflow > 0 || !info.title || info.theme !== theme || relevantErrors.length > 0) {
          problems.push({ route, info, errors: relevantErrors.slice(0, 2) });
        }
      }
      check(`Chromium ${layout.key} ${theme}: all 15 routes have 1 h1/main, theme, title, no overflow and no console errors`, problems.length === 0, JSON.stringify(problems.slice(0, 3)));
      await context.close();
    }
  }

  // 2. Interactions in Chromium (desktop light).
  errors.length = 0;
  {
    const { context, page } = await newPage({ width: 1440, height: 900, theme: "light", seedTheme: false });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
    await page.reload({ waitUntil: "networkidle" });
    await page.fill("#ph-terminal-input", "help");
    await page.click(".ph-term-run");
    const help = await page.textContent(".ph-term-log");
    check("Chromium terminal help works and retains focus", help.includes("contact · github · clear") && (await page.evaluate(() => document.activeElement?.id === "ph-terminal-input")));
    await page.keyboard.press("/");
    await page.fill("#ph-stage-search", "game");
    await page.waitForTimeout(150);
    const game = await page.locator(".ph-tabs [role=tab]").count();
    check("Chromium stage `/` shortcut and game filter yield 2 tabs", game === 2, String(game));
    await page.fill("#ph-stage-search", "zzzz");
    await page.waitForTimeout(120);
    await page.click(".ph-plate-empty button");
    await page.waitForTimeout(120);
    const cleared = await page.evaluate(() => ({
      tabs: document.querySelectorAll(".ph-tabs [role=tab]").length,
      focus: document.activeElement?.id,
    }));
    check("Chromium stage empty state clear restores 9 tabs and focus", cleared.tabs === 9 && cleared.focus === "ph-stage-search", JSON.stringify(cleared));
    await page.locator('.ph-tabs [aria-selected="true"]').focus();
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(120);
    const arrow = await page.evaluate(() => ({
      selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id,
      title: document.querySelector(".ph-plate-title")?.textContent,
    }));
    check("Chromium stage ArrowDown selects Survive the Random Chaos", arrow.selected === "ph-tab-survive-the-random-chaos" && arrow.title === "Survive the Random Chaos", JSON.stringify(arrow));

    // Theme switch + persistence.
    await page.click('.ph-top .ph-theme [data-theme-option="dark"]');
    await page.waitForTimeout(120);
    await page.reload({ waitUntil: "networkidle" });
    check("Chromium theme switch to dark persists after reload", (await page.evaluate(() => document.documentElement.dataset.theme === "dark" && localStorage.getItem("portfolio-theme") === "dark")));

    // Certificate dialog.
    await page.goto(`${BASE}/credentials`, { waitUntil: "networkidle" });
    await page.locator(".cr-actions button", { hasText: "Preview" }).first().click();
    await page.waitForTimeout(650);
    const dialog = await page.evaluate(() => ({
      open: Boolean(document.querySelector(".cert-overlay")),
      focusInside: document.querySelector(".cert-panel")?.contains(document.activeElement),
      image: document.querySelector(".cert-image")?.complete && document.querySelector(".cert-image")?.naturalWidth > 0,
    }));
    check("Chromium certificate dialog opens, focuses inside and loads the image", dialog.open && dialog.focusInside && dialog.image, JSON.stringify(dialog));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(160);
    check("Chromium Escape closes certificate dialog and restores focus", await page.evaluate(() => !document.querySelector(".cert-overlay") && document.activeElement?.textContent?.includes("Preview")));
    await context.close();
  }

  // 3. Mobile menu + dialog + reduced motion.
  errors.length = 0;
  {
    const { context, page } = await newPage({ width: 390, height: 844, theme: "light", mobile: true, seedTheme: false });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
    await page.reload({ waitUntil: "networkidle" });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.click(".ph-menu-btn");
    await page.waitForTimeout(250);
    const menu = await page.evaluate(() => {
      const panel = document.querySelector("#site-menu");
      return {
        open: Boolean(panel),
        focusInside: panel?.contains(document.activeElement),
        inert: document.getElementById("main")?.hasAttribute("inert"),
        overflow: document.body.style.overflow,
      };
    });
    check("Chromium mobile menu opens with focus trap state, inert main and scroll lock", menu.open && menu.focusInside && menu.inert && menu.overflow === "hidden", JSON.stringify(menu));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(160);
    check("Chromium Escape closes mobile menu and restores trigger focus", await page.evaluate(() => !document.querySelector("#site-menu") && document.activeElement?.classList.contains("ph-menu-btn")));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const reduced = await page.evaluate(() => ({
      duration: getComputedStyle(document.querySelector(".ph-h1-line")).animationDuration,
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
    }));
    check("Chromium reduced-motion collapses animation and smooth scroll", /^(1e-05s|0s|0\.01ms)$/.test(reduced.duration) && reduced.scroll === "auto", JSON.stringify(reduced));
    await context.close();
  }

  check("Chromium flow produced no console or page errors", errors.length === 0, JSON.stringify(errors.slice(0, 4)));
  await browser.close();
}

try {
  await runChromium();
  for (const name of ["firefox", "webkit"]) {
    report.browsers[name] = { ...(await probeBrowser(name)), estimatedInstallDownloadMiB: name === "firefox" ? 90 : 95 };
  }
  report.chromium.summary = {
    total: results.length,
    passed: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass).length,
  };
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report.browsers, null, 2));
  console.log(`TOTAL ${report.chromium.summary.passed}/${report.chromium.summary.total} passed, ${report.chromium.summary.failed} failed`);
  if (report.chromium.summary.failed > 0) process.exitCode = 1;
} catch (error) {
  report.error = String(error.stack ?? error);
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  throw error;
}
