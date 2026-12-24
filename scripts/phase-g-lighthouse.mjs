// Phase G Lighthouse runner (local production build, headless Edge).
// Usage (with production server on 3100):
//   node scripts/phase-g-lighthouse.mjs
// Env:
//   PG_LH_RUNS=3          mobile runs per surface (default 3)
//   PG_LH_DESKTOP_RUNS=1  desktop runs per surface (default 1 for home only)
//   PG_LH_ONLY=home,...   optional comma-separated surface keys
// Raw Lighthouse JSON goes to <home>/portfolio-evidence-local/phase-g/lighthouse;
// compact medians + homepage long-task diagnostics go to docs/evidence/phase-g/lighthouse-results.json.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const ROOT = process.cwd();
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(ROOT, EVIDENCE_DIR, "lighthouse-results.json");
const RAW_DIR =
  process.env.PG_RAW_DIR ??
  path.join(os.homedir(), "portfolio-evidence-local", "phase-g", "lighthouse");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.mkdirSync(RAW_DIR, { recursive: true });

const EDGE =
  process.env.CHROME_PATH ??
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const CLI =
  process.env.LIGHTHOUSE_CLI ??
  path.join(
    os.homedir(),
    "AppData",
    "Local",
    "npm-cache",
    "_npx",
    "0f94ee7615faf582",
    "node_modules",
    "lighthouse",
    "cli",
    "index.js",
  );
const RUNS = Number(process.env.PG_LH_RUNS ?? 3);
const DESKTOP_RUNS = Number(process.env.PG_LH_DESKTOP_RUNS ?? 1);
const only = (process.env.PG_LH_ONLY ?? "").split(",").filter(Boolean);

const surfaces = [
  { key: "home", path: "/" },
  { key: "projects", path: "/projects" },
  { key: "case-oab", path: "/projects/obsidian-agent-bridge" },
  { key: "case-ai-workspace", path: "/projects/ai-agent-workspace" },
  { key: "credentials", path: "/credentials" },
  { key: "github", path: "/github" },
  { key: "resume", path: "/resume" },
].filter((s) => only.length === 0 || only.includes(s.key));

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
function round(value, digits = 0) {
  const p = 10 ** digits;
  return Math.round(value * p) / p;
}

function diagnose(raw) {
  const audits = raw.audits ?? {};
  const longTasks = audits["long-tasks"]?.details?.items ?? [];
  const bootup = audits["bootup-time"]?.details?.items ?? [];
  const mainthread = audits["mainthread-work-breakdown"]?.details?.items ?? [];
  const unusedJs = audits["unused-javascript"]?.details?.items ?? [];
  return {
    longTasks: longTasks
      .filter((item) => item.url && !String(item.url).includes("chrome-extension"))
      .map((item) => ({ url: String(item.url).replace(BASE, ""), duration: Math.round(item.duration ?? 0), startTime: Math.round(item.startTime ?? 0) }))
      .sort((a, b) => b.duration - a.duration)
      .slice(0, 12),
    bootupTime: bootup
      .map((item) => ({ url: String(item.url ?? "").replace(BASE, ""), totalMs: Math.round(item.total ?? 0), scriptMs: Math.round(item.scripting ?? 0) }))
      .sort((a, b) => b.totalMs - a.totalMs)
      .slice(0, 8),
    mainThread: mainthread.map((item) => ({ group: item.groupLabel ?? item.group, durationMs: Math.round(item.duration ?? 0) })).slice(0, 8),
    unusedJsKiB: round(unusedJs.reduce((t, item) => t + (item.wastedBytes ?? 0), 0) / 1024, 1),
    thirdParty: audits["third-parties-summary"]?.details?.items ?? [],
  };
}

