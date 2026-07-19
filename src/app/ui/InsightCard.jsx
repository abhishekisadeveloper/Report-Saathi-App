import { Typography } from "@/app/ui/Typography";

export function InsightCard({
  name,
  value,
  unit,
  status = "normal",
  children,
}) {
  const valueColors = {
    normal: "text-primary",
    borderline: "text-amber-500",
    attention: "text-amber-500",
    critical: "text-error",
  };

  const badgeClasses = {
    normal: "bg-status-success/10 text-status-success border-status-success/30",
    borderline:
      "bg-amber-500/20 text-amber-500 border border-amber-500/30",
    attention:
      "bg-amber-500/20 text-amber-500 border border-amber-500/30",
    critical:
      "bg-error-container text-error border border-error/30",
  };

  const statusLabels = {
    normal: "Normal",
    borderline: "Borderline High",
    attention: "Low",
    critical: "Deficient",
  };

  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-md p-lg flex flex-col md:flex-row gap-lg">
      <div className="md:w-1/3">
        <div className="flex items-center gap-sm mb-xs">
          <Typography
            variant="label-md"
            color="on-surface-variant"
            uppercase
            className="tracking-widest"
          >
            {name}
          </Typography>
        </div>

        <div className="flex items-baseline gap-sm">
          <Typography
            variant="headline-md"
            weight="bold"
            className={valueColors[status]}
          >
            {value}
          </Typography>

          <Typography
            variant="label-sm"
            color="on-surface-variant"
          >
            {unit}
          </Typography>
        </div>

        <span
          className={`inline-block mt-xs px-sm py-0.5 rounded text-[10px] font-bold uppercase ${badgeClasses[status]}`}
        >
          {statusLabels[status]}
        </span>
      </div>

      <div className="md:w-2/3">
        <Typography variant="body-md" color="on-surface">
          {children}
        </Typography>
      </div>
    </div>
  );
}