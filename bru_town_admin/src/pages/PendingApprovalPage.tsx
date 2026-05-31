import { useAuth } from "../lib/auth-context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";

export default function PendingApprovalPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const rejected = params.get("rejected") === "true";

  useEffect(() => {
    if (!user) navigate("/login", { replace: true });
  }, [user, navigate]);

  async function handleSignOut() {
    await signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-gutter py-xl">
      <div className="w-full max-w-sm bg-surface p-md md:p-lg rounded-xl shadow-[0_10px_30px_-5px_rgba(75,54,33,0.12)] text-center">
        <span className="material-symbols-outlined text-5xl text-primary mb-sm block">
          {rejected ? "block" : "hourglass_empty"}
        </span>
        <h1 className="font-bold text-2xl text-primary mt-xs">
          {rejected ? "Account Rejected" : "Pending Approval"}
        </h1>
        <p className="text-sm text-secondary mt-sm leading-relaxed">
          {rejected
            ? "Your admin account request has been rejected. Please contact an administrator for further assistance."
            : "Your account is pending approval by an administrator. You will be able to access the admin panel once your account is approved."}
        </p>
        <button
          onClick={handleSignOut}
          className="mt-lg bg-primary text-on-primary font-semibold text-sm px-md py-2.5 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
