"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeSelector() {
  const { themeId, setThemeId } = useTheme();
  const isNeon = themeId === "neon";
  const next = isNeon ? "light" : "neon";

  return (
    <button
      type="button"
      onClick={() => setThemeId(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-border)] bg-[var(--button-bg)] text-[var(--button-text)] backdrop-blur transition hover:border-[var(--chip-border-strong)] hover:bg-[var(--button-hover-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--chip-border-strong)]/40"
    >
      {isNeon ? (
        <Sun className="h-4 w-4" aria-hidden />
      ) : (
        <Moon className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}
