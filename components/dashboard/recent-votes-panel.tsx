"use client";

import { useEffect, useState } from "react";
import { BaseCard } from "@/components/ui/base-card";
import { api } from "@/lib/api/client";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import type { RecentVoteEntry } from "@/lib/types";

interface RecentVotesPanelProps {
  locale: Locale;
  copy: Dictionary["dashboard"];
  serverIds: string[];
}

function formatVoteTimestamp(locale: Locale, value: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function RecentVotesPanel({ locale, copy, serverIds }: RecentVotesPanelProps) {
  const [recentVotes, setRecentVotes] = useState<RecentVoteEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadVotes(): Promise<void> {
      setIsLoading(true);

      try {
        const votes = await api.votes.getRecentVotes({
          serverIds,
          limit: 12,
        });

        if (!active) {
          return;
        }

        setRecentVotes(votes);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadVotes();

    return () => {
      active = false;
    };
  }, [serverIds]);

  return (
    <BaseCard title={copy.recentVotesTitle} subtitle={copy.recentVotesSubtitle}>
      {isLoading ? (
        <p className="text-sm text-foreground/65">{copy.recentVotesLoading}</p>
      ) : null}

      {!isLoading && !recentVotes.length ? (
        <p className="text-sm text-foreground/65">{copy.recentVotesEmpty}</p>
      ) : null}

      {!isLoading && recentVotes.length ? (
        <div className="space-y-2">
          {recentVotes.map((entry) => (
            <div
              key={entry.id}
              className="rounded-md border border-border/65 bg-surface-2/65 px-3 py-2 text-sm"
            >
              <p className="font-medium text-foreground">
                {entry.nickname} <span className="text-foreground/65">{copy.recentVotesOn}</span>{" "}
                {entry.serverName}
              </p>
              <p className="text-xs text-foreground/55">
                {formatVoteTimestamp(locale, entry.votedAt)}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </BaseCard>
  );
}
