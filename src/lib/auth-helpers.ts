// import { cookies } from 'next/headers'
// import { createClient } from '@/utils/supabase/server'
// import { NextResponse } from 'next/server'

// export async function getAuthUser() {
//   const cookieStore = await cookies()
//  const supabase = createClient(cookieStore)
  
//   const { data: { user }, error } = await supabase.auth.getUser()
  
//   if (error || !user) return null
  
//   return {
//     userId: user.id,
//     email: user.email,
//     role: user.user_metadata?.role || 'ADMIN', // Default to ADMIN for now or handle based on metadata
//     name: user.user_metadata?.full_name || user.email?.split('@')[0],
//   }
// }

// export function unauthorized() {
//   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
// }

// export function forbidden(message = 'Forbidden') {
//   return NextResponse.json({ error: message }, { status: 403 })
// }
