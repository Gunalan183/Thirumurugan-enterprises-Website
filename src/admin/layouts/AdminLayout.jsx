import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Building2, ExternalLink, LayoutDashboard, LogOut, MapPin,
  MessageSquareText, Settings, Star, Home,
} from "lucide-react";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { BUSINESS } from "../../constants/business";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/properties", label: "Properties", icon: Home },
  { to: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
  { to: "/admin/testimonials", label: "Testimonials", icon: Star },
  { to: "/admin/locations", label: "Locations", icon: MapPin },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, profile, logout, configured } = useAdminAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-maroon-950">
          <Building2 size={20} />
        </span>
        <div className="leading-tight">
          <p className="font-display text-sm font-semibold text-white">Thirumurugan</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gold-400">Admin</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive ? "bg-gold-500 text-maroon-950" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <item.icon size={18} /> {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4">
        <p className="truncate px-2 text-xs text-white/60">{user?.email}</p>
        <button
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-ivory-100">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-maroon-950 lg:block">{sidebar}</aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-maroon-950">{sidebar}</aside>
        </div>
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-warmgrey-300/60 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
          <button
            className="rounded-lg p-2 text-charcoal-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <LayoutDashboard size={20} />
          </button>
          <p className="hidden text-sm font-medium text-charcoal-500 sm:block">
            {profile?.full_name || user?.email || BUSINESS.nameDisplay}
          </p>
          <a
            href="/en"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-maroon-800 px-4 py-1.5 text-xs font-semibold text-maroon-800 hover:bg-maroon-800 hover:text-white"
          >
            View site <ExternalLink size={13} />
          </a>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {!configured ? (
            <div className="rounded-2xl border border-gold-500/40 bg-white p-10 text-center shadow-card">
              <h2 className="font-display text-xl font-semibold text-maroon-800">Supabase not configured</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal-500">
                Add <code className="rounded bg-ivory-200 px-1">VITE_SUPABASE_URL</code> and{" "}
                <code className="rounded bg-ivory-200 px-1">VITE_SUPABASE_ANON_KEY</code> to <code className="rounded bg-ivory-200 px-1">.env</code>,
                apply the migrations, then restart the dev server.
              </p>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}
