import { createServerClient } from '@supabase/ssr'
import type { CookieMethodsServer } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE

const noopCookies: CookieMethodsServer = {
  getAll: async () => [],
  setAll: async () => undefined,
}

export const createAdminClient = () => {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY in environment')
  }

  return createServerClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
    },
    cookies: noopCookies,
  })
}
