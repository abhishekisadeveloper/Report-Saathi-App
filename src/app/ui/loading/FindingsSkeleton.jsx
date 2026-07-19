import { SkeletonCard } from "./SkeletonCard";

export function FindingsSkeleton() {
  return (
    <div className="flex flex-col gap-md">

      {[1, 2, 3].map((item) => (
        <SkeletonCard key={item}>

          <div className="flex flex-col gap-md">

            <div className="h-4 w-28 rounded ds-shimmer" />

            <div className="flex gap-sm items-end">
              <div className="h-8 w-20 rounded ds-shimmer" />
              <div className="h-3 w-12 rounded ds-shimmer" />
            </div>

            <div className="h-6 w-24 rounded-full ds-shimmer" />

            <div className="space-y-sm">
              <div className="h-4 rounded ds-shimmer" />
              <div className="h-4 rounded ds-shimmer" />
            </div>

          </div>

        </SkeletonCard>
      ))}

    </div>
  );
}