import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Wallet,
  CheckCircle2,
  Loader2,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useWallet } from "../context/WalletContext";

const NAV_LINKS = [
  { label: "Dashboard",    to: "/dashboard" },
  { label: "Traceability", to: "/track" },
  { label: "Analytics",    to: "/verify/BATCH-DEMO-COFFEE-001" },
  { label: "QR Scan",      to: "/scan" },
];

const ROLE_COLORS = {
  farmer:    { bg: "rgba(90,140,110,0.2)",   text: "#7cc496" },
  processor: { bg: "rgba(200,116,58,0.18)",  text: "#e8904f" },
  exporter:  { bg: "rgba(74,144,184,0.18)",  text: "#72b8e0" },
  admin:     { bg: "rgba(140,100,200,0.18)", text: "#b89ee8" },
};

function getInitials(name = "") {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

/* â”€â”€ Wallet Button (3 states) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function WalletButton() {
  const { walletState, shortAddress, connect, disconnect } = useWallet();

  if (walletState === "connecting") {
    return (
      <button className="wallet-button wallet-btn-disconnected" disabled>
        <Loader2 size={14} className="animate-spin" />
        <span className="hidden sm:inline">Connectingâ€¦</span>
      </button>
    );
  }

  if (walletState === "connected") {
    return (
      <button className="wallet-button wallet-btn-connected" onClick={disconnect} title="Click to disconnect">
        <CheckCircle2 size={14} />
        <span className="hidden sm:inline">{shortAddress}</span>
      </button>
    );
  }

  return (
    <button className="wallet-button wallet-btn-disconnected" onClick={connect}>
      <Wallet size={14} />
      <span className="hidden sm:inline">Connect Wallet</span>
    </button>
  );
}

/* â”€â”€ User Profile Chip â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function UserChip({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const roleStyle = ROLE_COLORS[user?.role] || { bg: "rgba(0,0,0,0.05)", text: "var(--text-secondary)" };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-3 py-1.5 text-sm font-medium transition hover:bg-black/10"
        style={{ color: "var(--text-primary)" }}
      >
        <span
          className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-[var(--text-primary)]"
          style={{ background: "linear-gradient(135deg,var(--amber),#c8743a)" }}
        >
          {getInitials(user?.name)}
        </span>
        <span className="hidden max-w-[110px] truncate sm:block">{user?.name}</span>
        <span
          className="hidden rounded-full px-1.5 py-0.5 font-semibold sm:block"
          style={{ background: roleStyle.bg, color: roleStyle.text, fontSize: "0.625rem" }}
        >
          {user?.role}
        </span>
        <ChevronDown size={13} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 overflow-hidden rounded-2xl border shadow-xl"
            style={{ background: "#ffffff", borderColor: "rgba(0,0,0,0.08)" }}
          >
            <div className="border-b px-4 py-3" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{user?.name}</p>
              <p className="mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>{user?.role} · TraceChain</p>
            </div>
            <button
              onClick={() => { setOpen(false); onLogout(); }}
              className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm transition"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#e07070"; e.currentTarget.style.background = "rgba(200,80,80,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = ""; }}
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* â”€â”€ Main AppNavbar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        {/* Brand */}
        <Link to="/dashboard" className="topbar-brand">
          <div className="topbar-brand-mark">TC</div>
          <div className="topbar-brand-text hidden sm:block">
            <strong>TraceChain</strong>
            <small>Coffee &amp; Spice</small>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="topbar-nav hidden md:flex">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? "active" : ""}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="topbar-actions">
          <WalletButton />
          {user && <UserChip user={user} onLogout={handleLogout} />}
          <button
            className="ghost-button md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t px-4 py-3 md:hidden" style={{ background: "#ffffff", borderColor: "rgba(0,0,0,0.04)" }}>
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 text-sm font-medium transition ${isActive ? "text-[var(--amber)]" : "text-[var(--text-secondary)] hover:text-[#f0ebe4]"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default AppNavbar;
