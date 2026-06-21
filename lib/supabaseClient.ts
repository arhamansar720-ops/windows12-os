"use client";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// During local dev without env vars set, this will be a harmless no-op
// client — LoginScreen falls back to a "demo mode" so the prototype still
// runs without a Supabase project connected.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
