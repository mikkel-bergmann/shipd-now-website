import type { ComponentType } from "react";
import { neon } from "@/lib/themes/neon";
import { light } from "@/lib/themes/light";

export type Theme = {
  id: string;
  name: string;
  Backdrop: ComponentType | null;
};

export const themes = {
  neon,
  light,
} as const;

export type ThemeId = keyof typeof themes;

export const defaultThemeId: ThemeId = "neon";

export const themeList: readonly Theme[] = Object.values(themes);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && value in themes;
}

export function getTheme(id: string | null | undefined): Theme {
  if (id && isThemeId(id)) return themes[id];
  return themes[defaultThemeId];
}
