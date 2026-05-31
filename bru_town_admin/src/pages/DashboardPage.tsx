import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders, getMenuItems, getTransactions } from "../lib/firestore";

type StatCard = {
  label: string;
  value: string;
  icon: string;
  color: string;
  to: string;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<StatCard[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const [orders, items, txns] = await Promise.all([
          getOrders(),
          getMenuItems(),
          getTransactions(),
        ]);

        const pendingOrders = orders.filter((o: any) => o.status === "pending").length;
        const totalRevenue = txns
          .filter((t: any) => t.type === "income")
          .reduce((s: number, t: any) => s + (t.amount || 0), 0);

        setStats([
          { label: "Total Orders", value: String(orders.length), icon: "receipt_long", color: "text-primary", to: "/orders" },
          { label: "Pending", value: String(pendingOrders), icon: "hourglass_empty", color: "text-tertiary", to: "/orders" },
          { label: "Menu Items", value: String(items.length), icon: "restaurant_menu", color: "text-primary", to: "/menu-items" },
          { label: "Revenue", value: `BDT ${totalRevenue.toLocaleString()}`, icon: "payments", color: "text-tertiary", to: "/finance" },
        ]);
      } catch {
        setStats([
          { label: "Total Orders", value: "—", icon: "receipt_long", color: "text-primary", to: "/orders" },
          { label: "Pending", value: "—", icon: "hourglass_empty", color: "text-tertiary", to: "/orders" },
          { label: "Menu Items", value: "—", icon: "restaurant_menu", color: "text-primary", to: "/menu-items" },
          { label: "Revenue", value: "—", icon: "payments", color: "text-tertiary", to: "/finance" },
        ]);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-lg">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] hover:shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] transition-shadow"
          >
            <div className="flex items-center justify-between mb-sm">
              <span className={`material-symbols-outlined text-3xl ${s.color}`}>{s.icon}</span>
              <span className="material-symbols-outlined text-secondary/40 text-sm">arrow_forward</span>
            </div>
            <p className="text-2xl font-bold text-on-surface">{s.value}</p>
            <p className="text-sm text-secondary mt-xs">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-xl grid grid-cols-1 lg:grid-cols-2 gap-md">
        <div className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)]">
          <h2 className="font-semibold text-primary mb-sm">Quick Actions</h2>
          <div className="flex flex-col gap-sm">
            <Link to="/orders" className="flex items-center gap-3 px-sm py-2 rounded-lg hover:bg-surface-variant/50 transition-colors text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">receipt_long</span>
              View Recent Orders
            </Link>
            <Link to="/menu-items" className="flex items-center gap-3 px-sm py-2 rounded-lg hover:bg-surface-variant/50 transition-colors text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">add_circle</span>
              Add New Menu Item
            </Link>
            <Link to="/recipes" className="flex items-center gap-3 px-sm py-2 rounded-lg hover:bg-surface-variant/50 transition-colors text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">menu_book</span>
              Manage Recipes
            </Link>
            <Link to="/users" className="flex items-center gap-3 px-sm py-2 rounded-lg hover:bg-surface-variant/50 transition-colors text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary">group_add</span>
              Manage Admin Users
            </Link>
          </div>
        </div>
        <div className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)]">
          <h2 className="font-semibold text-primary mb-sm">At a Glance</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            BruTown Cafe &amp; Nervosa admin panel. Manage orders, menu items, recipes, user roles, and track financials all in one place.
          </p>
          <div className="mt-md flex items-center gap-2 text-sm text-secondary">
            <span className="material-symbols-outlined text-sm">info</span>
            Data is synced with Firebase Firestore in real time.
          </div>
        </div>
      </div>
    </div>
  );
}
