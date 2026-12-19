import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

export function getClient(persistSession = false) {
  if (!url || !key) {
    throw new Error(
      'Faltan PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_ANON_KEY. Copia .env.example a .env y complétalos.'
    );
  }
  return createClient(url, key, {
    auth: { persistSession, autoRefreshToken: persistSession, detectSessionInUrl: false },
  });
}

export type Poem = {
  id: string;
  title: string;
  slug: string;
  body: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};
