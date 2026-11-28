
// Supabase Configuration
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Supabase Project URL
const SUPABASE_URL = 'https://bfiisyiurhbqkiycugqn.supabase.co';

// Supabase Publishable / Anon Key
const SUPABASE_ANON_KEY = 'sb_publishable_g0tupYqD8HC3k9lilwz24g_A8vSgnef';

// Create Supabase Client
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

export default supabase;