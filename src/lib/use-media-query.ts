import { useSyncExternalStore } from "react";

function subscribe(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/** SSR-safe media query hook backed by useSyncExternalStore (no effect, no hydration flash). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (callback) => subscribe(query, callback),
    () => window.matchMedia(query).matches,
    () => false
  );
}

function subscribeThemeClass(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** Tracks whether the `.dark` class is present on <html>, updating on toggle. */
export function useIsDarkMode() {
  return useSyncExternalStore(
    subscribeThemeClass,
    () => document.documentElement.classList.contains("dark"),
    () => false
  );
}
