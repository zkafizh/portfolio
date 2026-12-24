// Phase G local production performance probe.
// Usage (with production server on 3100):
//   node scripts/phase-g-perf.mjs
// Cold cache, local next start, 3 runs per route/viewport medians, long-task attribution.
// Writes docs/evidence/phase-g/perf-results.json.

process.env.PROTO_HIDE_SCROLLBARS = "0";

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "perf-results.json");
const RAW_RESOURCES =
  process.env.PG_RAW_RESOURCES ??
  path.join(os.homedir(), "portfolio-evidence-local", "phase-g", "perf-resources.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.mkdirSync(path.dirname(RAW_RESOURCES), { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const routes = [
  { key: "home", path: "/" },
  { key: "projects", path: "/projects" },
  { key: "case-oab", path: "/projects/obsidian-agent-bridge" },
  { key: "case-ai-workspace", path: "/projects/ai-agent-workspace" },
  { key: "credentials", path: "/credentials" },
  { key: "github", path: "/github" },
  { key: "resume", path: "/resume" },
];
const viewports = [
  { key: "desktop", width: 1440, height: 900, dpr: 1, mobile: false },
  { key: "mobile", width: 390, height: 844, dpr: 2, mobile: true },
];
const RUNS = 3;

const initScript = `
  window.__perf = { lcp: [], cls: 0, longTasks: [], shifts: 0 };
  window.__errors = [];
  window.addEventListener("error", (event) => window.__errors.push(String(event.message || event.error || "error")));
  window.addEventListener("unhandledrejection", (event) => window.__errors.push(String(event.reason || "rejection")));
  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__perf.lcp.push({
          time: entry.startTime,
          size: entry.size,
          url: entry.url || "",
          el: entry.element ? (entry.element.tagName + "." + (entry.element.className || "").toString().split(" ").slice(0, 2).join(".") + "|" + (entry.element.textContent || "").trim().slice(0, 40)) : "",
        });
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          window.__perf.cls += entry.value;
          window.__perf.shifts += 1;
        }
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__perf.longTasks.push({
          start: Math.round(entry.startTime),
          duration: Math.round(entry.duration),
          attribution: (entry.attribution || []).map((a) => ({
            name: a.name || "",
            containerType: a.containerType || "",
            containerName: a.containerName || "",
            containerId: a.containerId || "",
            containerSrc: a.containerSrc || "",
          })),
        });
      }
    }).observe({ type: "longtask", buffered: true });
  } catch (error) {
    window.__perf.error = String(error);
  }
`;

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

const browser = await openBrowser();
const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  userAgent: "",
  note: "Local production build via next start, cold cache, 3 runs per route/viewport. Synthetic local measurement, not Lighthouse or field data.",
  runs: [],
  medians: [],
};

