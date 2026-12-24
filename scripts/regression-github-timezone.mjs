// Regression: deterministic GitHub repository dates across server/browser time zones.
//
// Run against a production build started with TZ=UTC:
//   TZ=UTC VERCEL_ENV=production PORT=3100 npm run start
//   PLAYWRIGHT_MODULE=<path to playwright package> \
//   BROWSERS=chromium,firefox,webkit npm run test:timezone
//
// Optional: PROTO_BASE, EVIDENCE_DIR.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const modulePath = process.env.PLAYWRIGHT_MODULE;
if (!modulePath) {
  console.error("Set PLAYWRIGHT_MODULE to the local playwright package directory");
  process.exit(1);
}
const require = createRequire(import.meta.url);
const playwright = require(modulePath);
const engines = (process.env.BROWSERS ?? "chromium")
  .split(",")
  .map((entry) => entry.trim())
  .filter(Boolean);
const OUT = process.env.EVIDENCE_DIR
  ? path.resolve(process.cwd(), process.env.EVIDENCE_DIR, "timezone-results.json")
  : null;
if (OUT) fs.mkdirSync(path.dirname(OUT), { recursive: true });

const ZONES = [
  "UTC",
  "Asia/Jakarta",
  "America/Los_Angeles",
  "Asia/Tokyo",
  "Pacific/Auckland",
];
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
const ROUTES = ["/", "/projects", "/credentials", "/github", "/resume", ...SLUGS.map((slug) => `/projects/${slug}`)];
const ALL_ROUTES = [...ROUTES, "/does-not-exist"];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = [];

function check(engine, name, pass, detail = "") {
  results.push({ engine, name, pass: Boolean(pass), detail: String(detail).slice(0, 500) });
  console.log(`${pass ? "PASS" : "FAIL"} [${engine}] ${name}${detail ? ` :: ${String(detail).slice(0, 220)}` : ""}`);
}

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

async function serverDates() {
  const response = await fetch(`${BASE}/github`);
  const html = await response.text();
  return [...html.matchAll(/<span class="gh-pushed">([\s\S]*?)<\/span>/g)].map((match) =>
    normalizeText(match[1].replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " ")),
  );
}

function watch(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message ?? error}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  return errors;
}

function hydrationErrors(errors, { allow404 = false } = {}) {
  return errors.filter((entry) => {
    if (/favicon|Download the React DevTools/i.test(entry)) return false;
    if (allow404 && /Failed to load resource: the server responded with a status of 404/i.test(entry)) return false;
    return true;
  });
}

async function browserDates(page) {
  return page.locator(".gh-pushed").evaluateAll((elements) =>
    elements.map((element) => element.textContent.replace(/\s+/g, " ").trim()),
  );
}

const ssrDates = await serverDates();
if (ssrDates.length === 0) {
  console.error("Could not read SSR repository dates from /github");
  process.exit(1);
}

