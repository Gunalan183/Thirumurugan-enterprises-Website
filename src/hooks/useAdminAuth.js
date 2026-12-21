import { useEffect, useState, useCallback } from "react";
import { isSupabaseConfigured } from "../lib/supabase/client";
import { getCurrentAdmin, signInAdmin, signOutAdmin } from "../lib/supabase/auth";
import { supabase } from "../lib/supabase/client";

export function useAdminAuth() {
  const [state, setState] = useState({
    user: null,
    profile: null,
    loading: isSupabaseConfigured,
    configured: isSupabaseConfigured,
  });

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setState({ user: null, profile: null, loading: false, configured: false });
      return;
    }
    try {
      const result = await getCurrentAdmin();
      setState({ user: result?.user || null, profile: result?.profile || null, loading: false, configured: true });
    } catch {
      setState({ user: null, profile: null, loading: false, configured: true });
    }
  }, []);

  useEffect(() => {
    refresh();
    if (!isSupabaseConfigured || !supabase) return;
    const { data: sub } = supabase.auth.onAuthStateChange(() => refresh());
    return () => sub.subscription.unsubscribe();
  }, [refresh]);

  const login = async (email, password) => {
    await signInAdmin(email, password);
    await refresh();
  };

  const logout = async () => {
    await signOutAdmin();
    setState({ user: null, profile: null, loading: false, configured: true });
  };

  return { ...state, login, logout, refresh };
}
