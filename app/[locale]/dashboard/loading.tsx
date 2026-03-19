import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
        <LoadingSkeleton lines={3} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
            <LoadingSkeleton lines={2} />
          </div>
        ))}
      </div>
    </div>
  );
}
