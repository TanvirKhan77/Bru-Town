import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "../lib/firestore";

const statusConfig: Record<string, { label: string; dot: string; bg: string }> = {
  pending:    { label: "Pending",   dot: "bg-yellow-500",    bg: "bg-yellow-50" },
  confirmed:  { label: "Confirmed", dot: "bg-blue-500",      bg: "bg-blue-50" },
  preparing:  { label: "Preparing", dot: "bg-purple-500",    bg: "bg-purple-50" },
  ready:      { label: "Ready",     dot: "bg-green-500",     bg: "bg-green-50" },
  delivered:  { label: "Delivered", dot: "bg-surface-variant", bg: "bg-surface-variant/20" },
  cancelled:  { label: "Cancelled", dot: "bg-red-500",       bg: "bg-red-50" },
};

export default function KitchenPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleStatus(id: string, status: string) {
    await updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  const filtered = orders.filter((o) => o.status !== "delivered" && o.status !== "cancelled");
  const newOrders = filtered.filter((o) => o.status === "pending" || o.status === "confirmed");
  const preparing = filtered.filter((o) => o.status === "preparing");
  const ready = filtered.filter((o) => o.status === "ready");

  function timeSince(ts: unknown): string {
    if (!ts || typeof ts !== "object" || !("toDate" in (ts as any))) return "";
    const diff = Date.now() - (ts as any).toDate().getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs}h ${mins % 60}m`;
  }

  function OrderRow({ o, child }: { o: any; child: React.ReactNode }) {
    return (
      <tr className="border-b border-outline-variant/20 last:border-0 hover:bg-surface-variant/20 transition-colors">
        <td className="py-2 px-2">
          <span className="text-xs font-mono font-semibold text-on-surface-variant">
            #{o.id?.slice(-6).toUpperCase()}
          </span>
        </td>
        <td className="py-2 px-2">
          <p className="text-sm font-medium text-on-surface">{o.customerName}</p>
          {o.phone ? <p className="text-[11px] text-on-surface-variant">{o.phone}</p> : null}
        </td>
        <td className="py-2 px-2">
          <div className="text-xs text-on-surface leading-relaxed">
            {o.cart?.map((row: any, i: number) => (
              <div key={i} className="flex items-baseline gap-1">
                <span className="font-semibold text-primary min-w-[1.5rem]">{row.quantity}x</span>
                <span>{row.item?.name}</span>
                {row.extras?.length > 0 && (
                  <span className="text-on-surface-variant">
                    ({row.extras.map((e: any) => e.name).join(", ")})
                  </span>
                )}
              </div>
            ))}
          </div>
        </td>
        <td className="py-2 px-2">
          {o.notes ? (
            <p className="text-[11px] text-on-surface-variant italic max-w-[120px] truncate" title={o.notes}>
              {o.notes}
            </p>
          ) : <span className="text-[11px] text-on-surface-variant/30">—</span>}
        </td>
        <td className="py-2 px-2 whitespace-nowrap text-[11px] text-on-surface-variant">
          {timeSince(o.createdAt)}
        </td>
        <td className="py-2 px-2 text-right">
          {child}
        </td>
      </tr>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Active Kitchen</h1>
          <p className="text-sm text-on-surface-variant mt-1">Manage incoming orders. Prioritize delayed tickets.</p>
        </div>
        <button onClick={load} className="flex items-center gap-1 text-sm text-secondary hover:text-primary">
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {/* New & Confirmed */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              New Orders
            </h3>
            <span className="text-xs font-medium text-on-surface-variant bg-surface-container-high px-2 py-1 rounded-full">
              {newOrders.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-2">Order</th>
                  <th className="text-left py-1 px-2">Customer</th>
                  <th className="text-left py-1 px-2">Items</th>
                  <th className="text-left py-1 px-2">Notes</th>
                  <th className="text-left py-1 px-2">Time</th>
                  <th className="text-right py-1 px-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {newOrders.length === 0 ? (
                  <tr><td colSpan={6} className="text-xs text-secondary text-center py-lg">All clear.</td></tr>
                ) : (
                  newOrders.map((o) => (
                    <OrderRow key={o.id} o={o}>
                      <button
                        onClick={() => handleStatus(o.id, "preparing")}
                        className="text-xs bg-primary text-on-primary px-3 py-1.5 rounded-full hover:bg-primary/90 transition-colors font-medium"
                      >
                        Start Prep
                      </button>
                    </OrderRow>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-purple-500">cooking</span>
              In Progress
            </h3>
            <span className="text-xs font-medium text-on-surface-variant bg-surface-container-high px-2 py-1 rounded-full">
              {preparing.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-2">Order</th>
                  <th className="text-left py-1 px-2">Customer</th>
                  <th className="text-left py-1 px-2">Items</th>
                  <th className="text-left py-1 px-2">Notes</th>
                  <th className="text-left py-1 px-2">Time</th>
                  <th className="text-right py-1 px-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {preparing.length === 0 ? (
                  <tr><td colSpan={6} className="text-xs text-secondary text-center py-lg">Nothing in preparation.</td></tr>
                ) : (
                  preparing.map((o) => (
                    <OrderRow key={o.id} o={o}>
                      <div className="flex gap-1 justify-end">
                        <button
                          onClick={() => handleStatus(o.id, "ready")}
                          className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-full hover:bg-green-700 transition-colors font-medium"
                        >
                          Mark Ready
                        </button>
                        <button
                          onClick={() => handleStatus(o.id, "confirmed")}
                          className="text-xs text-secondary hover:text-primary underline px-2"
                        >
                          Back
                        </button>
                      </div>
                    </OrderRow>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ready for Service */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-tertiary flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">done_all</span>
              Ready for Service
            </h3>
            <span className="text-xs font-medium text-tertiary bg-tertiary-container/30 px-2 py-1 rounded-full">
              {ready.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-2">Order</th>
                  <th className="text-left py-1 px-2">Customer</th>
                  <th className="text-left py-1 px-2">Items</th>
                  <th className="text-left py-1 px-2">Notes</th>
                  <th className="text-left py-1 px-2">Time</th>
                  <th className="text-right py-1 px-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {ready.length === 0 ? (
                  <tr><td colSpan={6} className="text-xs text-secondary text-center py-lg">No items ready.</td></tr>
                ) : (
                  ready.map((o) => (
                    <OrderRow key={o.id} o={o}>
                      <div className="flex gap-1 justify-end">
                        <button
                          onClick={() => handleStatus(o.id, "delivered")}
                          className="text-xs bg-tertiary text-on-tertiary px-3 py-1.5 rounded-full hover:bg-tertiary/90 transition-colors font-medium"
                        >
                          Served
                        </button>
                        <button
                          onClick={() => handleStatus(o.id, "preparing")}
                          className="text-xs text-secondary hover:text-primary underline px-2"
                        >
                          Back
                        </button>
                      </div>
                    </OrderRow>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
