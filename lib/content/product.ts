import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { deDictionary } from "@/lib/i18n/dictionaries/de";
import { enDictionary } from "@/lib/i18n/dictionaries/en";
import { ruDictionary } from "@/lib/i18n/dictionaries/ru";
import type {
  MarketingMetric,
  MarketingPillar,
  MarketingStep,
  ProductCopy,
} from "@/lib/i18n/dictionaries/types";

const copyByLocale: Record<Locale, ProductCopy> = {
  en: enDictionary.product,
  de: deDictionary.product,
  ru: ruDictionary.product,
};

export type { MarketingMetric, MarketingPillar, MarketingStep, ProductCopy };

export function getProductCopy(locale: Locale): ProductCopy {
  return copyByLocale[locale] ?? copyByLocale[DEFAULT_LOCALE];
}
