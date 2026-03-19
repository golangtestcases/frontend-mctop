import type { VoterIdentity, VoterSessionState } from "@/lib/types";

let sessionClientId: string | null = null;
let sessionNickname: string | null = null;

function randomChunk(): string {
  return Math.random().toString(36).slice(2, 10);
}

function createClientId(): string {
  return `client_${randomChunk()}${randomChunk()}`;
}

export function getVoterSessionState(): VoterSessionState {
  if (!sessionClientId) {
    sessionClientId = createClientId();
  }

  return {
    clientId: sessionClientId,
    nickname: sessionNickname,
  };
}

export function rememberVoterNickname(nickname: string): VoterIdentity {
  const sanitizedNickname = nickname.trim();
  const { clientId } = getVoterSessionState();
  sessionNickname = sanitizedNickname;

  return {
    clientId,
    nickname: sanitizedNickname,
  };
}
