import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { adminListEnquiries, adminUpdateEnquiry } from "../../services/admin";
import { AdminCard, Badge, Spinner, EmptyState, inputCls, enquiryTone } from "../components/ui";

const STATUSES = ["all", "new", "contacted", "completed", "closed"];

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState(null);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [notes, setNotes] = useState({});

  const load = () =>
    adminListEnquiries({ status, search })
      .then(setEnquiries)
      .catch((e) => setError(e.message));

  useEffect(() => {
    const t = setTimeout(load, search ? 300 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, search]);

  const update = async (id, patch) => {
    try {
      await adminUpdateEnquiry(id, patch);
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  if (error) return <EmptyState title="Could not load enquiries" hint={error} />;
  if (!enquiries) return <Spinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-charcoal-900">Enquiries</h1>
        <p className="mt-1 text-sm text-charcoal-500">{enquiries.length} enquiries</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-56">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            className={`${inputCls} pl-10`}
            placeholder="Search name or mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                status === s ? "bg-maroon-800 text-white" : "bg-white text-charcoal-600 border border-warmgrey-300 hover:border-gold-500"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {enquiries.length === 0 ? (
        <EmptyState title="No enquiries" hint="Customer enquiries will appear here." />
      ) : (
        <div className="space-y-3">
          {enquiries.map((e) => (
            <AdminCard key={e.id} className="p-5">
              <button className="flex w-full flex-wrap items-center justify-between gap-3 text-left" onClick={() => setExpanded(expanded === e.id ? null : e.id)}>
                <div>
                  <p className="font-semibold text-charcoal-900">{e.customer_name}</p>
                  <p className="mt-0.5 text-xs text-charcoal-500">
                    {e.mobile_number} {e.email ? `· ${e.email}` : ""} · {new Date(e.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="maroon">{e.service_type || "general"}</Badge>
                  <Badge tone={enquiryTone[e.enquiry_status] || "grey"}>{e.enquiry_status}</Badge>
                </div>
              </button>

              {expanded === e.id && (
                <div className="mt-4 border-t border-warmgrey-300/60 pt-4">
                  <div className="grid gap-4 text-sm sm:grid-cols-2">
                    <div><span className="text-charcoal-500">Location:</span> <span className="font-medium">{e.preferred_location || "—"}</span></div>
                    <div><span className="text-charcoal-500">Budget:</span> <span className="font-medium">{e.budget || "—"}</span></div>
                    <div className="sm:col-span-2"><span className="text-charcoal-500">Message:</span> <p className="mt-1 text-charcoal-700">{e.message}</p></div>
                  </div>
                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal-500">Internal notes</label>
                    <textarea
                      rows={2}
                      className={`${inputCls} resize-none`}
                      defaultValue={e.admin_notes || ""}
                      onChange={(ev) => setNotes((n) => ({ ...n, [e.id]: ev.target.value }))}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {STATUSES.filter((s) => s !== "all").map((s) => (
                      <button
                        key={s}
                        onClick={() => update(e.id, { status: s, adminNotes: notes[e.id] ?? e.admin_notes })}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
                          e.enquiry_status === s ? "bg-maroon-800 text-white" : "border border-warmgrey-300 text-charcoal-600 hover:border-gold-500"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                    <button
                      onClick={() => update(e.id, { adminNotes: notes[e.id] ?? e.admin_notes })}
                      className="rounded-full bg-gold-500 px-4 py-1.5 text-xs font-bold text-maroon-950 hover:bg-gold-400"
                    >
                      Save notes
                    </button>
                  </div>
                </div>
              )}
            </AdminCard>
          ))}
        </div>
      )}
    </div>
  );
}
