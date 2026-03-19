import type { RecentVoteEntry, VoteAttemptPayload, VoteAttemptResult } from "@/lib/types";

interface RecentVotesParams {
  serverIds?: string[];
  limit?: number;
}

export interface VotesApi {
  // Нужна ручка для "отправки голоса за сервер". В сервисе "Votes".
  attemptVote(payload: VoteAttemptPayload): Promise<VoteAttemptResult>;
  // Нужна ручка для "получения последних голосов для панели/виджетов". В сервисе "Votes".
  getRecentVotes(params?: RecentVotesParams): Promise<RecentVoteEntry[]>;
}
