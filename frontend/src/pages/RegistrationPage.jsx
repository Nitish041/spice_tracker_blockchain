import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Workflow, QrCode, UserPlus } from "lucide-react";
import apiClient from "../api/client";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const roles = ["farmer", "processor", "exporter", "admin", "consumer"];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "On-chain proof",
    description: "Immutable source hash anchored on-chain for every export batch.",
  },
  {
    icon: Workflow,
    title: "Role workflow",
    description: "Farmer, processor, exporter, and admin actions are cleanly separated.",
  },
  {
    icon: QrCode,
    title: "QR verification",
    description: "Instant batch lookup and authenticity check — no app needed for buyers.",
  },
];

function RegistrationPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name:     "",
    email:    "",
    password: "",
    role:     "farmer",
  });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await apiClient.post("/api/auth/register", formData);
      login(res.data.user, res.data.token);
      if (res.data.user.role === "consumer") {
        navigate("/consumer");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <Navbar publicView />

      <div className="login-page">
        <div className="login-wrap">
          {/* ── Left showcase ──────────── */}
          <div className="login-showcase">
            <p
              className="text-2xs font-bold uppercase tracking-widest"
              style={{ color: "var(--amber)", fontSize: "0.6875rem" }}
            >
              Join the Network
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Become a part of the TraceChain ecosystem.
            </h1>
            <h1 className="mt-4 text-2xl font-bold leading-tight" style={{ color: "var(--text-secondary)" }}>
              Create your account as a Farmer, Processor, or Exporter.
            </h1>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Once registered, you can immediately start managing your export batches with full blockchain traceability.
            </p>

            <div className="mt-8 grid gap-3">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border p-4"
                  style={{ borderColor: "rgba(0,0,0,0.05)", background: "rgba(0,0,0,0.02)" }}
                >
                  <div
                    className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "rgba(200,116,58,0.18)" }}
                  >
                    <Icon size={15} style={{ color: "var(--amber)" }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right form ─────────────── */}
          <div className="login-form-panel">
            <div className="mb-6 flex justify-end">
              <Link
                to="/login"
                className="ghost-button"
                style={{ height: "36px", fontSize: "0.8125rem" }}
              >
                Already have an account? Sign In
              </Link>
            </div>

            <h2 className="text-2xl font-bold">Register</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
              Create a new account for your role.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <label>
                Full Name
                <input
                  type="text"
                  value={formData.name}
                  onChange={set("name")}
                  placeholder="Anita Joseph"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  value={formData.email}
                  onChange={set("email")}
                  placeholder="farmer@test.com"
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  value={formData.password}
                  onChange={set("password")}
                  placeholder="••••••••"
                  required
                />
              </label>

              <label>
                Role
                <select value={formData.role} onChange={set("role")}>
                  {roles.map((r) => (
                    <option key={r} value={r} style={{ textTransform: "capitalize" }}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </option>
                  ))}
                </select>
              </label>

              {error && <div className="error-banner">{error}</div>}

              <button
                type="submit"
                className="primary-button w-full"
                style={{ height: "46px", fontSize: "0.9375rem" }}
                disabled={loading}
              >
                <UserPlus size={16} />
                {loading ? "Registering…" : "Register"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegistrationPage;
