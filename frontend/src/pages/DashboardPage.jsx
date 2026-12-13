import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  PackagePlus,
  X,
  Package,
  Truck,
  ShieldCheck,
  Activity,
  Search,
  Filter,
  RefreshCw,
} from "lucide-react";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatusCard from "../components/StatusCard";
import ActivityTable from "../components/ActivityTable";

/* â”€â”€ Create-Batch Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function CreateBatchModal({ onClose, onCreated }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    productType: "coffee",
    origin: "",
    harvestDate: "",
    quantity: "",
    farmerName: user?.name || "",
  });
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading("Submitting transaction to blockchainâ€¦");
    try {
      const res = await apiClient.post("/api/batch/create", {
        ...formData,
        quantity: Number(formData.quantity),
      });
      toast.success(`Batch ${res.data.batchId} created successfully!`, { id: toastId });
      onCreated(res.data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Transaction failed. Please retry.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <p className="text-2xs font-semibold uppercase tracking-widest" style={{ color: "var(--amber)" }}>
              Blockchain Entry
            </p>
            <h3 className="mt-0.5 text-xl">Create New Batch</h3>
          </div>
          <button
            onClick={onClose}
            className="ghost-button h-8 w-8 p-0"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <label>
                Product Type
                <select value={formData.productType} onChange={set("productType")}>
                  <option value="coffee">Coffee</option>
                  <option value="spice">Spice</option>
                </select>
              </label>
              <label>
                Quantity (kg)
                <input
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={set("quantity")}
                  placeholder="e.g. 500"
                  required
                />
              </label>
            </div>

            <label>
              Origin / Farm Location
              <input
                value={formData.origin}
                onChange={set("origin")}
                placeholder="e.g. Coorg, Karnataka, India"
                required
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label>
                Harvest Date
                <input
                  type="date"
                  value={formData.harvestDate}
                  onChange={set("harvestDate")}
                  required
                />
              </label>
              <label>
                Farmer Name
                <input
                  value={formData.farmerName}
                  onChange={set("farmerName")}
                  required
                  disabled={user?.role !== "admin"}
                />
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button type="button" className="ghost-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button" disabled={loading}>
              {loading ? "Submittingâ€¦" : "Create Batch"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* â”€â”€ Dashboard Page â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function DashboardPage() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [batches, setBatches]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [filters, setFilters]     = useState({ batchId: "", productType: "", status: "" });
  const [showModal, setShowModal] = useState(false);

  const canCreateBatch = user?.role === "farmer" || user?.role === "admin";

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, batchesRes] = await Promise.all([
        apiClient.get("/api/dashboard/analytics"),
        apiClient.get("/api/batches", {
          params: {
            batchId:     filters.batchId     || undefined,
            productType: filters.productType || undefined,
            status:      filters.status      || undefined,
          },
        }),
      ]);
      setAnalytics(analyticsRes.data);
      setBatches(batchesRes.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [filters.batchId, filters.productType, filters.status]);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const setFilter = (key) => (e) =>
    setFilters((prev) => ({ ...prev, [key]: e.target.value }));

  const handleBatchCreated = (newBatch) => {
    setBatches((prev) => [newBatch, ...prev]);
    if (analytics) {
      setAnalytics((prev) => ({ ...prev, totalBatches: (prev.totalBatches || 0) + 1 }));
    }
  };

  return (
    <>
      {/* â”€â”€ Create Batch Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {showModal && canCreateBatch && (
        <CreateBatchModal
          onClose={() => setShowModal(false)}
          onCreated={handleBatchCreated}
        />
      )}

      <div className="grid gap-6">
        {/* â”€â”€ Hero Banner â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="hero-dark">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)" }}>
                Role Dashboard
              </p>
              <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
                Welcome back, {user?.name?.split(" ")[0]}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Register farm batches, update pipeline stages, and verify authenticity
                against the on-chain proof — all from one workspace.
              </p>
              {/* Quick action chips */}
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/track" className="ghost-button">
                  <Search size={14} />
                  Track Batch
                </Link>
                <Link to="/scan" className="ghost-button">
                  QR Scanner
                </Link>
                {(user?.role === "processor" || user?.role === "exporter" || user?.role === "admin") && (
                  <Link to="/update-batch" className="ghost-button">
                    <RefreshCw size={14} />
                    Update Batch
                  </Link>
                )}
              </div>
            </div>

            {/* Info tile */}
            <div
              className="flex-shrink-0 rounded-2xl border p-5 text-sm lg:w-56"
              style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
            >
              <div className="mb-4">
                <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Active Role</p>
                <p className="mt-1 text-xl font-bold capitalize text-[var(--text-primary)]">{user?.role}</p>
              </div>
              <div>
                <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Network</p>
                <p className="mt-1 font-semibold text-[var(--text-primary)]">Hardhat Local</p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#6fa882] shadow-[0_0_6px_#6fa882]" />
                <span className="text-xs" style={{ color: "#5a8c6e" }}>Blockchain Connected</span>
              </div>
            </div>
          </div>
        </div>

        {/* â”€â”€ Metric Cards â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatusCard
            title="Total Batches"
            value={analytics?.totalBatches}
            tone="neutral"
            hint="All registered batches"
            loading={loading}
          />
          <StatusCard
            title="Active Shipments"
            value={analytics?.exportedBatches}
            tone="warm"
            hint="Currently In-Transit"
            loading={loading}
          />
          <StatusCard
            title="Verified Products"
            value={analytics?.verifiedBatches}
            tone="success"
            hint="Blockchain confirmed"
            loading={loading}
          />
          <StatusCard
            title="Processed"
            value={analytics?.processedBatches}
            tone="sage"
            hint="Quality checks complete"
            loading={loading}
          />
        </div>

        {/* â”€â”€ Search & Filter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="panel-section">
          <div className="section-heading">
            <div className="flex items-center gap-2.5">
              <Filter size={16} style={{ color: "var(--amber)" }} />
              <h3 className="text-lg font-bold">Search &amp; Filter</h3>
            </div>
            <button
              className="ghost-button"
              onClick={() => setFilters({ batchId: "", productType: "", status: "" })}
            >
              Clear
            </button>
          </div>
          <div className="filter-grid mt-5">
            <label>
              Batch ID
              <input
                value={filters.batchId}
                onChange={setFilter("batchId")}
                placeholder="BATCH-..."
              />
            </label>
            <label>
              Product Type
              <select value={filters.productType} onChange={setFilter("productType")}>
                <option value="">All Products</option>
                <option value="coffee">Coffee</option>
                <option value="spice">Spice</option>
              </select>
            </label>
            <label>
              Status
              <select value={filters.status} onChange={setFilter("status")}>
                <option value="">All Statuses</option>
                <option value="created">Created</option>
                <option value="processed">Processed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </label>
          </div>
        </div>

        {/* â”€â”€ Activity Table â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="panel-section">
          <div className="section-heading">
            <div className="flex items-center gap-2.5">
              <Activity size={16} style={{ color: "var(--amber)" }} />
              <div>
                <h3 className="text-lg font-bold">Recent Activity</h3>
                <p className="mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                  Click any column header to sort Â· Click a row to verify
                </p>
              </div>
            </div>
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ background: "rgba(90,140,110,0.15)", color: "#7cc496" }}
            >
              {loading ? "â€¦" : `${batches.length} batches`}
            </span>
          </div>

          <div className="mt-5">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="skeleton" style={{ height: 52, borderRadius: 10 }} />
                ))}
              </div>
            ) : (
              <ActivityTable batches={batches} />
            )}
          </div>
        </div>
      </div>

      {/* â”€â”€ Floating Action Button â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {canCreateBatch && (
        <button
          className="fab"
          onClick={() => setShowModal(true)}
          title="Create new batch"
          aria-label="Create new batch"
        >
          <PackagePlus size={22} />
        </button>
      )}
    </>
  );
}

export default DashboardPage;
