import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, Trash2 } from "lucide-react";
import {
  adminCreateProperty, adminUpdateProperty, adminGetProperty,
  adminAddPropertyImage, adminDeletePropertyImage, adminListLocations,
} from "../../services/admin";
import { uploadPropertyImage } from "../../lib/supabase/auth";
import { PROPERTY_TYPES, LISTING_TYPES } from "../../constants/business";
import { AdminCard, Field, GhostButton, PrimaryButton, Spinner, inputCls } from "../components/ui";

const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

export default function PropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [propertyId, setPropertyId] = useState(id || null);
  const [images, setImages] = useState([]);
  const [locations, setLocations] = useState([]);

  const [form, setForm] = useState({
    slug: "",
    propertyType: "residential_plot",
    listingType: "sale",
    price: "",
    area: "",
    areaUnit: "sqft",
    locationId: "",
    address: "",
    status: "available",
    isFeatured: false,
    isPublished: false,
    latitude: "",
    longitude: "",
    en: { title: "", description: "", amenities: "" },
    ta: { title: "", description: "", amenities: "" },
  });

  useEffect(() => {
    adminListLocations().then(setLocations).catch(() => {});
    if (!isEdit) return;
    adminGetProperty(id)
      .then((p) => {
        const en = p.translations?.find((t) => t.language === "en") || {};
        const ta = p.translations?.find((t) => t.language === "ta") || {};
        setForm({
          slug: p.slug,
          propertyType: p.property_type,
          listingType: p.listing_type,
          price: p.price ?? "",
          area: p.area ?? "",
          areaUnit: p.area_unit,
          locationId: p.location_id || "",
          address: p.address || "",
          status: p.status,
          isFeatured: p.is_featured,
          isPublished: p.is_published,
          latitude: p.latitude ?? "",
          longitude: p.longitude ?? "",
          en: { title: en.title || "", description: en.description || "", amenities: (en.amenities || []).join(", ") },
          ta: { title: ta.title || "", description: ta.description || "", amenities: (ta.amenities || []).join(", ") },
        });
        setImages((p.images || []).slice().sort((a, b) => a.display_order - b.display_order));
        setPropertyId(p.id);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setLang = (lang, key, value) => setForm((f) => ({ ...f, [lang]: { ...f[lang], [key]: value } }));

  const autoSlug = () => {
    if (!form.slug && form.en.title) set("slug", slugify(form.en.title) + "-" + Date.now().toString(36).slice(-4));
  };

  const handleFiles = async (fileList) => {
    if (!propertyId) {
      setError("Save the property first, then upload images.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(fileList)) {
        if (!file.type.startsWith("image/")) continue;
        if (file.size > 5 * 1024 * 1024) {
          setError(`${file.name} exceeds 5MB limit.`);
          continue;
        }
        const url = await uploadPropertyImage(file, propertyId);
        await adminAddPropertyImage(propertyId, url, { displayOrder: images.length, isCover: images.length === 0 });
        setImages((prev) => [...prev, { image_url: url, id: crypto.randomUUID(), is_cover: images.length === 0 }]);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = async (img) => {
    try {
      if (img.id && !img.id.includes("tmp")) await adminDeletePropertyImage(img.id);
      setImages((prev) => prev.filter((i) => i !== img));
    } catch (e) {
      setError(e.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!form.slug) return setError("Slug is required.");
    if (!form.en.title) return setError("English title is required.");
    setSaving(true);
    try {
      const payload = {
        slug: form.slug,
        propertyType: form.propertyType,
        listingType: form.listingType,
        price: form.price === "" ? null : Number(form.price),
        area: form.area === "" ? null : Number(form.area),
        areaUnit: form.areaUnit,
        locationId: form.locationId || null,
        address: form.address || null,
        status: form.status,
        isFeatured: form.isFeatured,
        isPublished: form.isPublished,
        latitude: form.latitude === "" ? null : Number(form.latitude),
        longitude: form.longitude === "" ? null : Number(form.longitude),
        translations: {
          en: { title: form.en.title, description: form.en.description, amenities: form.en.amenities.split(",").map((s) => s.trim()).filter(Boolean) },
          ta: { title: form.ta.title, description: form.ta.description, amenities: form.ta.amenities.split(",").map((s) => s.trim()).filter(Boolean) },
        },
      };
      if (isEdit) {
        await adminUpdateProperty(propertyId, payload);
      } else {
        const created = await adminCreateProperty(payload);
        setPropertyId(created.id);
      }
      navigate("/admin/properties");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <form onSubmit={submit} className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <button type="button" onClick={() => navigate("/admin/properties")} className="mb-2 flex items-center gap-1 text-sm text-charcoal-500 hover:text-maroon-800">
            <ArrowLeft size={15} /> Back to properties
          </button>
          <h1 className="font-display text-2xl font-semibold text-charcoal-900">{isEdit ? "Edit Property" : "Add Property"}</h1>
        </div>
        <PrimaryButton type="submit" disabled={saving}>{saving ? "Saving..." : isEdit ? "Save Changes" : "Create Property"}</PrimaryButton>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      {/* Basic info */}
      <AdminCard>
        <h2 className="mb-4 font-display text-lg font-semibold text-charcoal-900">Basic Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Slug (URL)">
            <div className="flex gap-2">
              <input className={inputCls} value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="residential-plot-cheyyur" />
              <GhostButton type="button" onClick={autoSlug} className="shrink-0">Auto</GhostButton>
            </div>
          </Field>
          <Field label="Property Type">
            <select className={inputCls} value={form.propertyType} onChange={(e) => set("propertyType", e.target.value)}>
              {PROPERTY_TYPES.map((p) => <option key={p.id} value={p.id}>{p.en}</option>)}
            </select>
          </Field>
          <Field label="Listing Type">
            <select className={inputCls} value={form.listingType} onChange={(e) => set("listingType", e.target.value)}>
              {LISTING_TYPES.map((l) => <option key={l.id} value={l.id}>{l.en}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className={inputCls} value={form.status} onChange={(e) => set("status", e.target.value)}>
              {["available", "sold", "rented", "upcoming"].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </Field>
          <Field label="Price (₹, leave empty for on-request)">
            <input type="number" min="0" className={inputCls} value={form.price} onChange={(e) => set("price", e.target.value)} />
          </Field>
          <Field label="Area">
            <div className="flex gap-2">
              <input type="number" min="0" step="0.01" className={inputCls} value={form.area} onChange={(e) => set("area", e.target.value)} />
              <select className={`${inputCls} w-28`} value={form.areaUnit} onChange={(e) => set("areaUnit", e.target.value)}>
                <option value="sqft">Sq.ft</option><option value="sqm">Sq.m</option><option value="cents">Cents</option><option value="acre">Acres</option>
              </select>
            </div>
          </Field>
          <Field label="Address / Landmark">
            <input className={inputCls} value={form.address} onChange={(e) => set("address", e.target.value)} />
          </Field>
          <Field label="Location">
            <select className={inputCls} value={form.locationId} onChange={(e) => set("locationId", e.target.value)}>
              <option value="">— Select location —</option>
              {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </Field>
          <Field label="Latitude">
            <input type="number" step="any" className={inputCls} value={form.latitude} onChange={(e) => set("latitude", e.target.value)} />
          </Field>
          <Field label="Longitude">
            <input type="number" step="any" className={inputCls} value={form.longitude} onChange={(e) => set("longitude", e.target.value)} />
          </Field>
        </div>
        <div className="mt-5 flex flex-wrap gap-6">
          {[
            { key: "isFeatured", label: "Featured property" },
            { key: "isPublished", label: "Published (visible on site)" },
          ].map((t) => (
            <label key={t.key} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal-700">
              <input type="checkbox" checked={form[t.key]} onChange={(e) => set(t.key, e.target.checked)} className="h-4 w-4 accent-[#641B2B]" />
              {t.label}
            </label>
          ))}
        </div>
      </AdminCard>

      {/* Bilingual content */}
      {["en", "ta"].map((lang) => (
        <AdminCard key={lang}>
          <h2 className="mb-4 font-display text-lg font-semibold text-charcoal-900">
            {lang === "en" ? "English Content" : "Tamil Content (தமிழ்)"}
          </h2>
          <div className="space-y-4">
            <Field label="Title">
              <input className={inputCls} value={form[lang].title} onChange={(e) => setLang(lang, "title", e.target.value)} dir={lang === "ta" ? "rtl" : "ltr"} />
            </Field>
            <Field label="Description">
              <textarea rows={4} className={`${inputCls} resize-none`} value={form[lang].description} onChange={(e) => setLang(lang, "description", e.target.value)} dir={lang === "ta" ? "rtl" : "ltr"} />
            </Field>
            <Field label="Amenities (comma separated)">
              <input className={inputCls} value={form[lang].amenities} onChange={(e) => setLang(lang, "amenities", e.target.value)} placeholder="Road access, Water connection" />
            </Field>
          </div>
        </AdminCard>
      ))}

      {/* Images */}
      <AdminCard>
        <h2 className="mb-4 font-display text-lg font-semibold text-charcoal-900">Images</h2>
        {!propertyId && <p className="mb-4 text-sm text-charcoal-500">Save the property first to enable image uploads.</p>}
        <label className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-warmgrey-300 p-8 text-sm font-medium text-charcoal-500 transition hover:border-gold-500 hover:text-maroon-800 ${!propertyId || uploading ? "pointer-events-none opacity-50" : ""}`}>
          <ImagePlus size={20} />
          {uploading ? "Uploading..." : "Click to upload images (JPG/PNG, max 5MB)"}
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} disabled={!propertyId || uploading} />
        </label>
        {images.length > 0 && (
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {images.map((img, i) => (
              <div key={img.id || i} className="group relative overflow-hidden rounded-xl border border-warmgrey-300">
                <img src={img.image_url} alt="" className="aspect-[4/3] w-full object-cover" />
                {img.is_cover && <span className="absolute left-1.5 top-1.5 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-maroon-950">COVER</span>}
                <button type="button" onClick={() => removeImage(img)} className="absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition group-hover:opacity-100" title="Delete image">
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </AdminCard>
    </form>
  );
}
