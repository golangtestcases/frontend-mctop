import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function AdminLoading() {
  return (
    <div className="rounded-xl border border-border/70 bg-surface-1/75 p-5">
      <LoadingSkeleton lines={4} />
    </div>
  );
}
