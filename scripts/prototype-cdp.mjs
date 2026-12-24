// Minimal CDP driver for Phase F.1 prototype screenshots and checks.
// Launches its own headless Edge on a dedicated port and always closes it.

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = Number(process.env.PROTO_CDP_PORT ?? 9333);
const PROFILE =
  process.env.PROTO_PROFILE_DIR ??
  path.join(os.tmpdir(), "opencode", "edge-proto-profile");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function probe() {
  try {
    const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
    return response.ok;
  } catch {
    return false;
  }
}

async function launchEdge() {
  if (await probe()) {
    throw new Error(`Port ${PORT} is already in use by another browser instance`);
  }
  fs.mkdirSync(PROFILE, { recursive: true });
  const hideScrollbars = process.env.PROTO_HIDE_SCROLLBARS !== "0";
  const child = spawn(
    EDGE,
    [
      "--headless=new",
      "--disable-gpu",
      ...(hideScrollbars ? ["--hide-scrollbars"] : []),
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--force-color-profile=srgb",
      "--disable-features=Translate,msEdgeTranslate",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${PROFILE}`,
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (await probe()) return child;
    await sleep(200);
  }
  child.kill();
  throw new Error("Edge did not start on the debugging port");
}

async function killTree(pid) {
  await new Promise((resolve) => {
    const killer = spawn("taskkill", ["/PID", String(pid), "/T", "/F"], {
      stdio: "ignore",
    });
    killer.on("exit", resolve);
    killer.on("error", resolve);
  });
}

export async function openBrowser() {
  const child = await launchEdge();
  const targets = await (
    await fetch(`http://127.0.0.1:${PORT}/json/list`)
  ).json();
  const target = targets.find((entry) => entry.type === "page");
  if (!target) throw new Error("No page target found");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 0;
  const pending = new Map();
  const eventWaiters = new Map();
  const consoleErrors = [];
  let loadResolvers = [];

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) {
        entry.reject(new Error(JSON.stringify(message.error)));
      } else {
        entry.resolve(message.result);
      }
      return;
    }
    if (!message.method) return;
    if (message.method === "Runtime.exceptionThrown") {
      consoleErrors.push(
        message.params.exceptionDetails?.exception?.description ??
          message.params.exceptionDetails?.text ??
          "Unknown exception",
      );
    }
    if (message.method === "Runtime.consoleAPICalled") {
      const { type, args } = message.params;
      if (type === "error") {
        consoleErrors.push(
          args.map((arg) => arg.value ?? arg.description ?? "").join(" "),
        );
      }
    }
    if (message.method === "Log.entryAdded") {
      const entry = message.params.entry;
      if (entry.level === "error") {
        consoleErrors.push(`${entry.text} ${entry.url ?? ""}`.trim());
      }
    }
    if (message.method === "Page.loadEventFired") {
      const resolvers = loadResolvers;
      loadResolvers = [];
      for (const resolve of resolvers) resolve();
    }
    const waiters = eventWaiters.get(message.method);
    if (waiters) {
      eventWaiters.delete(message.method);
      for (const resolve of waiters) resolve(message.params);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const waitForEvent = (method, timeout = 15000) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error(`Timed out waiting for ${method}`)),
        timeout,
      );
      const list = eventWaiters.get(method) ?? [];
      list.push((params) => {
        clearTimeout(timer);
        resolve(params);
      });
      eventWaiters.set(method, list);
    });

  const evaluate = async (expression) => {
    const response = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (response.exceptionDetails) {
      throw new Error(
        response.exceptionDetails.exception?.description ??
          response.exceptionDetails.text,
      );
    }
    return response.result.value;
  };

  const waitForLoad = async (timeout = 20000) => {
    const settleMs = Number(process.env.PROTO_SETTLE_MS ?? 850);
    await Promise.race([
      new Promise((resolve) => loadResolvers.push(resolve)),
      sleep(timeout),
    ]);
    // Allow fonts, images and hero entrance to settle.
    await evaluate(
      `(async () => {
        try { await document.fonts.ready; } catch {}
        const images = Array.from(document.images).filter((img) => img.loading !== "lazy" || img.getBoundingClientRect().top < window.innerHeight * 1.5);
        await Promise.all(images.map((img) => img.complete ? Promise.resolve() : new Promise((resolve) => { img.addEventListener("load", resolve, { once: true }); img.addEventListener("error", resolve, { once: true }); setTimeout(resolve, 3000); })));
        const style = document.getElementById("proto-hide-dev");
        if (!style) {
          const el = document.createElement("style");
          el.id = "proto-hide-dev";
          el.textContent = "nextjs-portal{display:none!important}";
          document.head.appendChild(el);
        }
        await new Promise((resolve) => setTimeout(resolve, ${settleMs}));
        return true;
      })()`,
    );
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");

  const api = {
    send,
    evaluate,
    waitForEvent,
    consoleErrors,
    async setViewport(width, height, dpr = 1, mobile = false) {
      await send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: dpr,
        mobile,
        screenWidth: width,
        screenHeight: height,
      });
      await send("Emulation.setTouchEmulationEnabled", {
        enabled: mobile,
        maxTouchPoints: mobile ? 5 : 1,
      });
    },
    async navigate(url) {
      consoleErrors.length = 0;
      const loaded = waitForLoad();
      await send("Page.navigate", { url });
      await loaded;
    },
    async reload() {
      const loaded = waitForLoad();
      await send("Page.reload", { ignoreCache: false });
      await loaded;
    },
    async setTheme(theme) {
      await evaluate(
        `(() => { try { localStorage.setItem("portfolio-theme", ${JSON.stringify(theme)}); } catch {} return true; })()`,
      );
      await api.reload();
      const resolved = await evaluate(
        `document.documentElement.getAttribute("data-theme")`,
      );
      if (resolved !== theme) {
        throw new Error(`Theme did not resolve to ${theme}: ${resolved}`);
      }
    },
    async setScheme(theme) {
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-color-scheme", value: theme }],
      });
    },
    async screenshotPng({ fullPage = false } = {}) {
      let params = { format: "png", fromSurface: true, captureBeyondViewport: fullPage };
      if (fullPage) {
        const metrics = await send("Page.getLayoutMetrics");
        const size = metrics.cssContentSize ?? metrics.contentSize;
        params = {
          ...params,
          clip: { x: 0, y: 0, width: size.width, height: size.height, scale: 1 },
        };
      }
      const result = await send("Page.captureScreenshot", params);
      return Buffer.from(result.data, "base64");
    },
    async screenshotClip(x, y, width, height, scale = 1) {
      const result = await send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: true,
        clip: { x, y, width, height, scale },
      });
      return Buffer.from(result.data, "base64");
    },
    async getContentSize() {
      const metrics = await send("Page.getLayoutMetrics");
      const size = metrics.cssContentSize ?? metrics.contentSize;
      return { width: size.width, height: size.height };
    },
    async primeLazyImages() {
      await evaluate(
        `(async () => {
          const root = document.documentElement;
          const previousBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          const step = Math.max(300, Math.floor(window.innerHeight * 0.75));
          const max = root.scrollHeight;
          for (let y = 0; y < max; y += step) {
            window.scrollTo({ top: y, left: 0, behavior: "instant" });
            await new Promise((resolve) => setTimeout(resolve, 110));
          }
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          const images = Array.from(document.images);
          await Promise.all(images.map((img) => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            img.loading = "eager";
            return new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 2500);
            });
          }));
          await new Promise((resolve) => setTimeout(resolve, 450));
          root.style.scrollBehavior = previousBehavior;
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          return true;
        })()`,
      );
    },
  };

  const close = async () => {
    try {
      ws.close();
    } catch {}
    try {
      const version = await (
        await fetch(`http://127.0.0.1:${PORT}/json/version`)
      ).json();
      const browserWs = new WebSocket(version.webSocketDebuggerUrl);
      await new Promise((resolve) => {
        browserWs.onopen = resolve;
        browserWs.onerror = resolve;
      });
      browserWs.send(JSON.stringify({ id: 1, method: "Browser.close" }));
      await sleep(600);
      browserWs.close();
    } catch {}
    await sleep(300);
    if (child.exitCode === null) await killTree(child.pid);
  };

  return { ...api, close };
}
