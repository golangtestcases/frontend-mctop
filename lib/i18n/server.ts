import { notFound } from "next/navigation";
import { type Locale } from "@/lib/i18n/config";
import { isSupportedLocale } from "@/lib/i18n/locale";

export function validateLocale(locale: string): Locale {
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return locale;
}

export async function getLocaleFromParams(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  return validateLocale(locale);
}
