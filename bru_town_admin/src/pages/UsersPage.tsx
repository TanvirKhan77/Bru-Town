import { FormEvent, useEffect, useMemo, useState } from "react";
import { getAdminUsers, addAdminUser, updateAdminUser, deleteAdminUser } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState("");

  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("staff");

  async function load() {
    setLoading(true);
    try {
      const data = await getAdminUsers();
      setUsers(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function resetForm() {
    setEmail(""); setDisplayName(""); setPhone(""); setRole("staff"); setEditing(null);
  }

  function openEdit(u: any) {
    setEditing(u);
    setEmail(u.email || ""); setDisplayName(u.displayName || "");
    setPhone(u.phone || ""); setRole(u.role || "staff");
    setShowForm(true);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      if (editing) {
        await updateAdminUser(editing.id, { email, displayName, phone, role });
      } else {
        await addAdminUser({ email, displayName, role, phone });
      }
      resetForm(); setShowForm(false); load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this admin user?")) return;
    await deleteAdminUser(id);
    load();
  }

  const filtered = useMemo(() => {
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter((u) =>
      (u.displayName || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.phone || "").includes(q) ||
      (u.role || "").includes(q)
    );
  }, [users, search]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 15);

  const pendingCount = users.filter((u) => (u.status || "active") === "pending").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <h1 className="text-2xl font-bold text-primary">Users &amp; Roles</h1>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-primary text-on-primary font-semibold text-sm px-md py-2 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add User
        </button>
      </div>

      {pendingCount > 0 ? (
        <div className="mb-md bg-yellow-50 border border-yellow-200 rounded-xl p-sm flex items-center gap-2 text-sm text-yellow-800">
          <span className="material-symbols-outlined text-lg">info</span>
          <span>{pendingCount} user(s) pending approval. Use the approve button below to grant access.</span>
        </div>
      ) : null}

      {/* Search */}
      <div className="mb-md">
        <input
          className="max-w-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm"
          placeholder="Search name, email, role..."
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
      ) : (
        <div className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline/20 text-secondary text-left">
                  <th className="p-2 md:p-sm font-semibold">Name</th>
                  <th className="p-2 md:p-sm font-semibold">Email</th>
                  <th className="p-2 md:p-sm font-semibold">Phone</th>
                  <th className="p-2 md:p-sm font-semibold">Role</th>
                  <th className="p-2 md:p-sm font-semibold">Status</th>
                  <th className="p-2 md:p-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((u) => {
                  const status = u.status || "active";
                  return (
                    <tr key={u.id} className="border-b border-outline/10 hover:bg-surface-variant/30 transition-colors">
                      <td className="p-2 md:p-sm font-medium text-on-surface">{u.displayName || "—"}</td>
                      <td className="p-2 md:p-sm text-on-surface-variant">{u.email}</td>
                      <td className="p-2 md:p-sm text-on-surface-variant">{u.phone || "—"}</td>
                      <td className="p-2 md:p-sm">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${u.role === "admin" ? "bg-primary-container text-on-primary-container" : "bg-surface-variant text-on-surface-variant"}`}>
                          {u.role || "staff"}
                        </span>
                      </td>
                      <td className="p-2 md:p-sm">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${status === "active" ? "bg-green-100 text-green-700" : status === "pending" ? "bg-yellow-100 text-yellow-700" : status === "rejected" ? "bg-red-100 text-red-700" : "bg-surface-variant text-on-surface-variant"}`}>
                          {status}
                        </span>
                      </td>
                      <td className="p-2 md:p-sm">
                        <div className="flex items-center gap-1">
                          {status === "pending" ? (
                            <>
                              <button onClick={async () => { await updateAdminUser(u.id, { status: "active" }); load(); }} className="p-1 text-green-600 hover:text-green-800 transition-colors" title="Approve">
                                <span className="material-symbols-outlined text-lg">check_circle</span>
                              </button>
                              <button onClick={async () => { await updateAdminUser(u.id, { status: "rejected" }); load(); }} className="p-1 text-red-600 hover:text-red-800 transition-colors" title="Reject">
                                <span className="material-symbols-outlined text-lg">cancel</span>
                              </button>
                            </>
                          ) : null}
                          <button onClick={() => openEdit(u)} className="p-1 text-secondary hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button onClick={() => handleDelete(u.id)} className="p-1 text-secondary hover:text-red-600 transition-colors">
                            <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-2 md:p-sm text-center text-secondary py-lg">
                      {search ? "No users match your search." : "No admin users found."}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
          <div className="px-sm pb-sm">
            <Pagination page={page} totalPages={totalPages} total={total} pageSize={pageSize} onPageChange={setPage} />
          </div>
        </div>
      )}

      {/* Form modal */}
      {showForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 px-gutter" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-sm bg-surface rounded-xl shadow-[0_24px_70px_-25px_rgba(29,29,3,0.55)] p-md" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-bold text-lg text-primary mb-md">{editing ? "Edit User" : "Add User"}</h2>
            <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Full Name" required />
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required type="email" />
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" type="tel" />
              <select className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="kitchen">Kitchen</option>
              </select>
              <div className="flex gap-sm mt-sm">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 text-sm rounded-lg border border-outline/30 px-sm py-2.5 text-secondary hover:bg-surface-variant/50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors">{editing ? "Update" : "Add User"}</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
