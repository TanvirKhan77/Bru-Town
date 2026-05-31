import { useEffect, useMemo, useState } from "react";
import { getWebsiteUsers } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

export default function RegisteredUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await getWebsiteUsers();
      setUsers(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter((u) =>
      (u.displayName || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.phone || "").includes(q) ||
      (u.gender || "").includes(q)
    );
  }, [users, search]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 20);

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <h1 className="text-2xl font-bold text-primary">Registered Users</h1>
        <button
          onClick={load}
          className="flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="mb-md">
        <input
          className="max-w-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm"
          placeholder="Search name, email, phone..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <span className="text-xs text-secondary ml-sm">{total} user{total !== 1 ? "s" : ""}</span>
        {search ? (
          <button onClick={() => { setSearch(""); setPage(1); }} className="text-xs text-secondary hover:text-primary underline ml-sm">Clear</button>
        ) : null}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-xl bg-surface rounded-xl">
          <span className="material-symbols-outlined text-4xl text-secondary/40">person</span>
          <p className="text-secondary mt-sm">{users.length === 0 ? "No registered users yet." : "No users match your search."}</p>
        </div>
      ) : (
        <div className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline/20 text-secondary text-left">
                  <th className="p-2 md:p-sm font-semibold">Name</th>
                  <th className="p-2 md:p-sm font-semibold">Email</th>
                  <th className="p-2 md:p-sm font-semibold">Phone</th>
                  <th className="p-2 md:p-sm font-semibold">Gender</th>
                  <th className="p-2 md:p-sm font-semibold">Registered</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((u) => (
                  <tr key={u.id} className="border-b border-outline/10 hover:bg-surface-variant/30 transition-colors">
                    <td className="p-2 md:p-sm font-medium text-on-surface">{u.displayName || "—"}</td>
                    <td className="p-2 md:p-sm text-on-surface-variant">{u.email || "—"}</td>
                    <td className="p-2 md:p-sm text-on-surface-variant">{u.phone || "—"}</td>
                    <td className="p-2 md:p-sm">
                      <span className="capitalize text-on-surface-variant">{u.gender || "—"}</span>
                    </td>
                    <td className="p-2 md:p-sm text-on-surface-variant text-xs">
                      {u.createdAt?.toDate?.()?.toLocaleDateString() || "—"}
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
