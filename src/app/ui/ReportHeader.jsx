import { Typography } from "@/app/ui/Typography";
import { cn } from "@/lib/utils";
import { HiSparkles } from "react-icons/hi2";

export function ReportHeader({
  label = "Analysis Result",
  title,
  uploadedAt,
  overview,
  className,
}) {
  return (
    <section className={cn("flex flex-col gap-md", className)}>
      {/* Report Info */}
      <div className="flex flex-col gap-xs">
        <Typography
          variant="label-md"
          color="on-surface-variant"
          uppercase
          className="tracking-wider"
        >
          {label}
        </Typography>

        <Typography variant="headline-lg" as="h1" color="primary">
          {title}
        </Typography>

        {/* <Typography
          variant="body-md"
          color="on-surface-variant"
        >
          Uploaded {uploadedAt}
        </Typography>*/}
      </div>

      {/* AI Overview */}
      <div className="p-lg bg-surface-container border border-outline-variant rounded-md mb-xl flex items-start gap-md">
        <span
          className="material-symbols-outlined text-primary mt-1"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          <HiSparkles size={32} />
        </span>

        <div className="flex flex-col gap-xs">
          <Typography variant="label-md" color="primary" weight="bold">
            AI Overview
          </Typography>

          <Typography variant="body-lg" color="on-surface">
            {overview}
          </Typography>
        </div>
      </div>
    </section>
  );
}
