import type { User } from "@/lib/types";

export const users: User[] = [
  {
    id: "usr_nova",
    username: "nova_admin",
    displayName: "Nova",
    email: "nova@mctop.gg",
    avatarUrl: "https://cdn.mctop.gg/avatars/nova.png",
    country: "DE",
    role: "owner",
    verified: true,
    joinedAt: "2023-01-11T09:12:00.000Z",
    favoriteServerIds: ["srv_aurora", "srv_skylabs"],
  },
  {
    id: "usr_vega",
    username: "vega_dev",
    displayName: "Vega",
    email: "vega@mctop.gg",
    avatarUrl: "https://cdn.mctop.gg/avatars/vega.png",
    country: "US",
    role: "owner",
    verified: true,
    joinedAt: "2022-06-04T14:40:00.000Z",
    favoriteServerIds: ["srv_obsidian"],
  },
];
