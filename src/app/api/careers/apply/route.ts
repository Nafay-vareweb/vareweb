import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { sendNotificationEmail, generateEmailHTML } from '@/lib/email'

// POST /api/careers/apply - Submit a career application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { jobId, fullName, email, phone, portfolioUrl, linkedinUrl, experience, education, skills, coverLetter } = body

    // Validate required fields
    if (!jobId || !fullName || !email || !phone || !experience || !education || !skills) {
      return NextResponse.json(
        { error: 'All required fields must be filled (job, name, email, phone, experience, education, skills)' },
        { status: 400 }
      )
    }

    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    // Check job exists and is active
    const { data: job, error: jobError } = await supabase
      .from('job_listings')
      .select('title, department, is_active')
      .eq('id', jobId)
      .single()

    if (jobError || !job) {
      return NextResponse.json({ error: 'Job listing not found' }, { status: 404 })
    }
    if (!job.is_active) {
      return NextResponse.json({ error: 'This position is no longer accepting applications' }, { status: 400 })
    }

    // Create the application
    const { data: application, error: appError } = await supabase
      .from('career_applications')
      .insert([
        {
          job_id: jobId,
          full_name: fullName,
          email,
          phone,
          portfolio_url: portfolioUrl,
          linkedin_url: linkedinUrl,
          experience,
          education,
          skills,
          cover_letter: coverLetter,
          status: 'NEW',
        }
      ])
      .select()
      .single()

    if (appError) throw appError

    // Send email notification
    const emailContent = `
      <div class="field"><div class="label">Job Title</div><div class="value">${job.title} (${job.department})</div></div>
      <div class="field"><div class="label">Applicant Name</div><div class="value">${fullName}</div></div>
      <div class="field"><div class="label">Email</div><div class="value">${email}</div></div>
      <div class="field"><div class="label">Phone</div><div class="value">${phone}</div></div>
      <div class="field"><div class="label">LinkedIn</div><div class="value">${linkedinUrl || 'N/A'}</div></div>
      <div class="field"><div class="label">Portfolio</div><div class="value">${portfolioUrl || 'N/A'}</div></div>
      <div class="field"><div class="label">Skills</div><div class="value">${skills}</div></div>
      <div class="field"><div class="label">Experience</div><div class="value">${experience}</div></div>
      <div class="field"><div class="label">Education</div><div class="value">${education}</div></div>
      <div class="field"><div class="label">Cover Letter</div><div class="value">${coverLetter || 'N/A'}</div></div>
    `;
    
    await sendNotificationEmail({
      subject: `New Job Application: ${fullName} for ${job.title}`,
      html: generateEmailHTML('New Career Application', emailContent)
    });

    return NextResponse.json(
      {
        data: {
          id: application.id,
          jobTitle: job.title,
          status: application.status,
          message: 'Application submitted successfully! We will review your application and get back to you.',
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error submitting application:', error)
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 })
  }
}
