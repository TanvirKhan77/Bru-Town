import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";
import { createPendingAdminUser } from "../lib/firestore";

export default function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const cred = await signUp(email, password, name);
      if (cred.user) {
        await createPendingAdminUser({
          email,
          displayName: name,
          phone,
          gender,
        });
      }
      navigate("/pending-approval");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-gutter py-xl">
      <div className="w-full max-w-sm bg-surface p-md md:p-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)]">
        <div className="text-center mb-lg">
          <span className="material-symbols-outlined text-primary text-5xl">store</span>
          <h1 className="font-bold text-2xl text-primary mt-xs">Create Account</h1>
          <p className="text-sm text-secondary mt-xs">Register for BruTown Admin</p>
        </div>
        <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
          <input
            className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm"
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            required
            type="text"
            value={name}
          />
          <input
            className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            type="email"
            value={email}
          />
          <input
            className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            required
            type="tel"
            value={phone}
          />
          <select
            className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm"
            onChange={(e) => setGender(e.target.value)}
            required
            value={gender}
          >
            <option value="" disabled>Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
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
          <div className="relative">
            <input
              className="rounded-lg border border-outline/30 bg-surface-container-low px-sm py-2.5 text-sm w-full pr-10"
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              required
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
            />
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
              onClick={() => setShowConfirm(!showConfirm)}
              type="button"
            >
              <span className="material-symbols-outlined text-xl">
                {showConfirm ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            className="bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-60 mt-sm"
            disabled={loading}
            type="submit"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
          <Link
            to="/login"
            className="text-secondary hover:text-primary underline text-sm text-center mt-sm"
          >
            Already have an account? Sign In
          </Link>
        </form>
      </div>
    </div>
  );
}
