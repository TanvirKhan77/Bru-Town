import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";
import { useState } from "react";

const navItems = [
  { to: "/", icon: "dashboard", label: "Dashboard" },
  { to: "/orders", icon: "receipt_long", label: "Orders" },
  { to: "/kitchen", icon: "cooking", label: "Kitchen" },
  { to: "/delivery", icon: "local_shipping", label: "Delivery" },
  { to: "/reservations", icon: "event", label: "Table Reservations" },
  { to: "/users", icon: "group", label: "Users & Roles" },
  { to: "/registered-users", icon: "person", label: "Registered Users" },
  { to: "/menu-items", icon: "restaurant_menu", label: "Menu Items" },
  { to: "/recipes", icon: "menu_book", label: "Recipes" },
  { to: "/finance", icon: "payments", label: "Finance" },
];

export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleSignOut() {
    await signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-on-background/45 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-surface shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-md border-b border-outline/20">
            <Link to="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">store</span>
              <div>
                <h1 className="font-bold text-lg text-primary">BruTown</h1>
                <p className="text-[11px] text-secondary font-medium tracking-wider uppercase">Admin Panel</p>
              </div>
            </Link>
          </div>
          <nav className="flex-1 p-sm space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-sm py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary-container/20 text-primary font-semibold"
                      : "text-on-surface-variant hover:bg-surface-variant/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="p-sm border-t border-outline/20 space-y-1">
            <div className="flex items-center gap-2 px-sm py-2">
              <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-sm">person</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-on-surface truncate">{user?.displayName || "Admin"}</p>
                <p className="text-[11px] text-secondary truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 px-sm py-2.5 rounded-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors w-full text-sm"
            >
              <span className="material-symbols-outlined text-xl">logout</span>
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-surface shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] md:hidden">
          <div className="flex items-center justify-between px-gutter py-sm">
            <button onClick={() => setSidebarOpen(true)} className="text-secondary p-1">
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <span className="font-bold text-primary">BruTown Admin</span>
            <div className="w-8" />
          </div>
        </header>
        <main className="flex-1 p-md md:p-lg">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
