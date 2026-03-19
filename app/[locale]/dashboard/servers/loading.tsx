import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function DashboardServersLoading() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
        <LoadingSkeleton lines={3} />
      </div>
      <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
        <LoadingSkeleton lines={4} />
      </div>
      <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
        <LoadingSkeleton lines={8} />
      </div>
    </div>
  );
}
