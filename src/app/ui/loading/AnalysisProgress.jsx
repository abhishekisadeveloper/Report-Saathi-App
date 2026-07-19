import { Typography } from "@/app/ui/Typography";
import { ProgressSteps } from "./ProgressSteps";
import { OverviewSkeleton } from "./OverviewSkeleton";
import { FindingsSkeleton } from "./FindingsSkeleton";

export function AnalysisProgress({
  title,
  description,
  steps,
}) {
  return (
    <section className="border-t border-outline-variant pt-xxl flex flex-col gap-xl">

      <div>

        <Typography
          variant="headline-lg"
          color="primary"
        >
          {title}
        </Typography>

        <Typography
          variant="body-md"
          color="on-surface-variant"
        >
          {description}
        </Typography>

      </div>

      <ProgressSteps steps={steps}  />

      <OverviewSkeleton />

      <FindingsSkeleton />

    </section>
  );
}