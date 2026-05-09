import { useEffect } from "react";
import type { ThemePalette } from "../types/site";

export function useThemeVariables(theme: ThemePalette) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-primary-dark", theme.primaryDark);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-accent", theme.accent);
    root.style.setProperty("--color-accent-secondary", theme.accentSecondary);
  }, [theme]);
}
