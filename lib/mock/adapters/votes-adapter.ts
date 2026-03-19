import type { VotesApi } from "@/lib/api/votes";
import { simulateLatency } from "@/lib/mock/helpers";
import { serverCards } from "@/lib/mock/servers";
import { mockVotes, VOTE_COOLDOWN_MS, voteCountByServerId } from "@/lib/mock/votes";
import type { RecentVoteEntry, Vote, VoteAttemptPayload } from "@/lib/types";

const serverNameById = new Map(serverCards.map((server) => [server.id, server.name]));
const latestVoteByClientAndServer = new Map<string, string>();

let voteSequence = 1;

function getClientServerKey(clientId: string, serverId: string): string {
  return `${clientId}:${serverId}`;
}

function sortByNewest(votes: RecentVoteEntry[]): RecentVoteEntry[] {
  return [...votes].sort((left, right) => right.votedAt.localeCompare(left.votedAt));
}

function toRecentVoteEntry(vote: Vote): RecentVoteEntry {
  return {
    id: vote.id,
    serverId: vote.serverId,
    serverName: serverNameById.get(vote.serverId) ?? vote.serverId,
    nickname: vote.nickname,
    votedAt: vote.votedAt,
  };
}

function createVoteId(): string {
  const id = `vote_${voteSequence}`;
  voteSequence += 1;
  return id;
}

export function createMockVotesApi(): VotesApi {
  return {
    async attemptVote(payload: VoteAttemptPayload) {
      await simulateLatency(120);
      const nowMs = Date.now();
      const latestVoteKey = getClientServerKey(payload.voter.clientId, payload.serverId);
      const latestVoteId = latestVoteByClientAndServer.get(latestVoteKey);
      const latestVote = latestVoteId
        ? mockVotes.find((vote) => vote.id === latestVoteId) ?? null
        : null;

      if (latestVote) {
        const previousVoteMs = new Date(latestVote.votedAt).getTime();
        const nextAllowedAtMs = previousVoteMs + VOTE_COOLDOWN_MS;

        if (nowMs < nextAllowedAtMs) {
          return {
            status: "blocked",
            reason: "cooldown",
            lastVoteAt: latestVote.votedAt,
            nextAllowedAt: new Date(nextAllowedAtMs).toISOString(),
          } as const;
        }
      }

      const vote = {
        id: createVoteId(),
        serverId: payload.serverId,
        nickname: payload.voter.nickname,
        clientId: payload.voter.clientId,
        votedAt: new Date(nowMs).toISOString(),
      };

      mockVotes.push(vote);
      latestVoteByClientAndServer.set(latestVoteKey, vote.id);
      voteCountByServerId.set(
        payload.serverId,
        (voteCountByServerId.get(payload.serverId) ?? 0) + 1,
      );

      return {
        status: "success",
        vote,
      } as const;
    },
    async getRecentVotes(params) {
      await simulateLatency(80);
      const limit = Math.max(1, params?.limit ?? 10);
      const serverIds = params?.serverIds?.length ? new Set(params.serverIds) : null;

      const recent = sortByNewest(
        mockVotes
          .filter((vote) => (serverIds ? serverIds.has(vote.serverId) : true))
          .map((vote) => toRecentVoteEntry(vote)),
      );

      return recent.slice(0, limit);
    },
  };
}
