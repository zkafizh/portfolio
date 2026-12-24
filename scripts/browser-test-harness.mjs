// Single-instance headless Edge harness for portfolio verification.
//
// Guarantees:
// - Reuses an already-running debugging Edge on 9222 if one exists;
//   otherwise launches one and owns it. Never launches a second instance.
// - Always closes the websocket and (when owned) quits Edge via CDP
//   Browser.close, with a process-tree kill fallback in `finally`.
//
// Usage:
//   import { withBrowser } from "./scripts/browser-test-harness.mjs";
//   await withBrowser(async ({ page, evaluate }) => { ... });

import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const CDP_HOST = "127.0.0.1";
const CDP_PORT = Number(process.env.EDGE_DEBUG_PORT ?? 9222);
const PROFILE_DIR =
  process.env.EDGE_PROFILE_DIR ??
  path.join(os.tmpdir(), "edge-portfolio-test");

async function probe() {
  try {
    const response = await fetch(`http://${CDP_HOST}:${CDP_PORT}/json/version`);
    return response.ok;
  } catch {
    return false;
  }
}

async function launchEdge() {
  const child = spawn(
    EDGE,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--disable-extensions",
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${PROFILE_DIR}`,
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (await probe()) return child;
    await new Promise((resolve) => setTimeout(resolve, 250));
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

export async function withBrowser(fn) {
  const running = await probe();
  const child = running ? null : await launchEdge();
  let ws = null;
  try {
    const targets = await (
      await fetch(`http://${CDP_HOST}:${CDP_PORT}/json/list`)
    ).json();
    const target = targets.find((entry) => entry.type === "page");
    if (!target) throw new Error("No debuggable page target");
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let nextId = 0;
    const pending = new Map();
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (!message.id || !pending.has(message.id)) return;
      const entry = pending.get(message.id);
      pending.delete(message.id);
      entry.resolve(message.result);
    };
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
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

    await send("Runtime.enable");
    await send("Page.enable");
    return await fn({ page: target, send, evaluate, ws });
  } finally {
    try {
      ws?.close();
    } catch {
      // already closed
    }
    if (child) {
      // Ask Edge to quit cleanly first, then force the tree as a fallback.
      try {
        const version = await (
          await fetch(`http://${CDP_HOST}:${CDP_PORT}/json/version`)
        ).json();
        const browserWs = new WebSocket(version.webSocketDebuggerUrl);
        await new Promise((resolve) => {
          browserWs.onopen = resolve;
          browserWs.onerror = resolve;
        });
        browserWs.send(JSON.stringify({ id: 1, method: "Browser.close" }));
        await new Promise((resolve) => setTimeout(resolve, 800));
        browserWs.close();
      } catch {
        // fall through to force-kill
      }
      if (!child.killed && child.exitCode === null) {
        await killTree(child.pid);
      }
    }
  }
}
