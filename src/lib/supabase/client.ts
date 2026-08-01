import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/supabase/env";

export function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured || !url || !anonKey) {
    throw new Error("Supabase no está configurado");
  }
  return createBrowserClient(url, anonKey);
}

export function hasSupabaseEnv() {
  return getSupabaseEnv().isConfigured;
}
