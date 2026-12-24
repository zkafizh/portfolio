// Phase G.1 practical Windows accessibility-layer check using UI Automation
// (the tree consumed by Windows screen readers such as Narrator). Launches a
// headed Playwright Chromium build with renderer accessibility enabled, then
// inspects and activates controls through Windows UIAutomationClient.
//
// This does NOT capture spoken Narrator output; NVDA/JAWS are not installed.
// Usage (production server on 3100):
//   PLAYWRIGHT_MODULE=<path to playwright package> node scripts/phase-g1-uia.mjs
// Writes docs/evidence/phase-g1/windows-uia.json.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const EVIDENCE_DIR = process.env.EVIDENCE_DIR ?? path.join("docs", "evidence", "phase-g1");
const OUT = path.resolve(process.cwd(), EVIDENCE_DIR, "windows-uia.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const modulePath = process.env.PLAYWRIGHT_MODULE;
if (!modulePath) {
  console.error("Set PLAYWRIGHT_MODULE to the local playwright package directory");
  process.exit(1);
}
const require = createRequire(import.meta.url);
const playwright = require(modulePath);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const profile = path.join(os.tmpdir(), `pg1-uia-${Date.now()}`);
const psScript = path.join(os.tmpdir(), `pg1-uia-${Date.now()}.ps1`);
const resultFile = path.join(os.tmpdir(), `pg1-uia-${Date.now()}.json`);

function runUia(kind = "snapshot", target = "") {
  const script = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes
$profileTag = ${JSON.stringify(path.basename(profile))}
$kind = ${JSON.stringify(kind)}
$target = ${JSON.stringify(target)}
$outPath = ${JSON.stringify(resultFile)}
function Write-Result($obj) {
  $json = $obj | ConvertTo-Json -Depth 5 -Compress
  [System.IO.File]::WriteAllText($outPath, $json, (New-Object System.Text.UTF8Encoding($false)))
}
$procs = @(Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like ('*' + $profileTag + '*') } | ForEach-Object { [int]$_.ProcessId })
$root = [System.Windows.Automation.AutomationElement]::RootElement
$wins = $root.FindAll([System.Windows.Automation.TreeScope]::Children, [System.Windows.Automation.Condition]::TrueCondition)
$targetWin = $null
$doc = $null
foreach ($w in $wins) {
  if ($procs -contains $w.Current.ProcessId) {
    $d = $w.FindFirst([System.Windows.Automation.TreeScope]::Descendants, (New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ControlTypeProperty, [System.Windows.Automation.ControlType]::Document)))
    if ($d) { $targetWin = $w; $doc = $d; break }
  }
}
if (-not $doc) {
  Write-Result ([pscustomobject]@{ error = 'no document'; procs = $procs })
  exit 0
}
if ($kind -eq 'invoke') {
  $all = $doc.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
  $cands = @()
  foreach ($e in $all) {
    if ($e.Current.Name -eq $target) {
      $cands += [pscustomobject]@{ el = $e; off = $e.Current.IsOffscreen; type = ($e.Current.ControlType.ProgrammaticName -replace '^ControlType\\.', '') }
    }
  }
  if ($cands.Count -eq 0) {
    Write-Result ([pscustomobject]@{ found = $false; invoked = $false; count = 0 })
    exit 0
  }
  $pick = $cands | Where-Object { -not $_.off } | Select-Object -First 1
  if (-not $pick) { $pick = $cands | Select-Object -First 1 }
  $patNames = @()
  foreach ($p in $pick.el.GetSupportedPatterns()) { $patNames += ($p.ProgrammaticName -replace '^PatternIdentifiers\\.', '') }
  $inv = $null; $tog = $null; $exp = $null; $sel = $null
  $ok = $false
  $used = ''
  if ($pick.el.TryGetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern, [ref]$inv)) {
    $inv.Invoke(); $ok = $true; $used = 'Invoke'
  } elseif ($pick.el.TryGetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern, [ref]$tog)) {
    $tog.Toggle(); $ok = $true; $used = 'Toggle'
  } elseif ($pick.el.TryGetCurrentPattern([System.Windows.Automation.ExpandCollapsePattern]::Pattern, [ref]$exp)) {
    $exp.Expand(); $ok = $true; $used = 'Expand'
  } elseif ($pick.el.TryGetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern, [ref]$sel)) {
    $sel.Select(); $ok = $true; $used = 'Select'
  }
  Write-Result ([pscustomobject]@{ found = $true; invoked = $ok; action = $used; patterns = $patNames; count = $cands.Count; offscreen = [bool]$pick.off; type = $pick.type })
  exit 0
}
$all = $doc.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
$out = @()
foreach ($e in $all) {
  $n = $e.Current.Name
  $t = $e.Current.ControlType.ProgrammaticName -replace '^ControlType\\.', ''
  if ($n -and ($t -match 'Button|Hyperlink|TabItem|Tab|Edit|Image|Heading|Dialog|Window|Document|List|ListItem|Group|CheckBox|ComboBox')) {
    $out += [pscustomobject]@{ type = $t; name = $n; offscreen = [bool]$e.Current.IsOffscreen; enabled = [bool]$e.Current.IsEnabled }
  }
}
Write-Result ([pscustomobject]@{ windowName = $targetWin.Current.Name; elementCount = $all.Count; elements = $out })
`;
  fs.writeFileSync(psScript, script, "utf8");
  if (fs.existsSync(resultFile)) fs.rmSync(resultFile);
  execFileSync(
    "powershell",
    ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", psScript],
    { encoding: "utf8", timeout: 90000, stdio: "ignore" },
  );
  const parsed = JSON.parse(fs.readFileSync(resultFile, "utf8"));
  if (kind === "invoke") return parsed;
  return { ...parsed, elements: Array.isArray(parsed.elements) ? parsed.elements : parsed.elements ? [parsed.elements] : [] };
}

const checks = [];
function check(name, pass, detail = "") {
  checks.push({ name, pass: Boolean(pass), detail: String(detail).slice(0, 500) });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` :: ${detail}` : ""}`);
}

