import { DEFAULT_LOCALE, type Locale, SUPPORTED_LOCALES } from "@/lib/i18n/config";

export function isSupportedLocale(value: string | undefined): value is Locale {
  if (!value) {
    return false;
  }

  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const [, maybeLocale] = pathname.split("/");
  if (!isSupportedLocale(maybeLocale)) {
    return null;
  }

  return maybeLocale;
}

export function stripLocaleFromPathname(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (!locale) {
    return pathname || "/";
  }

  const stripped = pathname.slice(locale.length + 1);
  return stripped.length ? stripped : "/";
}

export function localizePath(pathname: string, locale: Locale): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = stripLocaleFromPathname(normalized);
  return stripped === "/" ? `/${locale}` : `/${locale}${stripped}`;
}

export function replaceLocaleInPathname(pathname: string, locale: Locale): string {
  return localizePath(pathname, locale);
}

function parseQuality(rawEntry: string): number {
  const qualityPart = rawEntry
    .split(";")
    .slice(1)
    .find((part) => part.trim().startsWith("q="));

  if (!qualityPart) {
    return 1;
  }

  const parsed = Number.parseFloat(qualityPart.replace("q=", "").trim());
  if (Number.isNaN(parsed)) {
    return 1;
  }

  return parsed;
}

function normalizeLanguageToken(rawToken: string): string {
  return rawToken.split(";")[0]?.trim().toLowerCase() ?? "";
}

function matchLocaleToken(token: string): Locale | null {
  if (!token) {
    return null;
  }

  if (isSupportedLocale(token)) {
    return token;
  }

  const baseLanguage = token.split("-")[0];
  if (isSupportedLocale(baseLanguage)) {
    return baseLanguage;
  }

  return null;
}

export function detectLocaleFromAcceptLanguage(
  headerValue: string | null,
): Locale | null {
  if (!headerValue) {
    return null;
  }

  const weightedTokens = headerValue
    .split(",")
    .map((token) => ({
      token: normalizeLanguageToken(token),
      quality: parseQuality(token),
    }))
    .sort((left, right) => right.quality - left.quality);

  for (const entry of weightedTokens) {
    const matchedLocale = matchLocaleToken(entry.token);
    if (matchedLocale) {
      return matchedLocale;
    }
  }

  return null;
}

interface ResolveLocaleInput {
  pathname: string;
  cookieLocale?: string;
  acceptLanguage?: string | null;
}

export function resolvePreferredLocale({
  pathname,
  cookieLocale,
  acceptLanguage,
}: ResolveLocaleInput): Locale {
  const localeFromPath = getLocaleFromPathname(pathname);
  if (localeFromPath) {
    return localeFromPath;
  }

  if (isSupportedLocale(cookieLocale)) {
    return cookieLocale;
  }

  const localeFromHeader = detectLocaleFromAcceptLanguage(acceptLanguage ?? null);
  if (localeFromHeader) {
    return localeFromHeader;
  }

  return DEFAULT_LOCALE;
}