try {
  await browser.send("Network.enable");
  await browser.send("Page.addScriptToEvaluateOnNewDocument", { source: initScript });
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  report.userAgent = await browser.evaluate(`navigator.userAgent`);
  await browser.evaluate(`(() => { try { localStorage.setItem("portfolio-theme","light"); } catch {} return true; })()`);

  for (const route of routes) {
    for (const vp of viewports) {
      const runs = [];
      let lastResources = [];
      for (let i = 0; i < RUNS; i += 1) {
        await browser.send("Network.setCacheDisabled", { cacheDisabled: true });
        await browser.setViewport(vp.width, vp.height, vp.dpr, vp.mobile);
        await browser.navigate(`${BASE}${route.path}`);
        await sleep(2600);
        const data = await browser.evaluate(`(() => {
          const perf = window.__perf || { lcp: [], cls: 0, longTasks: [], shifts: 0 };
          const nav = performance.getEntriesByType("navigation")[0] || {};
          const resources = performance.getEntriesByType("resource");
          const sum = (list) => Math.round(list.reduce((total, r) => total + (r.transferSize || 0), 0));
          const byExt = {};
          for (const r of resources) {
            const ext = (r.name.split("?")[0].match(/\\.([a-z0-9]+)$/i) || [])[1] || r.initiatorType || "other";
            byExt[ext] = (byExt[ext] || 0) + (r.transferSize || 0);
          }
          const byInit = {};
          for (const r of resources) {
            byInit[r.initiatorType] = (byInit[r.initiatorType] || 0) + (r.transferSize || 0);
          }
          const lcp = perf.lcp.length ? perf.lcp[perf.lcp.length - 1] : null;
          const resourceList = resources.map((r) => ({
            name: r.name.split("/").slice(-2).join("/").replace(/\\?.*/, ""),
            initiatorType: r.initiatorType,
            transferSize: Math.round(r.transferSize || 0),
            encodedBodySize: Math.round(r.encodedBodySize || 0),
          })).sort((a, b) => b.transferSize - a.transferSize);
          return {
            lcp: lcp ? { ms: Math.round(lcp.time), size: lcp.size, el: lcp.el, url: lcp.url.slice(-80) } : null,
            cls: Math.round(perf.cls * 10000) / 10000,
            shifts: perf.shifts,
            longTasks: perf.longTasks,
            longTaskTotal: perf.longTasks.reduce((t, x) => t + x.duration, 0),
            ttfbMs: Math.round(nav.responseStart || 0),
            loadMs: Math.round(nav.loadEventEnd || 0),
            resourceCount: resources.length,
            documentBytes: Math.round(nav.transferSize || 0),
            resourceBytes: sum(resources),
            totalBytes: Math.round((nav.transferSize || 0) + sum(resources)),
            byInit: Object.fromEntries(Object.entries(byInit).map(([k, v]) => [k, Math.round(v)])),
            byExt: Object.fromEntries(Object.entries(byExt).map(([k, v]) => [k, Math.round(v)])),
            imageBytes: Math.round(resources.filter((r) => r.initiatorType === "img" || /\\/_next\\/image/.test(r.name) || /\\.(webp|avif|png|jpe?g|svg)$/i.test(r.name.split("?")[0])).reduce((t, r) => t + (r.transferSize || 0), 0)),
            resources: resourceList,
            errors: [...(window.__errors || [])],
          };
        })()`);
        const summaryData = { ...data };
        delete summaryData.resources;
        runs.push(summaryData);
        lastResources = data.resources;
        report.runs.push({ route: route.key, path: route.path, viewport: vp.key, run: i + 1, ...summaryData });
        console.log(
          `${route.key} ${vp.key} #${i + 1}: LCP=${data.lcp?.ms}ms CLS=${data.cls} longTask=${data.longTaskTotal}ms total=${(data.totalBytes / 1024).toFixed(1)}KiB`,
        );
        await sleep(250);
      }
      const med = {
        route: route.key,
        path: route.path,
        viewport: vp.key,
        runs: RUNS,
        lcpMs: median(runs.map((r) => r.lcp?.ms ?? 0)),
        lcpRangeMs: [Math.min(...runs.map((r) => r.lcp?.ms ?? 0)), Math.max(...runs.map((r) => r.lcp?.ms ?? 0))],
        cls: median(runs.map((r) => r.cls)),
        longTaskTotalMs: median(runs.map((r) => r.longTaskTotal)),
        longTaskRangeMs: [Math.min(...runs.map((r) => r.longTaskTotal)), Math.max(...runs.map((r) => r.longTaskTotal))],
        totalKiB: Math.round((median(runs.map((r) => r.totalBytes)) / 1024) * 10) / 10,
        jsKiB: Math.round((median(runs.map((r) => r.byExt.js || 0)) / 1024) * 10) / 10,
        cssKiB: Math.round((median(runs.map((r) => r.byExt.css || 0)) / 1024) * 10) / 10,
        fontKiB: Math.round((median(runs.map((r) => r.byExt.woff2 || 0)) / 1024) * 10) / 10,
        imageKiB: Math.round((median(runs.map((r) => r.imageBytes || 0)) / 1024) * 10) / 10,
        byExt: runs[0].byExt,
        topResources: lastResources.slice(0, 14),
        longTaskAttribution: runs[0].longTasks,
      };
      report.medians.push(med);
      console.log(
        `MEDIAN ${route.key} ${vp.key}: LCP=${med.lcpMs}ms CLS=${med.cls} longTask=${med.longTaskTotalMs}ms total=${med.totalKiB}KiB js=${med.jsKiB}KiB css=${med.cssKiB}KiB fonts=${med.fontKiB}KiB img=${med.imageKiB}KiB`,
      );
    }
  }
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  fs.writeFileSync(RAW_RESOURCES, JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
