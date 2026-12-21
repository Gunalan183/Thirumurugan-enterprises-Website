import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Edit2, Eye, EyeOff, Plus, Star, Trash2 } from "lucide-react";
import { adminListProperties, adminSetPropertyStatus, adminDeleteProperty } from "../../services/admin";
import { PROPERTY_TYPES, LISTING_TYPES } from "../../constants/business";
import { AdminCard, Badge, Spinner, EmptyState, GhostButton, PrimaryButton, statusTone } from "../components/ui";

const STATUSES = ["available", "sold", "rented", "upcoming"];

export default function AdminProperties() {
  const [properties, setProperties] = useState(null);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const statusFilter = searchParams.get("status") || "all";

  const load = () =>
    adminListProperties()
      .then(setProperties)
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = async (p, patch) => {
    try {
      await adminSetPropertyStatus(p.id, patch);
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.slug}"? This cannot be undone.`)) return;
    try {
      await adminDeleteProperty(p.id);
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  if (error) return <EmptyState title="Could not load properties" hint={error} />;
  if (!properties) return <Spinner />;

  const filtered = statusFilter === "all" ? properties : properties.filter((p) => p.status === statusFilter);
  const titleOf = (p) => p.translations?.find((t) => t.language === "en")?.title || p.slug;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">Properties</h1>
          <p className="mt-1 text-sm text-charcoal-500">{filtered.length} of {properties.length} listings</p>
        </div>
        <Link to="/admin/properties/new"><PrimaryButton><Plus size={16} /> Add Property</PrimaryButton></Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((s) => (
          <Link
            key={s}
            to={s === "all" ? "/admin/properties" : `/admin/properties?status=${s}`}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
              statusFilter === s ? "bg-maroon-800 text-white" : "bg-white text-charcoal-600 border border-warmgrey-300 hover:border-gold-500"
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No properties" hint="Add your first property listing to get started." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => {
            const type = PROPERTY_TYPES.find((t) => t.id === p.property_type);
            const listing = LISTING_TYPES.find((l) => l.id === p.listing_type);
            return (
              <AdminCard key={p.id} className="flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-display font-semibold text-charcoal-900">{titleOf(p)}</p>
                    <p className="mt-0.5 text-xs text-charcoal-500">{p.slug}</p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => toggle(p, { is_featured: !p.is_featured })}
                      title={p.is_featured ? "Unfeature" : "Feature"}
                      className={`rounded-lg p-2 ${p.is_featured ? "bg-gold-500/20 text-gold-600" : "text-charcoal-400 hover:bg-ivory-100"}`}
                    >
                      <Star size={16} fill={p.is_featured ? "currentColor" : "none"} />
                    </button>
                    <button
                      onClick={() => toggle(p, { is_published: !p.is_published })}
                      title={p.is_published ? "Unpublish" : "Publish"}
                      className={`rounded-lg p-2 ${p.is_published ? "bg-green-100 text-green-700" : "text-charcoal-400 hover:bg-ivory-100"}`}
                    >
                      {p.is_published ? <Eye size={16} /> : <EyeOff size={16} />}
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <Badge tone={statusTone[p.status] || "grey"}>{p.status}</Badge>
                  <Badge tone="maroon">{listing?.en}</Badge>
                  {type && <Badge tone="grey">{type.en}</Badge>}
                  {!p.is_published && <Badge tone="grey">draft</Badge>}
                </div>
                <p className="mt-3 text-sm text-charcoal-600">
                  {p.price != null ? `₹${Number(p.price).toLocaleString("en-IN")}` : "Price on request"}
                  {p.listing_type === "rent" && p.price != null && <span className="text-xs">/mo</span>}
                  {p.area != null && <span className="text-charcoal-400"> · {p.area} {p.area_unit}</span>}
                </p>
                <div className="mt-4 flex gap-2 border-t border-warmgrey-300/60 pt-4">
                  <Link to={`/admin/properties/${p.id}/edit`} className="flex-1">
                    <GhostButton className="w-full"><Edit2 size={14} /> Edit</GhostButton>
                  </Link>
                  <button onClick={() => remove(p)} className="rounded-full border border-red-200 p-2.5 text-red-600 hover:bg-red-50" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </AdminCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
