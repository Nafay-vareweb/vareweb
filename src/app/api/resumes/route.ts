import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/resumes - List resumes with pagination, search, status filter
export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '10', 10)
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''

    const skip = (page - 1) * limit

    let query = supabase
      .from('resumes')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(skip, skip + limit - 1)

    if (status) {
      query = query.eq('status', status)
    }

    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%,position.ilike.%${search}%`)
    }

    const { data: resumes, count: total, error } = await query

    if (error) throw error

    return NextResponse.json({
      data: resumes,
      pagination: {
        page,
        limit,
        total: total || 0,
        totalPages: Math.ceil((total || 0) / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching resumes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch resumes' },
      { status: 500 }
    )
  }
}

// POST /api/resumes - Submit a new resume
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, position, experience, education, skills, resumeFileUrl, coverLetter } = body

    if (!fullName || !email || !phone || !position || !experience || !education || !skills) {
      return NextResponse.json(
        { error: 'fullName, email, phone, position, experience, education, and skills are required' },
        { status: 400 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: resume, error } = await supabase
      .from('resumes')
      .insert([
        {
          full_name: fullName,
          email,
          phone,
          position,
          experience,
          education,
          skills,
          resume_file_url: resumeFileUrl,
          cover_letter: coverLetter,
        }
      ])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ data: resume }, { status: 201 })
  } catch (error) {
    console.error('Error creating resume:', error)
    return NextResponse.json(
      { error: 'Failed to submit resume' },
      { status: 500 }
    )
  }
}
