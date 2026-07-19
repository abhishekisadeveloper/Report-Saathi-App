import { SkeletonCard } from "./SkeletonCard";

export function OverviewSkeleton() {
  return (
    <SkeletonCard>
      <div className="flex flex-col gap-md">

        <div className="h-4 w-32 rounded ds-shimmer" />

        <div className="space-y-sm">
          <div className="h-4 rounded ds-shimmer" />
          <div className="h-4 rounded ds-shimmer" />
          <div className="h-4 w-3/4 rounded ds-shimmer" />
        </div>

      </div>
    </SkeletonCard>
  );
}