/**
 * StatusCard — metric summary card.
 * Supports a `loading` prop that renders a skeleton instead of content.
 */
function StatusCard({ title, value, tone = "neutral", hint, loading = false }) {
  const accentMap = {
    neutral:  "metric-card-blue",
    warm:     "metric-card-amber",
    success:  "metric-card-sage",
    danger:   "metric-card-purple",
    amber:    "metric-card-amber",
    sage:     "metric-card-sage",
  };

  if (loading) {
    return (
      <div className="skeleton-card">
        <div className="skeleton skeleton-text" style={{ width: "55%" }} />
        <div className="skeleton skeleton-value" style={{ width: "45%" }} />
        <div className="skeleton skeleton-text" style={{ width: "70%" }} />
      </div>
    );
  }

  return (
    <div className={`metric-card ${accentMap[tone] || "metric-card-blue"}`}>
      <p className="metric-label">{title}</p>
      <strong className="metric-value">{value ?? "—"}</strong>
      {hint && <p className="metric-hint">{hint}</p>}
    </div>
  );
}

export default StatusCard;
