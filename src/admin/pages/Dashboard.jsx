import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Building2, Home, MessageSquareText, Plus } from "lucide-react";
import { adminDashboardStats } from "../../services/admin";
import { AdminCard, Badge, Spinner, EmptyState, PrimaryButton } from "../components/ui";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    adminDashboardStats()
      .then(setStats)
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <EmptyState title="Could not load dashboard" hint={error} />;
  if (!stats) return <Spinner />;

  const cards = [
    { label: "Total Properties", value: stats.totalProperties, icon: Building2, to: "/admin/properties" },
    { label: "Available", value: stats.available, icon: Home, to: "/admin/properties?status=available" },
    { label: "Sold", value: stats.sold, icon: Home, to: "/admin/properties?status=sold" },
    { label: "Rented", value: stats.rented, icon: Home, to: "/admin/properties?status=rented" },
    { label: "Total Enquiries", value: stats.totalEnquiries, icon: MessageSquareText, to: "/admin/enquiries" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">Dashboard</h1>
          <p className="mt-1 text-sm text-charcoal-500">Overview of your real estate business.</p>
        </div>
        <Link to="/admin/properties/new">
          <PrimaryButton><Plus size={16} /> Add Property</PrimaryButton>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link key={c.label} to={c.to}>
            <AdminCard className="transition hover:border-gold-500/50 hover:shadow-card-hover">
              <c.icon size={22} className="text-maroon-800" />
              <p className="mt-3 font-display text-3xl font-bold text-charcoal-900">{c.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-charcoal-500">{c.label}</p>
            </AdminCard>
          </Link>
        ))}
      </div>

      <AdminCard>
        <h2 className="font-display text-lg font-semibold text-charcoal-900">Recent Enquiries</h2>
        {stats.recentEnquiries.length === 0 ? (
          <p className="mt-4 text-sm text-charcoal-500">No enquiries yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-warmgrey-300 text-left text-xs uppercase tracking-wide text-charcoal-500">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Mobile</th>
                  <th className="pb-3 pr-4">Service</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentEnquiries.map((e) => (
                  <tr key={e.id} className="border-b border-warmgrey-300/50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-charcoal-900">{e.customer_name}</td>
                    <td className="py-3 pr-4 text-charcoal-600">{e.mobile_number}</td>
                    <td className="py-3 pr-4 text-charcoal-600">{e.service_type}</td>
                    <td className="py-3 pr-4"><Badge tone="gold">{e.enquiry_status}</Badge></td>
                    <td className="py-3 text-charcoal-500">{new Date(e.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Link to="/admin/enquiries" className="mt-4 inline-block text-sm font-semibold text-burgundy-600 hover:underline">
          View all enquiries →
        </Link>
      </AdminCard>
    </div>
  );
}
