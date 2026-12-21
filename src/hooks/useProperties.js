import { useEffect, useState } from "react";
import { isSupabaseConfigured } from "../lib/supabase/client";
import { fetchPublishedProperties } from "../lib/supabase/queries";
import { getAllProperties } from "../services/properties";

/**
 * Returns the public property list.
 * - Supabase configured & reachable -> live published properties
 * - Otherwise (or on fetch error)    -> clearly-labelled dev sample data
 * `source` tells the UI which data is being shown.
 */
export function useProperties() {
  const [state, setState] = useState({
    properties: isSupabaseConfigured ? [] : getAllProperties(),
    loading: isSupabaseConfigured,
    source: isSupabaseConfigured ? "supabase" : "dev",
    error: null,
  });

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    fetchPublishedProperties()
      .then((data) => {
        if (cancelled) return;
        setState({
          properties: data && data.length ? data : getAllProperties(),
          loading: false,
          source: data && data.length ? "supabase" : "dev",
          error: null,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to fetch properties:", err);
        setState({ properties: getAllProperties(), loading: false, source: "dev", error: err });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
