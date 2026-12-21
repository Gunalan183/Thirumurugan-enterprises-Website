import { supabase, isSupabaseConfigured } from "./client";

export async function signInAdmin(email, password) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOutAdmin() {
  if (!isSupabaseConfigured) return;
  await supabase.auth.signOut();
}

export async function getCurrentAdmin() {
  if (!isSupabaseConfigured) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();
  return { user, profile };
}

export async function uploadPropertyImage(file, propertyId) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured");
  const ext = file.name.split(".").pop();
  const path = `${propertyId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("property-images").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("property-images").getPublicUrl(path);
  return data.publicUrl;
}
