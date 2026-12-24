// Phase G media integrity check: every rendered image/video poster loads after
// lazy-prime, and local media references resolve on the production server.
// Usage (with production server running on 3100):
//   node scripts/phase-g-media.mjs
// Writes docs/evidence/phase-g/media-results.json.

import fs from "node:fs";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "media-results.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const routes = [
  "/", "/projects", "/credentials", "/github", "/resume",
  "/projects/obsidian-agent-bridge", "/projects/survive-the-random-chaos",
  "/projects/cinematic-code-lyrics", "/projects/motion-graphics-agent-skill",
  "/projects/ppm-printing-service", "/projects/campus-canteen",
  "/projects/ai-agent-workspace", "/projects/coin-collector", "/projects/gas-leak-alert",
];

const browser = await openBrowser();
const report = { generatedAt: new Date().toISOString(), base: BASE, routes: [], broken: [] };

try {
  for (const route of routes) {
    await browser.setViewport(1440, 900, 1, false);
    await browser.navigate(`${BASE}${route}`);
    await browser.setTheme("light");
    await browser.primeLazyImages();
    await sleep(350);
    const info = await browser.evaluate(`(() => {
      const images = Array.from(document.images).map((img) => ({
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt"),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      }));
      const videos = Array.from(document.querySelectorAll("video")).map((video) => ({
        poster: video.getAttribute("poster"),
        sources: Array.from(video.querySelectorAll("source")).map((s) => s.getAttribute("src")),
        controls: video.hasAttribute("controls"),
        preload: video.getAttribute("preload"),
        label: video.getAttribute("aria-label"),
      }));
      return { images, videos };
    })()`);
    const brokenImages = info.images.filter((img) => !img.complete || img.naturalWidth === 0);
    const brokenVideos = info.videos.filter((v) => v.sources.length === 0 || v.sources.some((s) => !s) || !v.label);
    report.routes.push({
      route,
      imageCount: info.images.length,
      videoCount: info.videos.length,
      brokenImages,
      brokenVideos,
      videos: info.videos.map((v) => ({ poster: v.poster, sources: v.sources, preload: v.preload })),
    });
    for (const img of brokenImages) report.broken.push({ route, kind: "image", src: img.src });
    for (const v of brokenVideos) report.broken.push({ route, kind: "video", video: v });
    console.log(`${route}: images=${info.images.length} videos=${info.videos.length} broken=${brokenImages.length + brokenVideos.length}`);
  }

  // Verify every referenced local media URL returns 200.
  const mediaUrls = new Set();
  for (const entry of report.routes) {
    for (const v of entry.videos) {
      for (const s of v.sources) if (s) mediaUrls.add(s);
      if (v.poster) mediaUrls.add(v.poster);
    }
  }
  for (const route of routes) {
    const html = await (await fetch(`${BASE}${route}`)).text();
    for (const m of html.matchAll(/(?:src|href)="(\/[^"]+\.(?:webp|png|jpe?g|svg|mp4|pdf))"/g)) {
      mediaUrls.add(m[1]);
    }
  }
  report.assets = [];
  for (const url of [...mediaUrls].sort()) {
    const normalized = url.replace(/&amp;/g, "&").split("?")[0];
    const r = await fetch(`${BASE}${url.replace(/&amp;/g, "&")}`);
    report.assets.push({ url: normalized, status: r.status, type: r.headers.get("content-type") ?? "" });
    if (r.status !== 200) report.broken.push({ route: "assets", kind: "asset", url: normalized, status: r.status });
  }

  report.summary = {
    routes: report.routes.length,
    images: report.routes.reduce((t, r) => t + r.imageCount, 0),
    videos: report.routes.reduce((t, r) => t + r.videoCount, 0),
    assetsChecked: report.assets.length,
    broken: report.broken.length,
  };
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(`SUMMARY ${JSON.stringify(report.summary)}`);
  if (report.broken.length > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
