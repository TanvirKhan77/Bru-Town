import { FormEvent, useEffect, useState } from "react";
import {
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  ExtraGroup,
  ExtraOption,
} from "../lib/firestore";

const menuPages = [
  { slug: "bites-bowls", label: "Bites & Bowls", title: "Bites & Bowls", variant: "list-grid" },
  { slug: "plates-pairings", label: "Plates & Pairings", title: "Plates & Pairings", variant: "mains" },
  { slug: "pastries-sandwiches-pastas", label: "Pastries & Pastas", title: "Pastries, Sandwiches & Pastas", variant: "cards" },
  { slug: "beverages", label: "Beverages", title: "Coffee & Chilled Beverages", variant: "beverages" },
];

const categoryOptions = [
  "Burgers", "Classic Mains", "Add-ons", "Value Combos",
  "Pastries", "Sandwiches", "Pastas",
  "Appetizers", "Soups", "Salads",
  "Espresso Drinks", "Iced Coffee", "Shakes", "Frappe", "Mocktails", "Hot Drinks",
];

const variantOptions = ["list-grid", "cards", "beverages", "mains"];

function emptyExtraGroup(): ExtraGroup {
  return { title: "", options: [{ id: "", name: "", price: 0 }] };
}

export default function MenuItemsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [filter, setFilter] = useState("");

  // Form fields
  const [itemId, setItemId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [priceText, setPriceText] = useState("");
  const [image, setImage] = useState("");
  const [tag, setTag] = useState("");
  const [category, setCategory] = useState("");
  const [categoryIcon, setCategoryIcon] = useState("");
  const [pageSlug, setPageSlug] = useState("");
  const [pageLabel, setPageLabel] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [pageSubtitle, setPageSubtitle] = useState("");
  const [pageVariant, setPageVariant] = useState("list-grid");
  const [sortOrder, setSortOrder] = useState("0");
  const [extras, setExtras] = useState<ExtraGroup[]>([]);

  // ── Load ──
  async function load() {
    setLoading(true);
    try {
      const data = await getMenuItems();
      setItems(data as any[]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function resetForm() {
    setItemId(""); setName(""); setDescription(""); setPrice(""); setPriceText("");
    setImage(""); setTag(""); setCategory(""); setCategoryIcon("");
    setPageSlug(""); setPageLabel(""); setPageTitle(""); setPageSubtitle("");
    setPageVariant("list-grid"); setSortOrder("0"); setExtras([]);
    setEditing(null);
  }

  function openEdit(item: any) {
    setEditing(item);
    setItemId(item.itemId || "");
    setName(item.name || "");
    setDescription(item.description || "");
    setPrice(String(item.price || ""));
    setPriceText(item.priceText || "");
    setImage(item.image || "");
    setTag(item.tag || "");
    setCategory(item.category || "");
    setCategoryIcon(item.categoryIcon || "");
    setPageSlug(item.pageSlug || "");
    setPageLabel(item.pageLabel || "");
    setPageTitle(item.pageTitle || "");
    setPageSubtitle(item.pageSubtitle || "");
    setPageVariant(item.pageVariant || "list-grid");
    setSortOrder(String(item.sortOrder || "0"));
    setExtras(item.extras || []);
    setShowForm(true);
  }

  function handlePageChange(slug: string) {
    const p = menuPages.find((mp) => mp.slug === slug);
    if (p) {
      setPageSlug(p.slug);
      setPageLabel(p.label);
      setPageTitle(p.title);
      setPageVariant(p.variant);
    }
  }

  // ── Submit ──
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const data = {
        itemId: itemId || name.toLowerCase().replace(/\s+/g, "-"),
        name,
        description,
        price: Number(price),
        priceText: priceText || `${price}+`,
        image,
        tag,
        category,
        categoryIcon,
        pageSlug,
        pageLabel,
        pageTitle,
        pageSubtitle,
        pageVariant,
        sortOrder: Number(sortOrder),
        extras: extras.filter((g) => g.title.trim()),
      };
      if (editing) {
        await updateMenuItem(editing.id, data);
      } else {
        await addMenuItem(data);
      }
      resetForm();
      setShowForm(false);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this menu item?")) return;
    await deleteMenuItem(id);
    load();
  }

  // ── Seed ──
  async function handleSeed() {
    if (!confirm("This will push all hardcoded menu items to Firestore. Continue?")) return;
    setSeeding(true);
    setSeedMsg("");
    try {
      const existing = await getMenuItems();
      if (existing.length > 0 && !confirm(`${existing.length} items already exist. Duplicates may appear. Continue?`)) {
        setSeeding(false);
        return;
      }
      const { stitchMenuPages } = await import("../lib/seed-data");
      let order = 0;
      for (const page of stitchMenuPages) {
        for (const cat of page.categories) {
          for (const item of cat.items) {
            await addMenuItem({
              itemId: item.id,
              name: item.name,
              description: item.description || "",
              price: item.price,
              priceText: item.priceText,
              image: item.image,
              tag: item.tag || "",
              category: cat.title,
              categoryIcon: cat.icon || "",
              pageSlug: page.slug,
              pageLabel: page.navLabel,
              pageTitle: page.title,
              pageSubtitle: page.subtitle || "",
              pageVariant: page.variant,
              sortOrder: order++,
              extras: item.extras || [],
            });
          }
        }
      }
      setSeedMsg(`Seeded successfully! ${order} items added.`);
      load();
    } catch (err) {
      setSeedMsg("Seed failed: " + (err instanceof Error ? err.message : String(err)));
    }
    setSeeding(false);
  }

  const filtered = items.filter((i) =>
    !filter || i.name?.toLowerCase().includes(filter.toLowerCase()) ||
    i.category?.toLowerCase().includes(filter.toLowerCase()) ||
    i.pageSlug?.includes(filter)
  );

  // ── Render ──
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-sm mb-lg">
        <h1 className="text-2xl font-bold text-primary">Menu Items</h1>
        <div className="flex items-center gap-sm">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="text-sm rounded-lg border border-outline/30 px-3 py-1.5 text-secondary hover:bg-surface-variant/50 transition-colors disabled:opacity-50"
          >
            {seeding ? "Seeding..." : "Sync from Website"}
          </button>
          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="bg-primary text-on-primary font-semibold text-sm px-md py-2 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Add Item
          </button>
        </div>
      </div>

      {seedMsg ? (
        <p className={`text-sm mb-md ${seedMsg.includes("fail") ? "text-red-600" : "text-green-600"}`}>{seedMsg}</p>
      ) : null}

      {/* Filter */}
      <div className="mb-md">
        <input
          className="w-full max-w-xs rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm"
          placeholder="Search items, category, or page..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="text-xs text-secondary ml-sm">{filtered.length} items</span>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {filtered.map((item) => (
            <div key={item.id} className="bg-surface rounded-xl shadow-[0_4px_15px_-5px_rgba(75,54,33,0.08)] overflow-hidden hover:shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] transition-shadow">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-36 object-cover" />
              ) : (
                <div className="w-full h-36 bg-surface-variant flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-secondary/30">restaurant</span>
                </div>
              )}
              <div className="p-sm">
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-on-surface truncate">{item.name}</h3>
                    <p className="text-xs text-secondary mt-0.5">{item.category} · {item.pageSlug}</p>
                  </div>
                  <span className="font-bold text-primary whitespace-nowrap ml-1">BDT {item.price}</span>
                </div>
                {item.description ? (
                  <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">{item.description}</p>
                ) : null}
                {item.tag ? (
                  <span className="inline-block mt-1 bg-tertiary text-on-tertiary px-2 py-0.5 rounded-full text-[10px] font-medium">{item.tag}</span>
                ) : null}
                {item.extras && item.extras.length > 0 ? (
                  <p className="text-[10px] text-secondary mt-1">{item.extras.length} extra group(s)</p>
                ) : null}
                <div className="flex items-center justify-end gap-1 mt-sm pt-sm border-t border-outline/10">
                  <button onClick={() => openEdit(item)} className="p-1 text-secondary hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-1 text-secondary hover:text-red-600 transition-colors">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-xl bg-surface rounded-xl">
              <span className="material-symbols-outlined text-4xl text-secondary/40">restaurant_menu</span>
              <p className="text-secondary mt-sm">{items.length === 0 ? "No menu items yet. Click Sync from Website to import." : "No items match your filter."}</p>
            </div>
          ) : null}
        </div>
      )}

      {/* Form modal */}
      {showForm ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-on-background/45 px-gutter py-xl overflow-y-auto" onClick={() => setShowForm(false)}>
          <div
            className="w-full max-w-2xl bg-surface rounded-xl shadow-[0_24px_70px_-25px_rgba(29,29,3,0.55)] p-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-md">
              <h2 className="font-bold text-lg text-primary">{editing ? "Edit Item" : "Add Menu Item"}</h2>
              <button onClick={() => { setShowForm(false); resetForm(); }} className="text-secondary hover:text-primary">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
              {/* Page assignment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Menu Page</label>
                  <select className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={pageSlug} onChange={(e) => handlePageChange(e.target.value)} required>
                    <option value="" disabled>Select Page</option>
                    {menuPages.map((p) => (
                      <option key={p.slug} value={p.slug}>{p.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Item ID</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={itemId} onChange={(e) => setItemId(e.target.value)} placeholder="Auto-generated from name" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Name *</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Category *</label>
                  <select className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="" disabled>Select</option>
                    {categoryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-secondary font-medium mb-1 block">Description</label>
                <textarea className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Price (BDT) *</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={price} onChange={(e) => setPrice(e.target.value)} required type="number" />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Price Text</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={priceText} onChange={(e) => setPriceText(e.target.value)} placeholder='e.g. "490+"' />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Sort Order</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} type="number" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Image URL</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={image} onChange={(e) => setImage(e.target.value)} placeholder="/images/..." />
                </div>
                <div>
                  <label className="text-xs text-secondary font-medium mb-1 block">Tag</label>
                  <input className="w-full rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2 text-sm" value={tag} onChange={(e) => setTag(e.target.value)} placeholder='e.g. "Popular", "Classic"' />
                </div>
              </div>

              {/* Hidden page fields */}
              <input type="hidden" value={pageLabel} onChange={() => {}} />
              <input type="hidden" value={pageTitle} onChange={() => {}} />
              <input type="hidden" value={pageSubtitle} onChange={() => {}} />
              <input type="hidden" value={pageVariant} onChange={() => {}} />
              <input type="hidden" value={categoryIcon} onChange={() => {}} />

              {/* Extras */}
              <div className="border-t border-outline/20 pt-sm mt-sm">
                <div className="flex items-center justify-between mb-sm">
                  <label className="text-xs text-secondary font-medium">Extras / Add-ons</label>
                  <button
                    type="button"
                    onClick={() => setExtras([...extras, emptyExtraGroup()])}
                    className="text-xs text-primary hover:underline flex items-center gap-0.5"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    Add Group
                  </button>
                </div>
                {extras.map((group, gi) => (
                  <div key={gi} className="mb-sm p-sm bg-surface-container-low rounded-lg border border-outline/10">
                    <div className="flex items-center gap-sm mb-1">
                      <input
                        className="flex-1 rounded border border-outline/20 bg-surface px-2 py-1 text-xs"
                        value={group.title}
                        onChange={(e) => {
                          const next = [...extras];
                          next[gi] = { ...next[gi], title: e.target.value };
                          setExtras(next);
                        }}
                        placeholder="Group title (e.g. Extra Cheese & Sauce)"
                      />
                      <button
                        type="button"
                        onClick={() => setExtras(extras.filter((_, i) => i !== gi))}
                        className="text-red-500 hover:text-red-700"
                      >
                        <span className="material-symbols-outlined text-lg">remove_circle</span>
                      </button>
                    </div>
                    {group.options.map((opt, oi) => (
                      <div key={oi} className="flex items-center gap-1 ml-sm mb-0.5">
                        <input
                          className="flex-1 rounded border border-outline/20 bg-surface px-2 py-1 text-xs"
                          value={opt.name}
                          onChange={(e) => {
                            const next = [...extras];
                            next[gi] = { ...next[gi], options: next[gi].options.map((o, i) => i === oi ? { ...o, name: e.target.value } : o) };
                            setExtras(next);
                          }}
                          placeholder="Option name"
                        />
                        <input
                          className="w-20 rounded border border-outline/20 bg-surface px-2 py-1 text-xs"
                          value={opt.price || ""}
                          onChange={(e) => {
                            const next = [...extras];
                            next[gi] = { ...next[gi], options: next[gi].options.map((o, i) => i === oi ? { ...o, price: Number(e.target.value) } : o) };
                            setExtras(next);
                          }}
                          placeholder="Price"
                          type="number"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...extras];
                            next[gi] = { ...next[gi], options: next[gi].options.filter((_, i) => i !== oi) };
                            setExtras(next);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...extras];
                        next[gi] = { ...next[gi], options: [...next[gi].options, { id: "", name: "", price: 0 }] };
                        setExtras(next);
                      }}
                      className="text-xs text-primary hover:underline ml-sm mt-0.5"
                    >
                      + Add Option
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-sm mt-sm pt-sm border-t border-outline/20">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 text-sm rounded-lg border border-outline/30 px-sm py-2.5 text-secondary hover:bg-surface-variant/50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors">{editing ? "Update Item" : "Add Item"}</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
