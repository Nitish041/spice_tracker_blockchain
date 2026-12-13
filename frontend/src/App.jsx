import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import RoleGuard from "./components/RoleGuard";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import WelcomePage from "./pages/WelcomePage";
import AddBatchPage from "./pages/AddBatchPage";
import UpdateBatchPage from "./pages/UpdateBatchPage";
import QRScannerPage from "./pages/QRScannerPage";
import TrackPage from "./pages/TrackPage";
import VerificationPage from "./pages/VerificationPage";
import ConsumerPage from "./pages/ConsumerPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={
            <RoleGuard>
              <DashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/consumer"
          element={
            <RoleGuard allowedRoles={["consumer", "admin"]}>
              <ConsumerPage />
            </RoleGuard>
          }
        />
        <Route
          path="/add-batch"
          element={
            <RoleGuard allowedRoles={["farmer", "admin"]}>
              <AddBatchPage />
            </RoleGuard>
          }
        />
        <Route
          path="/update-batch"
          element={
            <RoleGuard allowedRoles={["processor", "exporter", "admin"]}>
              <UpdateBatchPage />
            </RoleGuard>
          }
        />
        <Route
          path="/track"
          element={
            <RoleGuard>
              <TrackPage />
            </RoleGuard>
          }
        />
        <Route
          path="/scan"
          element={
            <RoleGuard>
              <QRScannerPage />
            </RoleGuard>
          }
        />
        <Route
          path="/verify/:batchId"
          element={
            <RoleGuard>
              <VerificationPage />
            </RoleGuard>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
