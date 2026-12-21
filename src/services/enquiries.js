import { supabase, isSupabaseConfigured } from "../lib/supabase/client";

/**
 * Submit a customer enquiry.
 * - Supabase configured  -> inserts into public.enquiries (RLS allows anon insert)
 * - Otherwise            -> stores in localStorage as dev fallback
 * Returns { ok: true } or throws.
 */
export async function submitEnquiry(data) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from("enquiries").insert({
      customer_name: data.name,
      mobile_number: data.mobile,
      email: data.email || null,
      service_type: data.service,
      preferred_location: data.location,
      budget: data.budget || null,
      message: data.message,
    });
    if (error) throw error;
    return { ok: true, source: "supabase" };
  }

  const existing = JSON.parse(localStorage.getItem("te-dev-enquiries") || "[]");
  existing.push({ ...data, created_at: new Date().toISOString(), dev: true });
  localStorage.setItem("te-dev-enquiries", JSON.stringify(existing));
  return { ok: true, source: "dev" };
}
