import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Building2, Eye, Lock } from "lucide-react";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { BUSINESS } from "../../constants/business";

export default function AdminLogin() {
  const { user, login, configured, loading } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) {
    return <Navigate to="/admin" replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email.trim(), password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err?.message || "Login failed. Check your credentials.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-maroon-950 via-maroon-900 to-maroon-800 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-maroon-950">
            <Building2 size={30} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-semibold text-white">{BUSINESS.nameDisplay}</h1>
          <p className="mt-1 text-sm text-gold-400">Admin Panel</p>
        </div>

        <form onSubmit={submit} className="rounded-3xl bg-white p-8 shadow-2xl">
          {!configured && (
            <p className="mb-5 rounded-xl border border-gold-500/40 bg-gold-500/10 p-3 text-xs text-charcoal-700">
              Supabase is not configured. Add credentials to <code>.env</code> first (see SUPABASE_SETUP.md).
            </p>
          )}
          <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded-xl border border-warmgrey-300 px-4 py-3 text-sm focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
            placeholder="admin@example.com"
            autoComplete="email"
          />
          <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-2 w-full rounded-xl border border-warmgrey-300 px-4 py-3 text-sm focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
            placeholder="••••••••"
            autoComplete="current-password"
          />
          {error && <p className="mb-3 text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={busy || !configured}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-maroon-800 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-maroon-700 disabled:opacity-50"
          >
            <Lock size={16} /> {busy ? "Signing in..." : "Sign In"}
          </button>
          <a
            href="/en"
            className="mt-5 flex items-center justify-center gap-1.5 text-xs text-charcoal-500 hover:text-burgundy-600"
          >
            <Eye size={13} /> Back to website
          </a>
        </form>
      </div>
    </div>
  );
}
