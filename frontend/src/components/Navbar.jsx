import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Coffee,
  Loader2,
  Wallet,
  CheckCircle2,
  LogOut,
  ChevronDown,
  Menu,
  X,
  User,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useWallet } from "../context/WalletContext";

const NAV_LINKS = [
  { label: "Dashboard",    to: "/dashboard" },
  { label: "Traceability", to: "/track" },
  { label: "Analytics",    to: "/verify/BATCH-DEMO-COFFEE-001" },
  { label: "QR Scan",      to: "/scan" },
];

/** Pill-shaped wallet button with 3 visual states */
function WalletButton() {
  const { walletState, shortAddress, connect, disconnect } = useWallet();

  if (walletState === "connecting") {
    return (
      <button className="wallet-button wallet-btn-disconnected" disabled>
        <Loader2 size={15} className="animate-spin" />
        Connectingâ€¦
      </button>
    );
  }

  if (walletState === "connected") {
    return (
      <button
        className="wallet-button wallet-btn-connected"
        onClick={disconnect}
        title="Click to disconnect"
      >
        <CheckCircle2 size={15} />
        {shortAddress}
      </button>
    );
  }

  return (
    <button className="wallet-button wallet-btn-disconnected" onClick={connect}>
      <Wallet size={15} />
      Connect Wallet
    </button>
  );
}

/** Avatar initials chip */
function getInitials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const ROLE_COLORS = {
  farmer:    { bg: "rgba(90,140,110,0.2)",  text: "#7cc496" },
  processor: { bg: "rgba(200,116,58,0.18)", text: "#e8904f" },
  exporter:  { bg: "rgba(74,144,184,0.18)", text: "#72b8e0" },
  admin:     { bg: "rgba(140,100,200,0.18)",text: "#b89ee8" },
};

function UserChip({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const roleStyle = ROLE_COLORS[user?.role] || { bg: "rgba(0,0,0,0.05)", text: "var(--text-secondary)" };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-[#f0ebe4] transition hover:bg-white/10"
      >
        {/* Avatar */}
        <span
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-[var(--text-primary)]"
          style={{ background: "linear-gradient(135deg,var(--amber),#c8743a)" }}
        >
          {getInitials(user?.name)}
        </span>
        <span className="hidden sm:block">{user?.name}</span>
        {/* Role badge */}
        <span
          className="hidden rounded-full px-2 py-0.5 text-2xs font-semibold sm:block"
          style={{ background: roleStyle.bg, color: roleStyle.text, fontSize: "0.6875rem" }}
        >
          {user?.role}
        </span>
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 rounded-2xl border border-white/10 py-1 shadow-lg"
          style={{ background: "#1c1814" }}
        >
          <div className="border-b border-white/08 px-4 py-3">
            <p className="text-xs font-semibold text-[#f0ebe4]">{user?.name}</p>
            <p className="mt-0.5 text-2xs text-[var(--text-muted)]">{user?.role} Â· TraceChain</p>
          </div>
          <button
            onClick={() => { setOpen(false); onLogout(); }}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[var(--text-secondary)] transition hover:bg-white/06 hover:text-[#f0ebe4]"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

/** Public top navbar (Welcome / Login pages) */
function PublicNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="topbar-inner">
        {/* Brand */}
        <Link to="/" className="topbar-brand">
          <div className="topbar-brand-mark">TC</div>
          <div className="topbar-brand-text">
            <strong>TraceChain</strong>
            <small>Coffee &amp; Spice</small>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="topbar-nav hidden md:flex">
          {[
            { label: "Home",     href: "#home" },
            { label: "Features", href: "#features" },
            { label: "Track",    href: "#tracking" },
            { label: "Contact",  href: "#contact" },
          ].map(({ label, href }) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>

        {/* Actions */}
        <div className="topbar-actions">
          <WalletButton />
          <Link to="/login" className="primary-button">Sign In</Link>
          {/* Mobile toggle */}
          <button
            className="ghost-button md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-white/08 px-6 py-4 md:hidden" style={{ background: "#ffffff" }}>
          {[
            { label: "Home", href: "#home" },
            { label: "Features", href: "#features" },
            { label: "Track", href: "#tracking" },
            { label: "Contact", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[#f0ebe4]"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

/** Authenticated app navbar */
function AppNavbarInner() {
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
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="topbar-actions">
          <WalletButton />
          {user && <UserChip user={user} onLogout={handleLogout} />}
          {/* Mobile toggle */}
          <button
            className="ghost-button md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-white/08 px-4 py-3 md:hidden" style={{ background: "#ffffff" }}>
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 text-sm font-medium transition ${
                  isActive ? "text-[var(--amber)]" : "text-[var(--text-secondary)] hover:text-[#f0ebe4]"
                }`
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

/**
 * Exported Navbar â€” renders public variant when publicView=true,
 * authenticated variant otherwise.
 */
function Navbar({ publicView = false }) {
  if (publicView) return <PublicNavbar />;
  return <AppNavbarInner />;
}

export default Navbar;
