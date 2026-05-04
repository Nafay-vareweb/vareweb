import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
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

    const submission = await db.contactSubmission.create({
      data: {
        name,
        email,
        phone: phone || null,
        serviceType: serviceType || null,
        message,
      },
    })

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
