import { supabase, isSupabaseConfigured } from "../lib/supabase/client";

// Admin CRUD services. All require an authenticated admin (RLS enforces it).
// Every function throws when Supabase is not configured.

function requireClient() {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env");
  return supabase;
}

// ---------------- Properties ----------------

export async function adminListProperties() {
  const { data, error } = await requireClient()
    .from("properties")
    .select("*, location:locations(slug,name), translations:property_translations(*), images:property_images(*)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function adminGetProperty(id) {
  const { data, error } = await requireClient()
    .from("properties")
    .select("*, translations:property_translations(*), images:property_images(*)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function adminCreateProperty(payload) {
  const sb = requireClient();
  const { data: property, error } = await sb.from("properties").insert({
    slug: payload.slug,
    property_type: payload.propertyType,
    listing_type: payload.listingType,
    price: payload.price ?? null,
    area: payload.area ?? null,
    area_unit: payload.areaUnit || "sqft",
    location_id: payload.locationId || null,
    address: payload.address || null,
    status: payload.status || "available",
    is_featured: !!payload.isFeatured,
    is_published: !!payload.isPublished,
    latitude: payload.latitude ?? null,
    longitude: payload.longitude ?? null,
  }).select().single();
  if (error) throw error;

  const translations = ["en", "ta"].map((lang) => ({
    property_id: property.id,
    language: lang,
    title: payload.translations?.[lang]?.title || "",
    description: payload.translations?.[lang]?.description || "",
    amenities: payload.translations?.[lang]?.amenities || [],
  })).filter((t) => t.title);
  if (translations.length) {
    const { error: tErr } = await sb.from("property_translations").insert(translations);
    if (tErr) throw tErr;
  }
  return property;
}

export async function adminUpdateProperty(id, payload) {
  const sb = requireClient();
  const { error } = await sb.from("properties").update({
    slug: payload.slug,
    property_type: payload.propertyType,
    listing_type: payload.listingType,
    price: payload.price ?? null,
    area: payload.area ?? null,
    area_unit: payload.areaUnit || "sqft",
    location_id: payload.locationId || null,
    address: payload.address || null,
    status: payload.status || "available",
    is_featured: !!payload.isFeatured,
    is_published: !!payload.isPublished,
    latitude: payload.latitude ?? null,
    longitude: payload.longitude ?? null,
  }).eq("id", id);
  if (error) throw error;

  // Upsert translations per language
  for (const lang of ["en", "ta"]) {
    const tr = payload.translations?.[lang];
    if (!tr?.title) continue;
    const { error: tErr } = await sb.from("property_translations").upsert(
      {
        property_id: id,
        language: lang,
        title: tr.title,
        description: tr.description || "",
        amenities: tr.amenities || [],
      },
      { onConflict: "property_id,language" }
    );
    if (tErr) throw tErr;
  }
}

export async function adminSetPropertyStatus(id, patch) {
  const { error } = await requireClient().from("properties").update(patch).eq("id", id);
  if (error) throw error;
}

export async function adminDeleteProperty(id) {
  const { error } = await requireClient().from("properties").delete().eq("id", id);
  if (error) throw error;
}

// ---------------- Property images ----------------

export async function adminAddPropertyImage(propertyId, imageUrl, { altText = "", isCover = false, displayOrder = 0 } = {}) {
  const { error } = await requireClient().from("property_images").insert({
    property_id: propertyId,
    image_url: imageUrl,
    alt_text: altText,
    display_order: displayOrder,
    is_cover: isCover,
  });
  if (error) throw error;
}

export async function adminDeletePropertyImage(imageId) {
  const { error } = await requireClient().from("property_images").delete().eq("id", imageId);
  if (error) throw error;
}

export async function adminReorderPropertyImages(propertyId, orderedIds) {
  const sb = requireClient();
  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await sb.from("property_images").update({ display_order: i, is_cover: i === 0 }).eq("id", orderedIds[i]);
    if (error) throw error;
  }
}

// ---------------- Enquiries ----------------

export async function adminListEnquiries({ status, search } = {}) {
  let q = requireClient().from("enquiries").select("*").order("created_at", { ascending: false });
  if (status && status !== "all") q = q.eq("enquiry_status", status);
  if (search) q = q.or(`customer_name.ilike.%${search}%,mobile_number.ilike.%${search}%`);
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
}

export async function adminUpdateEnquiry(id, { status, adminNotes } = {}) {
  const patch = {};
  if (status) patch.enquiry_status = status;
  if (adminNotes !== undefined) patch.admin_notes = adminNotes;
  const { error } = await requireClient().from("enquiries").update(patch).eq("id", id);
  if (error) throw error;
}

// ---------------- Testimonials ----------------

export async function adminListTestimonials() {
  const { data, error } = await requireClient().from("testimonials").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function adminUpsertTestimonial(payload) {
  const sb = requireClient();
  if (payload.id) {
    const { error } = await sb.from("testimonials").update({
      customer_name: payload.customerName,
      testimonial_text: payload.text,
      language: payload.language || "en",
      rating: payload.rating ?? null,
      is_approved: !!payload.isApproved,
    }).eq("id", payload.id);
    if (error) throw error;
  } else {
    const { error } = await sb.from("testimonials").insert({
      customer_name: payload.customerName,
      testimonial_text: payload.text,
      language: payload.language || "en",
      rating: payload.rating ?? null,
      is_approved: !!payload.isApproved,
    });
    if (error) throw error;
  }
}

export async function adminDeleteTestimonial(id) {
  const { error } = await requireClient().from("testimonials").delete().eq("id", id);
  if (error) throw error;
}

// ---------------- Locations ----------------

export async function adminListLocations() {
  const { data, error } = await requireClient()
    .from("locations")
    .select("*, translations:location_translations(*)")
    .order("name");
  if (error) throw error;
  return data || [];
}

export async function adminUpsertLocation(payload) {
  const sb = requireClient();
  let locationId = payload.id;
  if (locationId) {
    const { error } = await sb.from("locations").update({ name: payload.name, slug: payload.slug, is_active: payload.isActive !== false }).eq("id", locationId);
    if (error) throw error;
  } else {
    const { data, error } = await sb.from("locations").insert({ name: payload.name, slug: payload.slug, is_active: payload.isActive !== false }).select().single();
    if (error) throw error;
    locationId = data.id;
  }
  for (const lang of ["en", "ta"]) {
    const tr = payload.translations?.[lang];
    if (!tr?.name) continue;
    const { error } = await sb.from("location_translations").upsert(
      { location_id: locationId, language: lang, name: tr.name, description: tr.description || "" },
      { onConflict: "location_id,language" }
    );
    if (error) throw error;
  }
  return locationId;
}

// ---------------- Site settings ----------------

export async function adminGetSettings() {
  const { data, error } = await requireClient().from("site_settings").select("key, value");
  if (error) throw error;
  return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
}

export async function adminUpdateSetting(key, value) {
  const { error } = await requireClient()
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw error;
}

// ---------------- Dashboard stats ----------------

export async function adminDashboardStats() {
  const sb = requireClient();
  const [props, enquiries, enquiryCount] = await Promise.all([
    sb.from("properties").select("id,status,is_published"),
    sb.from("enquiries").select("id,enquiry_status,created_at").order("created_at", { ascending: false }).limit(10),
    sb.from("enquiries").select("id", { count: "exact", head: true }),
  ]);
  if (props.error) throw props.error;
  if (enquiries.error) throw enquiries.error;
  if (enquiryCount.error) throw enquiryCount.error;
  const all = props.data || [];
  return {
    totalProperties: all.length,
    available: all.filter((p) => p.status === "available").length,
    sold: all.filter((p) => p.status === "sold").length,
    rented: all.filter((p) => p.status === "rented").length,
    totalEnquiries: enquiryCount.count ?? 0,
    recentEnquiries: enquiries.data || [],
  };
}
