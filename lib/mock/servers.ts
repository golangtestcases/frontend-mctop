import { buildCustomizationPreview } from "@/lib/servers/customization";
import type {
  AccentColorOption,
  CardPresentationMode,
  Server,
  ServerCard,
  ServerCustomization,
  ServerDetails,
  ServerHighlightStyle,
} from "@/lib/types";
import { categories } from "@/lib/mock/categories";
import { modes } from "@/lib/mock/modes";
import { reviews } from "@/lib/mock/reviews";
import { versions } from "@/lib/mock/versions";

const categoryById = new Map(categories.map((category) => [category.id, category]));
const modeById = new Map(modes.map((mode) => [mode.id, mode]));
const versionById = new Map(versions.map((version) => [version.id, version]));

const category = (id: string) => categoryById.get(id)!;
const mode = (id: string) => modeById.get(id)!;
const version = (id: string) => versionById.get(id)!;

interface CustomizationSeed {
  iconUrl: string;
  bannerUrl: string;
  cardCoverUrl?: string;
  screenshotUrls: string[];
  accentColor: AccentColorOption;
  promoLine?: string;
  badgeText?: string;
  mode: CardPresentationMode;
  highlightStyle?: ServerHighlightStyle;
  featuredLabel?: string;
  isFeaturedStylePlaceholder?: boolean;
}

function createCustomization(seed: CustomizationSeed): ServerCustomization {
  const baseCustomization = {
    branding: {
      iconUrl: seed.iconUrl,
      promoLine: seed.promoLine ?? "",
      accentColor: seed.accentColor,
      badgeText: seed.badgeText ?? "",
    },
    media: {
      bannerUrl: seed.bannerUrl,
      cardCoverUrl: seed.cardCoverUrl ?? "",
      screenshots: seed.screenshotUrls.map((url, index) => ({
        id: `shot_${index + 1}`,
        url,
      })),
    },
    presentation: {
      mode: seed.mode,
      highlightStyle: seed.highlightStyle ?? "none",
      featuredLabel: seed.featuredLabel ?? "",
      isFeaturedStylePlaceholder: seed.isFeaturedStylePlaceholder ?? false,
    },
  };

  return {
    ...baseCustomization,
    preview: buildCustomizationPreview(baseCustomization),
  };
}

const auroraCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/aurora.png",
  bannerUrl: "https://cdn.mctop.gg/banners/aurora.jpg",
  cardCoverUrl: "https://cdn.mctop.gg/covers/aurora-card.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/aurora-1.jpg",
    "https://cdn.mctop.gg/shots/aurora-2.jpg",
  ],
  accentColor: "emerald",
  promoLine: "Season 9 starts this weekend",
  badgeText: "Spring Event",
  mode: "premium",
  highlightStyle: "strong",
  featuredLabel: "Featured",
  isFeaturedStylePlaceholder: true,
});

const obsidianCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/obsidian.png",
  bannerUrl: "https://cdn.mctop.gg/banners/obsidian.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/obsidian-1.jpg",
    "https://cdn.mctop.gg/shots/obsidian-2.jpg",
  ],
  accentColor: "rose",
  promoLine: "Weekend raid ladders are live",
  badgeText: "Raid Season",
  mode: "enhanced",
  highlightStyle: "soft",
});

const emeraldCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/emerald.png",
  bannerUrl: "https://cdn.mctop.gg/banners/emerald.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/emerald-1.jpg",
    "https://cdn.mctop.gg/shots/emerald-2.jpg",
    "https://cdn.mctop.gg/shots/emerald-3.jpg",
  ],
  accentColor: "slate",
  mode: "standard",
});

const duskCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/dusk.png",
  bannerUrl: "https://cdn.mctop.gg/banners/dusk.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/dusk-1.jpg",
    "https://cdn.mctop.gg/shots/dusk-2.jpg",
  ],
  accentColor: "amber",
  promoLine: "Fresh prestige reset in 2 days",
  badgeText: "Reset Soon",
  mode: "enhanced",
  highlightStyle: "soft",
});

const ironveilCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/ironveil.png",
  bannerUrl: "https://cdn.mctop.gg/banners/ironveil.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/ironveil-1.jpg",
    "https://cdn.mctop.gg/shots/ironveil-2.jpg",
  ],
  accentColor: "slate",
  mode: "standard",
});

const skylabsCustomization = createCustomization({
  iconUrl: "https://cdn.mctop.gg/icons/skylabs.png",
  bannerUrl: "https://cdn.mctop.gg/banners/skylabs.jpg",
  cardCoverUrl: "https://cdn.mctop.gg/covers/skylabs-card.jpg",
  screenshotUrls: [
    "https://cdn.mctop.gg/shots/skylabs-1.jpg",
    "https://cdn.mctop.gg/shots/skylabs-2.jpg",
  ],
  accentColor: "sky",
  promoLine: "Co-op island races every Friday",
  badgeText: "Weekly Race",
  mode: "premium",
  highlightStyle: "strong",
  featuredLabel: "Promoted",
  isFeaturedStylePlaceholder: true,
});

