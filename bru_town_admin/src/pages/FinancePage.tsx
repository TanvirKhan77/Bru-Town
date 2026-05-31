import { FormEvent, useEffect, useMemo, useState } from "react";
import { getTransactions, addTransaction, deleteTransaction } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

const categories = ["Sales", "Supplies", "Utilities", "Salary", "Marketing", "Other"];

export default function FinancePage() {
  const [txns, setTxns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Filters
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await getTransactions();
      setTxns(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function resetForm() {
    setType("income"); setAmount(""); setDescription(""); setCategory("");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      await addTransaction({ type, amount: Number(amount), description, category });
      resetForm(); setShowForm(false); load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this transaction?")) return;
    await deleteTransaction(id);
    load();
  }

  const filtered = useMemo(() => {
    return txns.filter((t) => {
      if (typeFilter && t.type !== typeFilter) return false;
      if (categoryFilter && t.category !== categoryFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!(t.description || "").toLowerCase().includes(q)) return false;
      }
      if (dateFrom || dateTo) {
        const d = t.createdAt?.toDate?.();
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
  }, [txns, typeFilter, categoryFilter, search, dateFrom, dateTo]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 20);

  const income = filtered.filter((t) => t.type === "income").reduce((s, t) => s + (t.amount || 0), 0);
  const expense = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + (t.amount || 0), 0);
  const balance = income - expense;

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <h1 className="text-2xl font-bold text-primary">Finance</h1>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-primary text-on-primary font-semibold text-sm px-md py-2 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Transaction
        </button>
      </div>

      {/* Summary cards (filtered) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md mb-lg">
        <div className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)]">
          <p className="text-sm text-secondary">Total Income</p>
          <p className="text-2xl font-bold text-tertiary">BDT {income.toLocaleString()}</p>
        </div>
        <div className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)]">
          <p className="text-sm text-secondary">Total Expenses</p>
          <p className="text-2xl font-bold text-red-600">BDT {expense.toLocaleString()}</p>
        </div>
        <div className="bg-surface p-md rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)]">
          <p className="text-sm text-secondary">Net Balance</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? "text-primary" : "text-red-600"}`}>
            BDT {balance.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] p-sm mb-md">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-sm">
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">Type</label>
            <select className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5" value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">Category</label>
            <select className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5" value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}>
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">Search</label>
            <input className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5" placeholder="Description..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">From</label>
            <input type="date" className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} />
          </div>
          <div>
            <label className="text-[10px] text-secondary font-semibold uppercase tracking-wider">To</label>
            <input type="date" className="w-full rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm mt-0.5" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }} />
          </div>
        </div>
        {(typeFilter || categoryFilter || search || dateFrom || dateTo) && (
          <button onClick={() => { setTypeFilter(""); setCategoryFilter(""); setSearch(""); setDateFrom(""); setDateTo(""); setPage(1); }} className="text-xs text-secondary hover:text-primary underline mt-sm">Clear filters</button>
        )}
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
                  <th className="p-2 md:p-sm font-semibold">Type</th>
                  <th className="p-2 md:p-sm font-semibold">Description</th>
                  <th className="p-2 md:p-sm font-semibold">Category</th>
                  <th className="p-2 md:p-sm font-semibold">Amount</th>
                  <th className="p-2 md:p-sm font-semibold">Date</th>
                  <th className="p-2 md:p-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((t) => (
                  <tr key={t.id} className="border-b border-outline/10 hover:bg-surface-variant/30 transition-colors">
                    <td className="p-2 md:p-sm">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${t.type === "income" ? "bg-tertiary-container text-on-tertiary-container" : "bg-error-container text-on-error-container"}`}>
                        <span className="material-symbols-outlined text-xs">{t.type === "income" ? "arrow_upward" : "arrow_downward"}</span>
                        {t.type}
                      </span>
                    </td>
                    <td className="p-2 md:p-sm text-on-surface">{t.description}</td>
                    <td className="p-2 md:p-sm text-on-surface-variant">{t.category || "—"}</td>
                    <td className={`p-sm font-semibold ${t.type === "income" ? "text-tertiary" : "text-red-600"}`}>
                      BDT {t.amount?.toLocaleString() || 0}
                    </td>
                    <td className="p-2 md:p-sm text-xs text-on-surface-variant">
                      {t.createdAt?.toDate?.()?.toLocaleDateString() || "—"}
                    </td>
                    <td className="p-2 md:p-sm">
                      <button onClick={() => handleDelete(t.id)} className="p-1 text-secondary hover:text-red-600 transition-colors">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-2 md:p-sm text-center text-secondary py-lg">
                      {txns.length === 0 ? "No transactions yet." : "No transactions match your filters."}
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

      {showForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 px-gutter" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md bg-surface rounded-xl shadow-[0_24px_70px_-25px_rgba(29,29,3,0.55)] p-md" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-bold text-lg text-primary mb-md">Add Transaction</h2>
            <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
              <div className="flex gap-sm">
                <button type="button" onClick={() => setType("income")} className={`flex-1 text-sm py-2.5 rounded-lg font-medium transition-colors ${type === "income" ? "bg-tertiary-container text-on-tertiary-container" : "bg-surface-container-low text-secondary"}`}>Income</button>
                <button type="button" onClick={() => setType("expense")} className={`flex-1 text-sm py-2.5 rounded-lg font-medium transition-colors ${type === "expense" ? "bg-error-container text-on-error-container" : "bg-surface-container-low text-secondary"}`}>Expense</button>
              </div>
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (BDT)" required type="number" />
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category (e.g. Sales, Supplies)" />
              <div className="flex gap-sm mt-sm">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 text-sm rounded-lg border border-outline/30 px-sm py-2.5 text-secondary hover:bg-surface-variant/50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors">Add</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
