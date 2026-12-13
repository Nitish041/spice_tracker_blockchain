import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  PackagePlus,
  RefreshCw,
  Search,
  QrCode,
  ShieldCheck,
  LogOut,
  Cpu,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ROLE_COLORS = {
  farmer:    { bg: "rgba(90,140,110,0.2)",  text: "#7cc496" },
  processor: { bg: "rgba(200,116,58,0.18)", text: "#e8904f" },
  exporter:  { bg: "rgba(74,144,184,0.18)", text: "#72b8e0" },
  admin:     { bg: "rgba(140,100,200,0.18)",text: "#b89ee8" },
  consumer:  { bg: "rgba(100,100,100,0.18)",text: "#999999" },
};

function getInitials(name = "") {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

/** Single sidebar navigation item */
function SidebarLink({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`
      }
    >
      <Icon size={17} strokeWidth={1.9} />
      <span>{label}</span>
    </NavLink>
  );
}

function Sidebar() {
  const { user, logout, lastBatchId } = useAuth();
  const navigate = useNavigate();
  const roleStyle = ROLE_COLORS[user?.role] || {};

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <aside className="sidebar">
      {/* â”€â”€ Navigation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <nav className="sidebar-nav">
        {/* Main section */}
        <p className="sidebar-section-label">Main</p>
        {user?.role !== "consumer" && (
          <SidebarLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
        )}
        <SidebarLink to="/track"     icon={Search}          label="Track Batch" />
        <SidebarLink to="/scan"      icon={QrCode}          label="QR Scanner" />

        {/* Role-gated actions */}
        {(user?.role === "farmer" || user?.role === "admin") && (
          <>
            <p className="sidebar-section-label mt-4">Actions</p>
            <SidebarLink to="/add-batch" icon={PackagePlus} label="Add Batch" />
          </>
        )}

        {(user?.role === "processor" ||
          user?.role === "exporter" ||
          user?.role === "admin") && (
          <>
            {user?.role !== "processor" && user?.role !== "exporter" ? null : (
              <p className="sidebar-section-label mt-4">Actions</p>
            )}
            <SidebarLink to="/update-batch" icon={RefreshCw}   label="Update Batch" />
          </>
        )}

        {/* Verify shortcut */}
        <p className="sidebar-section-label mt-4">Tools</p>
        <SidebarLink
          to={`/verify/${lastBatchId}`}
          icon={ShieldCheck}
          label="Verify Batch"
        />

        {/* Network status */}
        <div className="mt-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl" style={{ background: "rgba(90,140,110,0.1)", border: "1px solid rgba(90,140,110,0.2)" }}>
          <Cpu size={14} style={{ color: "#7cc496" }} />
          <div>
            <p className="text-2xs font-semibold" style={{ color: "#7cc496", fontSize: "0.6875rem" }}>
              Hardhat Local
            </p>
            <p className="text-2xs" style={{ color: "#5a8c6e", fontSize: "0.625rem" }}>
              Chain ID: 31337
            </p>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-[#6fa882] shadow-[0_0_6px_#6fa882]" />
        </div>
      </nav>

      {/* â”€â”€ User card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="sidebar-user">
        <div className="flex items-center gap-3">
          <div className="sidebar-user-avatar">{getInitials(user?.name)}</div>
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-sm font-semibold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {user?.name}
            </p>
            <span
              className="mt-1 inline-block rounded-full px-1.5 py-0.5 font-semibold"
              style={{
                fontSize: "0.625rem",
                background: roleStyle.bg,
                color: roleStyle.text,
                textTransform: "capitalize",
              }}
            >
              {user?.role}
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition"
          style={{ color: "var(--text-muted)", background: "rgba(0,0,0,0.02)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color   = "#e07070";
            e.currentTarget.style.background = "rgba(200,80,80,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color   = "var(--text-muted)";
            e.currentTarget.style.background = "rgba(0,0,0,0.02)";
          }}
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
