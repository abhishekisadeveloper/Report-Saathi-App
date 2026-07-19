import { Typography } from "@/app/ui/Typography";
import { FaCheck } from "react-icons/fa";

const steps = [
  {
    title: "Upload Complete",
    description: "File received successfully.",
    status: "complete",
  },
  {
    title: "Extracting Report",
    description: "Reading medical terminology...",
    status: "active",
  },
  {
    title: "AI Analysis",
    description: "Interpreting biomarkers...",
    status: "pending",
  },
  {
    title: "Preparing Explanation",
    description: "Generating easy-to-understand insights...",
    status: "pending",
  },
];

export function ProgressSteps() {

  const statusUI = {
    complete: (
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-status-success">
        <FaCheck className="text-white text-[10px]" />
      </div>
    ),
  
    active: (
      <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
    ),
  
    pending: (
      <div className="h-3 w-3 rounded-full border border-outline bg-transparent" />
    ),
  };
  
  return (
    <div className="flex flex-col gap-lg">

      {steps.map((step) => (

        <div
          key={step.title}
          className="flex gap-md"
        >

          <div className="mt-1 flex h-5 w-5 items-center justify-center shrink-0">
            {statusUI[step.status]}
          </div>
          <div className="flex flex-col gap-xs">

            <Typography
              variant="label-md"
              color="primary"
            >
              {step.title}
            </Typography>

            <Typography
              variant="body-md"
              color="on-surface-variant"
            >
              {step.description}
            </Typography>

          </div>

        </div>

      ))}

    </div>
  );
}