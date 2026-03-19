"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Button, Input } from "@heroui/react";
import { api } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import { getVoterSessionState, rememberVoterNickname } from "@/lib/vote/voter-session";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { VoterIdentity } from "@/lib/types";

interface VoteServerButtonProps {
  serverId: string;
  serverName: string;
  label: string;
  copy: Dictionary["publicUi"]["details"];
  className?: string;
}

interface VoteFeedbackState {
  status: "success" | "blocked";
  message: string;
}

export function VoteServerButton({
  serverId,
  serverName,
  label,
  copy,
  className,
}: VoteServerButtonProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNicknameModal, setShowNicknameModal] = useState(false);
  const [nicknameInput, setNicknameInput] = useState("");
  const [nicknameError, setNicknameError] = useState("");
  const [feedback, setFeedback] = useState<VoteFeedbackState | null>(null);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFeedback(null);
    }, 3200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [feedback]);

  async function submitVote(voter: VoterIdentity): Promise<void> {
    setIsSubmitting(true);

    try {
      const result = await api.votes.attemptVote({
        serverId,
        voter,
      });

      if (result.status === "success") {
        setFeedback({
          status: "success",
          message: copy.voteCounted,
        });
        return;
      }

      setFeedback({
        status: "blocked",
        message: copy.voteBlocked24Hours,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleVoteClick(): Promise<void> {
    const voterSession = getVoterSessionState();

    if (voterSession.nickname) {
      await submitVote({
        clientId: voterSession.clientId,
        nickname: voterSession.nickname,
      });
      return;
    }

    setNicknameInput("");
    setNicknameError("");
    setShowNicknameModal(true);
  }

  async function handleNicknameSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const sanitized = nicknameInput.trim();

    if (!sanitized) {
      setNicknameError(copy.nicknameRequired);
      return;
    }

    setShowNicknameModal(false);
    setNicknameError("");
    await submitVote(rememberVoterNickname(sanitized));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          void handleVoteClick();
        }}
        disabled={isSubmitting}
        className={cn(
          "inline-flex h-10 items-center justify-center rounded-md border border-brand/40 bg-brand/20 px-4 text-sm font-medium text-brand transition-colors hover:bg-brand/30 disabled:cursor-not-allowed disabled:opacity-65",
          className,
        )}
        aria-label={`${label} ${serverName}`}
      >
        {label}
      </button>

      {showNicknameModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-border/80 bg-surface-1 p-4 shadow-card">
            <p className="text-sm font-semibold text-foreground">{copy.nicknameTitle}</p>
            <p className="mt-1 text-xs text-foreground/65">{copy.nicknameDescription}</p>

            <form className="mt-4 space-y-3" onSubmit={(event) => void handleNicknameSubmit(event)}>
              <Input
                autoFocus
                radius="sm"
                label={copy.nicknameLabel}
                labelPlacement="outside"
                placeholder={copy.nicknamePlaceholder}
                value={nicknameInput}
                onValueChange={(value) => {
                  setNicknameInput(value);
                  if (nicknameError) {
                    setNicknameError("");
                  }
                }}
              />
              {nicknameError ? (
                <p className="text-xs text-danger">{nicknameError}</p>
              ) : null}
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="light"
                  radius="sm"
                  onPress={() => {
                    setShowNicknameModal(false);
                    setNicknameError("");
                  }}
                >
                  {copy.nicknameCancel}
                </Button>
                <Button type="submit" color="primary" radius="sm">
                  {copy.nicknameSubmit}
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {feedback ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border px-4 py-3 text-sm shadow-card",
            feedback.status === "success"
              ? "border-success/50 bg-success/15 text-success-700 dark:text-success-300"
              : "border-warning/45 bg-warning/15 text-warning-700 dark:text-warning-300",
          )}
        >
          {feedback.message}
        </div>
      ) : null}
    </>
  );
}
