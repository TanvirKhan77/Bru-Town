import { useEffect, useMemo, useState } from "react";
import { getReservations, updateReservationStatus, deleteReservation } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

export default function TableReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await getReservations();
      setReservations(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleStatus(id: string, status: string) {
    await updateReservationStatus(id, status);
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this reservation?")) return;
    await deleteReservation(id);
    load();
  }

  const filtered = useMemo(() => {
    return reservations.filter((r) => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const name = (r.fullName || "").toLowerCase();
        const phone = (r.phone || "").toLowerCase();
        if (!name.includes(q) && !phone.includes(q) && !r.date?.includes(q)) return false;
      }
      return true;
    });
  }, [reservations, statusFilter, search]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 15);

  const today = new Date().toISOString().split("T")[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-lg">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Table Reservations</h1>
          <p className="text-sm text-on-surface-variant mt-1">Manage seating and upcoming bookings.</p>
        </div>
        <button onClick={load} className="flex items-center gap-1 text-sm text-secondary hover:text-primary">
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-sm mb-md">
        {[
          { key: "requested", label: "Requested", color: "text-tertiary", bg: "bg-tertiary-container/30" },
          { key: "confirmed", label: "Confirmed", color: "text-primary", bg: "bg-primary-container/30" },
          { key: "seated", label: "Seated", color: "text-on-secondary-container", bg: "bg-secondary-container/30" },
          { key: "completed", label: "Completed", color: "text-on-surface-variant", bg: "bg-surface-variant/50" },
          { key: "cancelled", label: "Cancelled", color: "text-error", bg: "bg-error-container/30" },
        ].map((s) => (
          <div key={s.key} className="bg-surface p-sm rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] text-center cursor-pointer hover:shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] transition-shadow" onClick={() => setStatusFilter(statusFilter === s.key ? "" : s.key)}>
            <p className={`text-lg font-bold ${s.color}`}>{reservations.filter((r) => r.status === s.key).length}</p>
            <p className="text-[10px] text-secondary">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-sm mb-md">
        <input
          className="max-w-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm flex-1"
          placeholder="Search name, phone, or date..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <div className="flex flex-wrap gap-1">
          {["", "requested", "confirmed", "seated", "completed", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                statusFilter === s
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-low text-secondary hover:bg-surface-variant"
              }`}
            >
              {s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}
            </button>
          ))}
        </div>
        {(statusFilter || search) && (
          <button onClick={() => { setStatusFilter(""); setSearch(""); setPage(1); }} className="text-xs text-secondary hover:text-primary underline">
            Clear
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-xl bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)]">
          <span className="material-symbols-outlined text-4xl text-secondary/40">event</span>
          <p className="text-secondary mt-sm">No reservations found.</p>
        </div>
      ) : (
        <div className="bg-surface rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline/20 text-secondary text-left">
                  <th className="p-2 md:p-sm font-semibold">Customer</th>
                  <th className="p-2 md:p-sm font-semibold">Date</th>
                  <th className="p-2 md:p-sm font-semibold">Time</th>
                  <th className="p-2 md:p-sm font-semibold">Guests</th>
                  <th className="p-2 md:p-sm font-semibold">Status</th>
                  <th className="p-2 md:p-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((r) => (
                  <tr
                    key={r.id}
                    className={`border-b border-outline/10 hover:bg-surface-variant/30 transition-colors ${
                      r.date === today ? "bg-primary-container/5" : ""
                    }`}
                  >
                    <td className="p-2 md:p-sm">
                      <p className="font-medium text-on-surface">{r.fullName}</p>
                      <p className="text-xs text-secondary">{r.phone}</p>
                    </td>
                    <td className="p-2 md:p-sm text-on-surface-variant">
                      {r.date}
                      {r.date === today ? (
                        <span className="ml-1 text-[10px] text-primary font-semibold">Today</span>
                      ) : null}
                    </td>
                    <td className="p-2 md:p-sm text-on-surface-variant">{r.time}</td>
                    <td className="p-2 md:p-sm">
                      <span className="font-semibold">{r.guests}</span>
                      <span className="text-xs text-secondary"> guests</span>
                    </td>
                    <td className="p-2 md:p-sm">
                      <select
                        className="text-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1"
                        value={r.status || "requested"}
                        onChange={(e) => handleStatus(r.id, e.target.value)}
                      >
                        <option value="requested">Requested</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="seated">Seated</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-2 md:p-sm">
                      <div className="flex items-center gap-1">
                        {r.note ? (
                          <span className="material-symbols-outlined text-lg text-secondary cursor-help" title={r.note}>info</span>
                        ) : null}
                        <button onClick={() => handleDelete(r.id)} className="p-1 text-secondary hover:text-red-600 transition-colors">
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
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
    </div>
  );
}
