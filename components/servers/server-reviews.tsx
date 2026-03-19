import { BaseCard } from "@/components/ui/base-card";
import { formatDateLabel } from "@/lib/utils/format";
import type { LocalizedServerUiCopy } from "@/lib/content/public-copy";
import type { Review } from "@/lib/types";

interface ServerReviewsProps {
  reviews: Review[];
  copy: LocalizedServerUiCopy["details"];
  locale: string;
}

function renderStars(rating: number): string {
  return "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
}

export function ServerReviews({ reviews, copy, locale }: ServerReviewsProps) {
  return (
    <BaseCard title={copy.reviewsTitle} subtitle={copy.reviewsDescription}>
      {reviews.length ? (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-border/70 bg-surface-2/60 p-3 text-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-foreground">{review.username}</p>
                <p className="text-xs text-foreground/55">
                  {renderStars(review.rating)} ({review.rating}/5 {copy.starRating}) -{" "}
                  {formatDateLabel(review.createdAt, locale)}
                </p>
              </div>
              <p className="mt-2 text-foreground/75">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-foreground/65">{copy.noReviews}</p>
      )}
    </BaseCard>
  );
}
