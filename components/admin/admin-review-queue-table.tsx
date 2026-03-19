import Link from "next/link";
import { AppBadge } from "@/components/ui/app-badge";
import { BaseCard } from "@/components/ui/base-card";
import { ROUTES } from "@/lib/constants/routes";
import { formatDateLabel } from "@/lib/utils/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/types";
import { localizePath } from "@/lib/i18n/locale";
import type { AdminServerReview } from "@/lib/types";

interface AdminReviewQueueTableProps {
  locale: Locale;
  copy: Dictionary["admin"];
  reviews: AdminServerReview[];
}

export function AdminReviewQueueTable({
  locale,
  copy,
  reviews,
}: AdminReviewQueueTableProps) {
  const riskToneMap: Record<AdminServerReview["risk"], "success" | "warning" | "danger"> = {
    low: "success",
    medium: "warning",
    high: "danger",
  };

  const riskLabelMap: Record<AdminServerReview["risk"], string> = {
    low: copy.reviewRiskLow,
    medium: copy.reviewRiskMedium,
    high: copy.reviewRiskHigh,
  };

  const statusToneMap: Record<
    AdminServerReview["status"],
    "warning" | "secondary" | "danger"
  > = {
    pending: "warning",
    needs_changes: "secondary",
    escalated: "danger",
  };

  const statusLabelMap: Record<AdminServerReview["status"], string> = {
    pending: copy.reviewStatusPending,
    needs_changes: copy.reviewStatusNeedsChanges,
    escalated: copy.reviewStatusEscalated,
  };

  return (
    <BaseCard title={copy.reviewTableTitle} subtitle={copy.reviewTableSubtitle}>
      {reviews.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="text-foreground/55">
                <th className="pb-3 font-medium">{copy.reviewServer}</th>
                <th className="pb-3 font-medium">{copy.reviewOwner}</th>
                <th className="pb-3 font-medium">{copy.reviewSubmitted}</th>
                <th className="pb-3 font-medium">{copy.reviewReports}</th>
                <th className="pb-3 font-medium">{copy.reviewRisk}</th>
                <th className="pb-3 font-medium">{copy.reviewStatus}</th>
                <th className="pb-3 font-medium">{copy.reviewActions}</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id} className="border-t border-border/50">
                  <td className="py-3">
                    <p className="font-medium text-foreground">{review.serverName}</p>
                    <p className="text-xs text-foreground/55">{review.slug}</p>
                  </td>
                  <td className="py-3 text-foreground/80">{review.ownerName}</td>
                  <td className="py-3 text-foreground/80">
                    {formatDateLabel(review.submittedAt, locale)}
                  </td>
                  <td className="py-3 text-foreground/80">{review.flaggedReports}</td>
                  <td className="py-3">
                    <AppBadge tone={riskToneMap[review.risk]}>{riskLabelMap[review.risk]}</AppBadge>
                  </td>
                  <td className="py-3">
                    <AppBadge tone={statusToneMap[review.status]}>
                      {statusLabelMap[review.status]}
                    </AppBadge>
                  </td>
                  <td className="py-3">
                    <Link
                      href={`${localizePath(ROUTES.servers, locale)}/${review.slug}`}
                      className="text-brand transition-colors hover:text-brand/80"
                    >
                      {copy.reviewOpenListing}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-foreground/65">{copy.reviewQueueEmpty}</p>
      )}
    </BaseCard>
  );
}
