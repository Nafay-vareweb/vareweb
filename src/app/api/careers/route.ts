import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/careers - List active job listings (public)
export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: jobs, error } = await supabase
      .from('job_listings')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) throw error

    // Map to camelCase for frontend
    const mappedJobs = jobs.map(job => ({
      ...job,
      isActive: job.is_active,
      createdAt: job.created_at,
      updatedAt: job.updated_at,
    }))

    return NextResponse.json({ data: mappedJobs })
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json({ error: 'Failed to fetch job listings' }, { status: 500 })
  }
}
