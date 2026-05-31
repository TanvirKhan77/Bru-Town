"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Footer, MobileNav, PageHero, TopNav } from "@/components/StitchChrome";
import { useAuth } from "@/lib/auth-context";
import { createWebsiteUser } from "@/lib/firestore";

export default function AuthPage() {
  const { user, signIn, signUp, signOut, resetPassword } = useAuth();
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setGender("");
    setPassword("");
    setConfirmPassword("");
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const newUser = await signUp(email, password, name);
        await createWebsiteUser({
          uid: newUser.uid,
          displayName: name,
          email,
          phone,
          gender
        });
      } else {
        await signIn(email, password);
      }
      router.push("/order");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await resetPassword(forgotEmail);
      setSuccess("Password reset email sent. Check your inbox.");
      setTimeout(() => {
        setShowForgot(false);
        setSuccess("");
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send reset email.");
    } finally {
      setLoading(false);
    }
  }

  function toggleMode() {
    setIsSignUp(!isSignUp);
    setShowForgot(false);
    resetForm();
  }

  return (
    <div className="bru-page flex min-h-screen flex-col antialiased">
      <TopNav active="auth" />
      <PageHero
        eyebrow="Your account"
        title={user ? "Welcome back to BruTown" : "Sign in for a smoother checkout"}
        description="Save your phone, place orders, reserve tables, and keep your cafe visits connected."
        icon="person"
        image="/images/iced-coffee.jpg"
        stats={[
          { value: "1", label: "Account" },
          { value: "2", label: "Order & reserve" },
          { value: "5%", label: "Service" }
        ]}
      />
      <main className="mx-auto grid w-full max-w-container-max flex-grow gap-xl px-gutter py-xl pb-32 lg:grid-cols-[0.9fr_1.1fr] md:pb-xl">
        <aside className="hidden overflow-hidden rounded-xl border border-cafe-paper/75 bg-cafe-paper p-2 shadow-[0_28px_80px_-48px_rgba(31,23,17,0.85)] lg:block">
          <img alt="BruTown coffee board" className="h-full min-h-[520px] w-full rounded-lg object-cover object-top" src="/images/iced-coffee.jpg" />
        </aside>

        <section className="bru-panel h-fit overflow-hidden">
          {user ? (
            <div className="grid gap-md p-md text-center md:p-lg">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cafe-gold/20 text-primary">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
              </div>
              <div>
                <h1 className="font-headline-md text-headline-md text-cafe-ink">{user.displayName || "Your Account"}</h1>
                {user.email ? <p className="mt-xs font-menu-item-description text-menu-item-description text-secondary">{user.email}</p> : null}
              </div>
              <button className="bru-button-primary" onClick={() => router.push("/order")} type="button">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                Go to Order
              </button>
              <button
                className="font-menu-item-description text-menu-item-description text-secondary underline transition-colors hover:text-primary"
                onClick={() => {
                  signOut();
                  router.push("/");
                }}
                type="button"
              >
                Sign Out
              </button>
            </div>
          ) : showForgot ? (
            <div className="p-md md:p-lg">
              <p className="bru-kicker">Reset</p>
              <h1 className="mt-xs font-headline-md text-headline-md text-cafe-ink">Reset Password</h1>
              <form className="mt-md grid gap-sm" onSubmit={handleForgotPassword}>
                <input className="bru-input" onChange={(e) => setForgotEmail(e.target.value)} placeholder="Your email address" required type="email" value={forgotEmail} />
                {error ? <p className="font-menu-item-description text-menu-item-description text-red-600 text-sm">{error}</p> : null}
                {success ? <p className="font-menu-item-description text-menu-item-description text-cafe-teal text-sm">{success}</p> : null}
                <button className="bru-button-primary disabled:opacity-60" disabled={loading} type="submit">
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  {loading ? "Sending..." : "Send Reset Email"}
                </button>
                <button className="font-menu-item-description text-menu-item-description text-secondary underline" onClick={() => { setShowForgot(false); setError(""); setSuccess(""); }} type="button">
                  Back to Sign In
                </button>
              </form>
            </div>
          ) : (
            <div className="p-md md:p-lg">
              <div className="mb-md flex rounded-full border border-cafe-ink/10 bg-cafe-cream/70 p-1">
                <button
                  className={`flex-1 rounded-full px-sm py-2 font-label-caps text-label-caps uppercase transition-colors ${!isSignUp ? "bg-cafe-ink text-cafe-cream" : "text-secondary hover:bg-cafe-paper/80"}`}
                  onClick={() => { if (isSignUp) toggleMode(); }}
                  type="button"
                >
                  Sign In
                </button>
                <button
                  className={`flex-1 rounded-full px-sm py-2 font-label-caps text-label-caps uppercase transition-colors ${isSignUp ? "bg-cafe-ink text-cafe-cream" : "text-secondary hover:bg-cafe-paper/80"}`}
                  onClick={() => { if (!isSignUp) toggleMode(); }}
                  type="button"
                >
                  Create Account
                </button>
              </div>

              <p className="bru-kicker">{isSignUp ? "New guest" : "Returning guest"}</p>
              <h1 className="mt-xs font-headline-md text-headline-md text-cafe-ink">
                {isSignUp ? "Create Account" : "Sign In"}
              </h1>

              <form className="mt-md grid gap-sm" onSubmit={handleSubmit}>
                {isSignUp ? (
                  <>
                    <input className="bru-input" onChange={(e) => setName(e.target.value)} placeholder="Full Name" required type="text" value={name} />
                    <input className="bru-input" onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" required type="tel" value={phone} />
                    <select className="bru-input" onChange={(e) => setGender(e.target.value)} required value={gender}>
                      <option value="" disabled>Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </>
                ) : null}
                <input className="bru-input" onChange={(e) => setEmail(e.target.value)} placeholder="Email" required type="email" value={email} />
                <PasswordField placeholder="Password" show={showPassword} setShow={setShowPassword} value={password} setValue={setPassword} />
                {isSignUp ? (
                  <PasswordField placeholder="Confirm Password" show={showConfirm} setShow={setShowConfirm} value={confirmPassword} setValue={setConfirmPassword} />
                ) : null}
                {error ? <p className="font-menu-item-description text-menu-item-description text-red-600 text-sm">{error}</p> : null}
                <button className="bru-button-primary disabled:opacity-60" disabled={loading} type="submit">
                  <span className="material-symbols-outlined text-[18px]">{isSignUp ? "person_add" : "login"}</span>
                  {loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
                </button>
                {!isSignUp ? (
                  <button className="font-menu-item-description text-menu-item-description text-center text-sm text-secondary underline" onClick={() => { setShowForgot(true); setError(""); }} type="button">
                    Forgot Password?
                  </button>
                ) : null}
              </form>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

function PasswordField({
  placeholder,
  setShow,
  setValue,
  show,
  value
}: {
  placeholder: string;
  setShow: (value: boolean) => void;
  setValue: (value: string) => void;
  show: boolean;
  value: string;
}) {
  return (
    <div className="relative">
      <input className="bru-input w-full pr-10" onChange={(e) => setValue(e.target.value)} placeholder={placeholder} required type={show ? "text" : "password"} value={value} />
      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary transition-colors hover:text-primary" onClick={() => setShow(!show)} type="button" aria-label={show ? "Hide password" : "Show password"}>
        <span className="material-symbols-outlined text-xl">{show ? "visibility_off" : "visibility"}</span>
      </button>
    </div>
  );
}
