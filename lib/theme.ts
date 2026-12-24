export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";

export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: "#F7F3EA",
  dark: "#11100D",
};

/**
 * Runs synchronously in the document head before first paint.
 * Resolves the stored mode (or system preference) and sets the root
 * attributes used by the CSS token blocks so no light/dark flash occurs.
 */
export const THEME_INIT_SCRIPT = `(function(){var m="system";try{var s=window.localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark"||s==="system")m=s}catch(e){}var q=typeof window.matchMedia==="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;var d=m==="dark"||(m==="system"&&!!q&&q.matches);var r=d?"dark":"light";var e=document.documentElement;e.dataset.theme=r;e.dataset.themeMode=m;var t=document.querySelector('meta[name="theme-color"]');if(!t){t=document.createElement("meta");t.setAttribute("name","theme-color");(document.head||e).appendChild(t)}t.setAttribute("content",d?"${THEME_COLORS.dark}":"${THEME_COLORS.light}")})();`;

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark";
}

function getMediaQuery(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  return window.matchMedia("(prefers-color-scheme: dark)");
}

export function readStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(value) ? value : "system";
  } catch {
    return "system";
  }
}

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === "light" || mode === "dark") return mode;
  return getMediaQuery()?.matches ? "dark" : "light";
}

export function applyTheme(mode: ThemeMode): ResolvedTheme {
  if (typeof document === "undefined") return mode === "dark" ? "dark" : "light";

  const resolved = resolveTheme(mode);
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.dataset.themeMode = mode;

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) meta.content = THEME_COLORS[resolved];

  return resolved;
}

let currentMode: ThemeMode | null = null;
const listeners = new Set<() => void>();
let mediaListenerAttached = false;
let storageListenerAttached = false;

function notifyListeners() {
  for (const listener of listeners) listener();
}

function handleSystemChange() {
  if (currentMode !== "system") return;
  applyTheme("system");
  notifyListeners();
}

function handleStorage(event: StorageEvent) {
  if (event.key !== THEME_STORAGE_KEY) return;
  const next = isThemeMode(event.newValue) ? event.newValue : "system";
  currentMode = next;
  applyTheme(next);
  notifyListeners();
}

function ensureClientTheme() {
  if (typeof window === "undefined") return;

  if (currentMode === null) {
    currentMode = readStoredThemeMode();
    applyTheme(currentMode);
  }

  if (!mediaListenerAttached) {
    const query = getMediaQuery();
    if (query) {
      query.addEventListener("change", handleSystemChange);
      mediaListenerAttached = true;
    }
  }

  if (!storageListenerAttached) {
    window.addEventListener("storage", handleStorage);
    storageListenerAttached = true;
  }
}

export function getThemeMode(): ThemeMode {
  ensureClientTheme();
  return currentMode ?? "system";
}

export function subscribeToTheme(listener: () => void): () => void {
  ensureClientTheme();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setThemeMode(mode: ThemeMode) {
  currentMode = mode;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The
    // selection still applies for this page session.
  }
  applyTheme(mode);
  notifyListeners();
}
