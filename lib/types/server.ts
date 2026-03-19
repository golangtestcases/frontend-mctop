export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Mode {
  id: string;
  label: string;
  playerFocus: "solo" | "small-group" | "factions" | "network";
  description: string;
}

export interface VersionTag {
  id: string;
  value: string;
  isLts: boolean;
}

export interface Review {
  id: string;
  serverId: string;
  userId: string;
  username: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: string;
}

export type CardPresentationMode = "standard" | "enhanced" | "premium";

export type AccentColorOption =
  | "emerald"
  | "sky"
  | "amber"
  | "rose"
  | "violet"
  | "slate";

export type ServerHighlightStyle = "none" | "soft" | "strong";

export interface ServerScreenshot {
  id: string;
  url: string;
  caption?: string;
}

export interface ServerBranding {
  iconUrl: string;
  promoLine: string;
  accentColor: AccentColorOption;
  badgeText: string;
}

export interface ServerMedia {
  bannerUrl: string;
  cardCoverUrl: string;
  screenshots: ServerScreenshot[];
}

export interface ServerPresentationSettings {
  mode: CardPresentationMode;
  highlightStyle: ServerHighlightStyle;
  featuredLabel: string;
  isFeaturedStylePlaceholder: boolean;
}

export interface ServerCustomizationPreview {
  accentHex: string;
  showPromoLine: boolean;
  showBadge: boolean;
  showCardCover: boolean;
  showHeroBanner: boolean;
}

export interface ServerCustomization {
  branding: ServerBranding;
  media: ServerMedia;
  presentation: ServerPresentationSettings;
  preview: ServerCustomizationPreview;
}

export interface Server {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  ip: string;
  port: number;
  versions: VersionTag[];
  modes: Mode[];
  categories: Category[];
  isModded: boolean;
  isPremium: boolean;
  isCracked: boolean;
  online: number;
  maxOnline: number;
  votes: number;
  trendingScore: number;
  country: string;
  language: string;
  iconUrl: string;
  bannerUrl: string;
  screenshots: string[];
  customization: ServerCustomization;
  createdAt: string;
  updatedAt: string;
}

export interface ServerCard {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconUrl: string;
  online: number;
  maxOnline: number;
  votes: number;
  trendingScore: number;
  isModded: boolean;
  isPremium: boolean;
  isCracked: boolean;
  country: string;
  language: string;
  customization: ServerCustomization;
  categories: Category[];
  versions: VersionTag[];
  modes: Mode[];
}

export interface ServerDetails extends Server {
  ownerId: string;
  uptimePercentage: number;
  websiteUrl?: string;
  discordUrl?: string;
  mapUrl?: string;
  reviews: Review[];
}

export interface ServerFilterState {
  query: string;
  selectedModes: string[];
  selectedVersions: string[];
  selectedCategories: string[];
  onlyOnline: boolean;
  minOnline: number;
  includeModded: boolean;
  includePremium: boolean;
  includeCracked: boolean;
  moddedMode: "any" | "modded" | "vanilla";
  premiumMode: "any" | "premium" | "standard";
  crackedMode: "any" | "cracked" | "licensed";
  countries: string[];
  languages: string[];
  sortBy: "trending" | "votes" | "online" | "newest";
}
