import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/clients - List client forms with pagination, search, status filter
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
      .from('client_forms')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(skip, skip + limit - 1)

    if (status) {
      query = query.eq('status', status)
    }

    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%,company_name.ilike.%${search}%`)
    }

    const { data: clients, count: total, error } = await query

    if (error) throw error

    return NextResponse.json({
      data: clients,
      pagination: {
        page,
        limit,
        total: total || 0,
        totalPages: Math.ceil((total || 0) / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching clients:', error)
    return NextResponse.json(
      { error: 'Failed to fetch clients' },
      { status: 500 }
    )
  }
}

// POST /api/clients - Submit a new client form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, companyName, serviceType, budget, message } = body

    if (!fullName || !email || !phone || !serviceType) {
      return NextResponse.json(
        { error: 'fullName, email, phone, and serviceType are required' },
        { status: 400 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: client, error } = await supabase
      .from('client_forms')
      .insert([
        {
          full_name: fullName,
          email,
          phone,
          company_name: companyName,
          service_type: serviceType,
          budget,
          message,
        }
      ])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ data: client }, { status: 201 })
  } catch (error) {
    console.error('Error creating client form:', error)
    return NextResponse.json(
      { error: 'Failed to submit client form' },
      { status: 500 }
    )
  }
}
