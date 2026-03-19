import type {
  AccentColorOption,
  CardPresentationMode,
  ServerHighlightStyle,
} from "@/lib/types";

export interface DashboardServerCustomizationDraft {
  iconUrl: string;
  accentColor: AccentColorOption;
  promoLine: string;
  badgeText: string;
  bannerUrl: string;
  cardCoverUrl: string;
  screenshotUrls: string[];
  presentationMode: CardPresentationMode;
  highlightStyle: ServerHighlightStyle;
  featuredLabel: string;
  isFeaturedStylePlaceholder: boolean;
}

