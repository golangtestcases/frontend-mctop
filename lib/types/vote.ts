export interface Vote {
  id: string;
  serverId: string;
  nickname: string;
  clientId: string;
  votedAt: string;
}

export interface VoterIdentity {
  clientId: string;
  nickname: string;
}

export interface VoterSessionState {
  clientId: string;
  nickname: string | null;
}

export interface VoteAttemptPayload {
  serverId: string;
  voter: VoterIdentity;
}

export interface VoteAttemptSuccess {
  status: "success";
  vote: Vote;
}

export interface VoteAttemptBlocked {
  status: "blocked";
  reason: "cooldown";
  lastVoteAt: string;
  nextAllowedAt: string;
}

export type VoteAttemptResult = VoteAttemptSuccess | VoteAttemptBlocked;

export interface RecentVoteEntry {
  id: string;
  serverId: string;
  serverName: string;
  nickname: string;
  votedAt: string;
}
