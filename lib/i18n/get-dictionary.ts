import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { deDictionary } from "@/lib/i18n/dictionaries/de";
import { enDictionary } from "@/lib/i18n/dictionaries/en";
import { ruDictionary } from "@/lib/i18n/dictionaries/ru";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";

const dictionaries: Record<Locale, Dictionary> = {
  en: enDictionary,
  ru: ruDictionary,
  de: deDictionary,
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}
