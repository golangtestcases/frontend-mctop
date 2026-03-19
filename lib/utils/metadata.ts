import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants/site";
import {
  DEFAULT_LOCALE,
  type Locale,
  SUPPORTED_LOCALES,
} from "@/lib/i18n/config";
import { localizePath, stripLocaleFromPathname } from "@/lib/i18n/locale";

interface MetadataInput {
  title: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  locale?: Locale;
}

export function buildMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "",
  noIndex = false,
  locale = DEFAULT_LOCALE,
}: MetadataInput): Metadata {
  const resolvedTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalPath = localizePath(stripLocaleFromPathname(normalizedPath), locale);
  const canonical = `${SITE_URL}${canonicalPath}`;

  const languageAlternates = Object.fromEntries(
    SUPPORTED_LOCALES.map((supportedLocale) => [
      supportedLocale,
      `${SITE_URL}${localizePath(stripLocaleFromPathname(normalizedPath), supportedLocale)}`,
    ]),
  );

  return {
    title: resolvedTitle,
    description,
    alternates: {
      canonical,
      languages: languageAlternates,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      siteName: SITE_NAME,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
  };
}
