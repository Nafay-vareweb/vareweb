import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/admin/users - List all users from profiles table
export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Role check
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (profile?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Only admin can manage users' }, { status: 403 })
    }

    const { data: users, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    // Map to camelCase for frontend compatibility
    const mappedUsers = users.map(u => ({
      ...u,
      name: u.full_name,
      isActive: u.is_active,
      createdAt: u.created_at,
      updatedAt: u.updated_at,
      passwordChangeRequest: false, // Not relevant for Supabase auth
    }))

    return NextResponse.json({ data: mappedUsers })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

// Note: Creating users requires Supabase Admin SDK or signup.
// For now, we recommend creating users via the Supabase Dashboard.
// We can implement a POST route if the USER provides a SERVICE_ROLE_KEY.
export async function POST(request: NextRequest) {
  return NextResponse.json({ error: 'User creation is handled via Supabase Dashboard for security. Please create users there.' }, { status: 501 })
}