for (const engine of engines) {
  const browser = await playwright[engine].launch({ headless: true });
  try {
    for (const zone of ZONES) {
      const context = await browser.newContext({ timezoneId: zone, viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = watch(page);
      try {
        await page.goto(`${BASE}/`, { waitUntil: "load" });
        await page.evaluate(() => localStorage.setItem("portfolio-theme", "dark"));
        const response = await page.goto(`${BASE}/github`, { waitUntil: "load" });
        await page.waitForSelector(".gh-item");
        await sleep(300);
        const state = await page.evaluate(() => ({
          theme: document.documentElement.dataset.theme ?? null,
          mode: document.documentElement.dataset.themeMode ?? null,
          stored: localStorage.getItem("portfolio-theme"),
          meta: document.querySelector('meta[name="theme-color"]')?.content ?? null,
        }));
        const clientDates = await browserDates(page);
        const errorsFound = hydrationErrors(errors);
        check(
          engine,
          `${zone}: /github returns 200 and keeps stored Dark theme`,
          response?.status() === 200 && state.theme === "dark" && state.mode === "dark" && state.stored === "dark" && state.meta === "#11100D",
          JSON.stringify({ status: response?.status(), state }),
        );
        check(
          engine,
          `${zone}: SSR and initial client repository dates match`,
          JSON.stringify(clientDates) === JSON.stringify(ssrDates),
          JSON.stringify({ ssr: ssrDates, client: clientDates }),
        );
        check(
          engine,
          `${zone}: /github has no hydration or console errors`,
          errorsFound.length === 0,
          JSON.stringify(errorsFound.slice(0, 3)),
        );
      } finally {
        await context.close();
      }
    }

    {
      const context = await browser.newContext({
        timezoneId: "Asia/Jakarta",
        colorScheme: "dark",
        viewport: { width: 1440, height: 900 },
      });
      const page = await context.newPage();
      const errors = watch(page);
      try {
        await page.goto(`${BASE}/github`, { waitUntil: "load" });
        await page.waitForSelector(".gh-item");
        await page.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
        await page.reload({ waitUntil: "load" });
        await sleep(250);
        let state = await page.evaluate(() => ({
          theme: document.documentElement.dataset.theme ?? null,
          mode: document.documentElement.dataset.themeMode ?? null,
          meta: document.querySelector('meta[name="theme-color"]')?.content ?? null,
        }));
        check(engine, "Stored Light resolves correctly on /github", state.theme === "light" && state.mode === "light" && state.meta === "#F7F3EA", JSON.stringify(state));

        await page.evaluate(() => localStorage.setItem("portfolio-theme", "system"));
        await page.reload({ waitUntil: "load" });
        await sleep(250);
        state = await page.evaluate(() => ({
          theme: document.documentElement.dataset.theme ?? null,
          mode: document.documentElement.dataset.themeMode ?? null,
          meta: document.querySelector('meta[name="theme-color"]')?.content ?? null,
        }));
        check(engine, "Stored System resolves dark for dark OS preference", state.theme === "dark" && state.mode === "system" && state.meta === "#11100D", JSON.stringify(state));
        await page.emulateMedia({ colorScheme: "light" });
        await sleep(200);
        state = await page.evaluate(() => ({
          theme: document.documentElement.dataset.theme ?? null,
          mode: document.documentElement.dataset.themeMode ?? null,
          meta: document.querySelector('meta[name="theme-color"]')?.content ?? null,
        }));
        check(engine, "Stored System reacts live to light OS preference", state.theme === "light" && state.mode === "system" && state.meta === "#F7F3EA", JSON.stringify(state));

        await page.evaluate(() => localStorage.setItem("portfolio-theme", "dark"));
        await page.reload({ waitUntil: "load" });
        await page.goto(`${BASE}/projects`, { waitUntil: "load" });
        await page.reload({ waitUntil: "load" });
        await page.goto(`${BASE}/github`, { waitUntil: "load" });
        await page.waitForSelector(".gh-item");
        await sleep(250);
        state = await page.evaluate(() => ({
          theme: document.documentElement.dataset.theme ?? null,
          mode: document.documentElement.dataset.themeMode ?? null,
          stored: localStorage.getItem("portfolio-theme"),
          meta: document.querySelector('meta[name="theme-color"]')?.content ?? null,
        }));
        check(engine, "Dark persistence survives navigation, reload and returning to /github", state.theme === "dark" && state.mode === "dark" && state.stored === "dark" && state.meta === "#11100D", JSON.stringify(state));

        const base = await page.evaluate(() => ({
          rows: document.querySelectorAll(".gh-item").length,
          count: document.querySelector(".result-count")?.textContent,
        }));
        await page.fill("#repo-search", "obsidian");
        await sleep(150);
        const search = await page.evaluate(() => ({
          rows: document.querySelectorAll(".gh-item").length,
          name: document.querySelector(".gh-name")?.textContent,
        }));
        await page.fill("#repo-search", "");
        await page.locator(".chip", { hasText: "Forks" }).click();
        await sleep(150);
        const forks = await page.evaluate(() => ({
          rows: document.querySelectorAll(".gh-item").length,
          empty: document.querySelector(".empty-title")?.textContent,
        }));
        await page.locator(".empty-state button").click();
        await sleep(150);
        await page.selectOption("#repo-language", "JavaScript");
        await sleep(150);
        const language = await page.evaluate(() => ({
          rows: document.querySelectorAll(".gh-item").length,
          name: document.querySelector(".gh-name")?.textContent,
        }));
        await page.selectOption("#repo-language", "all");
        await page.selectOption("#repo-sort", "name");
        await sleep(150);
        const names = await page.locator(".gh-name").allTextContents();
        const sorted = [...names].sort((a, b) => a.localeCompare(b));
        check(
          engine,
          "GitHub explorer search, Forks empty state, language filter and A-Z sort work",
          base.rows === 6 &&
            search.rows === 1 &&
            search.name === "obsidian-agent-bridge" &&
            forks.rows === 0 &&
            forks.empty === "No repositories match." &&
            language.rows === 1 &&
            language.name === "cinematic-code-lyrics" &&
            JSON.stringify(names) === JSON.stringify(sorted),
          JSON.stringify({ base, search, forks, language, names }),
        );
        const errorsFound = hydrationErrors(errors);
        check(engine, "Theme and explorer flows have no page or console errors", errorsFound.length === 0, JSON.stringify(errorsFound.slice(0, 3)));
      } finally {
        await context.close();
      }
    }

    {
      const context = await browser.newContext({ timezoneId: "Asia/Jakarta", viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      try {
        await page.goto(`${BASE}/`, { waitUntil: "load" });
        await page.evaluate(() => localStorage.setItem("portfolio-theme", "dark"));
        for (const route of ALL_ROUTES) {
          const errors = watch(page);
          const response = await page.goto(`${BASE}${route}`, { waitUntil: "load" });
          await sleep(route === "/github" ? 350 : 180);
          const state = await page.evaluate(() => ({
            theme: document.documentElement.dataset.theme ?? null,
            mode: document.documentElement.dataset.themeMode ?? null,
          }));
          const errorsFound = hydrationErrors(errors, { allow404: route === "/does-not-exist" });
          const expectedStatus = route === "/does-not-exist" ? 404 : 200;
          check(
            engine,
            `${route}: expected status, stored theme present and no hydration errors`,
            response?.status() === expectedStatus && state.theme === "dark" && state.mode === "dark" && errorsFound.length === 0,
            JSON.stringify({ status: response?.status(), state, errors: errorsFound.slice(0, 2) }),
          );
          page.removeAllListeners("pageerror");
          page.removeAllListeners("console");
        }
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}

const summary = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  engines,
  zones: ZONES,
  serverDates: ssrDates,
  total: results.length,
  passed: results.filter((entry) => entry.pass).length,
  failed: results.length - results.filter((entry) => entry.pass).length,
  results,
};
if (OUT) fs.writeFileSync(OUT, JSON.stringify(summary, null, 2));
console.log(`TOTAL ${summary.passed}/${summary.total} passed, ${summary.failed} failed`);
if (summary.failed > 0) process.exit(1);
