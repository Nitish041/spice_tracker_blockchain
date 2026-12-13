import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Workflow, QrCode, LogIn } from "lucide-react";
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

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email:    "farmer@test.com",
    password: "password123",
    role:     "farmer",
  });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setFormData({
      role,
      email: `${role}@test.com`,
      password: "password123"
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await apiClient.post("/api/auth/login", formData);
      login(res.data.user, res.data.token);
      if (res.data.user.role === "consumer") {
        navigate("/consumer");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <Navbar publicView />

      <div className="login-page">
        <div className="login-wrap">
          {/* â”€â”€ Left showcase â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
          <div className="login-showcase">
            <p
              className="text-2xs font-bold uppercase tracking-widest"
              style={{ color: "var(--amber)", fontSize: "0.6875rem" }}
            >
              Blockchain-Based Supply Chain
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Track every batch from farm to export dock.
            </h1>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Sign in with a role-specific demo account to create, update, scan,
              and verify export batches through the full supply chain workflow.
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

          {/* â”€â”€ Right form â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
          <div className="login-form-panel">
            <div className="mb-6 flex justify-end">
              <Link
                to="/"
                className="ghost-button"
                style={{ height: "36px", fontSize: "0.8125rem" }}
              >
                â† Back to Home
              </Link>
            </div>

            <h2 className="text-2xl font-bold">Sign in</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
              Use a demo account or <Link to="/register" style={{ color: "var(--amber)", fontWeight: "600" }}>create a new one</Link>.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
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
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                  required
                />
              </label>

              <label>
                Role
                <select value={formData.role} onChange={handleRoleChange}>
                  {roles.map((r) => (
                    <option key={r} value={r} style={{ textTransform: "capitalize" }}>
                      {r.charAt(0).toUpperCase() + r.slice(1)}
                    </option>
                  ))}
                </select>
              </label>

              {/* Demo credentials hint */}
              <div className="demo-tip">
                Demo credentials for <strong>{formData.role}</strong>:
                <span>{formData.email} / {formData.password}</span>
              </div>

              {error && <div className="error-banner">{error}</div>}

              <button
                type="submit"
                className="primary-button w-full"
                style={{ height: "46px", fontSize: "0.9375rem" }}
                disabled={loading}
              >
                <LogIn size={16} />
                {loading ? "Signing inâ€¦" : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
