import { serverCards } from "@/lib/mock/servers";
import type { Vote } from "@/lib/types";

export const VOTE_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export const mockVotes: Vote[] = [];

export const voteCountByServerId = new Map(
  serverCards.map((server) => [server.id, server.votes]),
);
