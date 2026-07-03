import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/utils/supabase/admin'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

function isValidEmail(email: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
}

// GET /api/admin/users - List all admin users from Supabase profiles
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

    const mappedUsers = users.map((u: any) => ({
      id: u.id,
      username: u.email || u.id,
      name: u.full_name || u.email || 'Unknown',
      email: u.email || null,
      role: u.role || 'CV_CHECKER',
      isActive: u.is_active ?? true,
      passwordChangeRequest: u.password_change_request ?? false,
      createdAt: u.created_at,
      updatedAt: u.updated_at,
    }))

    return NextResponse.json({ data: mappedUsers })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { email, password, name, role } = body

  if (!email || !password || !name || !role) {
    return NextResponse.json({ error: 'Email, password, name, and role are required' }, { status: 400 })
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Email must be valid' }, { status: 400 })
  }

  try {
    const adminSupabase = createAdminClient()

    const { data: createData, error: createError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: name,
        role,
      },
    })

    if (createError || !createData?.user) {
      console.error('Failed to create Supabase user:', createError)
      return NextResponse.json({ error: createError?.message || 'Failed to create user' }, { status: 500 })
    }

    const { data: profileData, error: profileError } = await adminSupabase
      .from('profiles')
      .insert([{
        id: createData.user.id,
        email,
        full_name: name,
        role,
        is_active: true,
      }])
      .select()
      .single()

    if (profileError) {
      console.error('Failed to insert profile row:', profileError)
      return NextResponse.json({ error: profileError.message || 'Failed to create profile record' }, { status: 500 })
    }

    return NextResponse.json({ data: {
      id: profileData.id,
      username: profileData.email || profileData.id,
      name: profileData.full_name,
      email: profileData.email,
      role: profileData.role,
      isActive: profileData.is_active,
      passwordChangeRequest: profileData.password_change_request ?? false,
      createdAt: profileData.created_at,
      updatedAt: profileData.updated_at,
    } })
  } catch (error) {
    console.error('Error creating admin user:', error)
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
  }
}
