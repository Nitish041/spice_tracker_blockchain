import {
  Clock,
  Leaf,
  Cpu,
  Anchor,
} from "lucide-react";

const ROLE_ICONS = {
  farmer:    Leaf,
  processor: Cpu,
  exporter:  Anchor,
  admin:     Clock,
};

const ROLE_COLORS = {
  farmer:    { bg: "rgba(90,140,110,0.18)",  text: "#7cc496",  pin: "rgba(90,140,110,0.2)" },
  processor: { bg: "rgba(200,116,58,0.16)",  text: "#e8904f",  pin: "rgba(200,116,58,0.18)" },
  exporter:  { bg: "rgba(74,144,184,0.16)",  text: "#72b8e0",  pin: "rgba(74,144,184,0.18)" },
  admin:     { bg: "rgba(140,100,200,0.16)", text: "#b89ee8",  pin: "rgba(140,100,200,0.18)" },
};

function BatchTimeline({ updates = [] }) {
  if (!updates.length) return null;

  return (
    <div className="panel-section">
      {/* Header */}
      <div className="section-heading">
        <div>
          <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
            Trace Log
          </p>
          <h3 className="mt-1 text-xl font-bold">Supply Chain History</h3>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: "rgba(90,140,110,0.15)", color: "#7cc496" }}
        >
          {updates.length} {updates.length === 1 ? "event" : "events"}
        </span>
      </div>

      {/* Timeline items */}
      <div className="timeline mt-5">
        {updates.map((item, index) => {
          const roleStyle = ROLE_COLORS[item.role] || ROLE_COLORS.admin;
          const Icon = ROLE_ICONS[item.role] || Clock;

          return (
            <div className="timeline-item" key={`${item.action}-${index}`}>
              {/* Role column */}
              <div className="timeline-role">
                <span
                  className="timeline-pin"
                  style={{ background: roleStyle.pin }}
                >
                  <Icon size={14} style={{ color: roleStyle.text }} />
                </span>
                <span style={{ color: roleStyle.text, fontSize: "0.8125rem" }}>
                  {item.role}
                </span>
              </div>

              {/* Body */}
              <div className="timeline-body">
                <strong>{item.action}</strong>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                  by {item.actorName}
                </p>
                <small>
                  {item.recordedAt
                    ? new Date(item.recordedAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })
                    : "â€”"}
                </small>
                <pre>{JSON.stringify(item.details, null, 2)}</pre>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BatchTimeline;
