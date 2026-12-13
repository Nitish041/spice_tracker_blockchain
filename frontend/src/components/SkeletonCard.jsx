/** Animated pulse skeleton placeholder for data loading states */
function SkeletonCard({ lines = 2, showValue = true }) {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-text" style={{ width: "45%" }} />
      {showValue && <div className="skeleton skeleton-value" style={{ width: "60%" }} />}
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton skeleton-text"
          style={{ width: `${70 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

export default SkeletonCard;