function runOne(surface, mode, run) {
  const form = mode === "desktop" ? "desktop" : "mobile";
  const outPath = path.join(RAW_DIR, `${surface.key}-${form}-${run}.json`);
  const args = [
    CLI,
    `${BASE}${surface.path}`,
    "--only-categories=performance,accessibility,best-practices,seo",
    "--output=json",
    `--output-path=${outPath}`,
    "--quiet",
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu --hide-scrollbars",
  ];
  if (mode === "desktop") args.push("--preset=desktop");
  const started = Date.now();
  const result = spawnSync(process.execPath, args, {
    env: { ...process.env, CHROME_PATH: EDGE },
    stdio: "ignore",
    timeout: 180000,
  });
  if (result.status !== 0 || !fs.existsSync(outPath)) {
    throw new Error(`Lighthouse failed for ${surface.key} ${form} run ${run}: status=${result.status} signal=${result.signal}`);
  }
  const raw = JSON.parse(fs.readFileSync(outPath, "utf8"));
  const audits = raw.audits ?? {};
  const cats = raw.categories ?? {};
  const score = (key) => Math.round((cats[key]?.score ?? 0) * 100);
  const net = audits["network-requests"]?.details?.items ?? [];
  const sumBy = (predicate) => net.filter(predicate).reduce((t, r) => t + (r.transferSize || 0), 0);
  const metrics = {
    form,
    run,
    performance: score("performance"),
    accessibility: score("accessibility"),
    bestPractices: score("best-practices"),
    seo: score("seo"),
    lcpMs: round(audits["largest-contentful-paint"]?.numericValue ?? 0),
    fcpMs: round(audits["first-contentful-paint"]?.numericValue ?? 0),
    cls: round(audits["cumulative-layout-shift"]?.numericValue ?? 0, 4),
    tbtMs: round(audits["total-blocking-time"]?.numericValue ?? 0),
    speedIndexMs: round(audits["speed-index"]?.numericValue ?? 0),
    totalKiB: round((audits["total-byte-weight"]?.numericValue ?? 0) / 1024, 1),
    jsKiB: round(sumBy((r) => r.resourceType === "Script") / 1024, 1),
    cssKiB: round(sumBy((r) => r.resourceType === "Stylesheet") / 1024, 1),
    fontKiB: round(sumBy((r) => r.resourceType === "Font") / 1024, 1),
    imageKiB: round(sumBy((r) => r.resourceType === "Image") / 1024, 1),
    documentKiB: round(sumBy((r) => r.resourceType === "Document") / 1024, 1),
    requestCount: net.length,
    lighthouseVersion: raw.lighthouseVersion,
    userAgent: raw.userAgent,
    hostUserAgent: raw.environment?.hostUserAgent,
    benchmarkIndex: raw.environment?.benchmarkIndex,
    throttling: raw.configSettings?.throttling ?? null,
    settingsFormFactor: raw.configSettings?.formFactor ?? form,
    durationMs: Date.now() - started,
    diagnostics: surface.key === "home" ? diagnose(raw) : undefined,
  };
  return metrics;
}

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  tool: "Lighthouse CLI 13.8.0 via cached npx; headless Microsoft Edge 159; local production next start",
  conditions: {
    mobile: "Lighthouse default mobile emulation + simulated throttling",
    desktop: "Lighthouse --preset=desktop",
    mobileRunsPerSurface: RUNS,
    desktopRunsPerSurface: DESKTOP_RUNS,
    desktopSurfaces: ["home"],
  },
  surfaces: [],
};

for (const surface of surfaces) {
  const entry = { key: surface.key, route: surface.path, mobile: {}, desktop: {} };
  for (const mode of ["mobile", "desktop"]) {
    const count = mode === "mobile" ? RUNS : surface.key === "home" ? DESKTOP_RUNS : 0;
    if (count === 0) continue;
    const runs = [];
    for (let i = 1; i <= count; i += 1) {
      const m = runOne(surface, mode, i);
      runs.push(m);
      console.log(
        `${surface.key} ${mode} #${i}: ${m.performance}/${m.accessibility}/${m.bestPractices}/${m.seo} LCP=${m.lcpMs}ms TBT=${m.tbtMs}ms CLS=${m.cls} total=${m.totalKiB}KiB JS=${m.jsKiB}KiB fonts=${m.fontKiB}KiB`,
      );
    }
    const numericKeys = ["performance", "accessibility", "bestPractices", "seo", "lcpMs", "fcpMs", "cls", "tbtMs", "speedIndexMs", "totalKiB", "jsKiB", "cssKiB", "fontKiB", "imageKiB", "documentKiB"];
    const medians = {};
    for (const key of numericKeys) {
      const digits = key === "cls" ? 4 : key.endsWith("KiB") ? 1 : 0;
      medians[key] = round(median(runs.map((r) => r[key])), digits);
    }
    entry[mode] = {
      runs: count,
      medians,
      ranges: Object.fromEntries(numericKeys.map((key) => [key, [Math.min(...runs.map((r) => r[key])), Math.max(...runs.map((r) => r[key]))]])),
      detail: runs,
    };
  }
  report.surfaces.push(entry);
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
}
console.log(`wrote ${OUT}`);
