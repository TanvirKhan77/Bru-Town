import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth-context";
import { ReactNode } from "react";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import PendingApprovalPage from "./pages/PendingApprovalPage";
import DashboardPage from "./pages/DashboardPage";
import OrdersPage from "./pages/OrdersPage";
import KitchenPage from "./pages/KitchenPage";
import DeliveryPage from "./pages/DeliveryPage";
import TableReservationsPage from "./pages/TableReservationsPage";
import UsersPage from "./pages/UsersPage";
import RegisteredUsersPage from "./pages/RegisteredUsersPage";
import MenuItemsPage from "./pages/MenuItemsPage";
import RecipesPage from "./pages/RecipesPage";
import FinancePage from "./pages/FinancePage";
import AdminLayout from "./components/AdminLayout";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, adminUser, loading, adminLoading } = useAuth();
  if (loading || adminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  const status = adminUser?.status || "active";
  if (status === "pending") return <Navigate to="/pending-approval" replace />;
  if (status === "rejected") return <Navigate to="/pending-approval?rejected=true" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/pending-approval" element={<PendingApprovalPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="kitchen" element={<KitchenPage />} />
          <Route path="delivery" element={<DeliveryPage />} />
          <Route path="reservations" element={<TableReservationsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="registered-users" element={<RegisteredUsersPage />} />
          <Route path="menu-items" element={<MenuItemsPage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="finance" element={<FinancePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
