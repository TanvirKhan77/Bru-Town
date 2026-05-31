import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

export type ExtraOption = { id: string; name: string; price: number };
export type ExtraGroup = { title: string; options: ExtraOption[] };

// ── Orders ──
export async function getOrders() {
  if (!db) return [];
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getOrder(id: string) {
  if (!db) return null;
  const d = await getDoc(doc(db, "orders", id));
  return d.exists() ? { id: d.id, ...d.data() } : null;
}

export async function updateOrderStatus(id: string, status: string) {
  if (!db) return;
  await updateDoc(doc(db, "orders", id), { status });
}

export async function updateOrderDelivery(id: string, deliveryStatus: string) {
  if (!db) return;
  await updateDoc(doc(db, "orders", id), { deliveryStatus });
}

// ── Reservations ──
export async function getReservations() {
  if (!db) return [];
  const q = query(collection(db, "reservations"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateReservationStatus(id: string, status: string) {
  if (!db) return;
  await updateDoc(doc(db, "reservations", id), { status });
}

export async function deleteReservation(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "reservations", id));
}

// ── Users / Roles ──
export async function getAdminUsers() {
  if (!db) return [];
  const q = query(collection(db, "adminUsers"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addAdminUser(data: {
  email: string;
  displayName: string;
  role: string;
  phone?: string;
}) {
  if (!db) throw new Error("Firestore not available");
  return addDoc(collection(db, "adminUsers"), {
    ...data,
    status: "active",
    createdAt: serverTimestamp(),
  });
}

export async function updateAdminUser(id: string, data: Record<string, unknown>) {
  if (!db) return;
  await updateDoc(doc(db, "adminUsers", id), data);
}

export async function deleteAdminUser(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "adminUsers", id));
}

export async function getWebsiteUsers() {
  if (!db) return [];
  const q = query(collection(db, "websiteUsers"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createPendingAdminUser(data: {
  email: string;
  displayName: string;
  phone: string;
  gender: string;
}) {
  if (!db) throw new Error("Firestore not available");
  return addDoc(collection(db, "adminUsers"), {
    ...data,
    role: "staff",
    status: "pending",
    createdAt: serverTimestamp(),
  });
}

export async function getAdminUserByEmail(email: string) {
  if (!db) return null;
  const q = query(collection(db, "adminUsers"), where("email", "==", email));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

// ── Menu Items ──
export async function getMenuItems() {
  if (!db) return [];
  const q = query(collection(db, "menuItems"), orderBy("sortOrder", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

function buildMenuItemData(data: Record<string, unknown>) {
  return {
    itemId: data.itemId || "",
    name: data.name || "",
    description: data.description || "",
    price: Number(data.price) || 0,
    priceText: data.priceText || "",
    image: data.image || "",
    tag: data.tag || "",
    extras: data.extras || [],
    category: data.category || "",
    categoryIcon: data.categoryIcon || "",
    pageSlug: data.pageSlug || "",
    pageLabel: data.pageLabel || "",
    pageTitle: data.pageTitle || "",
    pageSubtitle: data.pageSubtitle || "",
    pageVariant: data.pageVariant || "list-grid",
    sortOrder: Number(data.sortOrder) || 0,
    createdAt: serverTimestamp(),
  };
}

export async function addMenuItem(data: Record<string, unknown>) {
  if (!db) throw new Error("Firestore not available");
  return addDoc(collection(db, "menuItems"), buildMenuItemData(data));
}

export async function updateMenuItem(id: string, data: Record<string, unknown>) {
  if (!db) return;
  const { createdAt: _, ...clean } = buildMenuItemData(data);
  await updateDoc(doc(db, "menuItems", id), clean);
}

export async function deleteMenuItem(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "menuItems", id));
}

// ── Recipes ──
export async function getRecipes() {
  if (!db) return [];
  const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addRecipe(data: {
  name: string;
  ingredients: string;
  instructions: string;
  prepTime: string;
  category: string;
}) {
  if (!db) throw new Error("Firestore not available");
  return addDoc(collection(db, "recipes"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

export async function updateRecipe(id: string, data: Record<string, unknown>) {
  if (!db) return;
  await updateDoc(doc(db, "recipes", id), data);
}

export async function deleteRecipe(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "recipes", id));
}

// ── Transactions ──
export async function getTransactions() {
  if (!db) return [];
  const q = query(collection(db, "transactions"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addTransaction(data: {
  type: "income" | "expense";
  amount: number;
  description: string;
  category: string;
}) {
  if (!db) throw new Error("Firestore not available");
  return addDoc(collection(db, "transactions"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

export async function deleteTransaction(id: string) {
  if (!db) return;
  await deleteDoc(doc(db, "transactions", id));
}
