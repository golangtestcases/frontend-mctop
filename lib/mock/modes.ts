import type { Mode } from "@/lib/types";

export const modes: Mode[] = [
  {
    id: "survival",
    label: "Survival",
    playerFocus: "small-group",
    description: "Classic survival with economy, claims, and community events.",
  },
  {
    id: "skyblock",
    label: "Skyblock",
    playerFocus: "solo",
    description: "Island progression with co-op support and challenge ladders.",
  },
  {
    id: "factions",
    label: "Factions",
    playerFocus: "factions",
    description: "Territory warfare, raids, and diplomacy-based progression.",
  },
  {
    id: "prison",
    label: "Prison",
    playerFocus: "network",
    description: "Grinding and rank-up loops with market and prestige systems.",
  },
  {
    id: "anarchy",
    label: "Anarchy",
    playerFocus: "small-group",
    description: "Few rules, high danger, and player-driven world politics.",
  },
  {
    id: "minigames",
    label: "Mini-Games",
    playerFocus: "network",
    description: "Short-format game modes designed for social and competitive play.",
  },
];
