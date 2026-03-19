import { PublicSection } from "@/components/layout/public-section";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function ServersLoading() {
  return (
    <PublicSection>
      <div className="mb-6 rounded-xl border border-border/70 bg-surface-1/70 p-4">
        <LoadingSkeleton lines={3} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border/70 bg-surface-1/75 p-5 shadow-card"
          >
            <LoadingSkeleton lines={4} />
          </div>
        ))}
      </div>
    </PublicSection>
  );
}
