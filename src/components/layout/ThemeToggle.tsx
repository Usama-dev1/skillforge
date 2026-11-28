"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { useUiStore } from "@/store/uiStore";

const THEME_KEY = "lp-theme";

export function ThemeToggle() {
  const theme = useUiStore((state) => state.theme);
  const setTheme = useUiStore((state) => state.setTheme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  // WHY: the store starts on light for SSR; this restores the saved choice once
  // the component is on the client (the inline layout script avoids the flash).
  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, [setTheme]);

  // WHY: keep <html data-theme> and localStorage in sync with every change.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="rounded p-2 text-ink hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-link"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
