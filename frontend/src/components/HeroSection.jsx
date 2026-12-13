import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

function HeroSection() {
  return (
    <section id="home" className="landing-hero">
      <div className="landing-grid">
        {/* â”€â”€ Left copy â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="landing-copy fade-rise">
          <span className="landing-kicker">Blockchain Traceability Platform</span>
          <h1>
            Coffee &amp; Spice
            <br />
            <span style={{ color: "var(--amber-light)" }}>Supply Chain.</span>
          </h1>
          <p>
            End-to-end blockchain tracking for coffee and spice exports. Verify
            every batch from farm origin to shipment delivery with QR scans and
            tamper-resistant on-chain proof.
          </p>

          <div className="hero-button-row">
            <Link to="/login" className="primary-button">
              Get Started
              <ArrowRight size={15} />
            </Link>
            <a href="#features" className="ghost-button">
              Learn More
            </a>
          </div>

          {/* Trust badge */}
          <div
            className="mt-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5"
            style={{ borderColor: "rgba(90,140,110,0.3)", background: "rgba(90,140,110,0.08)" }}
          >
            <ShieldCheck size={15} style={{ color: "#7cc496" }} />
            <span className="text-xs font-medium" style={{ color: "#7cc496" }}>
              Immutable blockchain proof for every batch
            </span>
          </div>
        </div>

        {/* â”€â”€ Right visual â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="landing-visual fade-float">
          <div className="visual-glow" />

          {/* Background Image */}
          <img 
            src="/hero-bg.png" 
            alt="Coffee and spices flatlay"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
          />

          {/* Main data card */}
          <div className="visual-card visual-main">
            <span style={{ fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-secondary)" }}>
              Active Batch
            </span>
            <strong>BATCH-2026-CF</strong>
            <p style={{ fontSize: "0.8125rem" }}>Coorg, Karnataka → Hamburg</p>
            <div
              className="mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
              style={{ background: "rgba(90,140,110,0.2)", fontSize: "0.6875rem", color: "#7cc496" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#7cc496]" />
              Verified Authentic
            </div>
          </div>

          {/* Mini cards */}
          <div className="visual-card visual-mini visual-mini-top">
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>480 kg · Coffee AA</span>
          </div>
          <div className="visual-card visual-mini visual-mini-bottom">
            <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>In-Transit · ETA 3d</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
