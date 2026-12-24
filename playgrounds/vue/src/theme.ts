type Theme = "light" | "dark";

const STORAGE_KEY = "ui-playground-theme";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(next: Theme) {
  const root = document.documentElement;

  root.dataset.theme = next;
  root.classList.toggle("dark", next === "dark");
  root.classList.toggle("light", next === "light");
  root.style.colorScheme = next;

  const scheme = document.querySelector('meta[name="color-scheme"]');

  if (scheme instanceof HTMLMetaElement) {
    scheme.content = next;
  }

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable in private or sandboxed contexts.
  }
}

export { applyTheme, readTheme };
export type { Theme };
