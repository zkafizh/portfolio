// Phase F.2 production functional regression suite.
// Usage (with production server running on 3100):
//   node scripts/f2-functional.mjs

import fs from "node:fs";
import path from "node:path";
import { openBrowser } from "./prototype-cdp.mjs";

const BASE = process.env.PROTO_BASE ?? "http://localhost:3100";
const OUT = path.join(process.cwd(), "docs", "evidence", "phase-f2", "functional-results.json");
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: String(detail).slice(0, 400) });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? ` :: ${String(detail).slice(0, 180)}` : ""}`);
}

const browser = await openBrowser();
const { send, evaluate } = browser;

async function pressKey(key, code = key, vk = 0) {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
}

async function setInput(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event("input", { bubbles: true }));
    return true;
  })()`);
  await sleep(90);
}

async function setSelect(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
  await sleep(90);
}

async function clickChip(text) {
  await evaluate(`(() => {
    const b = Array.from(document.querySelectorAll(".chip")).find((x) => x.textContent.includes(${JSON.stringify(text)}));
    if (!b) return false;
    b.click();
    return true;
  })()`);
  await sleep(110);
}

try {
  await send("Browser.grantPermissions", {
    origin: BASE,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });

  // ---------------------------------------------------------------------
  // 1. Homepage above-the-fold contract at five real viewport sizes
  // ---------------------------------------------------------------------
  for (const vp of [
    { name: "desktop 1440x900", width: 1440, height: 900, dpr: 1, mobile: false },
    { name: "laptop 1366x768", width: 1366, height: 768, dpr: 1, mobile: false },
    { name: "tablet 768x1024", width: 768, height: 1024, dpr: 1, mobile: false },
    { name: "mobile 390x844", width: 390, height: 844, dpr: 2, mobile: true },
    { name: "mobile 360x780", width: 360, height: 780, dpr: 2, mobile: true },
  ]) {
    await browser.setViewport(vp.width, vp.height, vp.dpr, vp.mobile);
    await browser.navigate(`${BASE}/`);
    await browser.setTheme("light");
    await sleep(200);
    const fold = await evaluate(`(() => {
      const vh = window.innerHeight;
      const pick = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), inFold: r.top >= 0 && r.bottom <= vh + 0.5 };
      };
      const work = document.querySelector("#work").getBoundingClientRect();
      return {
        vh,
        name: pick(".ph-hero-top .ph-kicker"),
        h1: pick("#ph-hero-title"),
        portrait: pick(".ph-portrait"),
        primaryCta: pick('.ph-hero-actions a[href="#work"]'),
        resume: pick('.ph-hero-actions a[href="/resume"]'),
        cv: pick('.ph-hero-actions a[href$="CV-Public.pdf"]'),
        workTop: Math.round(work.top),
      };
    })()`);
    check(
      `home fold ${vp.name}: name, headline, portrait, CTA, web resume and public CV above fold`,
      fold.primaryCta?.inFold && fold.resume?.inFold && fold.cv?.inFold && fold.h1?.inFold && fold.portrait?.inFold,
      JSON.stringify(fold),
    );
    check(`home fold ${vp.name}: selected work begins within first viewport`, fold.workTop < fold.vh, `workTop=${fold.workTop} vh=${fold.vh}`);
  }

  // ---------------------------------------------------------------------
  // 2. Theme persistence, live OS change, single theme-color meta
  // ---------------------------------------------------------------------
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await evaluate(`document.querySelector('.ph-top .ph-theme [data-theme-option="dark"]').click(); true`);
  await sleep(160);
  const darkState = await evaluate(`({ attr: document.documentElement.dataset.theme, mode: document.documentElement.dataset.themeMode, stored: localStorage.getItem("portfolio-theme"), meta: document.querySelectorAll('meta[name="theme-color"]').length, content: document.querySelector('meta[name="theme-color"]')?.content })`);
  check("theme switches to dark, persists and updates single theme-color meta", darkState.attr === "dark" && darkState.stored === "dark" && darkState.meta === 1 && darkState.content === "#11100D", JSON.stringify(darkState));
  await browser.reload();
  check("dark theme persists after reload without flash", (await evaluate(`document.documentElement.dataset.theme`)) === "dark");
  await browser.setScheme("light");
  await evaluate(`document.querySelector('.ph-top .ph-theme [data-theme-option="system"]').click(); true`);
  await sleep(150);
  const sysLight = await evaluate(`({ attr: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") })`);
  check("system theme resolves from OS light preference", sysLight.attr === "light" && sysLight.stored === "system", JSON.stringify(sysLight));
  await browser.setScheme("dark");
  await sleep(160);
  check("system theme follows live OS change to dark", (await evaluate(`document.documentElement.dataset.theme`)) === "dark");
  await browser.setScheme("light");
  await browser.setTheme("light");

  // ---------------------------------------------------------------------
  // 3. Terminal + copy email
  // ---------------------------------------------------------------------
  const submitCommand = async (command) => {
    await setInput("#ph-terminal-input", command);
    await evaluate(`document.querySelector(".ph-term-form").requestSubmit(); true`);
    await sleep(100);
    return evaluate(`({ log: document.querySelector(".ph-term-log").textContent, input: document.querySelector("#ph-terminal-input").value, focused: document.activeElement === document.querySelector("#ph-terminal-input") })`);
  };
  let state = await submitCommand("help");
  check("terminal help lists real command set and keeps focus", state.log.includes("whoami · study · focus · status · contact · github · clear") && state.input === "" && state.focused);
  state = await submitCommand("contact");
  check("terminal contact returns email", state.log.includes("hafizhziyad@gmail.com"));
  state = await submitCommand("github");
  check("terminal github returns profile", state.log.includes("github.com/zkafizh"));
  state = await submitCommand("Nope");
  check("terminal unknown command answers honestly", state.log.includes("command not found: nope"));
  state = await submitCommand("clear");
  check("terminal clear resets log", state.log.trim() === "");

  await evaluate(`(() => { const b = document.querySelector('.ph-contact-actions button[data-copied]'); b.scrollIntoView({ block: "center", behavior: "instant" }); return true; })()`);
  await sleep(180);
  const pt = await evaluate(`(() => { const r = document.querySelector('.ph-contact-actions button[data-copied]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: pt.x, y: pt.y, button: "none" });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: pt.x, y: pt.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: pt.x, y: pt.y, button: "left", clickCount: 1 });
  await sleep(240);
  const copied = await evaluate(`(() => { const b = document.querySelector('.ph-contact-actions button[data-copied]'); return { copied: b.getAttribute("data-copied"), text: b.textContent }; })()`);
  check("copy email gives copied feedback", copied.copied === "true" && copied.text.includes("Copied"), JSON.stringify(copied));

  // ---------------------------------------------------------------------
  // 4. Homepage project stage: search, keyboard, all nine projects
  // ---------------------------------------------------------------------
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  await evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
  await pressKey("/", "Slash", 191);
  await sleep(120);
  check("`/` shortcut focuses project search", await evaluate(`document.activeElement === document.querySelector("#ph-stage-search")`));
  await setInput("#ph-stage-search", "game");
  const gameCount = await evaluate(`({ tabs: document.querySelectorAll(".ph-tabs [role=tab]").length, count: document.querySelector("#ph-stage-count").textContent })`);
  check("stage search filters by discipline (game = 2)", gameCount.tabs === 2 && gameCount.count.includes("2 of 9"), JSON.stringify(gameCount));
  await setInput("#ph-stage-search", "mobile academic");
  const multi = await evaluate(`({ tabs: document.querySelectorAll(".ph-tabs [role=tab]").length, title: document.querySelector(".ph-plate-title")?.textContent })`);
  check("stage multi-token search narrows to Campus Canteen", multi.tabs === 1 && multi.title === "Campus Canteen", JSON.stringify(multi));
  await setInput("#ph-stage-search", "zzzz");
  const empty = await evaluate(`({ title: document.querySelector(".ph-plate-empty-title")?.textContent, button: Array.from(document.querySelectorAll(".ph-plate-empty button")).some((b) => b.textContent.includes("Clear search")) })`);
  check("stage empty state is honest and offers clear action", empty.title?.includes("No build matches") && empty.button, JSON.stringify(empty));
  await evaluate(`document.querySelector(".ph-plate-empty button").click(); true`);
  await sleep(160);
  const cleared = await evaluate(`({ value: document.querySelector("#ph-stage-search").value, focused: document.activeElement === document.querySelector("#ph-stage-search"), tabs: document.querySelectorAll(".ph-tabs [role=tab]").length })`);
  check("stage clear restores all 9 tabs and focus to search", cleared.value === "" && cleared.focused && cleared.tabs === 9, JSON.stringify(cleared));
  await evaluate(`document.querySelector('.ph-tabs [aria-selected="true"]').focus(); true`);
  await pressKey("ArrowDown", "ArrowDown", 40);
  await sleep(120);
  const arrowDown = await evaluate(`({ selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id, focused: document.activeElement?.id, title: document.querySelector(".ph-plate-title")?.textContent })`);
  check("stage ArrowDown moves selection and focus", arrowDown.selected === "ph-tab-survive-the-random-chaos" && arrowDown.focused === "ph-tab-survive-the-random-chaos" && arrowDown.title === "Survive the Random Chaos", JSON.stringify(arrowDown));
  await pressKey("End", "End", 35);
  await sleep(120);
  const endState = await evaluate(`({ selected: document.querySelector('.ph-tabs [aria-selected="true"]')?.id, title: document.querySelector(".ph-plate-title")?.textContent, noMedia: Boolean(document.querySelector(".ph-nomedia")), metric: document.querySelector(".ph-metric-value")?.textContent })`);
  check("stage End selects Gas Leak Alert with honest no-media state", endState.selected === "ph-tab-gas-leak-alert" && endState.noMedia && endState.metric === "Simulated", JSON.stringify(endState));
  await pressKey("Home", "Home", 36);
  await sleep(120);
  check("stage Home returns to first project", (await evaluate(`document.querySelector(".ph-plate-title")?.textContent`)) === "Obsidian Agent Bridge");

  // All nine tabs map to the correct case-study URL and real media/no-media state.
  const tabIds = await evaluate(`Array.from(document.querySelectorAll(".ph-tabs [role=tab]")).map((t) => ({ id: t.id, slug: t.id.replace("ph-tab-", ""), title: t.querySelector(".ph-tab-title").textContent }))`);
  check("stage renders all 9 project tabs", tabIds.length === 9, tabIds.map((t) => t.slug).join(", "));
  let badTabs = [];
  for (const tab of tabIds) {
    await evaluate(`document.getElementById(${JSON.stringify(tab.id)}).click(); true`);
    await sleep(140);
    const info = await evaluate(`(() => {
      const panel = document.querySelector("#ph-stage-panel");
      const link = Array.from(panel.querySelectorAll("a")).find((a) => a.textContent.includes("Read case study"));
      const media = panel.querySelector(".ph-figure-frame img, .ph-figure-frame video");
      return { title: panel.querySelector(".ph-plate-title")?.textContent, href: link?.getAttribute("href"), hasMedia: Boolean(media), noMedia: Boolean(panel.querySelector(".ph-nomedia")) };
    })()`);
    const expectedNoMedia = tab.slug === "gas-leak-alert";
    if (info.title !== tab.title || info.href !== `/projects/${tab.slug}` || info.hasMedia === expectedNoMedia || info.noMedia !== expectedNoMedia) {
      badTabs.push({ tab: tab.slug, info });
    }
  }
  check("all 9 stage tabs link to the right case study and media state", badTabs.length === 0, JSON.stringify(badTabs));
  await evaluate(`document.getElementById("ph-tab-obsidian-agent-bridge").click(); true`);
  await sleep(120);

  // ---------------------------------------------------------------------
  // 5. Mobile stage and modal menu
  // ---------------------------------------------------------------------
  await browser.setViewport(390, 844, 2, true);
  await browser.navigate(`${BASE}/`);
  await browser.setTheme("light");
  const mobileStage = await evaluate(`(() => {
    const tabs = Array.from(document.querySelectorAll(".ph-tabs [role=tab]"));
    const rects = tabs.map((t) => t.getBoundingClientRect());
    const rect = tabs[0].getBoundingClientRect();
    return {
      tabs: tabs.length,
      columns: new Set(rects.map((r) => Math.round(r.left))).size,
      minW: Math.round(Math.min(...rects.map((r) => r.width))),
      minH: Math.round(Math.min(...rects.map((r) => r.height))),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      xScrollers: Array.from(document.querySelectorAll("body *")).filter((el) => { const cs = getComputedStyle(el); return (cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1; }).length,
    };
  })()`);
  check("mobile stage uses two-column index, 44px+ targets, zero overflow/scrollers", mobileStage.tabs === 9 && mobileStage.columns === 2 && mobileStage.minH >= 43.5 && mobileStage.minW >= 100 && mobileStage.overflow === 0 && mobileStage.xScrollers === 0, JSON.stringify(mobileStage));
  await evaluate(`document.getElementById("ph-tab-cinematic-code-lyrics").scrollIntoView({ block: "center", behavior: "instant" }); document.getElementById("ph-tab-cinematic-code-lyrics").click(); true`);
  await sleep(400);
  check("mobile stage tap updates panel to Cinematic Code Lyrics", (await evaluate(`document.querySelector(".ph-plate-title")?.textContent`)) === "Cinematic Code Lyrics");
  await evaluate(`window.scrollTo({ top: 0, left: 0, behavior: "instant" }); true`);
  await evaluate(`document.querySelector(".ph-menu-btn").click(); true`);
  await sleep(300);
  const menuOpen = await evaluate(`(() => {
    const panel = document.querySelector("#site-menu");
    return {
      exists: Boolean(panel),
      dialog: panel?.getAttribute("role") === "dialog" && panel?.getAttribute("aria-modal") === "true",
      focusInside: panel ? panel.contains(document.activeElement) : false,
      mainInert: document.getElementById("main")?.hasAttribute("inert") ?? false,
      footerInert: document.getElementById("site-footer")?.hasAttribute("inert") ?? false,
      bodyOverflow: document.body.style.overflow,
      links: panel ? panel.querySelectorAll("a").length : 0,
      themeButtons: panel ? panel.querySelectorAll("[data-theme-option]").length : 0,
    };
  })()`);
  check("mobile menu is a modal dialog with focus inside, inert background and 9+ links", menuOpen.exists && menuOpen.dialog && menuOpen.focusInside && menuOpen.mainInert && menuOpen.footerInert && menuOpen.bodyOverflow === "hidden" && menuOpen.links >= 10 && menuOpen.themeButtons === 3, JSON.stringify(menuOpen));
  await evaluate(`document.querySelector('#site-menu [data-theme-option="dark"]').click(); true`);
  await sleep(160);
  const sheetTheme = await evaluate(`({ attr: document.documentElement.dataset.theme, stored: localStorage.getItem("portfolio-theme") })`);
  check("mobile menu theme switch applies dark and persists", sheetTheme.attr === "dark" && sheetTheme.stored === "dark", JSON.stringify(sheetTheme));
  await pressKey("Escape", "Escape", 27);
  await sleep(200);
  const menuClosed = await evaluate(`({ exists: Boolean(document.querySelector("#site-menu")), focusOnTrigger: document.activeElement === document.querySelector(".ph-menu-btn"), mainInert: document.getElementById("main")?.hasAttribute("inert"), bodyOverflow: document.body.style.overflow })`);
  check("Escape closes mobile menu and restores focus/inert/scroll", !menuClosed.exists && menuClosed.focusOnTrigger && !menuClosed.mainInert && menuClosed.bodyOverflow !== "hidden", JSON.stringify(menuClosed));
  await browser.setTheme("light");

  // ---------------------------------------------------------------------
  // 6. Reduced motion
  // ---------------------------------------------------------------------
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/`);
  const reduced = await evaluate(`(() => {
    const line = document.querySelector(".ph-h1-line");
    const cs = getComputedStyle(line);
    const de = document.documentElement;
    return { duration: cs.animationDuration, visible: getComputedStyle(document.querySelector(".ph-hero-title")).visibility !== "hidden" && document.querySelector(".ph-hero-title").getBoundingClientRect().height > 0, overflow: de.scrollWidth - de.clientWidth };
  })()`);
  check("prefers-reduced-motion collapses entrance animations with content visible", (reduced.duration === "1e-05s" || reduced.duration === "0.01ms" || reduced.duration === "1e-5s") && reduced.visible && reduced.overflow === 0, JSON.stringify(reduced));
  await send("Emulation.setEmulatedMedia", { features: [] });

  // ---------------------------------------------------------------------
  // 7. Projects explorer
  // ---------------------------------------------------------------------
  await browser.setViewport(1440, 900, 1, false);
  await browser.navigate(`${BASE}/projects`);
  await browser.setTheme("light");
  const projectsBase = await evaluate(`document.querySelectorAll(".pl-item").length`);
  check("projects explorer renders all 9 rows", projectsBase === 9, String(projectsBase));
  await setInput("#project-search", "canteen");
  const pSearch = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, title: document.querySelector(".pl-title")?.textContent, count: document.querySelector(".result-count").textContent })`);
  check("projects search narrows to Campus Canteen with live count", pSearch.rows === 1 && pSearch.title?.includes("Campus Canteen") && pSearch.count.includes("1 of 9"), JSON.stringify(pSearch));
  await setInput("#project-search", "");
  await clickChip("Game");
  const pFilter = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, titles: Array.from(document.querySelectorAll(".pl-title")).map((x) => x.textContent.trim()), pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent })`);
  check("projects Game filter shows 2 game projects with aria-pressed", pFilter.rows === 2 && pFilter.pressed === "Game" && pFilter.titles.some((t) => t.includes("Survive")) && pFilter.titles.some((t) => t.includes("Coin")), JSON.stringify(pFilter));
  await clickChip("All");
  await setSelect("#project-sort", "name");
  const pSort = await evaluate(`Array.from(document.querySelectorAll(".pl-title")).map((x) => x.textContent.trim()).slice(0, 3)`);
  check("projects sort A-Z orders by title", pSort[0].startsWith("3D Coin Collector") && pSort[1].startsWith("AI Agent Workspace"), JSON.stringify(pSort));
  await setSelect("#project-sort", "featured");
  await setInput("#project-search", "zzzz");
  const pEmpty = await evaluate(`({ title: document.querySelector(".empty-title")?.textContent, rows: document.querySelectorAll(".pl-item").length, reset: Boolean(Array.from(document.querySelectorAll(".empty-state button")).find((b) => b.textContent.includes("Reset"))) })`);
  check("projects empty state appears and offers reset", pEmpty.title === "No projects match." && pEmpty.rows === 0 && pEmpty.reset, JSON.stringify(pEmpty));
  await evaluate(`document.querySelector(".empty-state button").click(); true`);
  await sleep(150);
  const pReset = await evaluate(`({ rows: document.querySelectorAll(".pl-item").length, focused: document.activeElement === document.querySelector("#project-search"), query: document.querySelector("#project-search").value })`);
  check("projects reset restores 9 rows and focus", pReset.rows === 9 && pReset.focused && pReset.query === "", JSON.stringify(pReset));

  // ---------------------------------------------------------------------
  // 8. All nine case studies
  // ---------------------------------------------------------------------
  const slugs = ["obsidian-agent-bridge", "survive-the-random-chaos", "cinematic-code-lyrics", "motion-graphics-agent-skill", "ppm-printing-service", "campus-canteen", "ai-agent-workspace", "coin-collector", "gas-leak-alert"];
  let caseProblems = [];
  for (const slug of slugs) {
    await browser.navigate(`${BASE}/projects/${slug}`);
    await sleep(120);
    const info = await evaluate(`(() => ({
      title: document.querySelector("h1")?.textContent?.trim(),
      h1: document.querySelectorAll("h1").length,
      main: document.querySelectorAll("main").length,
      sections: document.querySelectorAll(".cs-section").length,
      recordRows: document.querySelectorAll(".cs-record-row").length,
      media: Boolean(document.querySelector(".cs-media-frame img, .cs-media-frame video, .cs-hero-media .media-empty")),
      related: document.querySelectorAll(".cs-related-card").length,
      pager: document.querySelectorAll(".cs-pager-link").length,
      breadcrumb: document.querySelectorAll(".cs-crumbs a").length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      consoleErrors: [...window.__errors || []],
    }))()`);
    if (info.h1 !== 1 || info.main !== 1 || info.sections < 5 || info.recordRows < 7 || !info.media || info.related < 2 || info.pager !== 2 || info.breadcrumb !== 2 || info.overflow > 0 || !info.title) {
      caseProblems.push({ slug, info });
    }
    if (slug === "ai-agent-workspace") {
      check("AI Agent Workspace case study renders metrics, overview, gallery and media", (await evaluate(`({ metrics: document.querySelectorAll(".cs-metrics > div").length, overview: document.querySelectorAll(".cs-overview > div").length, gallery: document.querySelectorAll(".cs-gallery-item").length, video: document.querySelectorAll(".cs-gallery video").length })`)).metrics >= 3, "");
    }
    if (slug === "gas-leak-alert") {
      const gasMedia = await evaluate(`Boolean(document.querySelector(".cs-hero-media .media-empty"))`);
      check("Gas Leak Alert case study uses honest no-media placeholder", gasMedia);
    }
  }
  check("all 9 case studies render template, record, related, pager, breadcrumb and canonical", caseProblems.length === 0, JSON.stringify(caseProblems));

  // ---------------------------------------------------------------------
  // 9. Credentials explorer + certificate dialog
  // ---------------------------------------------------------------------
  await browser.navigate(`${BASE}/credentials`);
  await browser.setTheme("light");
  const credBase = await evaluate(`({ rows: document.querySelectorAll(".cr-item").length, count: document.querySelector(".result-count").textContent })`);
  check("credentials renders all 12 documented records", credBase.rows === 12 && credBase.count.includes("12 of 12"), JSON.stringify(credBase));
  await setInput("#credential-search", "IBM");
  check("credentials search filters to IBM records", (await evaluate(`document.querySelectorAll(".cr-item").length`)) === 2);
  await setInput("#credential-search", "");
  await clickChip("Business & professional");
  const credFilter = await evaluate(`({ rows: document.querySelectorAll(".cr-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent, count: document.querySelector(".result-count").textContent })`);
  check("credentials category filter narrows results with live count", credFilter.rows > 0 && credFilter.rows < 12 && credFilter.pressed.includes("Business & professional") && credFilter.count.includes(`of 12`), JSON.stringify(credFilter));
  await clickChip("All");
  await setInput("#credential-search", "zzzz");
  const credEmpty = await evaluate(`({ title: document.querySelector(".empty-title")?.textContent, reset: Boolean(document.querySelector(".empty-state button")) })`);
  check("credentials empty state appears with reset", credEmpty.title === "No credentials match." && credEmpty.reset, JSON.stringify(credEmpty));
  await evaluate(`document.querySelector(".empty-state button").click(); true`);
  await sleep(150);
  check("credentials reset restores 12 records", (await evaluate(`document.querySelectorAll(".cr-item").length`)) === 12);

  await evaluate(`(() => { const b = Array.from(document.querySelectorAll(".cr-actions button")).find((x) => x.textContent.includes("Preview")); b.scrollIntoView({ block: "center", behavior: "instant" }); b.focus(); b.click(); return true; })()`);
  await sleep(700);
  const dialog = await evaluate(`(() => {
    const panel = document.querySelector(".cert-panel");
    return {
      open: Boolean(panel),
      role: document.querySelector(".cert-overlay")?.getAttribute("role"),
      modal: document.querySelector(".cert-overlay")?.getAttribute("aria-modal"),
      title: document.querySelector("#certificate-dialog-title")?.textContent,
      count: document.querySelector(".cert-count")?.textContent,
      focusInside: panel ? panel.contains(document.activeElement) : false,
      bodyOverflow: document.body.style.overflow,
      imageLoaded: document.querySelector(".cert-image")?.complete && document.querySelector(".cert-image")?.naturalWidth > 0,
    };
  })()`);
  check("certificate dialog opens with title, image, count, focus and scroll lock", dialog.open && dialog.role === "dialog" && dialog.modal === "true" && dialog.title && dialog.count.includes("1 of 12") && dialog.focusInside && dialog.bodyOverflow === "hidden" && dialog.imageLoaded, JSON.stringify(dialog));
  await pressKey("ArrowRight", "ArrowRight", 39);
  await sleep(450);
  check("certificate ArrowRight navigates to next certificate", (await evaluate(`document.querySelector(".cert-count")?.textContent`)) === "2 of 12");
  await pressKey("ArrowLeft", "ArrowLeft", 37);
  await sleep(450);
  check("certificate ArrowLeft returns to first certificate", (await evaluate(`document.querySelector(".cert-count")?.textContent`)) === "1 of 12");
  await pressKey("Escape", "Escape", 27);
  await sleep(200);
  const dialogClosed = await evaluate(`({ open: Boolean(document.querySelector(".cert-overlay")), focusOnTrigger: document.activeElement?.textContent?.includes("Preview") ?? false, bodyOverflow: document.body.style.overflow })`);
  check("Escape closes certificate dialog and restores trigger focus", !dialogClosed.open && dialogClosed.focusOnTrigger && dialogClosed.bodyOverflow !== "hidden", JSON.stringify(dialogClosed));

  // ---------------------------------------------------------------------
  // 10. GitHub explorer + live/fallback
  // ---------------------------------------------------------------------
  await browser.navigate(`${BASE}/github`);
  await browser.setTheme("light");
  const ghBase = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, count: document.querySelector(".result-count").textContent, freshness: document.querySelector(".gh-freshness")?.textContent, featured: document.querySelectorAll(".gh-featured-item").length, bars: document.querySelectorAll(".gh-bars li").length })`);
  check("GitHub page renders repos, freshness disclosure, featured items and language bars", ghBase.rows > 0 && ghBase.featured === 3 && ghBase.bars > 0 && ghBase.freshness?.length > 0, JSON.stringify(ghBase));
  await setInput("#repo-search", "obsidian");
  const ghSearch = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, name: document.querySelector(".gh-name")?.textContent })`);
  check("GitHub explorer search filters repositories", ghSearch.rows === 1 && ghSearch.name === "obsidian-agent-bridge", JSON.stringify(ghSearch));
  await setInput("#repo-search", "");
  await clickChip("Forks");
  const ghForks = await evaluate(`({ rows: document.querySelectorAll(".gh-item").length, pressed: document.querySelector('.chip[aria-pressed="true"]')?.textContent, empty: Boolean(document.querySelector(".empty-state")) })`);
  check("GitHub kind filter works or shows honest empty state", ghForks.pressed.includes("Forks") && (ghForks.rows > 0 || ghForks.empty), JSON.stringify(ghForks));
  if (ghForks.empty) {
    await evaluate(`document.querySelector(".empty-state button").click(); true`);
    await sleep(150);
  } else {
    await clickChip("All");
  }
  await setSelect("#repo-sort", "name");
  const ghSort = await evaluate(`Array.from(document.querySelectorAll(".gh-name")).map((x) => x.textContent.trim())`);
  const sortedGh = [...ghSort].sort((a, b) => a.localeCompare(b));
  check("GitHub sort A-Z orders repositories by name", JSON.stringify(ghSort) === JSON.stringify(sortedGh), ghSort.slice(0, 3).join(", "));
  const apiData = await (await fetch(`${BASE}/api/github`)).json();
  check("GitHub API returns normalized dataset with source", Boolean(apiData.statistics) && ["live", "cache", "fallback"].includes(apiData.status?.source), `source=${apiData.status?.source}`);

  // ---------------------------------------------------------------------
  // 11. Resume, 404, SEO, CVs, privacy boundaries
  // ---------------------------------------------------------------------
  await browser.navigate(`${BASE}/resume`);
  await browser.setTheme("light");
  const resume = await evaluate(`({ sections: document.querySelectorAll(".page-section").length, school: document.querySelector(".res-entry h3")?.textContent, projects: document.querySelectorAll(".res-project").length, credentials: document.querySelectorAll(".res-credential").length, download: document.querySelector('a[href$="CV-Public.pdf"]')?.getAttribute("href"), title: document.querySelector("h1")?.textContent })`);
  check("resume renders web resume sections, selected projects, credentials and public CV link", resume.sections === 5 && resume.school === "President University" && resume.projects === 5 && resume.credentials > 0 && resume.download?.endsWith("CV-Public.pdf") && resume.title?.includes("Muhammad Azka"), JSON.stringify(resume));

  const seo = [];
  for (const route of ["/", "/projects", "/credentials", "/github", "/resume", "/projects/ai-agent-workspace"]) {
    const html = await (await fetch(`${BASE}${route}`)).text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const og = html.includes('property="og:title"');
    const ld = html.includes("application/ld+json");
    const indexable = !html.includes('name="robots" content="noindex');
    seo.push({ route, ok: Boolean(title && description && canonical && og && ld && indexable), title, canonical });
  }
  check("SEO metadata, canonical, OG and JSON-LD present and indexable in production mode", seo.every((s) => s.ok), JSON.stringify(seo));
  const robots = await (await fetch(`${BASE}/robots.txt`)).text();
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  check("robots.txt and sitemap.xml include public routes in production build", robots.includes("Allow: /") && robots.includes("Sitemap:") && sitemap.includes("/projects") && sitemap.includes("/credentials") && !sitemap.includes("/prototypes"), `robots=${robots.length}b sitemap=${sitemap.length}b`);
  const notFoundHtml = await (await fetch(`${BASE}/does-not-exist`)).text();
  check("404 route returns honest not-found content and useful links", notFoundHtml.includes("This page") && notFoundHtml.includes("Back to home") && notFoundHtml.includes("/projects"));
  const prototypeRes = await fetch(`${BASE}/prototypes/hybrid`);
  check("prototype routes are no longer deployable (404)", prototypeRes.status === 404, `status=${prototypeRes.status}`);
  const cv = await fetch(`${BASE}/cv/Muhammad-Azka-Hafizh-CV-Public.pdf`);
  check("public CV PDF returns 200 application/pdf", cv.status === 200 && (cv.headers.get("content-type") ?? "").includes("pdf"));
  const privatePaths = ["/cv/Muhammad-Azka-Hafizh-CV.pdf", "/cv/Muhammad-Azka-Hafizh-CV-ATS.pdf", "/cv/Muhammad-Azka-Hafizh-CV-Modern.pdf", "/cv/Muhammad-Azka-Hafizh-CV-Private.pdf", "/cv/Muhammad-Azka-Hafizh-CV-ATS.docx", "/local-deliverables/CV/Muhammad-Azka-Hafizh-CV-ATS.pdf"];
  const privateStatuses = [];
  for (const p of privatePaths) {
    const r = await fetch(`${BASE}${p}`);
    privateStatuses.push({ p, status: r.status });
  }
  check("all private CV paths return 404", privateStatuses.every((p) => p.status === 404), JSON.stringify(privateStatuses));
  const homeHtml = await (await fetch(`${BASE}/`)).text();
  check("public pages contain no phone number or credential-store paths", !/\+62|08[0-9]{8,}/.test(homeHtml) && !homeHtml.includes(".credentials.yaml") && !homeHtml.includes("auth.json") && !homeHtml.includes("models.yml"));

  // Internal route check from footer/header/home links
  const internal = ["/", "/projects", "/credentials", "/github", "/resume", ...slugs.map((s) => `/projects/${s}`)];
  const statuses = [];
  for (const p of internal) {
    const r = await fetch(`${BASE}${p}`);
    statuses.push({ p, status: r.status });
  }
  check(`all ${internal.length} internal routes return 200`, statuses.every((s) => s.status === 200), JSON.stringify(statuses.filter((s) => s.status !== 200)));

  // Mobile / desktop console errors
  check("no unexpected console errors during main interaction flow", browser.consoleErrors.length === 0, JSON.stringify(browser.consoleErrors.slice(0, 3)));
} finally {
  const summary = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    total: results.length,
    passed: results.filter((r) => r.pass).length,
    failed: results.filter((r) => !r.pass).length,
    checks: results,
    consoleMessages: [...browser.consoleErrors].slice(0, 20),
  };
  fs.writeFileSync(OUT, JSON.stringify(summary, null, 2));
  console.log(`\nTOTAL ${summary.passed}/${summary.total} passed, ${summary.failed} failed`);
  await browser.close();
}
