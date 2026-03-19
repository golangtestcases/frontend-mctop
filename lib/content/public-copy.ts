import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { deDictionary } from "@/lib/i18n/dictionaries/de";
import { enDictionary } from "@/lib/i18n/dictionaries/en";
import { ruDictionary } from "@/lib/i18n/dictionaries/ru";
import type { PublicUiCopy } from "@/lib/i18n/dictionaries/types";

const copyByLocale: Record<Locale, PublicUiCopy> = {
  en: enDictionary.publicUi,
  de: deDictionary.publicUi,
  ru: ruDictionary.publicUi,
};

export type { PublicUiCopy as LocalizedServerUiCopy };

export function getPublicCopy(locale: Locale): PublicUiCopy {
  return copyByLocale[locale] ?? copyByLocale[DEFAULT_LOCALE];
}
