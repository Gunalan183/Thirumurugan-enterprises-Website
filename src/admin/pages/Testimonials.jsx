import { useEffect, useState } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { adminListTestimonials, adminUpsertTestimonial, adminDeleteTestimonial } from "../../services/admin";
import { AdminCard, Badge, Spinner, EmptyState, Field, PrimaryButton, GhostButton, inputCls } from "../components/ui";

const EMPTY = { customerName: "", text: "", language: "en", rating: "", isApproved: false };

export default function AdminTestimonials() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null); // null | {} | {id,...}
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => adminListTestimonials().then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setEditing({}); };
  const openEdit = (t) => {
    setForm({ id: t.id, customerName: t.customer_name, text: t.testimonial_text, language: t.language, rating: t.rating ?? "", isApproved: t.is_approved });
    setEditing(t);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminUpsertTestimonial({ ...form, rating: form.rating === "" ? null : Number(form.rating) });
      setEditing(null);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleApprove = async (t) => {
    try {
      await adminUpsertTestimonial({ id: t.id, customerName: t.customer_name, text: t.testimonial_text, language: t.language, rating: t.rating, isApproved: !t.is_approved });
      await load();
    } catch (e) { alert(e.message); }
  };

  const remove = async (t) => {
    if (!window.confirm("Delete this testimonial?")) return;
    try { await adminDeleteTestimonial(t.id); await load(); } catch (e) { alert(e.message); }
  };

  if (error) return <EmptyState title="Could not load testimonials" hint={error} />;
  if (!items) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">Testimonials</h1>
          <p className="mt-1 text-sm text-charcoal-500">{items.length} testimonials — only approved ones appear on the site</p>
        </div>
        <PrimaryButton onClick={openNew}><Plus size={16} /> Add Testimonial</PrimaryButton>
      </div>

      {editing !== null && (
        <AdminCard className="border-gold-500/40">
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Customer Name"><input className={inputCls} required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} /></Field>
            <Field label="Language">
              <select className={inputCls} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                <option value="en">English</option><option value="ta">Tamil</option>
              </select>
            </Field>
            <Field label="Rating (1–5, optional)"><input type="number" min="1" max="5" className={inputCls} value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} /></Field>
            <Field label="Testimonial">
              <textarea rows={3} required className={`${inputCls} resize-none sm:col-span-2`} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
            </Field>
            <label className="flex items-center gap-2 text-sm font-medium text-charcoal-700 sm:col-span-2">
              <input type="checkbox" checked={form.isApproved} onChange={(e) => setForm({ ...form, isApproved: e.target.checked })} className="h-4 w-4 accent-[#641B2B]" />
              Approved — show on website
            </label>
            <div className="flex gap-2 sm:col-span-2">
              <PrimaryButton type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</PrimaryButton>
              <GhostButton type="button" onClick={() => setEditing(null)}><X size={14} /> Cancel</GhostButton>
            </div>
          </form>
        </AdminCard>
      )}

      {items.length === 0 ? (
        <EmptyState title="No testimonials yet" hint="Add genuine customer reviews here. Never add fake reviews." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((t) => (
            <AdminCard key={t.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-charcoal-900">{t.customer_name}</p>
                  <div className="mt-1 flex gap-1.5">
                    <Badge tone={t.is_approved ? "green" : "grey"}>{t.is_approved ? "approved" : "pending"}</Badge>
                    <Badge tone="grey">{t.language}</Badge>
                    {t.rating && <Badge tone="gold">★ {t.rating}</Badge>}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => toggleApprove(t)} title={t.is_approved ? "Unapprove" : "Approve"} className={`rounded-lg p-2 ${t.is_approved ? "bg-green-100 text-green-700" : "text-charcoal-400 hover:bg-ivory-100"}`}>
                    <Check size={16} />
                  </button>
                  <button onClick={() => openEdit(t)} className="rounded-lg p-2 text-charcoal-400 hover:bg-ivory-100" title="Edit"><Pencil size={15} /></button>
                  <button onClick={() => remove(t)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" title="Delete"><Trash2 size={15} /></button>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{t.testimonial_text}</p>
            </AdminCard>
          ))}
        </div>
      )}
    </div>
  );
}
