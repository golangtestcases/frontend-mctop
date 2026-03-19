import type {
  AccentColorOption,
  CardPresentationMode,
  ServerCustomization,
  ServerCustomizationPreview,
} from "@/lib/types";

export interface AccentColorToken {
  option: AccentColorOption;
  hex: string;
  soft: string;
  strong: string;
}

const accentTokens: Record<AccentColorOption, AccentColorToken> = {
  emerald: {
    option: "emerald",
    hex: "#33c78e",
    soft: "rgba(51, 199, 142, 0.16)",
    strong: "rgba(51, 199, 142, 0.28)",
  },
  sky: {
    option: "sky",
    hex: "#4f9dff",
    soft: "rgba(79, 157, 255, 0.16)",
    strong: "rgba(79, 157, 255, 0.28)",
  },
  amber: {
    option: "amber",
    hex: "#f0b33f",
    soft: "rgba(240, 179, 63, 0.18)",
    strong: "rgba(240, 179, 63, 0.3)",
  },
  rose: {
    option: "rose",
    hex: "#ef6e95",
    soft: "rgba(239, 110, 149, 0.16)",
    strong: "rgba(239, 110, 149, 0.28)",
  },
  violet: {
    option: "violet",
    hex: "#9f82ff",
    soft: "rgba(159, 130, 255, 0.18)",
    strong: "rgba(159, 130, 255, 0.28)",
  },
  slate: {
    option: "slate",
    hex: "#7f8da3",
    soft: "rgba(127, 141, 163, 0.15)",
    strong: "rgba(127, 141, 163, 0.24)",
  },
};

export const ACCENT_COLOR_OPTIONS = Object.freeze(
  Object.keys(accentTokens) as AccentColorOption[],
);

export function getAccentColorToken(option: AccentColorOption): AccentColorToken {
  return accentTokens[option];
}

export function isEnhancedPresentation(mode: CardPresentationMode): boolean {
  return mode === "enhanced" || mode === "premium";
}

export function isPremiumPresentation(mode: CardPresentationMode): boolean {
  return mode === "premium";
}

export function buildCustomizationPreview(
  customization: Pick<ServerCustomization, "branding" | "media" | "presentation">,
): ServerCustomizationPreview {
  const token = getAccentColorToken(customization.branding.accentColor);
  const isEnhanced = isEnhancedPresentation(customization.presentation.mode);

  return {
    accentHex: token.hex,
    showPromoLine: isEnhanced && Boolean(customization.branding.promoLine.trim()),
    showBadge: isEnhanced && Boolean(customization.branding.badgeText.trim()),
    showCardCover:
      isPremiumPresentation(customization.presentation.mode) &&
      Boolean(customization.media.cardCoverUrl.trim()),
    showHeroBanner: Boolean(customization.media.bannerUrl.trim()),
  };
}

