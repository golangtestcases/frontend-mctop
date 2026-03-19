import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { CardPresentationMode } from "@/lib/types";

export function getPresentationModeLabel(
  mode: CardPresentationMode,
  dictionary: Dictionary,
): string {
  if (mode === "premium") {
    return dictionary.servers.cardModePremium;
  }

  if (mode === "enhanced") {
    return dictionary.servers.cardModeEnhanced;
  }

  return dictionary.servers.cardModeStandard;
}

