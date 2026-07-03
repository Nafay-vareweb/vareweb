import { NextRequest, NextResponse } from 'next/server'
import { getAuthUser, unauthorized } from '@/lib/auth-helpers'
import { createAdminClient } from '@/utils/supabase/admin'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAuthUser()
  if (!user) return unauthorized()
  if (user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Only admin can update users' }, { status: 403 })
  }

  const { id } = await params

  try {
    const body = await request.json()
    const { name, email, role, isActive, approvePasswordChange, newPassword } = body
    const adminSupabase = createAdminClient()

    if (approvePasswordChange) {
      return NextResponse.json({ error: 'Password approval workflow is not available for Supabase-managed users' }, { status: 400 })
    }

    if (newPassword) {
      const { error: passwordError } = await adminSupabase.auth.admin.updateUserById(id, {
        password: newPassword,
      })
      if (passwordError) throw passwordError
      return NextResponse.json({ data: { id }, message: 'Password reset successfully' })
    }

    const authUpdate: Record<string, unknown> = {}
    const profileUpdate: Record<string, unknown> = {}

    if (email !== undefined) authUpdate.email = email
    if (name !== undefined || role !== undefined) {
      const meta: Record<string, unknown> = {}
      if (name !== undefined) meta.full_name = name
      if (role !== undefined) meta.role = role
      authUpdate.user_metadata = meta
    }

    if (email !== undefined) profileUpdate.email = email
    if (name !== undefined) profileUpdate.full_name = name
    if (role !== undefined) profileUpdate.role = role
    if (isActive !== undefined) profileUpdate.is_active = isActive

    if (Object.keys(authUpdate).length > 0) {
      const { error: authError } = await adminSupabase.auth.admin.updateUserById(id, authUpdate)
      if (authError) throw authError
    }

    if (Object.keys(profileUpdate).length > 0) {
      const { error: profileError } = await adminSupabase
        .from('profiles')
        .update(profileUpdate)
        .eq('id', id)
      if (profileError) throw profileError
    }

    return NextResponse.json({ data: { id, email, name, role, isActive } })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAuthUser()
  if (!user) return unauthorized()
  if (user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Only admin can delete users' }, { status: 403 })
  }

  const { id } = await params

  try {
    if (id === user.userId) {
      return NextResponse.json({ error: 'You cannot delete your own account' }, { status: 400 })
    }

    const adminSupabase = createAdminClient()
    const { error: authError } = await adminSupabase.auth.admin.deleteUser(id)
    if (authError) throw authError

    const { error: profileError } = await adminSupabase.from('profiles').delete().eq('id', id)
    if (profileError) throw profileError

    return NextResponse.json({ data: { message: 'User deleted successfully' } })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
  }
}
