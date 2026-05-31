import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus, updateOrderDelivery } from "../lib/firestore";

export default function DeliveryPage() {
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

  async function handleDeliveryStatus(id: string, ds: string) {
    await updateOrderDelivery(id, ds);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, deliveryStatus: ds } : o)));
  }

  async function handleOrderStatus(id: string, status: string) {
    await updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  const deliveryOrders = orders.filter(
    (o) => o.status === "ready" || o.status === "delivered" || o.deliveryStatus
  );

  const pending = deliveryOrders.filter((o) => !o.deliveryStatus || o.deliveryStatus === "pending");
  const assigned = deliveryOrders.filter((o) => o.deliveryStatus === "assigned");
  const inTransit = deliveryOrders.filter((o) => o.deliveryStatus === "in_transit");
  const done = deliveryOrders.filter((o) => o.deliveryStatus === "delivered");

  function DeliveryRow({ o, actions }: { o: any; actions: React.ReactNode }) {
    return (
      <tr className="border-b border-outline-variant/20 last:border-0 hover:bg-surface-variant/20 transition-colors">
        <td className="py-2 px-1">
          <span className="text-xs font-mono font-semibold text-on-surface-variant">
            #{o.id?.slice(-6).toUpperCase()}
          </span>
        </td>
        <td className="py-2 px-1">
          <p className="text-sm font-medium text-on-surface">{o.customerName}</p>
          {o.phone ? <p className="text-[11px] text-on-surface-variant">{o.phone}</p> : null}
        </td>
        <td className="py-2 px-1">
          {o.address ? (
            <p className="text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">location_on</span>
              <span className="truncate max-w-[100px]" title={o.address}>{o.address}</span>
            </p>
          ) : <span className="text-[11px] text-on-surface-variant/30">—</span>}
        </td>
        <td className="py-2 px-1">
          <span className="text-xs text-on-surface-variant">
            {o.cart?.length || 0} item{(o.cart?.length || 0) !== 1 ? "s" : ""}
          </span>
        </td>
        <td className="py-2 px-1 text-right whitespace-nowrap">
          {actions}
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
          <h1 className="text-2xl font-bold text-on-surface">Delivery Management</h1>
          <p className="text-sm text-on-surface-variant mt-1">Track and manage all outgoing deliveries.</p>
        </div>
        <button onClick={load} className="flex items-center gap-1 text-sm text-secondary hover:text-primary">
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {/* Pending */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-tertiary">pending_actions</span>
              Pending
            </h3>
            <span className="text-xs font-medium bg-tertiary-container/30 text-tertiary px-2 py-1 rounded-full">
              {pending.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-1">Order</th>
                  <th className="text-left py-1 px-1">Customer</th>
                  <th className="text-left py-1 px-1">Address</th>
                  <th className="text-left py-1 px-1">Items</th>
                  <th className="text-right py-1 px-1">Action</th>
                </tr>
              </thead>
              <tbody>
                {pending.length === 0 ? (
                  <tr><td colSpan={5} className="text-xs text-secondary text-center py-lg">All clear.</td></tr>
                ) : (
                  pending.map((o) => (
                    <DeliveryRow key={o.id} o={o} actions={
                      <button
                        onClick={() => handleDeliveryStatus(o.id, "assigned")}
                        className="text-xs bg-primary text-on-primary px-3 py-1.5 rounded-full hover:bg-primary/90 transition-colors font-medium"
                      >
                        Assign
                      </button>
                    } />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assigned */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-primary-container">assignment_turned_in</span>
              Assigned
            </h3>
            <span className="text-xs font-medium bg-primary-container/30 text-primary px-2 py-1 rounded-full">
              {assigned.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-1">Order</th>
                  <th className="text-left py-1 px-1">Customer</th>
                  <th className="text-left py-1 px-1">Address</th>
                  <th className="text-left py-1 px-1">Items</th>
                  <th className="text-right py-1 px-1">Action</th>
                </tr>
              </thead>
              <tbody>
                {assigned.length === 0 ? (
                  <tr><td colSpan={5} className="text-xs text-secondary text-center py-lg">No assigned deliveries.</td></tr>
                ) : (
                  assigned.map((o) => (
                    <DeliveryRow key={o.id} o={o} actions={
                      <button
                        onClick={() => handleDeliveryStatus(o.id, "in_transit")}
                        className="text-xs bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors font-medium"
                      >
                        Dispatch
                      </button>
                    } />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* In Transit */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-secondary">local_shipping</span>
              In Transit
            </h3>
            <span className="text-xs font-medium bg-secondary-container/30 text-secondary px-2 py-1 rounded-full">
              {inTransit.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-1">Order</th>
                  <th className="text-left py-1 px-1">Customer</th>
                  <th className="text-left py-1 px-1">Address</th>
                  <th className="text-left py-1 px-1">Items</th>
                  <th className="text-right py-1 px-1">Action</th>
                </tr>
              </thead>
              <tbody>
                {inTransit.length === 0 ? (
                  <tr><td colSpan={5} className="text-xs text-secondary text-center py-lg">Nothing in transit.</td></tr>
                ) : (
                  inTransit.map((o) => (
                    <DeliveryRow key={o.id} o={o} actions={
                      <button
                        onClick={() => {
                          handleDeliveryStatus(o.id, "delivered");
                          handleOrderStatus(o.id, "delivered");
                        }}
                        className="text-xs bg-tertiary text-on-tertiary px-3 py-1.5 rounded-full hover:bg-tertiary/90 transition-colors font-medium"
                      >
                        Delivered
                      </button>
                    } />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] p-md opacity-70 hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-surface-variant">done_all</span>
              Completed
            </h3>
            <span className="text-xs font-medium bg-surface-variant/50 text-on-surface-variant px-2 py-1 rounded-full">
              {done.length}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px]">
              <thead>
                <tr className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/20">
                  <th className="text-left py-1 px-1">Order</th>
                  <th className="text-left py-1 px-1">Customer</th>
                  <th className="text-left py-1 px-1">Address</th>
                  <th className="text-left py-1 px-1">Items</th>
                  <th className="text-right py-1 px-1">Status</th>
                </tr>
              </thead>
              <tbody>
                {done.length === 0 ? (
                  <tr><td colSpan={5} className="text-xs text-secondary text-center py-lg">No completed deliveries.</td></tr>
                ) : (
                  done.map((o) => (
                    <tr key={o.id} className="border-b border-outline-variant/20 last:border-0">
                      <td className="py-2 px-1">
                        <span className="text-xs font-mono font-semibold text-on-surface-variant">
                          #{o.id?.slice(-6).toUpperCase()}
                        </span>
                      </td>
                      <td className="py-2 px-1">
                        <p className="text-sm font-medium text-on-surface">{o.customerName}</p>
                        {o.phone ? <p className="text-[11px] text-on-surface-variant">{o.phone}</p> : null}
                      </td>
                      <td className="py-2 px-1">
                        <p className="text-[11px] text-on-surface-variant truncate max-w-[100px]" title={o.address}>{o.address}</p>
                      </td>
                      <td className="py-2 px-1">
                        <span className="text-xs text-on-surface-variant">{o.cart?.length || 0} items</span>
                      </td>
                      <td className="py-2 px-1 text-right">
                        <span className="text-[11px] text-tertiary flex items-center gap-1 justify-end">
                          <span className="material-symbols-outlined text-[12px]">check_circle</span>
                          Delivered
                        </span>
                      </td>
                    </tr>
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
