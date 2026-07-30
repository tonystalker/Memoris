/**
 * supabase.ts — Server-side Supabase client using the service role key.
 * NEVER import this in client components — it would expose the service role key.
 * Only used inside API routes and server actions.
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    'Missing Supabase environment variables. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local'
  )
}

export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    // Service role client — never persists sessions or uses cookies
    autoRefreshToken: false,
    persistSession: false,
  },
})
