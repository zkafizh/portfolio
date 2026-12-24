// Phase G visual capture for direct review and compact committed evidence.
// Usage (with production server running on 3100):
//   node scripts/phase-g-shots.mjs
// Raw PNGs go to <home>/portfolio-evidence-local/phase-g/raw (outside Git).
// A compact WebP subset goes to docs/evidence/phase-g/screenshots.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "docs", "evidence", "phase-g");
const SHOT_DIR = path.join(OUT_DIR, "screenshots");
const RAW_DIR = path.join(os.homedir(), "portfolio-evidence-local", "phase-g", "raw");
fs.mkdirSync(SHOT_DIR, { recursive: true });
fs.mkdirSync(RAW_DIR, { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const COMMITTED = new Set();

async function raw(png, name) {
  fs.writeFileSync(path.join(RAW_DIR, `${name}.png`), png);
}

async function commit(png, name, { width, quality = 68 } = {}) {
  if (!COMMITTED.has(name)) return;
  fs.writeFileSync(path.join(RAW_DIR, `${name}.png`), png);
  let pipeline = sharp(png);
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp({ quality, effort: 5 }).toFile(path.join(SHOT_DIR, `${name}.webp`));
}

const routes = [
  { key: "home", path: "/" },
  { key: "projects", path: "/projects" },
  { key: "credentials", path: "/credentials" },
  { key: "github", path: "/github" },
  { key: "resume", path: "/resume" },
  { key: "not-found", path: "/does-not-exist" },
  { key: "case-obsidian-agent-bridge", path: "/projects/obsidian-agent-bridge" },
  { key: "case-survive-the-random-chaos", path: "/projects/survive-the-random-chaos" },
  { key: "case-cinematic-code-lyrics", path: "/projects/cinematic-code-lyrics" },
  { key: "case-motion-graphics-agent-skill", path: "/projects/motion-graphics-agent-skill" },
  { key: "case-ppm-printing-service", path: "/projects/ppm-printing-service" },
  { key: "case-campus-canteen", path: "/projects/campus-canteen" },
  { key: "case-ai-agent-workspace", path: "/projects/ai-agent-workspace" },
  { key: "case-coin-collector", path: "/projects/coin-collector" },
  { key: "case-gas-leak-alert", path: "/projects/gas-leak-alert" },
];

// Committed subset: every route at desktop + mobile, key dark captures,
// homepage full/stage slices, and both interactive dialogs.
for (const route of routes) {
  if (route.key === "home") {
    for (const n of [
      "home-desktop-light-hero", "home-desktop-dark-hero", "home-mobile-light-hero",
      "home-mobile-dark-hero", "home-tablet-light-hero", "home-desktop-light-full",
      "home-desktop-dark-full", "home-mobile-light-full",
    ]) COMMITTED.add(n);
  } else {
    COMMITTED.add(`${route.key}-desktop-light-hero`);
    COMMITTED.add(`${route.key}-mobile-light-hero`);
    if (route.key.startsWith("case-")) {
      COMMITTED.add(`${route.key}-desktop-light-full`);
    }
    if (["projects", "credentials", "github", "resume", "not-found"].includes(route.key)) {
      COMMITTED.add(`${route.key}-desktop-dark-hero`);
      COMMITTED.add(`${route.key}-mobile-dark-hero`);
      COMMITTED.add(`${route.key}-desktop-light-full`);
    }
  }
}
for (const n of [
  "home-desktop-light-stage", "home-desktop-light-stage-cinematic",
  "home-desktop-light-stage-search", "home-desktop-light-stage-empty",
  "home-desktop-light-stage-nomedia", "home-mobile-light-menu",
  "home-mobile-light-stage", "credentials-desktop-light-dialog",
  "credentials-mobile-dark-dialog",
]) COMMITTED.add(n);

const browser = await openBrowser();
const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  rawDir: "home:/portfolio-evidence-local/phase-g/raw",
  committedDir: "docs/evidence/phase-g/screenshots",
  screens: [],
};

async function capture(name, { full = false, commitWidth, quality = 68 } = {}) {
  const png = full
    ? await (async () => {
        const size = await browser.getContentSize();
        return browser.screenshotClip(0, 0, size.width, size.height, 1);
      })()
    : await browser.screenshotPng({ fullPage: false });
  await raw(png, name);
  await commit(png, name, { width: commitWidth, quality });
  return png;
}

try {
  // 1. Desktop light + dark: full page for every route, hero for all routes.
  for (const theme of ["light", "dark"]) {
    for (const route of routes) {
      await browser.setViewport(1440, 900, 1, false);
      await browser.navigate(`${BASE}${route.path}`);
      await browser.setTheme(theme);
      await browser.evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
      await sleep(200);
      await capture(`${route.key}-desktop-${theme}-hero`);
      if (["home", "projects", "credentials", "github", "resume", "not-found"].includes(route.key) || route.key.startsWith("case-")) {
        await browser.primeLazyImages();
      }
      const size = await browser.getContentSize();
      const png = await browser.screenshotClip(0, 0, size.width, size.height, 1);
      await raw(png, `${route.key}-desktop-${theme}-full`);
      await commit(png, `${route.key}-desktop-${theme}-full`, {
        width: route.key === "home" ? 900 : 760,
        quality: 66,
      });
      report.screens.push({ route: route.key, theme, viewport: "desktop", height: Math.round(size.height), consoleErrors: [...browser.consoleErrors] });
      console.log(`desktop ${route.key} ${theme} height=${Math.round(size.height)} errors=${browser.consoleErrors.length}`);
    }
  }

  // 2. Mobile light + dark hero for every route.
  for (const theme of ["light", "dark"]) {
    for (const route of routes) {
      await browser.setViewport(390, 844, 2, true);
      await browser.navigate(`${BASE}${route.path}`);
      await browser.setTheme(theme);
      await browser.evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
      await sleep(180);
      await capture(`${route.key}-mobile-${theme}-hero`, { quality: 70 });
      report.screens.push({ route: route.key, theme, viewport: "mobile", consoleErrors: [...browser.consoleErrors] });
    }
    console.log(`mobile ${theme} heroes done`);
  }

  // Mobile full-page home at 390 CSS width (light).
  await browser.setViewport(390, 844, 1, true);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await browser.primeLazyImages();
  const mobileSize = await browser.getContentSize();
  const mobileFull = await browser.screenshotClip(0, 0, mobileSize.width, mobileSize.height, 1);
  await raw(mobileFull, "home-mobile-light-full");
  await sharp(mobileFull).webp({ quality: 64, effort: 5 }).toFile(path.join(SHOT_DIR, "home-mobile-light-full.webp"));
  report.screens.push({ route: "home", theme: "light", viewport: "mobile-full", height: Math.round(mobileSize.height), consoleErrors: [...browser.consoleErrors] });

  // 3. Tablet hero for home, projects, one case study.
  for (const route of [
    { key: "home", path: "/" },
    { key: "projects", path: "/projects" },
    { key: "case-obsidian-agent-bridge", path: "/projects/obsidian-agent-bridge" },
  ]) {
    await browser.setViewport(768, 1024, 1, false);
    await browser.navigate(`${BASE}${route.path}`);
    await browser.setTheme("light");
    await sleep(200);
    await capture(`${route.key}-tablet-light-hero`, { quality: 70 });
  }

  // 4. Interactive states: homepage stage, mobile menu, certificate dialog.
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await browser.evaluate(`document.querySelector("#work").scrollIntoView({ block: "start", behavior: "instant" }); true`);
  await sleep(280);
  await capture("home-desktop-light-stage", { quality: 72 });
  await browser.evaluate(`document.querySelector("#ph-tab-cinematic-code-lyrics").click(); true`);
  await sleep(450);
  await capture("home-desktop-light-stage-cinematic", { quality: 72 });
  await browser.evaluate(`(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, "game"); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
  await sleep(220);
  await capture("home-desktop-light-stage-search", { quality: 72 });
  await browser.evaluate(`(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, "zzzz"); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
  await sleep(220);
  await capture("home-desktop-light-stage-empty", { quality: 72 });
  await browser.evaluate(`(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, ""); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
  await sleep(180);
  await browser.evaluate(`document.querySelector("#ph-tab-gas-leak-alert").click(); true`);
  await sleep(420);
  await capture("home-desktop-light-stage-nomedia", { quality: 72 });

  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await browser.evaluate(`document.querySelector(".ph-menu-btn").click(); true`);
  await sleep(300);
  await capture("home-mobile-light-menu", { quality: 72 });
  await browser.evaluate(`document.querySelector(".ph-sheet-close").click(); true`);
  await sleep(180);
  await browser.evaluate(`document.querySelector("#work").scrollIntoView({ block: "start", behavior: "instant" }); true`);
  await sleep(260);
  await capture("home-mobile-light-stage", { quality: 72 });

  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("light");
  await browser.evaluate(`(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`);
  await sleep(800);
  await capture("credentials-desktop-light-dialog", { quality: 72 });

  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("dark");
  await browser.evaluate(`(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`);
  await sleep(800);
  await capture("credentials-mobile-dark-dialog", { quality: 72 });

  fs.writeFileSync(path.join(OUT_DIR, "capture-report.json"), JSON.stringify(report, null, 2));
  console.log(`screens=${report.screens.length} rawDir=${RAW_DIR}`);
} finally {
  await browser.close();
}
