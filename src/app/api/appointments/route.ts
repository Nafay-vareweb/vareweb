import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { sendNotificationEmail, generateEmailHTML } from '@/lib/email'

// GET /api/appointments - Fetch all appointments (admin)
export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit')
    const status = searchParams.get('status')

    let query = supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false })

    if (status) query = query.eq('status', status)
    if (limit) query = query.limit(parseInt(limit))

    const { data: appointments, error } = await query

    if (error) throw error

    return NextResponse.json({ data: appointments })
  } catch (error) {
    console.error('Error fetching appointments:', error)
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 })
  }
}

// POST /api/appointments - Create new appointment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, serviceType, preferredDate, preferredTime, message } = body

    if (!fullName || !email || !phone || !serviceType || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: 'Missing required fields: fullName, email, phone, serviceType, preferredDate, preferredTime' },
        { status: 400 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: appointment, error } = await supabase
      .from('appointments')
      .insert([
        {
          full_name: fullName,
          email,
          phone,
          service_type: serviceType,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          message: message || null,
        }
      ])
      .select()
      .single()

    if (error) throw error

    // Send email notification
    const emailContent = `
      <div class="field"><div class="label">Name</div><div class="value">${fullName}</div></div>
      <div class="field"><div class="label">Email</div><div class="value">${email}</div></div>
      <div class="field"><div class="label">Phone</div><div class="value">${phone}</div></div>
      <div class="field"><div class="label">Service Type</div><div class="value">${serviceType}</div></div>
      <div class="field"><div class="label">Requested Date</div><div class="value">${preferredDate}</div></div>
      <div class="field"><div class="label">Requested Time</div><div class="value">${preferredTime}</div></div>
      <div class="field"><div class="label">Message</div><div class="value">${message || 'N/A'}</div></div>
    `;
    
    await sendNotificationEmail({
      subject: `New Appointment Booking from ${fullName}`,
      html: generateEmailHTML('New Appointment Scheduled', emailContent)
    });

    return NextResponse.json({ data: appointment }, { status: 201 })
  } catch (error) {
    console.error('Error creating appointment:', error)
    return NextResponse.json({ error: 'Failed to create appointment' }, { status: 500 })
  }
}
