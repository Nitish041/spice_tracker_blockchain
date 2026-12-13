import { Check } from "lucide-react";

const STEPS = [
  { key: "created",   label: "Created"   },
  { key: "processed", label: "Processed" },
  { key: "shipped",   label: "Shipped"   },
  { key: "delivered", label: "Delivered" },
];

const STATUS_ORDER = { created: 0, processed: 1, shipped: 2, delivered: 3 };

function StatusTimeline({ status = "created" }) {
  const currentIndex = STATUS_ORDER[status] ?? 0;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {STEPS.map((step, index) => {
        const isComplete = index < currentIndex;
        const isCurrent  = index === currentIndex;
        const isPending  = index > currentIndex;

        return (
          <div key={step.key} className="flex items-center gap-2">
            {/* Step dot */}
            <div className="flex flex-col items-center gap-1.5 min-w-[60px] text-center">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all"
                style={{
                  background: isComplete
                    ? "rgba(90,140,110,0.3)"
                    : isCurrent
                    ? "linear-gradient(135deg,var(--amber),#c8743a)"
                    : "rgba(0,0,0,0.03)",
                  color: isComplete
                    ? "#7cc496"
                    : isCurrent
                    ? "white"
                    : "var(--text-muted)",
                  boxShadow: isCurrent ? "0 4px 14px rgba(200,116,58,0.35)" : "none",
                }}
              >
                {isComplete ? <Check size={13} strokeWidth={2.5} /> : index + 1}
              </div>
              <span
                className="text-2xs font-medium leading-tight"
                style={{
                  color: isCurrent ? "white" : isComplete ? "#5a8c6e" : "var(--text-muted)",
                  fontSize: "0.625rem",
                  whiteSpace: "nowrap",
                }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line (not after last) */}
            {index < STEPS.length - 1 && (
              <div
                className="h-0.5 w-8 flex-shrink-0 rounded-full"
                style={{
                  background: index < currentIndex
                    ? "rgba(90,140,110,0.5)"
                    : "rgba(0,0,0,0.05)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default StatusTimeline;
