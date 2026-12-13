import { useState } from "react";
import toast from "react-hot-toast";
import { Save } from "lucide-react";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";

function UpdateBatchPage() {
  const { user } = useAuth();
  const [batchId, setBatchId] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    updateType:        user.role === "admin" ? "processor" : "",
    qualityGrade:      "",
    processingDetails: "",
    shipmentDetails:   "",
    destinationCountry:"",
    containerNumber:   "",
  });

  const set = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const isProcessor = user.role === "processor" ||
    (user.role === "admin" && formData.updateType === "processor");

  const isExporter = user.role === "exporter" ||
    (user.role === "admin" && formData.updateType === "exporter");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading("Updating batch on blockchainâ€¦");
    try {
      await apiClient.put("/api/batch/update", { batchId, ...formData });
      toast.success("Batch updated successfully.", { id: toastId });
      setBatchId("");
      setFormData((prev) => ({
        ...prev,
        qualityGrade: "",
        processingDetails: "",
        shipmentDetails: "",
        destinationCountry: "",
        containerNumber: "",
      }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update batch.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6">
      {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="hero-dark">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
              Workflow Update
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Update Supply Chain</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Add processor quality grades, exporter shipment details, or delivery
              status to advance a batch through the supply chain.
            </p>
          </div>
          <div
            className="flex-shrink-0 rounded-2xl border p-5 text-sm lg:w-52"
            style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
          >
            <div className="mb-4">
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Signed In As</p>
              <p className="mt-1 text-xl font-bold capitalize text-[var(--text-primary)]">{user?.role}</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-wider" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Update Mode</p>
              <p className="mt-1 font-semibold capitalize text-[var(--text-primary)]">
                {user?.role === "admin" ? formData.updateType : user?.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ Form â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="panel-section">
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          {/* Batch ID â€” full width */}
          <label className="md:col-span-2">
            Batch ID
            <input
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              placeholder="BATCH-..."
              required
            />
          </label>

          {/* Admin: choose update type */}
          {user.role === "admin" && (
            <label className="md:col-span-2">
              Update Type
              <select value={formData.updateType} onChange={set("updateType")}>
                <option value="processor">Processor Update</option>
                <option value="exporter">Exporter Update</option>
                <option value="delivered">Mark Delivered</option>
              </select>
            </label>
          )}

          {/* Processor fields */}
          {isProcessor && (
            <>
              <label>
                Quality Grade
                <input
                  value={formData.qualityGrade}
                  onChange={set("qualityGrade")}
                  placeholder="e.g. AA, A, B"
                />
              </label>
              <label className="md:col-span-2">
                Processing Details
                <textarea
                  value={formData.processingDetails}
                  onChange={set("processingDetails")}
                  placeholder="Describe processing method, drying, etc."
                />
              </label>
            </>
          )}

          {/* Exporter fields */}
          {isExporter && (
            <>
              <label className="md:col-span-2">
                Shipment Details
                <input
                  value={formData.shipmentDetails}
                  onChange={set("shipmentDetails")}
                  placeholder="e.g. Container loaded at Mangalore Port"
                />
              </label>
              <label>
                Destination Country
                <input
                  value={formData.destinationCountry}
                  onChange={set("destinationCountry")}
                  placeholder="e.g. Germany"
                />
              </label>
              <label>
                Container Number
                <input
                  value={formData.containerNumber}
                  onChange={set("containerNumber")}
                  placeholder="e.g. MSCU1234567"
                />
              </label>
            </>
          )}

          {/* Delivered notice */}
          {user.role === "admin" && formData.updateType === "delivered" && (
            <div className="success-banner md:col-span-2">
              This will mark the batch as <strong>Delivered</strong> and finalize the chain.
            </div>
          )}

          <button
            type="submit"
            className="primary-button md:col-span-2"
            style={{ height: "46px" }}
            disabled={loading}
          >
            <Save size={15} />
            {loading ? "Savingâ€¦" : "Save Update"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateBatchPage;
