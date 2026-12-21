import { supabase, isSupabaseConfigured } from "./client";

// Public read queries. All functions return null/[] when Supabase is not
// configured so callers can fall back to development data.

export async function fetchPublishedProperties() {
  if (!isSupabaseConfigured) return null;

  const { data: properties, error } = await supabase
    .from("properties")
    .select("*, location:locations(slug, name), translations:property_translations(*), images:property_images(*)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;

  return (properties || []).map(normalizeProperty);
}

export async function fetchPropertyBySlug(slug) {
  if (!isSupabaseConfigured) return null;

  const { data, error } = await supabase
    .from("properties")
    .select("*, location:locations(slug, name), translations:property_translations(*), images:property_images(*)")
    .eq("is_published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ? normalizeProperty(data) : null;
}

export async function fetchLocationsWithTranslations() {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from("locations")
    .select("*, translations:location_translations(*)")
    .eq("is_active", true)
    .order("name");
  if (error) throw error;
  return data || [];
}

export async function fetchApprovedTestimonials() {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchSiteSettings() {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase.from("site_settings").select("key, value");
  if (error) throw error;
  return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
}

function normalizeProperty(p) {
  const en = p.translations?.find((t) => t.language === "en") || {};
  const ta = p.translations?.find((t) => t.language === "ta") || {};
  const images = (p.images || [])
    .slice()
    .sort((a, b) => a.display_order - b.display_order)
    .map((i) => i.image_url);
  return {
    slug: p.slug,
    propertyType: p.property_type,
    listingType: p.listing_type,
    price: p.price == null ? null : Number(p.price),
    area: p.area == null ? null : Number(p.area),
    areaUnit: p.area_unit,
    locationSlug: p.location?.slug || "",
    locationName: p.location?.name || "",
    locationNameTa: p.location?.name || "",
    address: p.address || "",
    status: p.status,
    isFeatured: p.is_featured,
    images,
    amenities: en.amenities || ta.amenities || [],
    roadAccess: "",
    documentation: "",
    latitude: p.latitude,
    longitude: p.longitude,
    en: { title: en.title || "", description: en.description || "" },
    ta: { title: ta.title || en.title || "", description: ta.description || en.description || "" },
  };
}
