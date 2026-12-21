import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminRoute() {
  const { user, profile, loading, configured } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-100">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-maroon-800 border-t-transparent" />
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-100 px-4">
        <div className="max-w-md rounded-2xl border border-gold-500/40 bg-white p-8 text-center shadow-card">
          <h1 className="font-display text-2xl font-semibold text-maroon-800">Admin — Not Configured</h1>
          <p className="mt-3 text-sm text-charcoal-500">
            Supabase credentials are missing. Add <code className="rounded bg-ivory-200 px-1">VITE_SUPABASE_URL</code> and{" "}
            <code className="rounded bg-ivory-200 px-1">VITE_SUPABASE_ANON_KEY</code> to <code className="rounded bg-ivory-200 px-1">.env</code> and apply the migrations (see SUPABASE_SETUP.md).
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (profile && profile.role && !["admin", "editor"].includes(profile.role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-100 px-4">
        <p className="text-charcoal-600">Access denied.</p>
      </div>
    );
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}
