// Phase G real-scrollbar, responsive width, and browser-zoom audit.
// Usage (with production server running on 3100):
//   node scripts/phase-g-viewport.mjs
// Writes docs/evidence/phase-g/viewport-audit.json.

process.env.PROTO_HIDE_SCROLLBARS = "0";

import fs from "node:fs";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "viewport-audit.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const routes = [
  { key: "home", path: "/" },
  { key: "projects", path: "/projects" },
  { key: "credentials", path: "/credentials" },
  { key: "github", path: "/github" },
  { key: "resume", path: "/resume" },
  { key: "not-found", path: "/this-route-does-not-exist" },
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

const probe = `(() => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const cw = de.clientWidth;
  const overflowByScroller = (el) => {
    let cur = el.parentElement;
    while (cur && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      const ox = cs.overflowX;
      if (ox === "auto" || ox === "scroll") return { kind: "scrollable-ancestor", cls: (cur.className || "").toString().slice(0, 60), ox };
      if (ox === "hidden" || ox === "clip") return { kind: "clipped-ancestor", cls: (cur.className || "").toString().slice(0, 60), ox };
      cur = cur.parentElement;
    }
    return null;
  };
  const beyond = [];
  document.querySelectorAll("body *").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") return;
    if (el.closest(".sr-only")) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (r.right > cw + 0.8 || r.left < -0.8) {
      beyond.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 64),
        text: (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 36),
        left: Math.round(r.left),
        right: Math.round(r.right),
        clip: overflowByScroller(el),
      });
    }
  });
  const xScrollers = [];
  document.querySelectorAll("body *").forEach((el) => {
    const cs = getComputedStyle(el);
    if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1.5) {
      xScrollers.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 60), clientWidth: el.clientWidth, scrollWidth: el.scrollWidth, overflowX: cs.overflowX });
    }
  });
  const clippedText = [];
  document.querySelectorAll("body *").forEach((el) => {
    if (!el.textContent || !el.textContent.trim()) return;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return;
    if (el.closest(".sr-only")) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.right > cw + 0.8) return;
    const hidesX = cs.overflowX === "hidden" || cs.overflowX === "clip";
    if (hidesX && el.scrollWidth > el.clientWidth + 1.5 && el.clientWidth > 0) {
      const hasBlockChild = Array.from(el.children).some((c) => c.getBoundingClientRect().width > el.clientWidth + 1.5);
      if (!hasBlockChild) clippedText.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 64), text: (el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 40), clientWidth: el.clientWidth, scrollWidth: el.scrollWidth });
    }
  });
  return {
    innerWidth: vw,
    clientWidth: cw,
    scrollbarWidth: vw - cw,
    documentOverflow: de.scrollWidth - cw,
    bodyOverflow: document.body.scrollWidth - cw,
    beyondCount: beyond.length,
    beyond: beyond.slice(0, 10),
    xScrollers,
    clippedText: clippedText.slice(0, 8),
    clippedTextCount: clippedText.length,
    h1: document.querySelectorAll("h1").length,
    main: document.querySelectorAll("main").length,
    splitViewport: (window.visualViewport?.width ?? vw) > cw + 1,
  };
})()`;

const browser = await openBrowser();
const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  note: "Edge without --hide-scrollbars; clientWidth includes the real scrollbar. Zoom is simulated as CSS viewport = physical window / zoom at matching DPR (same convention as Phases B-F.2), not a physical browser zoom shortcut.",
  runs: [],
};

async function run(route, theme, label, width, height, dpr, mobile) {
  await browser.setViewport(width, height, dpr, mobile);
  await browser.navigate(`${BASE}${route.path}`);
  if (theme !== "light") {
    await browser.setTheme(theme);
  } else {
    await browser.evaluate(`(() => { try { localStorage.setItem("portfolio-theme","light"); } catch {} return true; })()`);
    await browser.reload();
  }
  await browser.evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
  await sleep(80);
  const result = await browser.evaluate(probe);
  const entry = { route: route.key, theme, label, width, height, dpr, mobile, ...result };
  report.runs.push(entry);
  return entry;
}

try {
  for (const w of [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920]) {
    const mobile = w <= 480;
    const h = mobile ? 844 : w >= 1440 ? 900 : 800;
    for (const route of routes) {
      await run(route, "light", `width-${w}`, w, h, mobile ? 2 : 1, mobile);
    }
    console.log(`light ${w} done`);
  }

  for (const w of [320, 390, 768, 1024, 1440]) {
    const mobile = w <= 480;
    const h = mobile ? 844 : w >= 1440 ? 900 : 800;
    for (const route of routes) {
      await run(route, "dark", `width-${w}`, w, h, mobile ? 2 : 1, mobile);
    }
    console.log(`dark ${w} done`);
  }

  const zooms = [
    { zoom: 125, baseW: 1440, baseH: 900 },
    { zoom: 150, baseW: 1440, baseH: 900 },
    { zoom: 175, baseW: 1440, baseH: 900 },
    { zoom: 200, baseW: 1440, baseH: 900 },
    { zoom: 150, baseW: 1366, baseH: 768 },
    { zoom: 200, baseW: 1366, baseH: 768 },
  ];
  const zoomRoutes = routes.filter((r) =>
    ["home", "projects", "credentials", "github", "resume", "case-ai-agent-workspace"].includes(r.key),
  );
  for (const z of zooms) {
    const cssW = Math.round(z.baseW / (z.zoom / 100));
    const cssH = Math.round(z.baseH / (z.zoom / 100));
    for (const route of zoomRoutes) {
      await run(route, "light", `zoom-${z.zoom}%-on-${z.baseW}x${z.baseH}`, cssW, cssH, z.zoom / 100, false);
    }
    console.log(`zoom ${z.zoom}% on ${z.baseW} done`);
  }

  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  const bad = report.runs.filter(
    (r) =>
      r.documentOverflow > 0 ||
      r.bodyOverflow > 0 ||
      r.beyondCount > 0 ||
      r.xScrollers.length > 0 ||
      r.clippedTextCount > 0 ||
      r.h1 !== 1 ||
      r.main !== 1 ||
      r.splitViewport,
  );
  console.log(`runs=${report.runs.length} issues=${bad.length}`);
  for (const b of bad.slice(0, 20)) {
    console.log(
      "ISSUE",
      JSON.stringify({
        route: b.route,
        theme: b.theme,
        label: b.label,
        doc: b.documentOverflow,
        body: b.bodyOverflow,
        beyond: b.beyond.slice(0, 2),
        xScrollers: b.xScrollers.slice(0, 2),
        clipped: b.clippedText.slice(0, 2),
        split: b.splitViewport,
      }),
    );
  }
} finally {
  await browser.close();
}
