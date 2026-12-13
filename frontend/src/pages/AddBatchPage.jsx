import { useState } from "react";
import toast from "react-hot-toast";
import { PackagePlus, Link2 } from "lucide-react";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";

function AddBatchPage() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    productType: "coffee",
    origin:      "",
    harvestDate: "",
    quantity:    "",
    farmerName:  user?.name || "",
  });
  const [createdBatch, setCreatedBatch] = useState(null);
  const [loading, setLoading]           = useState(false);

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
      toast.success(`Batch ${res.data.batchId} created!`, { id: toastId });
      setCreatedBatch(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to create batch.", { id: toastId });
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
              Farmer Entry
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Create Product Batch</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Register harvest details, generate a unique batch ID, and anchor the
              source proof immutably on-chain.
            </p>
          </div>
          <div
            className="flex-shrink-0 rounded-2xl border p-5 text-sm lg:w-52"
            style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
          >
            <div className="mb-4">
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Role</p>
              <p className="mt-1 text-xl font-bold capitalize text-[var(--text-primary)]">{user?.role}</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Proof</p>
              <p className="mt-1 font-semibold text-[var(--text-primary)]">Blockchain + QR</p>
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ Form â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="panel-section">
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <label>
            Product Type
            <select value={formData.productType} onChange={set("productType")}>
              <option value="coffee">Coffee</option>
              <option value="spice">Spice</option>
            </select>
          </label>

          <label>
            Origin / Farm Location
            <input
              value={formData.origin}
              onChange={set("origin")}
              placeholder="Coorg, Karnataka, India"
              required
            />
          </label>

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

          <label className="md:col-span-2">
            Farmer Name
            <input
              value={formData.farmerName}
              onChange={set("farmerName")}
              required
              disabled={loading}
              placeholder="Full name of the farmer"
            />
          </label>

          <button
            type="submit"
            className="primary-button md:col-span-2"
            style={{ height: "46px" }}
            disabled={loading}
          >
            <PackagePlus size={16} />
            {loading ? "Creatingâ€¦" : "Create Batch"}
          </button>
        </form>
      </div>

      {/* â”€â”€ Success Result â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {createdBatch && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Details */}
          <div className="panel-section">
            <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
              Created Successfully
            </p>
            <h3 className="mt-2 text-xl font-bold">Batch On-Chain</h3>

            <div className="mt-5 grid gap-3">
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Batch ID</p>
                <p className="mt-1 font-bold text-[var(--text-primary)]">{createdBatch.batchId}</p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Initial Hash</p>
                <p className="mt-1 break-all text-xs font-mono" style={{ color: "var(--amber)" }}>
                  {createdBatch.initialHash}
                </p>
              </div>
              <div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Blockchain Tx</p>
                <p className="mt-1 break-all text-xs font-mono" style={{ color: "#7cc496" }}>
                  {createdBatch.blockchainTxHash}
                </p>
              </div>
            </div>

            <a
              href={`/verify/${createdBatch.batchId}`}
              className="primary-link mt-5 inline-flex"
              style={{ fontSize: "0.875rem" }}
            >
              <Link2 size={14} />
              View Verification
            </a>
          </div>

          {/* QR Code */}
          <div className="panel-section flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-bold">QR Code</h3>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
              Scan to verify this batch instantly
            </p>
            <div
              className="mt-5 rounded-2xl p-4"
              style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <img
                src={createdBatch.qrCodeDataUrl}
                alt="Batch QR Code"
                className="h-44 w-44 rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddBatchPage;
