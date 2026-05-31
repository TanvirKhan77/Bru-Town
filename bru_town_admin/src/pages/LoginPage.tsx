import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(email, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-gutter py-xl">
      <div className="w-full max-w-sm bg-surface p-md md:p-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)]">
        <div className="text-center mb-lg">
          <span className="material-symbols-outlined text-primary text-5xl">store</span>
          <h1 className="font-bold text-2xl text-primary mt-xs">BruTown Admin</h1>
          <p className="text-sm text-secondary mt-xs">Sign in to your account</p>
        </div>
        <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
          <input
            className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            type="email"
            value={email}
          />
          <div className="relative">
            <input
              className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm w-full pr-10"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              type={showPassword ? "text" : "password"}
              value={password}
            />
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              type="button"
            >
              <span className="material-symbols-outlined text-xl">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            className="bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-60 mt-sm"
            disabled={loading}
            type="submit"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <Link
            to="/forgot-password"
            className="text-secondary hover:text-primary underline text-sm text-center"
          >
            Forgot Password?
          </Link>
          <Link
            to="/signup"
            className="text-secondary hover:text-primary underline text-sm text-center mt-sm"
          >
            Don't have an account? Sign Up
          </Link>
        </form>
      </div>
    </div>
  );
}
