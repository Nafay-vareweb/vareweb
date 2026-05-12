import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/admin/careers - List all job listings (admin)
export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: jobs, error } = await supabase
      .from('job_listings')
      .select('*, career_applications(count)')
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({ data: jobs })
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 })
  }
}

// POST /api/admin/careers - Create a new job listing
export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, department, location, type, salary, description, requirements } = body

    if (!title || !department || !description || !requirements) {
      return NextResponse.json({ error: 'Title, department, description, and requirements are required' }, { status: 400 })
    }

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36)

    const { data: job, error } = await supabase
      .from('job_listings')
      .insert([
        {
          title,
          slug,
          department,
          location: location || 'Remote',
          type: type || 'Full-Time',
          salary: salary || null,
          description,
          requirements,
          is_active: true,
        }
      ])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ data: job }, { status: 201 })
  } catch (error) {
    console.error('Error creating job:', error)
    return NextResponse.json({ error: 'Failed to create job listing' }, { status: 500 })
  }
}
