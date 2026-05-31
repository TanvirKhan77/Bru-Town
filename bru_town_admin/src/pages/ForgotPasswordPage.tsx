import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth-context";

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await resetPassword(email);
      setSuccess("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send reset email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-gutter py-xl">
      <div className="w-full max-w-sm bg-surface p-md md:p-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)]">
        <div className="text-center mb-lg">
          <span className="material-symbols-outlined text-primary text-5xl">lock_reset</span>
          <h1 className="font-bold text-2xl text-primary mt-xs">Reset Password</h1>
          <p className="text-sm text-secondary mt-xs">Enter your email to receive a reset link</p>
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
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          {success ? <p className="text-sm text-green-600">{success}</p> : null}
          <button
            className="bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-60 mt-sm"
            disabled={loading}
            type="submit"
          >
            {loading ? "Sending..." : "Send Reset Email"}
          </button>
          <Link
            to="/login"
            className="text-secondary hover:text-primary underline text-sm text-center mt-sm"
          >
            Back to Sign In
          </Link>
        </form>
      </div>
    </div>
  );
}
