import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();

    // Log or save the form data (you can integrate with your email/database)
    console.log('Mockup Design Request:', formData);

    // Optional: Send email notification
    // await sendEmail({
    //   to: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    //   subject: 'New Mockup Design Request',
    //   body: JSON.stringify(formData, null, 2)
    // });

    return NextResponse.json({ success: true, message: 'Request received' });
  } catch (error) {
    console.error('Error processing mockup request:', error);
    return NextResponse.json({ success: false, message: 'Failed to process request' }, { status: 500 });
  }
}
