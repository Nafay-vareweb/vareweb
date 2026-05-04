import { NextRequest, NextResponse } from 'next/server'
import { sendNotificationEmail, generateEmailHTML } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email } = body

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Send email notification
    const emailContent = `
      <div class="field"><div class="label">Action</div><div class="value">New Newsletter Subscription</div></div>
      <div class="field"><div class="label">Email Address</div><div class="value">${email}</div></div>
    `;
    
    await sendNotificationEmail({
      subject: `New Newsletter Subscriber: ${email}`,
      html: generateEmailHTML('New Newsletter Subscription', emailContent)
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed to newsletter',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to subscribe' },
      { status: 500 }
    )
  }
}
