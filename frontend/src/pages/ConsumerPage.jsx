import { useState, useEffect } from "react";
import { Search, QrCode, ShieldCheck, History, ArrowRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";
import ActivityTable from "../components/ActivityTable";

function ConsumerPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState("");
  const [recentBatches, setRecentBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await apiClient.get("/api/batches", { params: { limit: 5 } });
        setRecentBatches(res.data);
      } catch (err) {
        console.error("Failed to load recent batches", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchId.trim()) {
      navigate(`/verify/${searchId.trim()}`);
    }
  };

  return (
    <div className="grid gap-8">
      {/* ── Consumer Hero ──────────────── */}
      <div className="hero-dark">
        <div className="max-w-3xl">
          <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
            Consumer Access
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Welcome, {user?.name?.split(" ")[0]}!
          </h1>
          <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Trace the journey of your coffee and spices. Enter a Batch ID or scan a QR code 
            to verify the authenticity and origin of your product directly from the blockchain.
          </p>

          <form onSubmit={handleSearch} className="mt-8 relative max-w-xl">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter Batch ID (e.g. BATCH-123...)"
              className="w-full pl-12 pr-32 py-4 rounded-2xl border-2 border-[var(--amber-glow)] bg-white text-lg font-medium shadow-xl focus:border-[var(--amber)] transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={20} />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 primary-button"
              style={{ height: "44px" }}
            >
              Verify Now
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 flex gap-4">
            <button 
              onClick={() => navigate("/scan")}
              className="ghost-button"
              style={{ padding: "10px 20px" }}
            >
              <QrCode size={18} />
              Open QR Scanner
            </button>
            <Link to="/track" className="ghost-button" style={{ padding: "10px 20px" }}>
              <History size={18} />
              Browse All Batches
            </Link>
          </div>
        </div>
      </div>

      {/* ── Trust Features ─────────────── */}
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "100% Authentic", desc: "Every record is verified against the Hardhat blockchain node." },
          { icon: History, title: "Full History", desc: "See exactly when your product was harvested, processed, and shipped." },
          { icon: Search, title: "Direct Lookup", desc: "No middle-man. You get the data directly from the source." }
        ].map((feat, i) => (
          <div key={i} className="panel-section flex flex-col gap-3">
            <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ background: "var(--amber-dim)" }}>
              <feat.icon size={20} style={{ color: "var(--amber)" }} />
            </div>
            <h3 className="font-bold">{feat.title}</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* ── Recent Activity ────────────── */}
      <div className="panel-section">
        <div className="section-heading mb-6">
          <div className="flex items-center gap-2.5">
            <History size={18} style={{ color: "var(--amber)" }} />
            <h3 className="text-lg font-bold">Recent Network Activity</h3>
          </div>
        </div>
        
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton" style={{ height: 50, borderRadius: 12 }} />
            ))}
          </div>
        ) : (
          <ActivityTable batches={recentBatches} />
        )}
      </div>
    </div>
  );
}

export default ConsumerPage;
