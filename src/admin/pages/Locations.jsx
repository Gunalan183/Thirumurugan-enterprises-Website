import { useEffect, useState } from "react";
import { Pencil, Plus, X } from "lucide-react";
import { adminListLocations, adminUpsertLocation } from "../../services/admin";
import { AdminCard, Badge, Spinner, EmptyState, Field, PrimaryButton, GhostButton, inputCls } from "../components/ui";

const EMPTY = { name: "", slug: "", isActive: true, en: { name: "", description: "" }, ta: { name: "", description: "" } };
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-");

export default function AdminLocations() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => adminListLocations().then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setEditing({}); };
  const openEdit = (l) => {
    const en = l.translations?.find((t) => t.language === "en") || {};
    const ta = l.translations?.find((t) => t.language === "ta") || {};
    setForm({ id: l.id, name: l.name, slug: l.slug, isActive: l.is_active, en: { name: en.name || l.name, description: en.description || "" }, ta: { name: ta.name || "", description: ta.description || "" } });
    setEditing(l);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminUpsertLocation({
        id: form.id || null,
        name: form.name,
        slug: form.slug || slugify(form.name),
        isActive: form.isActive,
        translations: { en: form.en, ta: form.ta },
      });
      setEditing(null);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (error) return <EmptyState title="Could not load locations" hint={error} />;
  if (!items) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">Locations</h1>
          <p className="mt-1 text-sm text-charcoal-500">Service areas shown on the website</p>
        </div>
        <PrimaryButton onClick={openNew}><Plus size={16} /> Add Location</PrimaryButton>
      </div>

      {editing !== null && (
        <AdminCard className="border-gold-500/40">
          <form onSubmit={save} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Name (English)"><input className={inputCls} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
              <Field label="Slug"><input className={inputCls} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder={slugify(form.name)} /></Field>
              <Field label="Status">
                <select className={inputCls} value={form.isActive ? "active" : "hidden"} onChange={(e) => setForm({ ...form, isActive: e.target.value === "active" })}>
                  <option value="active">Active (published)</option><option value="hidden">Hidden</option>
                </select>
              </Field>
            </div>
            {(["en", "ta"]).map((lang) => (
              <div key={lang} className="rounded-xl border border-warmgrey-300/60 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-maroon-800">{lang === "en" ? "English" : "Tamil"}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Display Name"><input className={inputCls} dir={lang === "ta" ? "rtl" : "ltr"} value={form[lang].name} onChange={(e) => setForm({ ...form, [lang]: { ...form[lang], name: e.target.value } })} /></Field>
                  <Field label="Description"><input className={inputCls} dir={lang === "ta" ? "rtl" : "ltr"} value={form[lang].description} onChange={(e) => setForm({ ...form, [lang]: { ...form[lang], description: e.target.value } })} /></Field>
                </div>
              </div>
            ))}
            <div className="flex gap-2">
              <PrimaryButton type="submit" disabled={saving}>{saving ? "Saving..." : "Save Location"}</PrimaryButton>
              <GhostButton type="button" onClick={() => setEditing(null)}><X size={14} /> Cancel</GhostButton>
            </div>
          </form>
        </AdminCard>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((l) => {
          const en = l.translations?.find((t) => t.language === "en");
          return (
            <AdminCard key={l.id} className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display font-semibold text-charcoal-900">{l.name}</p>
                <p className="text-xs text-charcoal-500">/{l.slug}</p>
                {en?.description && <p className="mt-2 line-clamp-2 text-sm text-charcoal-500">{en.description}</p>}
                <div className="mt-2"><Badge tone={l.is_active ? "green" : "grey"}>{l.is_active ? "active" : "hidden"}</Badge></div>
              </div>
              <button onClick={() => openEdit(l)} className="rounded-lg p-2 text-charcoal-400 hover:bg-ivory-100" title="Edit"><Pencil size={16} /></button>
            </AdminCard>
          );
        })}
      </div>
    </div>
  );
}
