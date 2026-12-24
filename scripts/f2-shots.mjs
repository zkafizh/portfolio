// Phase F.2 production visual capture and responsive layout checks.
// Usage (with production server running on 3100):
//   node scripts/f2-shots.mjs
// Writes compact WebP screenshots to docs/evidence/phase-f2/screenshots and
// capture-report.json. Raw PNGs stay in the local evidence folder.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "docs", "evidence", "phase-f2");
const SHOT_DIR = path.join(OUT_DIR, "screenshots");
const RAW_DIR =
  process.env.F2_RAW_DIR ??
  path.join(os.homedir(), "portfolio-evidence-local", "phase-f2", "raw");
fs.mkdirSync(SHOT_DIR, { recursive: true });
fs.mkdirSync(RAW_DIR, { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function save(png, name, quality = 82) {
  fs.writeFileSync(path.join(RAW_DIR, `${name}.png`), png);
  await sharp(png)
    .webp({ quality, effort: 5 })
    .toFile(path.join(SHOT_DIR, `${name}.webp`));
}

const browser = await openBrowser();
const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  screens: [],
  checks: [],
};

const routes = [
  { key: "home", path: "/" },
  { key: "projects", path: "/projects" },
  { key: "credentials", path: "/credentials" },
  { key: "github", path: "/github" },
  { key: "resume", path: "/resume" },
  { key: "not-found", path: "/this-page-does-not-exist" },
  {
    key: "case-obsidian-agent-bridge",
    path: "/projects/obsidian-agent-bridge",
  },
  {
    key: "case-survive-the-random-chaos",
    path: "/projects/survive-the-random-chaos",
  },
  {
    key: "case-cinematic-code-lyrics",
    path: "/projects/cinematic-code-lyrics",
  },
  {
    key: "case-motion-graphics-agent-skill",
    path: "/projects/motion-graphics-agent-skill",
  },
  {
    key: "case-ppm-printing-service",
    path: "/projects/ppm-printing-service",
  },
  { key: "case-campus-canteen", path: "/projects/campus-canteen" },
  {
    key: "case-ai-agent-workspace",
    path: "/projects/ai-agent-workspace",
  },
  { key: "case-coin-collector", path: "/projects/coin-collector" },
  { key: "case-gas-leak-alert", path: "/projects/gas-leak-alert" },
];

const probe = `(() => {
  const de = document.documentElement;
  const vw = de.clientWidth;
  const wide = [];
  document.querySelectorAll("body *").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") return;
    if (el.closest(".sr-only")) return;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && (r.right > vw + 1 || r.left < -1)) {
      wide.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 50), left: Math.round(r.left), right: Math.round(r.right) });
    }
  });
  return {
    overflow: de.scrollWidth - vw,
    bodyOverflow: document.body.scrollWidth - vw,
    wideCount: wide.length,
    wide: wide.slice(0, 5),
    xScrollers: Array.from(document.querySelectorAll("body *")).filter((el) => {
      const cs = getComputedStyle(el);
      return (cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1;
    }).length,
    h1: document.querySelectorAll("h1").length,
    main: document.querySelectorAll("main").length,
    scrollHeight: de.scrollHeight,
    title: document.title,
  };
})()`;

try {
  // 1. Representative screenshots: desktop light+dark for every route.
  for (const theme of ["light", "dark"]) {
    for (const route of routes) {
      await browser.setViewport(1440, 900, 1, false);
      await browser.navigate(`${BASE}${route.path}`);
      await browser.setTheme(theme);
      await browser.evaluate(
        `window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`,
      );
      await sleep(250);
      const name = `${route.key}-desktop-${theme}`;
      if (route.key === "home" || route.key === "not-found" || route.key === "projects" || route.key === "credentials" || route.key === "github" || route.key === "resume") {
        await save(await browser.screenshotPng({ fullPage: false }), `${name}-hero`);
      }
      if (["home", "projects", "credentials", "github", "resume"].includes(route.key)) {
        await browser.primeLazyImages();
      }
      const size = await browser.getContentSize();
      const full = await browser.screenshotClip(0, 0, size.width, size.height, 1);
      await save(full, `${name}-full`, 80);
      report.screens.push({
        route: route.key,
        theme,
        width: size.width,
        height: Math.round(size.height),
        consoleErrors: [...browser.consoleErrors],
      });
      console.log(
        `desktop ${route.key} ${theme} height=${Math.round(size.height)} errors=${browser.consoleErrors.length}`,
      );
    }
  }

  // 2. Mobile screenshots (390x844 @2x): hero + slices for home, hero for the rest.
  for (const theme of ["light", "dark"]) {
    for (const route of routes) {
      await browser.setViewport(390, 844, 2, true);
      await browser.navigate(`${BASE}${route.path}`);
      await browser.setTheme(theme);
      await browser.evaluate(
        `window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`,
      );
      await sleep(220);
      const name = `${route.key}-mobile-${theme}`;
      await save(
        await browser.screenshotPng({ fullPage: false }),
        `${name}-hero`,
      );
      if (route.key === "home" && theme === "light") {
        await browser.primeLazyImages();
        const size = await browser.getContentSize();
        const sliceHeight = 3200;
        const count = Math.ceil(size.height / sliceHeight);
        for (let i = 0; i < count; i += 1) {
          const y = i * sliceHeight;
          const h = Math.min(sliceHeight, size.height - y);
          const png = await browser.screenshotClip(0, y, size.width, h, 1);
          await save(png, `home-mobile-light-full-${i + 1}`, 80);
        }
        report.screens.push({
          route: route.key,
          theme,
          viewport: "mobile",
          height: Math.round(size.height),
          slices: count,
          consoleErrors: [...browser.consoleErrors],
        });
        console.log(
          `mobile home ${theme} height=${Math.round(size.height)} slices=${count} errors=${browser.consoleErrors.length}`,
        );
      }
    }
  }

  // 3. Tablet hero for home and a case study.
  for (const route of [
    { key: "home", path: "/" },
    { key: "projects", path: "/projects" },
    { key: "case-obsidian-agent-bridge", path: "/projects/obsidian-agent-bridge" },
  ]) {
    await browser.setViewport(768, 1024, 1, false);
    await browser.navigate(`${BASE}${route.path}`);
    await browser.setTheme("light");
    await sleep(240);
    await save(
      await browser.screenshotPng({ fullPage: false }),
      `${route.key}-tablet-light-hero`,
    );
  }

  // 4. Interactive states: homepage stage, mobile menu, certificate dialog.
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await browser.evaluate(
    `(() => { document.querySelector("#work").scrollIntoView({ block: "start", behavior: "instant" }); return true; })()`,
  );
  await sleep(300);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-desktop-light-stage",
  );
  // Select Cinematic (portrait).
  await browser.evaluate(
    `document.querySelector("#ph-tab-cinematic-code-lyrics").click(); true`,
  );
  await sleep(500);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-desktop-light-stage-cinematic",
  );
  // Search "game".
  await browser.evaluate(
    `(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, "game"); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`,
  );
  await sleep(250);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-desktop-light-stage-search",
  );
  // Empty state.
  await browser.evaluate(
    `(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, "zzzz"); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`,
  );
  await sleep(250);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-desktop-light-stage-empty",
  );
  // Gas leak honest no-media state.
  await browser.evaluate(
    `(() => { const el = document.querySelector("#ph-stage-search"); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, ""); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`,
  );
  await sleep(200);
  await browser.evaluate(
    `document.querySelector("#ph-tab-gas-leak-alert").click(); true`,
  );
  await sleep(500);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-desktop-light-stage-nomedia",
  );

  // Mobile menu (light) + mobile stage.
  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await browser.evaluate(
    `document.querySelector(".ph-menu-btn").click(); true`,
  );
  await sleep(350);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-mobile-light-menu",
  );
  await browser.evaluate(
    `document.querySelector(".ph-sheet-close").click(); true`,
  );
  await sleep(200);
  await browser.evaluate(
    `(() => { document.querySelector("#work").scrollIntoView({ block: "start", behavior: "instant" }); return true; })()`,
  );
  await sleep(300);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "home-mobile-light-stage",
  );

  // Certificate dialog desktop light and mobile dark.
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("light");
  await browser.evaluate(
    `(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`,
  );
  await sleep(900);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "credentials-desktop-light-dialog",
  );
  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("dark");
  await browser.evaluate(
    `(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`,
  );
  await sleep(900);
  await save(
    await browser.screenshotPng({ fullPage: false }),
    "credentials-mobile-dark-dialog",
  );

  // 5. Responsive overflow sweep across all routes, widths, themes.
  for (const theme of ["light", "dark"]) {
    for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920]) {
      const mobile = width <= 480;
      const height = mobile ? 844 : width >= 1440 ? 900 : 900;
      await browser.setViewport(width, height, mobile ? 2 : 1, mobile);
      await browser.navigate(`${BASE}/`);
      await browser.setTheme(theme);
      for (const route of routes) {
        await browser.navigate(`${BASE}${route.path}`);
        await browser.evaluate(
          `window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`,
        );
        await sleep(120);
        const result = await browser.evaluate(probe);
        report.checks.push({
          theme,
          width,
          route: route.key,
          ...result,
          consoleErrors: [...browser.consoleErrors],
        });
      }
      console.log(`sweep ${theme} ${width} done`);
    }
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "capture-report.json"),
    JSON.stringify(report, null, 2),
  );
  const bad = report.checks.filter(
    (c) =>
      c.overflow > 0 ||
      c.bodyOverflow > 0 ||
      c.wideCount > 0 ||
      c.xScrollers > 0 ||
      c.h1 !== 1 ||
      c.main !== 1 ||
      c.consoleErrors.some(
        (e) => !(c.route === "not-found" && e.includes("404")),
      ),
  );
  console.log(
    `checks=${report.checks.length} issues=${bad.length}`,
  );
  for (const b of bad.slice(0, 20)) {
    console.log("ISSUE", JSON.stringify(b).slice(0, 400));
  }
} finally {
  await browser.close();
}
