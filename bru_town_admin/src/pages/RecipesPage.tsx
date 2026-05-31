import { FormEvent, useEffect, useMemo, useState } from "react";
import { getRecipes, addRecipe, updateRecipe, deleteRecipe } from "../lib/firestore";
import { usePagination } from "../hooks/usePagination";
import Pagination from "../components/Pagination";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [prepTime, setPrepTime] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await getRecipes();
      setRecipes(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function resetForm() {
    setName(""); setCategory(""); setIngredients(""); setInstructions(""); setPrepTime("");
    setEditing(null);
  }

  function openEdit(r: any) {
    setEditing(r);
    setName(r.name || ""); setCategory(r.category || "");
    setIngredients(r.ingredients || ""); setInstructions(r.instructions || "");
    setPrepTime(r.prepTime || "");
    setShowForm(true);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const data = { name, category, ingredients, instructions, prepTime };
      if (editing) {
        await updateRecipe(editing.id, data);
      } else {
        await addRecipe(data);
      }
      resetForm(); setShowForm(false); load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this recipe?")) return;
    await deleteRecipe(id);
    load();
  }

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      if (categoryFilter && r.category !== categoryFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (r.name || "").toLowerCase().includes(q) ||
               (r.category || "").toLowerCase().includes(q) ||
               (r.ingredients || "").toLowerCase().includes(q);
      }
      return true;
    });
  }, [recipes, categoryFilter, search]);

  const { page, setPage, totalPages, paginatedData, pageSize, total } = usePagination(filtered, 10);

  const allCategories = [...new Set(recipes.map((r) => r.category).filter(Boolean))] as string[];

  return (
    <div>
      <div className="flex items-center justify-between mb-lg">
        <h1 className="text-2xl font-bold text-primary">Recipes</h1>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-primary text-on-primary font-semibold text-sm px-md py-2 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Add Recipe
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-sm mb-md">
        <input
          className="max-w-xs rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm flex-1"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <select
          className="rounded-lg border border-outline/20 bg-surface-container-low px-2 py-1.5 text-sm"
          value={categoryFilter}
          onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
        >
          <option value="">All Categories</option>
          {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <span className="text-xs text-secondary">{total} recipe{total !== 1 ? "s" : ""}</span>
        {(search || categoryFilter) && (
          <button onClick={() => { setSearch(""); setCategoryFilter(""); setPage(1); }} className="text-xs text-secondary hover:text-primary underline">Clear</button>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-xl bg-surface rounded-xl">
          <span className="material-symbols-outlined text-4xl text-secondary/40">menu_book</span>
          <p className="text-secondary mt-sm">{recipes.length === 0 ? "No recipes yet." : "No recipes match your filters."}</p>
        </div>
      ) : (
        <>
          {paginatedData.map((r) => (
            <div key={r.id} className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] overflow-hidden mb-md">
              <div
                className="flex items-center justify-between p-sm cursor-pointer hover:bg-surface-variant/30 transition-colors"
                onClick={() => { setExpanded(expanded === r.id ? null : r.id); setPage(1); }}
              >
                <div>
                  <h3 className="font-semibold text-on-surface">{r.name}</h3>
                  <p className="text-xs text-secondary">{r.category} · {r.prepTime || "—"}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={(e) => { e.stopPropagation(); openEdit(r); }} className="p-1 text-secondary hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }} className="p-1 text-secondary hover:text-red-600 transition-colors">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-200" style={{ transform: expanded === r.id ? "rotate(180deg)" : "rotate(0deg)" }}>
                    expand_more
                  </span>
                </div>
              </div>
              {expanded === r.id ? (
                <div className="px-sm pb-sm border-t border-outline/10 pt-sm space-y-2 text-sm">
                  <div>
                    <p className="text-xs text-secondary font-semibold mb-1">Ingredients</p>
                    <p className="text-on-surface-variant whitespace-pre-wrap">{r.ingredients}</p>
                  </div>
                  <div>
                    <p className="text-xs text-secondary font-semibold mb-1">Instructions</p>
                    <p className="text-on-surface-variant whitespace-pre-wrap">{r.instructions}</p>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          <Pagination page={page} totalPages={totalPages} total={total} pageSize={pageSize} onPageChange={setPage} />
        </>
      )}

      {showForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 px-gutter" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md bg-surface rounded-xl shadow-[0_24px_70px_-25px_rgba(29,29,3,0.55)] p-md max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-bold text-lg text-primary mb-md">{editing ? "Edit Recipe" : "Add Recipe"}</h2>
            <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={name} onChange={(e) => setName(e.target.value)} placeholder="Recipe Name" required />
              <select className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={category} onChange={(e) => setCategory(e.target.value)} required>
                <option value="" disabled>Select Category</option>
                <option value="Burgers">Burgers</option>
                <option value="Mains">Mains</option>
                <option value="Pastries">Pastries</option>
                <option value="Pastas">Pastas</option>
                <option value="Sandwiches">Sandwiches</option>
                <option value="Beverages">Beverages</option>
                <option value="Appetizers">Appetizers</option>
                <option value="Soups">Soups</option>
                <option value="Salads">Salads</option>
              </select>
              <input className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} placeholder="Prep Time (e.g. 20 mins)" />
              <textarea className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="Ingredients (one per line)" rows={4} required />
              <textarea className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm" value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Cooking Instructions" rows={4} required />
              <div className="flex gap-sm mt-sm">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 text-sm rounded-lg border border-outline/30 px-sm py-2.5 text-secondary hover:bg-surface-variant/50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors">{editing ? "Update" : "Add Recipe"}</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
