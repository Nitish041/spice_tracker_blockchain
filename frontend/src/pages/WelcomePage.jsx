import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  Link2,
  QrCode,
  Truck,
  Search,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";

const FEATURES = [
  {
    icon: Eye,
    title: "Transparency",
    description:
      "See every movement of a batch from harvest to export in a clean structured trace view.",
  },
  {
    icon: Link2,
    title: "Blockchain Security",
    description:
      "Anchor proof on-chain so source data is auditable and protected from silent tampering.",
  },
  {
    icon: QrCode,
    title: "QR Verification",
    description:
      "Scan a QR code and open full product tracking details instantly on the verification page.",
  },
  {
    icon: Truck,
    title: "Export Tracking",
    description:
      "Track created, processed, shipped, and delivered states with premium product clarity.",
  },
];

const STEPS = ["Created", "Processed", "Shipped", "Delivered"];

function WelcomePage() {
  const navigate = useNavigate();
  const [batchId, setBatchId] = useState("");

  return (
    <div className="landing-page">
      <Navbar publicView />

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Hero Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <HeroSection />

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Features Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="landing-section" id="features">
        <div className="mb-10">
          <span className="section-kicker">Features</span>
          <h2 className="text-4xl font-extrabold sm:text-5xl" style={{ color: "var(--text-primary)", letterSpacing: "-0.035em" }}>
            Built for export trust and origin visibility.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Every section is designed for clarity and trust — so buyers and export
            stakeholders can move from scan to verification without friction.
          </p>
        </div>

        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="feature-card">
              <div className="feature-icon">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Track Batch Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="landing-section" id="tracking">
        <div className="tracking-panel">
          <div className="tracking-panel-copy">
            <span className="section-kicker">Track Product</span>
            <h2 className="text-4xl font-extrabold sm:text-5xl" style={{ color: "var(--text-primary)", letterSpacing: "-0.035em" }}>
              Search any batch with a premium lookup flow.
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Enter a Batch ID to inspect source details, logistics progress, and
              verification readiness in seconds.
            </p>
          </div>
          <form
            className="tracking-form"
            onSubmit={(e) => { e.preventDefault(); navigate("/login"); }}
          >
            <input
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              placeholder="Enter Batch ID"
              style={{ borderRadius: "var(--radius-full)" }}
            />
            <button type="submit" className="primary-button flex-shrink-0">
              <Search size={14} />
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Pipeline Timeline Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="landing-section">
        <div
          className="rounded-2xl border p-8 lg:p-10"
          style={{ borderColor: "rgba(0,0,0,0.05)", background: "rgba(255,255,255,0.8)" }}
        >
          <span className="section-kicker">Timeline</span>
          <h2 className="text-4xl font-extrabold sm:text-5xl" style={{ color: "var(--text-primary)", letterSpacing: "-0.035em" }}>
            Follow every product checkpoint.
          </h2>

          <div className="timeline-premium mt-8">
            {STEPS.map((step, i) => (
              <>
                <div key={step} className={`timeline-premium-step ${i < 2 ? "active" : ""}`}>
                  <div className="timeline-premium-icon">{i + 1}</div>
                  <strong>{step}</strong>
                </div>
                {i < STEPS.length - 1 && (
                  <div key={`line-${i}`} className="timeline-premium-line" />
                )}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ CTA Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="landing-section" id="contact">
        <div className="contact-card">
          <span className="section-kicker">Get Started</span>
          <h2>Bring trust into every exported batch.</h2>
          <p>
            Built for modern coffee and spice businesses that want a better
            product experience around verification, blockchain proof, and export
            visibility.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate("/login")}
          >
            Get Started
            <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default WelcomePage;