const serverCatalog: Server[] = [
  {
    id: "srv_aurora",
    slug: "aurora-realms",
    name: "Aurora Realms",
    shortDescription: "Feature-rich SMP network with seasonal progression.",
    fullDescription:
      "Aurora Realms combines balanced survival progression with seasonal economy resets and community competitions. Designed for long-term play, it focuses on server stability and transparent updates.",
    ip: "play.aurorarealms.gg",
    port: 25565,
    versions: [version("v1_21_4"), version("v1_20_6")],
    modes: [mode("survival"), mode("skyblock")],
    categories: [category("survival-network"), category("creative-social")],
    isModded: false,
    isPremium: true,
    isCracked: false,
    online: 842,
    maxOnline: 2400,
    votes: 12490,
    trendingScore: 97,
    country: "DE",
    language: "de",
    iconUrl: auroraCustomization.branding.iconUrl,
    bannerUrl: auroraCustomization.media.bannerUrl,
    screenshots: auroraCustomization.media.screenshots.map((shot) => shot.url),
    customization: auroraCustomization,
    createdAt: "2024-11-08T09:15:00.000Z",
    updatedAt: "2026-03-15T13:00:00.000Z",
  },
  {
    id: "srv_obsidian",
    slug: "obsidian-legions",
    name: "Obsidian Legions",
    shortDescription: "High-pressure factions and raid seasons for PvP players.",
    fullDescription:
      "Obsidian Legions is a competitive factions network built around war cycles, anti-cheat quality, and strategic raid mechanics with frequent balancing patches.",
    ip: "war.obsidianlegions.net",
    port: 25565,
    versions: [version("v1_21_3"), version("v1_20_4")],
    modes: [mode("factions"), mode("minigames")],
    categories: [category("competitive-pvp"), category("mini-games")],
    isModded: false,
    isPremium: true,
    isCracked: false,
    online: 653,
    maxOnline: 1800,
    votes: 10110,
    trendingScore: 94,
    country: "US",
    language: "en",
    iconUrl: obsidianCustomization.branding.iconUrl,
    bannerUrl: obsidianCustomization.media.bannerUrl,
    screenshots: obsidianCustomization.media.screenshots.map((shot) => shot.url),
    customization: obsidianCustomization,
    createdAt: "2023-08-21T15:42:00.000Z",
    updatedAt: "2026-03-16T19:30:00.000Z",
  },
  {
    id: "srv_emerald",
    slug: "emerald-isles",
    name: "Emerald Isles",
    shortDescription: "Relaxed survival with towny systems and strong anti-grief.",
    fullDescription:
      "Emerald Isles offers a social-first SMP environment with town growth, guild objectives, and economy events. The server is tuned for stable long sessions and community-led building projects.",
    ip: "join.emeraldisles.com",
    port: 25565,
    versions: [version("v1_21_4"), version("v1_20_4"), version("v1_19_4")],
    modes: [mode("survival")],
    categories: [category("survival-network"), category("creative-social")],
    isModded: false,
    isPremium: false,
    isCracked: true,
    online: 391,
    maxOnline: 1400,
    votes: 8735,
    trendingScore: 88,
    country: "PL",
    language: "ru",
    iconUrl: emeraldCustomization.branding.iconUrl,
    bannerUrl: emeraldCustomization.media.bannerUrl,
    screenshots: emeraldCustomization.media.screenshots.map((shot) => shot.url),
    customization: emeraldCustomization,
    createdAt: "2025-01-12T11:30:00.000Z",
    updatedAt: "2026-03-14T07:15:00.000Z",
  },
  {
    id: "srv_dusk",
    slug: "dusk-prison",
    name: "Dusk Prison",
    shortDescription: "Progression-heavy prison gameplay with seasonal ladders.",
    fullDescription:
      "Dusk Prison focuses on rank-up progression, market mastery, and timed events. It is built for players who enjoy strategic grind loops and economy optimization.",
    ip: "mine.duskprison.io",
    port: 25566,
    versions: [version("v1_21_3"), version("v1_20_6")],
    modes: [mode("prison"), mode("minigames")],
    categories: [category("competitive-pvp"), category("mini-games")],
    isModded: false,
    isPremium: true,
    isCracked: false,
    online: 278,
    maxOnline: 900,
    votes: 6320,
    trendingScore: 81,
    country: "GB",
    language: "en",
    iconUrl: duskCustomization.branding.iconUrl,
    bannerUrl: duskCustomization.media.bannerUrl,
    screenshots: duskCustomization.media.screenshots.map((shot) => shot.url),
    customization: duskCustomization,
    createdAt: "2024-04-05T10:08:00.000Z",
    updatedAt: "2026-03-10T12:15:00.000Z",
  },
  {
    id: "srv_ironveil",
    slug: "ironveil-anarchy",
    name: "Ironveil Anarchy",
    shortDescription: "Minimal rules anarchy world with volatile player politics.",
    fullDescription:
      "Ironveil Anarchy runs with almost no intervention and a persistent map. It attracts high-risk players who prefer emergent storytelling and raw survival pressure.",
    ip: "anarchy.ironveil.gg",
    port: 25565,
    versions: [version("v1_21_4"), version("v1_21_3")],
    modes: [mode("anarchy"), mode("survival")],
    categories: [category("hardcore-anarchy")],
    isModded: false,
    isPremium: false,
    isCracked: true,
    online: 119,
    maxOnline: 700,
    votes: 4095,
    trendingScore: 74,
    country: "CA",
    language: "ru",
    iconUrl: ironveilCustomization.branding.iconUrl,
    bannerUrl: ironveilCustomization.media.bannerUrl,
    screenshots: ironveilCustomization.media.screenshots.map((shot) => shot.url),
    customization: ironveilCustomization,
    createdAt: "2022-10-03T22:45:00.000Z",
    updatedAt: "2026-03-08T05:50:00.000Z",
  },
  {
    id: "srv_skylabs",
    slug: "sky-labs",
    name: "Sky Labs",
    shortDescription: "Skyblock network focused on co-op islands and events.",
    fullDescription:
      "Sky Labs blends streamlined skyblock progression with collaborative island play. Weekly events and progression missions keep activity high for both casual and dedicated players.",
    ip: "play.skylabs.net",
    port: 25565,
    versions: [version("v1_21_4"), version("v1_20_6")],
    modes: [mode("skyblock"), mode("minigames")],
    categories: [category("survival-network"), category("mini-games")],
    isModded: false,
    isPremium: true,
    isCracked: false,
    online: 512,
    maxOnline: 1600,
    votes: 9400,
    trendingScore: 92,
    country: "NL",
    language: "en",
    iconUrl: skylabsCustomization.branding.iconUrl,
    bannerUrl: skylabsCustomization.media.bannerUrl,
    screenshots: skylabsCustomization.media.screenshots.map((shot) => shot.url),
    customization: skylabsCustomization,
    createdAt: "2025-03-20T18:00:00.000Z",
    updatedAt: "2026-03-16T21:10:00.000Z",
  },
];

