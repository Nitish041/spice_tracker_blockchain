import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, ShieldCheck } from "lucide-react";
import apiClient from "../api/client";

function QRScannerPage() {
  const [batch, setBatch] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("qr-reader", { fps: 10, qrbox: 220 });

    scanner.render(
      async (decodedText) => {
        scanner.clear().catch(() => null);
        try {
          const res = await apiClient.get(`/api/batch/${decodedText}`);
          setBatch(res.data);
          setError("");
        } catch (err) {
          setError(err.response?.data?.message || "Unable to find scanned batch.");
        }
      },
      () => null
    );

    return () => { scanner.clear().catch(() => null); };
  }, []);

  return (
    <div className="grid gap-6">
      {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="hero-dark">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
              QR Scanner
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Scan a batch instantly.</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Use your device camera to scan a batch QR code and open full traceability
              details — no manual ID entry needed.
            </p>
          </div>
          <div
            className="flex-shrink-0 rounded-2xl border p-5 lg:w-52"
            style={{ borderColor: "rgba(0,0,0,0.08)", background: "rgba(0,0,0,0.02)" }}
          >
            <div className="flex items-center gap-2.5">
              <Camera size={18} style={{ color: "var(--amber)" }} />
              <p className="font-semibold text-[var(--text-primary)]">Camera Required</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Best used on a device with an accessible webcam or mobile camera.
            </p>
          </div>
        </div>
      </div>

      {/* â”€â”€ Scanner Shell â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="panel-section">
        <div id="qr-reader" className="scanner-shell" />
        {error && <div className="error-banner mt-4">{error}</div>}
      </div>

      {/* â”€â”€ Scanned Result â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {batch && (
        <div className="panel-section">
          <p className="text-2xs font-bold uppercase tracking-widest" style={{ color: "var(--amber)", fontSize: "0.6875rem" }}>
            Scanned Batch
          </p>
          <h2 className="mt-2 text-2xl font-bold">{batch.batchId}</h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Product", value: batch.productType },
              { label: "Origin",  value: batch.origin },
              { label: "Status",  value: batch.status },
            ].map(({ label, value }) => (
              <div key={label} className="info-tile">
                <span>{label}</span>
                <strong style={{ textTransform: "capitalize" }}>{value}</strong>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Link to={`/verify/${batch.batchId}`} className="primary-button inline-flex">
              <ShieldCheck size={15} />
              Open Verification Page
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default QRScannerPage;
