export const SUPPORTED_LOCALES = ["en", "ru", "de"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "preferred-locale";

export const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;
