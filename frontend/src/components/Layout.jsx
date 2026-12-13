import { Outlet, useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppNavbar from "./AppNavbar";
import Sidebar from "./Sidebar";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1c1814",
            color: "#f0ebe4",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: "14px",
            fontSize: "0.875rem",
            fontFamily: "Inter, sans-serif",
            padding: "12px 16px",
            boxShadow: "0 20px 48px rgba(0,0,0,0.5)",
          },
          success: {
            iconTheme: { primary: "#6fa882", secondary: "#1c1814" },
          },
          error: {
            iconTheme: { primary: "#e07070", secondary: "#1c1814" },
          },
          loading: {
            iconTheme: { primary: "var(--amber)", secondary: "#1c1814" },
          },
        }}
      />

      {/* Top Navbar */}
      <AppNavbar />

      {/* Body: sidebar + main content */}
      <div className="app-shell">
        <Sidebar />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
