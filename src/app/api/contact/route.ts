import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { sendNotificationEmail, generateEmailHTML } from '@/lib/email'

// POST /api/contact - Submit a contact form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, serviceType, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'name, email, and message are required' },
        { status: 400 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    const { data: submission, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name,
          email,
          phone: phone || null,
          service_type: serviceType || null,
          message,
        }
      ])
      .select()
      .single()

    if (error) throw error

    // Send email notification
    const emailContent = `
      <div class="field"><div class="label">Name</div><div class="value">${name}</div></div>
      <div class="field"><div class="label">Email</div><div class="value">${email}</div></div>
      <div class="field"><div class="label">Phone</div><div class="value">${phone || 'N/A'}</div></div>
      <div class="field"><div class="label">Service Type</div><div class="value">${serviceType || 'General Inquiry'}</div></div>
      <div class="field"><div class="label">Message</div><div class="value">${message}</div></div>
    `;
    
    await sendNotificationEmail({
      subject: `New Contact Request from ${name}`,
      html: generateEmailHTML('New Project Inquiry', emailContent)
    });

    return NextResponse.json({ data: submission }, { status: 201 })
  } catch (error) {
    console.error('Error submitting contact form:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}