const detailsMetaById: Record<
  string,
  {
    ownerId: string;
    uptimePercentage: number;
    websiteUrl?: string;
    discordUrl?: string;
    mapUrl?: string;
  }
> = {
  srv_aurora: {
    ownerId: "usr_nova",
    uptimePercentage: 99.91,
    websiteUrl: "https://aurorarealms.gg",
    discordUrl: "https://discord.gg/aurorarealms",
    mapUrl: "https://map.aurorarealms.gg",
  },
  srv_obsidian: {
    ownerId: "usr_vega",
    uptimePercentage: 99.74,
    websiteUrl: "https://obsidianlegions.net",
    discordUrl: "https://discord.gg/obsidian",
  },
  srv_emerald: {
    ownerId: "usr_nova",
    uptimePercentage: 99.48,
    websiteUrl: "https://emeraldisles.com",
    discordUrl: "https://discord.gg/emeraldisles",
  },
  srv_dusk: {
    ownerId: "usr_vega",
    uptimePercentage: 99.37,
    websiteUrl: "https://duskprison.io",
    discordUrl: "https://discord.gg/duskprison",
  },
  srv_ironveil: {
    ownerId: "usr_terra",
    uptimePercentage: 98.9,
    websiteUrl: "https://ironveil.gg",
  },
  srv_skylabs: {
    ownerId: "usr_nova",
    uptimePercentage: 99.82,
    websiteUrl: "https://skylabs.net",
    discordUrl: "https://discord.gg/skylabs",
    mapUrl: "https://map.skylabs.net",
  },
};

export const servers: Server[] = serverCatalog;

export const serverCards: ServerCard[] = servers.map((server) => ({
  id: server.id,
  slug: server.slug,
  name: server.name,
  shortDescription: server.shortDescription,
  iconUrl: server.iconUrl,
  online: server.online,
  maxOnline: server.maxOnline,
  votes: server.votes,
  trendingScore: server.trendingScore,
  isModded: server.isModded,
  isPremium: server.isPremium,
  isCracked: server.isCracked,
  country: server.country,
  language: server.language,
  customization: server.customization,
  categories: server.categories,
  versions: server.versions,
  modes: server.modes,
}));

export const serverDetailsCatalog: ServerDetails[] = servers.map((server) => ({
  ...server,
  ...detailsMetaById[server.id],
  reviews: reviews.filter((review) => review.serverId === server.id),
}));
