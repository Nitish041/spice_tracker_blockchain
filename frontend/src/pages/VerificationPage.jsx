import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { BrowserProvider, Contract } from "ethers";
import { Download, ShieldCheck, ShieldX, AlertTriangle } from "lucide-react";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";
import BatchTimeline from "../components/BatchTimeline";
import StatusBadge from "../components/StatusBadge";
import StatusTimeline from "../components/StatusTimeline";
import contractAddress from "../config/contract-address.json";
import contractArtifact from "../contracts/SupplyChainTracker.json";

/** Heuristic: is this error caused by the blockchain node being offline? */
function isBlockchainOfflineError(msg = "") {
  return (
    msg.includes("BAD_DATA") ||
    msg.includes("value=\"0x\"") ||
    msg.includes("could not detect network") ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("contract not deployed") ||
    msg.includes("Contract address missing")
  );
}

function VerificationPage() {
  const { batchId } = useParams();
  const [verification, setVerification]     = useState(null);
  const [walletHash, setWalletHash]         = useState("");
  const [error, setError]                   = useState("");
  const [walletNotice, setWalletNotice]     = useState("");
  const [blockchainOffline, setBlockchainOffline] = useState(false);
  const [loading, setLoading]               = useState(true);

  const handleDownloadCertificate = async () => {
    try {
      const res = await apiClient.get(`/api/batch/${batchId}/certificate`, { responseType: "blob" });
      const url  = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = `${batchId}-certificate.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch {
      setError("Unable to download certificate.");
    }
  };

  const { setLastBatchId } = useAuth();

  useEffect(() => {
    if (batchId) {
      setLastBatchId(batchId);
    }
    async function load() {
      setLoading(true);
      try {
        const res = await apiClient.get(`/api/verify/${batchId}`);
        setVerification(res.data);

        if (window.ethereum && contractAddress.contractAddress) {
          try {
            const provider = new BrowserProvider(window.ethereum);
            const contract = new Contract(contractAddress.contractAddress, contractArtifact.abi, provider);
            const onChain  = await contract.verifyBatch(batchId);
            setWalletHash(onChain.dataHash);
          } catch {
            setWalletNotice("Wallet verification preview unavailable on the current network.");
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || "Unable to verify batch.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [batchId]);

  if (loading) {
    return (
      <div className="grid gap-5">
        {[1, 2, 3].map((n) => (
          <div key={n} className="skeleton" style={{ height: 80, borderRadius: "var(--radius-xl)" }} />
        ))}
      </div>
    );
  }

  if (error) {
    const isNodeIssue = isBlockchainOfflineError(error);
    return (
      <div className="grid gap-6">
        <div className="error-banner flex items-center gap-3">
          <AlertTriangle size={20} />
          <div>
            <p className="font-bold">Verification Error</p>
            <p className="text-xs opacity-80">
              {isNodeIssue 
                ? "The local blockchain node might have been restarted. Please ensure the contract is deployed and the node is running."
                : error}
            </p>
          </div>
        </div>
        {verification && (
          <div className="opacity-50 grayscale pointer-events-none">
            {/* Show a dimmed version of the page if we have cached data */}
            <div className="hero-dark">
              <h1 className="text-3xl font-extrabold">{verification.batchId}</h1>
              <p>Showing offline cached data from database.</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!verification) return null;

  const isAuthentic = verification.authenticity?.isAuthentic;

  return (
    <div className="grid gap-6">
      {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="hero-dark">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
              Verification Page
            </p>
            <h1 className="mt-3 break-all text-3xl font-extrabold sm:text-4xl">{verification.batchId}</h1>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              <span><strong className="text-[var(--text-primary)]">Origin:</strong> {verification.origin}</span>
              <span><strong className="text-[var(--text-primary)]">Type:</strong> {verification.productType}</span>
              <span><strong className="text-[var(--text-primary)]">Harvested:</strong> {new Date(verification.harvestDate).toLocaleDateString()}</span>
            </div>
          </div>
          <div
            className="flex-shrink-0 rounded-2xl border p-5 lg:w-56"
            style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
          >
            <StatusBadge verified={isAuthentic} />
            <div className="mt-5">
              <StatusTimeline status={verification.status} />
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ Authenticity tiles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Authenticity */}
        <div className="panel-section flex flex-col gap-3">
          <p className="text-2xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Authenticity</p>
          <div className="flex items-center gap-2.5">
            {isAuthentic
              ? <ShieldCheck size={20} style={{ color: "#7cc496" }} />
              : <ShieldX    size={20} style={{ color: "#e07070" }} />}
            <span className="font-bold" style={{ color: isAuthentic ? "#7cc496" : "#e07070" }}>
              {isAuthentic ? "Verified Authentic" : "Not Verified"}
            </span>
          </div>
        </div>

        {/* Blockchain Owner */}
        <div className="panel-section flex flex-col gap-3">
          <p className="text-2xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>Blockchain Owner</p>
          <p className="break-all text-sm font-mono font-medium text-[var(--text-primary)]">
            {verification.authenticity?.blockchainOwner || "â€”"}
          </p>
        </div>

        {/* Wallet Hash */}
        <div className="panel-section flex flex-col gap-3">
          <p className="text-2xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)", fontSize: "0.625rem" }}>
            Wallet Hash {!walletHash && <span style={{ color: "var(--text-muted)" }}>(optional)</span>}
          </p>
          <p className="break-all text-sm font-mono" style={{ color: walletHash ? "var(--amber)" : "var(--text-muted)" }}>
            {walletHash || "Connect MetaMask to read on-chain"}
          </p>
          {walletNotice && (
            <p className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
              <AlertTriangle size={12} /> {walletNotice}
            </p>
          )}
        </div>
      </div>

      {/* â”€â”€ Blockchain Proof + Certificate â”€â”€â”€ */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="panel-section">
          <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>Proof Anchor</p>
          <h3 className="mt-2 text-xl font-bold">Blockchain Proof</h3>
          <div className="mt-4 grid gap-2 text-sm">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: isAuthentic ? "#6fa882" : "#e07070", boxShadow: isAuthentic ? "0 0 6px #6fa882" : "none" }}
              />
              <span style={{ color: "var(--text-secondary)" }}>
                {isAuthentic ? "Stored on Blockchain â€” verified âœ“" : "Hash mismatch detected"}
              </span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--text-secondary)" }}>Tx Hash:</strong>{" "}
              <span className="font-mono break-all">{verification.blockchainTxHash || "â€”"}</span>
            </p>
            <p className="text-xs break-all" style={{ color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--text-secondary)" }}>Stored Hash:</strong>{" "}
              <span className="font-mono">{verification.authenticity?.storedHash}</span>
            </p>
          </div>
        </div>

        <div className="panel-section">
          <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>Quick Actions</p>
          <h3 className="mt-2 text-xl font-bold">Export Certificate</h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Download a PDF certificate with the full trace history and authenticity details.
          </p>
          <button
            type="button"
            className="primary-button mt-5"
            onClick={handleDownloadCertificate}
          >
            <Download size={15} />
            Download Certificate
          </button>
        </div>
      </div>

      {/* â”€â”€ Warnings â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {verification.authenticity?.warnings?.length > 0 && (
        <div
          className="panel-section"
          style={{ borderColor: "rgba(200,80,80,0.3)", background: "rgba(200,80,80,0.06)" }}
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={18} style={{ color: "#e07070" }} />
            <h3 className="text-lg font-bold" style={{ color: "#e07070" }}>Data Consistency Warnings</h3>
          </div>
          <div className="mt-3 grid gap-2">
            {verification.authenticity.warnings.map((w) => (
              <p key={w} className="text-sm" style={{ color: "#c08080" }}>{w}</p>
            ))}
          </div>
        </div>
      )}

      {/* â”€â”€ Exporter & Processor Details â”€â”€â”€â”€â”€â”€ */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="panel-section">
          <h3 className="text-lg font-bold">Exporter Details</h3>
          <pre
            className="mt-4 overflow-auto rounded-xl p-4 text-xs font-mono leading-relaxed"
            style={{ background: "rgba(0,0,0,0.02)", color: "var(--amber)", borderRadius: "var(--radius-lg)" }}
          >
            {JSON.stringify(verification.exporter || {}, null, 2)}
          </pre>
        </div>
        <div className="panel-section">
          <h3 className="text-lg font-bold">Processor Details</h3>
          <pre
            className="mt-4 overflow-auto rounded-xl p-4 text-xs font-mono leading-relaxed"
            style={{ background: "rgba(0,0,0,0.02)", color: "var(--amber)", borderRadius: "var(--radius-lg)" }}
          >
            {JSON.stringify(verification.processor || {}, null, 2)}
          </pre>
        </div>
      </div>

      {/* â”€â”€ Batch Timeline â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <BatchTimeline updates={verification.history} />
    </div>
  );
}

export default VerificationPage;
