import { PublicSection } from "@/components/layout/public-section";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function ServerDetailLoading() {
  return (
    <PublicSection>
      <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5 shadow-card">
        <LoadingSkeleton lines={4} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border/70 bg-surface-1/75 p-5 shadow-card"
          >
            <LoadingSkeleton lines={5} />
          </div>
        ))}
      </div>
    </PublicSection>
  );
}
