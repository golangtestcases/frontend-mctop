export const THEMES = ["dark", "light"] as const;
export type ThemeMode = (typeof THEMES)[number];

export const DEFAULT_THEME: ThemeMode = "dark";
export const THEME_COOKIE_NAME = "preferred-theme";

export function isThemeMode(value: string | undefined): value is ThemeMode {
  return value === "dark" || value === "light";
}
