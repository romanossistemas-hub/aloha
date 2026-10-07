'use client';

import { createClient } from '@supabase/supabase-js';

// Chave anonima: e publica por desenho. Quem protege os dados sao as regras
// de acesso (RLS) da migracao em supabase/migrations.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anonKey);

export const supabase = supabaseConfigured
  ? createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;
