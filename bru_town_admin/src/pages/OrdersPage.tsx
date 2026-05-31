import { useEffect, useMemo, useState } from "react";
import { getOrders, updateOrderStatus } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

const statusColors: Record<string, string> = {
  pending: "bg-tertiary-container text-on-tertiary-container",
  confirmed: "bg-primary-container text-on-primary-container",
  preparing: "bg-secondary-container text-on-secondary-container",
  ready: "bg-surface-container-high text-on-surface",
  delivered: "bg-surface-variant text-on-surface-variant",
  cancelled: "bg-error-container text-on-error-container",
};

const statuses = ["", "pending", "confirmed", "preparing", "ready", "delivered", "cancelled"];

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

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

  async function handleStatusChange(id: string, status: string) {
    await updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    if (selected?.id === id) setSelected({ ...selected, status });
  }

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter && o.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const name = (o.customerName || "").toLowerCase();
        const phone = (o.phone || "").toLowerCase();
        const idStr = (o.id || "").toLowerCase();
        if (!name.includes(q) && !phone.includes(q) && !idStr.includes(q)) return false;
      }
      if (dateFrom || dateTo) {
        const d = o.createdAt?.toDate?.();
        if (!d) return false;
        if (dateFrom && d < new Date(dateFrom)) return false;
        if (dateTo) {
          const end = new Date(dateTo);
          end.setHours(23, 59, 59, 999);
          if (d > end) return false;
        }
      }
      return true;
    });
  }, [orders, statusFilter, search, dateFrom, dateTo]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 15);

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <h1 className="text-2xl font-bold text-primary">Orders</h1>
        <button
          onClick={load}
          className="flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] p-sm mb-md">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-sm">
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">Status</label>
            <select
              className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            >
              <option value="">All Statuses</option>
              {statuses.filter(Boolean).map((s) => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">Search</label>
            <input
              className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5"
              placeholder="Name, phone, or order ID..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">From</label>
            <input
              type="date"
              className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5"
              value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
            />
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">To</label>
            <input
              type="date"
              className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5"
              value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
            />
          </div>
        </div>
        {(statusFilter || search || dateFrom || dateTo) && (
          <button
            onClick={() => { setStatusFilter(""); setSearch(""); setDateFrom(""); setDateTo(""); setPage(1); }}
            className="text-xs text-secondary hover:text-primary underline mt-sm"
          >
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-xl bg-surface rounded-xl">
          <span className="material-symbols-outlined text-4xl text-secondary/40">receipt_long</span>
          <p className="text-secondary mt-sm">{orders.length === 0 ? "No orders yet." : "No orders match your filters."}</p>
        </div>
      ) : (
        <div className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline/20 text-secondary text-left">
                  <th className="p-2 md:p-sm font-semibold">Customer</th>
                  <th className="p-2 md:p-sm font-semibold">Items</th>
                  <th className="p-2 md:p-sm font-semibold">Total</th>
                  <th className="p-2 md:p-sm font-semibold">Status</th>
                  <th className="p-2 md:p-sm font-semibold">Date</th>
                  <th className="p-2 md:p-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-outline/10 hover:bg-surface-variant/30 transition-colors cursor-pointer"
                    onClick={() => setSelected(order)}
                  >
                    <td className="p-2 md:p-sm">
                      <p className="font-medium text-on-surface">{order.customerName}</p>
                      <p className="text-xs text-secondary">{order.phone}</p>
                    </td>
                    <td className="p-2 md:p-sm text-on-surface-variant">
                      {order.cart?.length || 0} item(s)
                    </td>
                    <td className="p-2 md:p-sm font-semibold text-primary">
                      BDT {order.total?.toLocaleString() || 0}
                    </td>
                    <td className="p-2 md:p-sm">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${statusColors[order.status] || ""}`}>
                        {order.status || "pending"}
                      </span>
                    </td>
                    <td className="p-2 md:p-sm text-on-surface-variant text-xs">
                      {order.createdAt?.toDate?.()?.toLocaleDateString() || "—"}
                    </td>
                    <td className="p-2 md:p-sm">
                      <select
                        className="text-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1"
                        value={order.status || "pending"}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-sm pb-sm">
            <Pagination page={page} totalPages={totalPages} total={total} pageSize={pageSize} onPageChange={setPage} />
          </div>
        </div>
      )}

      {/* Detail modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 px-gutter"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg bg-surface rounded-xl shadow-[0_24px_70px_-25px_rgba(29,29,3,0.55)] p-md max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-md">
              <h2 className="font-bold text-lg text-primary">Order Details</h2>
              <button onClick={() => setSelected(null)} className="text-secondary hover:text-primary">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-sm">
              <div className="grid grid-cols-2 gap-sm text-sm">
                <div>
                  <p className="text-secondary text-xs">Customer</p>
                  <p className="font-medium">{selected.customerName}</p>
                </div>
                <div>
                  <p className="text-secondary text-xs">Phone</p>
                  <p>{selected.phone}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-secondary text-xs">Address</p>
                  <p>{selected.address}</p>
                </div>
                <div>
                  <p className="text-secondary text-xs">Payment</p>
                  <p className="capitalize">{selected.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-secondary text-xs">Status</p>
                  <select
                    className="text-sm rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1"
                    value={selected.status || "pending"}
                    onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              {selected.notes ? (
                <div>
                  <p className="text-secondary text-xs">Notes</p>
                  <p className="text-sm">{selected.notes}</p>
                </div>
              ) : null}
              <div className="border-t border-outline/20 pt-sm">
                <p className="text-secondary text-xs mb-xs">Items</p>
                <div className="space-y-1">
                  {selected.cart?.map((row: any, idx: number) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>
                        {row.item?.name} × {row.quantity}
                      </span>
                      <span className="font-medium">
                        BDT {(row.item?.price || 0) * row.quantity}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-primary mt-sm pt-sm border-t border-outline/20">
                  <span>Total</span>
                  <span>BDT {selected.total?.toLocaleString() || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
