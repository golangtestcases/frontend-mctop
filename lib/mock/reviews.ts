import type { Review } from "@/lib/types";

export const reviews: Review[] = [
  {
    id: "rev_1",
    serverId: "srv_aurora",
    userId: "usr_pine",
    username: "PineFox",
    rating: 5,
    comment: "Active moderation and very stable TPS even during weekend peaks.",
    createdAt: "2026-02-10T13:20:00.000Z",
  },
  {
    id: "rev_2",
    serverId: "srv_aurora",
    userId: "usr_lyra",
    username: "LyraBuilds",
    rating: 4,
    comment: "Great economy loop and fair donor perks.",
    createdAt: "2026-02-27T08:45:00.000Z",
  },
  {
    id: "rev_3",
    serverId: "srv_obsidian",
    userId: "usr_navi",
    username: "NaviCraft",
    rating: 5,
    comment: "Best faction warfare timing system I have used this season.",
    createdAt: "2026-03-01T19:12:00.000Z",
  },
  {
    id: "rev_4",
    serverId: "srv_emerald",
    userId: "usr_milo",
    username: "MiloNether",
    rating: 4,
    comment: "Server growth is solid, and vote rewards are balanced.",
    createdAt: "2026-01-22T16:05:00.000Z",
  },
  {
    id: "rev_5",
    serverId: "srv_dusk",
    userId: "usr_terra",
    username: "TerraWolf",
    rating: 3,
    comment: "Good gameplay, but I would like more event scheduling notices.",
    createdAt: "2026-03-12T10:00:00.000Z",
  },
];
