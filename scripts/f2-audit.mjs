// Phase F.2 accessibility, contrast, and target-size audit.
// Usage (with production server running on 3100):
//   node scripts/f2-audit.mjs

import fs from "node:fs";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "docs", "evidence", "phase-f2");
fs.mkdirSync(OUT_DIR, { recursive: true });
const axeSource = fs.readFileSync(
  path.join(ROOT, "node_modules", "axe-core", "axe.min.js"),
  "utf8",
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

const contrastScript = `(() => {
  const parseColor = (value) => {
    const m = value.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return null;
    const parts = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const toLinear = (c) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  const luminance = ({ r, g, b }) => 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  const ratio = (fg, bg) => { const l1 = luminance(fg), l2 = luminance(bg); const hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + 0.05) / (lo + 0.05); };
  const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const root = document.body;
  const rootBg = parseColor(getComputedStyle(root).backgroundColor);

  const samples = [];
  const failures = [];
  const targets = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
      if (parent.closest(".sr-only")) return NodeFilter.FILTER_REJECT;
      if (parent.closest("[aria-hidden='true']")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const seen = new Set();
  let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) < 0.99) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (el.closest("[inert]")) continue;
    let fg = parseColor(cs.color);
    if (!fg) continue;
    let bg = null;
    let complex = false;
    let cur = el;
    while (cur && cur !== document.documentElement) {
      const c = getComputedStyle(cur);
      if (c.backgroundImage && c.backgroundImage !== "none") { complex = true; break; }
      const b = parseColor(c.backgroundColor);
      if (b && b.a > 0) {
        if (!bg) bg = b.a >= 0.999 ? b : null;
        if (b.a >= 0.999) { bg = b; break; }
        if (!bg) bg = b;
      }
      cur = cur.parentElement;
    }
    if (complex) continue;
    if (!bg) bg = rootBg;
    if (!bg) continue;
    if (fg.a < 1) fg = blend(fg, bg);
    const r = ratio(fg, bg);
    const fontSize = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const large = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
    const threshold = large ? 3 : 4.5;
    const text = node.nodeValue.trim().replace(/\\s+/g, " ").slice(0, 48);
    const item = {
      text,
      cls: (el.className || "").toString().slice(0, 60),
      tag: el.tagName,
      fontSize,
      weight,
      ratio: Math.round(r * 100) / 100,
      threshold,
      fg: cs.color,
      bg: "rgb(" + bg.r + "," + bg.g + "," + bg.b + ")",
    };
    samples.push(item);
    if (r < threshold - 0.005) failures.push(item);
  }

  let controls = 0;
  root.querySelectorAll("a[href], button, input, select, summary, [tabindex='0']").forEach((el) => {
    if (el.closest(".sr-only")) return;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    if (el.classList.contains("skip-link")) return;
    controls += 1;
    const interactive =
      ["BUTTON", "INPUT", "SELECT", "SUMMARY"].includes(el.tagName) ||
      el.getAttribute("role") === "tab" ||
      el.getAttribute("role") === "button";
    const inlineException =
      el.tagName === "A" && Boolean(el.closest("p, figcaption"));
    const tooSmall = interactive
      ? rect.height < 43.5 || rect.width < 24
      : !inlineException && (rect.height < 23.5 || rect.width < 24);
    if (tooSmall) {
      targets.push({
        tag: el.tagName,
        cls: (el.className || "").toString().slice(0, 60),
        text: (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 40),
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        inline: Boolean(el.closest("p, li, figcaption")),
      });
    }
  });

  samples.sort((a, b) => a.ratio - b.ratio);
  return {
    samples: samples.length,
    failures,
    lowest: samples.slice(0, 8),
    controls,
    smallTargets: targets,
  };
})()`;

async function runAxe(label) {
  await browser.evaluate(axeSource);
  const result = await browser.evaluate(`(async () => {
    const r = await axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
    });
    const de = document.documentElement;
    return {
      violations: r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, targets: v.nodes.slice(0, 2).map((n) => n.target.join(" ")) })),
      passes: r.passes.length,
      incomplete: r.incomplete.length,
      h1: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      overflow: de.scrollWidth - de.clientWidth,
      bodyOverflow: document.body.scrollWidth - de.clientWidth,
    };
  })()`);
  return {
    label,
    ...result,
    consoleErrors: [...browser.consoleErrors],
  };
}

const browser = await openBrowser();
const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  notes: "Axe-core run in headless Edge on production build; rendered contrast is sampled from computed colors and is not a claim of full WCAG compliance.",
  axe: [],
  contrast: [],
  targetSizes: [],
};