const report = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  tooling: {
    uia: "Windows UI Automation (UIAutomationClient/UIAutomationTypes) against Chrome for Testing with --force-renderer-accessibility",
    narrator: "C:\\Windows\\System32\\Narrator.exe present (version 10.0.26100.10075); automated spoken-output capture not performed",
    nvda: "not installed / not in PATH",
    jaws: "not installed",
  },
  checks,
};

fs.rmSync(profile, { recursive: true, force: true });
let context;
try {
  context = await playwright.chromium.launchPersistentContext(profile, {
    headless: false,
    viewport: { width: 1280, height: 900 },
    args: ["--force-renderer-accessibility"],
  });
  const page = context.pages()[0] ?? (await context.newPage());

  // 1. Homepage accessible tree and UIA activation of theme controls.
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await sleep(500);
  let snap = runUia();
  const homeElements = snap.elements;
  const homeWindowName = snap.windowName;
  const byType = (type) => homeElements.filter((e) => e.type === type);
  const buttons = byType("Button").map((e) => e.name);
  const tabItems = byType("TabItem");
  const edits = byType("Edit").map((e) => e.name);
  const images = byType("Image").map((e) => e.name);
  const links = byType("Hyperlink").map((e) => e.name);
  const homePass =
    /Azka Hafizh/.test(homeWindowName) &&
    ["Auto", "Light", "Dark", "Run"].every((n) => buttons.includes(n)) &&
    ["Resume", "Web resume", "Explore selected work", "Public CV · PDF"].every((n) => links.includes(n)) &&
    edits.includes("Search projects") &&
    edits.includes("Terminal command") &&
    tabItems.length === 9 &&
    tabItems.some((t) => !t.offscreen) &&
    images.some((n) => n === "Muhammad Azka Hafizh");
  check("UIA homepage exposes window title, named theme/navigation/terminal controls, 9 visible project tabs, portrait image and labelled edit fields", homePass, JSON.stringify({ window: homeWindowName, buttons: buttons.slice(0, 12), edits, tabItems: tabItems.map((t) => t.name), imageSample: images.slice(0, 3), linkSample: links.slice(0, 8) }));
  report.homepage = {
    windowName: homeWindowName,
    elementCount: snap.elementCount,
    buttonNames: buttons,
    editNames: edits,
    tabCount: tabItems.length,
    tabNames: tabItems.map((t) => t.name),
    imageNames: images,
    linkSample: links.slice(0, 14),
    landmarkGroups: byType("Group").map((g) => g.name),
  };

  const darkInvoke = runUia("invoke", "Dark");
  await sleep(300);
  const afterDark = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
  const lightInvoke = runUia("invoke", "Light");
  await sleep(300);
  const afterLight = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") }));
  check("UIA TogglePattern activates Dark and Light theme buttons and updates the real page theme", darkInvoke.invoked && afterDark.theme === "dark" && afterDark.stored === "dark" && lightInvoke.invoked && afterLight.theme === "light" && afterLight.stored === "light", JSON.stringify({ darkInvoke, afterDark, lightInvoke, afterLight }));

  // 2. Mobile menu dialog via UIA invoke/close.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await sleep(500);
  snap = runUia();
  const menuButton = snap.elements.find((e) => e.type === "Button" && /menu/i.test(e.name) && !/close/i.test(e.name));
  report.mobileMenu = { menuButton: menuButton ?? null };
  let menuOpenInvoke = { invoked: false };
  if (menuButton) {
    menuOpenInvoke = runUia("invoke", menuButton.name);
    await sleep(400);
  }
  const menuSnap = runUia();
  const menuElements = menuSnap.elements;
  const menuWindow = menuElements.find((e) => e.type === "Window" && e.name === "Site menu");
  const menuClose = menuElements.find((e) => e.type === "Button" && e.name === "Close" && !e.offscreen);
  const menuButtons = menuElements.filter((e) => e.type === "Button" && !e.offscreen).map((e) => e.name);
  const menuLinks = menuElements.filter((e) => e.type === "Hyperlink" && !e.offscreen).map((e) => e.name);
  const menuOpenPass =
    Boolean(menuButton) &&
    menuOpenInvoke.invoked &&
    await page.locator("#site-menu").count() === 1 &&
    Boolean(menuWindow) &&
    Boolean(menuClose) &&
    ["Auto", "Light", "Dark"].every((n) => menuButtons.includes(n)) &&
    ["Projects", "Credentials", "GitHub", "Resume"].every((n) => menuLinks.some((l) => l.includes(n)));
  check("UIA opens the mobile Site menu dialog via the Menu button and exposes named dialog, links, theme buttons and Close", menuOpenPass, JSON.stringify({ menuButton, menuOpenInvoke, menuWindow, menuClose, menuButtons, menuLinks: menuLinks.slice(0, 12) }));
  let menuCloseInvoke = { invoked: false };
  if (menuClose) {
    menuCloseInvoke = runUia("invoke", "Close");
    await sleep(350);
  }
  const menuClosedDom = await page.locator("#site-menu").count();
  check("UIA InvokePattern on Close dismisses the mobile menu", menuCloseInvoke.invoked && menuClosedDom === 0, JSON.stringify({ menuCloseInvoke, menuClosedDom }));
  report.mobileMenu = { ...report.mobileMenu, window: menuWindow ?? null, closeButton: menuClose ?? null, buttons: menuButtons, links: menuLinks.slice(0, 12), openInvoke: menuOpenInvoke, closeInvoke: menuCloseInvoke, closedDomCount: menuClosedDom };

  // 3. Certificate dialog via UIA invoke/next/close.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`${BASE}/credentials`, { waitUntil: "networkidle" });
  await sleep(500);
  snap = runUia();
  const previewButtons = snap.elements.filter((e) => e.type === "Button" && e.name === "Preview");
  const previewInvoke = previewButtons.length ? runUia("invoke", "Preview") : { invoked: false };
  await sleep(850);
  const dialogSnap = runUia();
  const dEls = dialogSnap.elements;
  const dialogWindow = dEls.find((e) => e.type === "Window" && !e.offscreen);
  const closeBtn = dEls.find((e) => e.type === "Button" && e.name === "Close certificate preview" && !e.offscreen);
  const prevBtn = dEls.find((e) => e.type === "Button" && e.name === "Previous certificate" && !e.offscreen);
  const nextBtn = dEls.find((e) => e.type === "Button" && e.name === "Next certificate" && !e.offscreen);
  const certImage = dEls.find((e) => e.type === "Image" && /^Certificate:/.test(e.name) && !e.offscreen);
  const dialogOpenPass =
    previewButtons.length > 0 &&
    previewInvoke.invoked &&
    await page.locator(".cert-overlay").count() === 1 &&
    Boolean(dialogWindow) &&
    Boolean(closeBtn) &&
    Boolean(prevBtn) &&
    Boolean(nextBtn) &&
    Boolean(certImage);
  check("UIA opens the certificate dialog from Preview and exposes named dialog window, certificate image, Previous/Next and Close buttons", dialogOpenPass, JSON.stringify({ previewButtons: previewButtons.length, previewInvoke, dialogWindow, closeBtn, prevBtn, nextBtn, certImage }));
  const firstDialogName = dialogWindow?.name ?? "";
  const nextInvoke = nextBtn ? runUia("invoke", "Next certificate") : { invoked: false };
  await sleep(500);
  const afterNextSnap = runUia();
  const nextWindow = afterNextSnap.elements.find((e) => e.type === "Window" && !e.offscreen);
  const closeAfterNext = afterNextSnap.elements.find((e) => e.type === "Button" && e.name === "Close certificate preview" && !e.offscreen);
  const nextPass = nextInvoke.invoked && Boolean(nextWindow) && nextWindow.name !== firstDialogName;
  check("UIA Next certificate advances the dialog to a different named certificate", nextPass, JSON.stringify({ nextInvoke, firstDialogName, nextWindow }));
  const closeInvoke = closeAfterNext ? runUia("invoke", "Close certificate preview") : { invoked: false };
  await sleep(400);
  const closedDom = await page.locator(".cert-overlay").count();
  check("UIA InvokePattern on Close certificate preview dismisses the dialog", closeInvoke.invoked && closedDom === 0, JSON.stringify({ closeInvoke, closedDom }));
  report.certificateDialog = {
    previewButtonCount: previewButtons.length,
    previewInvoke,
    firstWindow: dialogWindow ?? null,
    image: certImage ?? null,
    buttons: { close: closeBtn ?? null, previous: prevBtn ?? null, next: nextBtn ?? null },
    nextInvoke,
    nextWindow: nextWindow ?? null,
    closeInvoke,
    closedDomCount: closedDom,
  };

  report.summary = {
    total: checks.length,
    passed: checks.filter((c) => c.pass).length,
    failed: checks.filter((c) => !c.pass).length,
  };
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log(`SUMMARY ${JSON.stringify(report.summary)}`);
  if (report.summary.failed > 0) process.exitCode = 1;
} catch (error) {
  report.runnerError = String(error.stack ?? error);
  report.summary = { total: checks.length, passed: checks.filter((c) => c.pass).length, failed: checks.filter((c) => !c.pass).length };
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  throw error;
} finally {
  if (context) await context.close().catch(() => {});
  for (const file of [profile, psScript, resultFile]) {
    try {
      fs.rmSync(file, { recursive: true, force: true });
    } catch {}
  }
}
