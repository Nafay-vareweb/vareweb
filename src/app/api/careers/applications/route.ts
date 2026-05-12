import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/careers/applications - List all applications (admin)
export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    const jobId = searchParams.get('jobId') || ''

    const skip = (page - 1) * limit

    let query = supabase
      .from('career_applications')
      .select('*, job:job_listings(title, department, location, type)', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(skip, skip + limit - 1)

    if (status) query = query.eq('status', status)
    if (jobId) query = query.eq('job_id', jobId)
    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`)
    }

    const { data: applications, count: total, error } = await query

    if (error) throw error

    return NextResponse.json({
      data: applications,
      pagination: {
        page,
        limit,
        total: total || 0,
        totalPages: Math.ceil((total || 0) / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 })
  }
}
