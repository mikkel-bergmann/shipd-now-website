"use client";

import { useTheme } from "@/components/theme-provider";

export function Backdrop() {
  const { themeId, theme } = useTheme();
  const ThemeBackdrop = theme.Backdrop;
  if (!ThemeBackdrop) return null;
  return <ThemeBackdrop key={themeId} />;
}