try {
  // 1. Axe + contrast across all routes, themes and viewports.
  for (const theme of ["light", "dark"]) {
    for (const vp of [
      { key: "desktop", width: 1440, height: 900, dpr: 1, mobile: false },
      { key: "mobile", width: 390, height: 844, dpr: 2, mobile: true },
    ]) {
      await browser.setViewport(vp.width, vp.height, vp.dpr, vp.mobile);
      await browser.navigate(`${BASE}/`);
      await browser.setTheme(theme);
      for (const route of routes) {
        await browser.navigate(`${BASE}${route.path}`);
        await sleep(140);
        const axe = await runAxe(`${route.key}|${theme}|${vp.key}`);
        report.axe.push(axe);
        // Contrast and targets on one theme/viewport combination per route group.
        if (
          (vp.key === "desktop" && theme === "light") ||
          (vp.key === "mobile" && theme === "dark")
        ) {
          const c = await browser.evaluate(contrastScript);
          report.contrast.push({
            route: route.key,
            theme,
            viewport: vp.key,
            samples: c.samples,
            failures: c.failures,
            lowest: c.lowest,
          });
          report.targetSizes.push({
            route: route.key,
            theme,
            viewport: vp.key,
            controls: c.controls,
            smallTargets: c.smallTargets,
          });
        }
      }
      console.log(`axe ${theme} ${vp.key} done`);
    }
  }

  // 2. State audits (dialog, mobile menu, empty states) on both themes.
  for (const theme of ["light", "dark"]) {
    // Certificate dialog desktop
    await browser.setViewport(1440, 900, 1, false);
    await browser.navigate(`${BASE}/credentials`);
    await browser.setTheme(theme);
    await browser.evaluate(
      `(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.click(); return true; })()`,
    );
    await sleep(600);
    report.axe.push(await runAxe(`certificate-dialog|${theme}|desktop`));
    const cDialog = await browser.evaluate(contrastScript);
    report.contrast.push({
      route: "certificate-dialog",
      theme,
      viewport: "desktop",
      samples: cDialog.samples,
      failures: cDialog.failures,
      lowest: cDialog.lowest,
    });

    // Mobile menu
    await browser.setViewport(390, 844, 2, true);
    await browser.navigate(`${BASE}/`);
    await browser.setTheme(theme);
    await browser.evaluate(`document.querySelector(".ph-menu-btn").click(); true`);
    await sleep(300);
    report.axe.push(await runAxe(`mobile-menu|${theme}|mobile`));
    const cMenu = await browser.evaluate(contrastScript);
    report.contrast.push({
      route: "mobile-menu",
      theme,
      viewport: "mobile",
      samples: cMenu.samples,
      failures: cMenu.failures,
      lowest: cMenu.lowest,
    });
  }

  // 3. Empty states: projects search, credentials search, GitHub search.
  await browser.setViewport(1440, 900, 1, false);
  for (const [route, input, term] of [
    ["/projects", "#project-search", "zzzz"],
    ["/credentials", "#credential-search", "zzzz"],
    ["/github", "#repo-search", "zzzz"],
  ]) {
    await browser.navigate(`${BASE}${route}`);
    await browser.setTheme("light");
    await browser.evaluate(
      `(() => { const el = document.querySelector(${JSON.stringify(input)}); const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set; setter.call(el, ${JSON.stringify(term)}); el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`,
    );
    await sleep(200);
    report.axe.push(
      await runAxe(`${route.replace("/", "")}-empty|light|desktop`),
    );
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "audit-results.json"),
    JSON.stringify(report, null, 2),
  );

  const axeViolations = report.axe.filter(
    (r) =>
      r.violations.length > 0 ||
      r.overflow > 0 ||
      r.h1 !== 1 ||
      r.main !== 1 ||
      r.consoleErrors.some(
        (e) => !(r.label.startsWith("not-found|") && e.includes("404")),
      ),
  );
  const contrastFailures = report.contrast.reduce(
    (t, r) => t + r.failures.length,
    0,
  );
  const samples = report.contrast.reduce((t, r) => t + r.samples, 0);
  const small = report.targetSizes.reduce((t, r) => t + r.smallTargets.length, 0);
  console.log(
    `axeRuns=${report.axe.length} issueRuns=${axeViolations.length} contrastSamples=${samples} contrastFailures=${contrastFailures} smallTargets=${small}`,
  );
  for (const r of axeViolations.slice(0, 10)) {
    console.log("AXE-ISSUE", JSON.stringify(r).slice(0, 500));
  }
  const failGroups = new Map();
  for (const r of report.contrast) {
    for (const f of r.failures) {
      const k = `${f.cls}|${f.text.slice(0, 24)}|${f.ratio}|${f.threshold}`;
      failGroups.set(k, (failGroups.get(k) ?? 0) + 1);
    }
  }
  for (const [k, n] of failGroups) console.log(`CONTRAST-FAIL x${n}: ${k}`);
  const targetGroups = new Map();
  for (const r of report.targetSizes) {
    for (const t of r.smallTargets) {
      const k = `${t.tag}.${t.cls}|${t.w}x${t.h}|${t.text.slice(0, 24)}|inline=${t.inline}`;
      targetGroups.set(k, (targetGroups.get(k) ?? 0) + 1);
    }
  }
  for (const [k, n] of targetGroups) console.log(`SMALL-TARGET x${n}: ${k}`);
} finally {
  await browser.close();
}
