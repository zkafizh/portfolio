// Phase G GitHub live/cache/fallback verifier (no browser).
// Usage:
//   node scripts/phase-g-fallback.mjs --kind live
//   node scripts/phase-g-fallback.mjs --kind fallback --label invalid-token --out fallback-results.json
//   PROTO_BASE=http://localhost:3101 node scripts/phase-g-fallback.mjs --kind fallback --label network-failure
// Writes a compact JSON report under docs/evidence/phase-g/.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
function arg(name, fallback = "") {
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] ?? fallback : fallback;
}

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const kind = arg("kind", "live");
const label = arg("label", kind);
const outName = arg("out", `github-${label}.json`);
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, outName);
const EXPECTED_SNAPSHOT = "2026-12-24";
const EXPECTED_REPOS = 6;
const EXPECTED_STARS = 2;

fs.mkdirSync(path.dirname(OUT), { recursive: true });

const problems = [];
function expect(name, pass, detail) {
  if (!pass) problems.push({ name, detail });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` :: ${String(detail).slice(0, 180)}` : ""}`);
}

const apiRes = await fetch(`${BASE}/api/github`);
const api = await apiRes.json();
const apiText = JSON.stringify(api);
const githubHtml = await (await fetch(`${BASE}/github`)).text();
const homeHtml = await (await fetch(`${BASE}/`)).text();

const snapshotAt = api.status?.snapshotAt ?? null;
const freshness = githubHtml.match(/<div role="status" class="gh-freshness">([\s\S]*?)<\/div>\s*<\/div>/)?.[1] ?? "";
const githubText = githubHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const homeText = homeHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

if (kind === "live") {
  expect("API reports live source with hourly freshness", api.status?.source === "live" && api.status?.snapshotAt === null && api.status?.fetchedAt, JSON.stringify(api.status));
  expect("API live dataset matches verified public account", api.repositories?.length === EXPECTED_REPOS && api.statistics?.totalStarsOriginals === EXPECTED_STARS && api.statistics?.publicRepos === EXPECTED_REPOS, JSON.stringify(api.statistics));
  expect("GitHub page shows GitHub API freshness label and fetched detail", githubText.includes("GitHub API · hourly refresh") && githubText.includes("Fetched "), freshness.slice(0, 120));
  expect("GitHub page renders 6 repositories and 3 featured repos", (githubHtml.match(/class="gh-item"/g) ?? []).length === EXPECTED_REPOS && (githubHtml.match(/class="gh-featured-item"/g) ?? []).length === 3, "");
  expect("homepage uses live freshness and displays 6 public repos", homeText.includes("GitHub API · hourly refresh") && homeText.includes("06") && homeText.includes("Stars on originals"), "");
} else {
  const expectedLabel = "Snapshot · GitHub unavailable";
  const message = api.status?.message ?? "";
  expect("API reports fallback source with snapshot date and message", api.status?.source === "fallback" && api.status?.fetchedAt === null && snapshotAt === EXPECTED_SNAPSHOT && message.length > 0, JSON.stringify(api.status));
  expect("fallback API contains the complete verified snapshot (6 repos, 2 stars)", api.repositories?.length === EXPECTED_REPOS && api.statistics?.totalStarsOriginals === EXPECTED_STARS && api.statistics?.publicRepos === EXPECTED_REPOS && api.statistics?.displayedRepos === EXPECTED_REPOS, JSON.stringify(api.statistics));
  expect("fallback API keeps repository semantics (pushed dates, license, homepage)", api.repositories.some((r) => r.pushedAt === "2026-12-14") && api.repositories.some((r) => r.license === "MIT") && api.repositories.some((r) => (r.homepage ?? "").startsWith("https://zkafizh-portfolio.vercel.app")), "");
  expect("fallback API excludes restricted/private repositories", !/finspace|qr-flow|qrflow/i.test(apiText), "");
  expect("GitHub page shows Snapshot badge, snapshot date and honest message", githubText.includes(expectedLabel) && githubText.includes(`Verified snapshot ${EXPECTED_SNAPSHOT}`) && githubText.includes(message), freshness.slice(0, 160));
  expect("GitHub fallback page renders 6 repos, 3 featured repos and 3 valid case-study links", (githubHtml.match(/class="gh-item"/g) ?? []).length === EXPECTED_REPOS && (githubHtml.match(/class="gh-featured-item"/g) ?? []).length === 3 && (githubHtml.match(/href="\/projects\/obsidian-agent-bridge"/g) ?? []).length >= 1, "");
  expect("homepage uses Snapshot labeling and 6-repository fallback counts", homeText.includes("Snapshot · GitHub unavailable") && homeText.includes("06") && homeText.includes("obsidian-agent-bridge") && !homeText.includes("GitHub API · hourly refresh"), "");
  expect("fallback data is never labelled live", !apiText.includes('"live"') && !githubText.includes("GitHub API · hourly refresh") && !homeText.includes("GitHub API · hourly refresh"), "");
  expect("fallback pages keep zero restricted/local-path leaks", !/finspace|qr-flow|qrflow|[A-Z]:[\\/]Users|\.env\.local/i.test(githubHtml + homeHtml + apiText), "");
}

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  kind,
  label,
  apiStatus: api.status,
  repoCount: api.repositories?.length ?? 0,
  starsOnOriginals: api.statistics?.totalStarsOriginals ?? null,
  repositoryNames: (api.repositories ?? []).map((r) => r.name),
  githubFreshnessText: freshness.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 200),
  githubRepoRows: (githubHtml.match(/class="gh-item"/g) ?? []).length,
  githubFeaturedItems: (githubHtml.match(/class="gh-featured-item"/g) ?? []).length,
  homepageUsesSnapshot: homeText.includes("Snapshot · GitHub unavailable"),
  problems,
  passed: problems.length === 0,
};

fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(`wrote ${path.relative(process.cwd(), OUT)} problems=${problems.length}`);
if (problems.length > 0) process.exitCode = 1;
