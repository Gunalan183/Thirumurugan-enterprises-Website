import { useEffect, useState } from "react";
import { adminGetSettings, adminUpdateSetting } from "../../services/admin";
import { AdminCard, Spinner, EmptyState, Field, PrimaryButton, inputCls } from "../components/ui";

const DEFAULTS = {
  name: "",
  proprietor: "",
  phone1: "",
  phone2: "",
  email: "",
  address: "",
  workingHours: "",
  facebook: "",
  instagram: "",
  youtube: "",
};

export default function Settings() {
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    adminGetSettings()
      .then((s) => {
        const b = s.business || {};
        setForm({
          name: b.name || "",
          proprietor: b.proprietor || "",
          phone1: b.phones?.[0] || "",
          phone2: b.phones?.[1] || "",
          email: b.email || "",
          address: b.address || "",
          workingHours: b.working_hours || "",
          facebook: b.social?.facebook || "",
          instagram: b.social?.instagram || "",
          youtube: b.social?.youtube || "",
        });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await adminUpdateSetting("business", {
        name: form.name,
        proprietor: form.proprietor,
        phones: [form.phone1, form.phone2].filter(Boolean),
        email: form.email,
        address: form.address,
        working_hours: form.workingHours,
        social: { facebook: form.facebook, instagram: form.instagram, youtube: form.youtube },
      });
      setMsg("Settings saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;
  if (error) return <EmptyState title="Could not load settings" hint={error} />;

  return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">Website Settings</h1>
          <p className="mt-1 text-sm text-charcoal-500">Business information shown across the site.</p>
        </div>
        <PrimaryButton type="submit" disabled={saving}>{saving ? "Saving..." : "Save Settings"}</PrimaryButton>
      </div>
      {msg && <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{msg}</div>}

      <AdminCard>
        <h2 className="mb-4 font-display text-lg font-semibold text-charcoal-900">Business Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company Name"><input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
          <Field label="Proprietor"><input className={inputCls} value={form.proprietor} onChange={(e) => set("proprietor", e.target.value)} /></Field>
          <Field label="Phone 1"><input className={inputCls} value={form.phone1} onChange={(e) => set("phone1", e.target.value)} /></Field>
          <Field label="Phone 2"><input className={inputCls} value={form.phone2} onChange={(e) => set("phone2", e.target.value)} /></Field>
          <Field label="Email"><input type="email" className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} /></Field>
          <Field label="Working Hours"><input className={inputCls} value={form.workingHours} onChange={(e) => set("workingHours", e.target.value)} placeholder="Monday - Saturday, 9 AM - 6 PM" /></Field>
          <Field label="Address (full)">
            <textarea rows={3} className={`${inputCls} resize-none sm:col-span-2`} value={form.address} onChange={(e) => set("address", e.target.value)} />
          </Field>
        </div>
      </AdminCard>

      <AdminCard>
        <h2 className="mb-4 font-display text-lg font-semibold text-charcoal-900">Social Links</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Facebook URL"><input className={inputCls} value={form.facebook} onChange={(e) => set("facebook", e.target.value)} placeholder="https://..." /></Field>
          <Field label="Instagram URL"><input className={inputCls} value={form.instagram} onChange={(e) => set("instagram", e.target.value)} placeholder="https://..." /></Field>
          <Field label="YouTube URL"><input className={inputCls} value={form.youtube} onChange={(e) => set("youtube", e.target.value)} placeholder="https://..." /></Field>
        </div>
        <p className="mt-3 text-xs text-charcoal-500">Leave empty until official links are supplied.</p>
      </AdminCard>
    </form>
  );
}
