import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, QrCode, ShieldCheck } from "lucide-react";
import apiClient from "../api/client";
import StatusTimeline from "../components/StatusTimeline";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";

function TrackPage() {
  const navigate = useNavigate();
  const { setLastBatchId } = useAuth();
  const [batchId, setBatchId] = useState("");
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await apiClient.get(`/api/batch/${batchId}`);
      setResult(res.data);
      setLastBatchId(res.data.batchId);
    } catch (err) {
      setResult(null);
      setError(err.response?.data?.message || "Unable to find this batch.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6">
      {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="hero-dark">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
              Track Product
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Search any batch in seconds.</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Enter a Batch ID to inspect product origin, processing stage,
              shipment progress, and blockchain-backed verification.
            </p>
          </div>
          <div
            className="flex-shrink-0 rounded-2xl border p-5 text-sm lg:w-52"
            style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
          >
            <div className="mb-4">
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Mode</p>
              <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">Live Search</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Output</p>
              <p className="mt-1 font-semibold text-[var(--text-primary)]">Traceable Results</p>
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ Search Bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="panel-section">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            placeholder="Enter Batch ID  e.g. BATCH-DEMO-COFFEE-001"
            required
            className="flex-1"
            style={{ minHeight: "46px", borderRadius: "var(--radius-full)" }}
          />
          <button
            type="submit"
            className="primary-button flex-shrink-0"
            disabled={loading}
          >
            <Search size={15} />
            {loading ? "Searchingâ€¦" : "Search"}
          </button>
        </form>
        {error && <div className="error-banner mt-4">{error}</div>}
      </div>

      {/* â”€â”€ Result â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {result && (
        <div className="grid gap-5">
          {/* Header */}
          <div className="panel-section">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
                  Search Result
                </p>
                <h2 className="mt-2 text-2xl font-bold">{result.batchId}</h2>
                <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {result.productType} Â· {result.origin}
                </p>
              </div>
              <StatusBadge verified={Boolean(result.lastVerifiedAuthentic)} />
            </div>

            {/* Status Timeline */}
            <div className="mt-5">
              <StatusTimeline status={result.status} />
            </div>
          </div>

          {/* Detail tiles */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Product Type", value: result.productType },
              { label: "Origin",       value: result.origin },
              { label: "Quantity",     value: `${result.quantity} kg` },
              { label: "Status",       value: result.status },
            ].map(({ label, value }) => (
              <div key={label} className="info-tile">
                <span>{label}</span>
                <strong style={{ textTransform: "capitalize" }}>{value}</strong>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate(`/verify/${result.batchId}`)}
            >
              <ShieldCheck size={15} />
              Open Verification
            </button>
            <Link to="/scan" className="ghost-button">
              <QrCode size={15} />
              Open QR Scanner
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrackPage;
