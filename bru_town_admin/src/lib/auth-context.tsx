import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";
import { getAdminUserByEmail } from "./firestore";

type AdminUserDoc = Record<string, unknown> & { id: string; status?: string };

type AuthContextValue = {
  user: User | null;
  adminUser: AdminUserDoc | null;
  loading: boolean;
  adminLoading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<User>;
  signIn: (email: string, password: string) => Promise<User>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUserDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [adminLoading, setAdminLoading] = useState(false);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u?.email) {
        setAdminLoading(true);
        try {
          const doc = await getAdminUserByEmail(u.email);
          setAdminUser(doc as AdminUserDoc | null);
        } catch {
          setAdminUser(null);
        }
        setAdminLoading(false);
      } else {
        setAdminUser(null);
        setAdminLoading(false);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  async function signUp(email: string, password: string, displayName?: string) {
    if (!auth) throw new Error("Firebase Auth not configured.");
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName && cred.user) {
      await updateProfile(cred.user, { displayName });
    }
    return cred.user;
  }

  async function signIn(email: string, password: string) {
    if (!auth) throw new Error("Firebase Auth not configured.");
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  }

  async function resetPassword(email: string) {
    if (!auth) throw new Error("Firebase Auth not configured.");
    await sendPasswordResetEmail(auth, email);
  }

  async function signOut() {
    if (!auth) return;
    await firebaseSignOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, adminUser, loading, adminLoading, signUp, signIn, signOut, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
