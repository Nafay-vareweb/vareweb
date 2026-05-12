import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/admin/stats - Dashboard statistics
export async function GET() {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    // Verify session
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [
      { count: totalBlogs },
      { count: publishedBlogs },
      { count: draftBlogs },
      { count: totalResumes },
      { count: newResumes },
      { count: totalClients },
      { count: newClients },
      { count: inProgressClients },
      { count: completedClients },
      { count: totalContactSubmissions },
      { count: totalApplications },
      { count: newApplications },
      { count: totalActiveJobs },
      { count: totalAppointments },
      { count: newAppointments },
    ] = await Promise.all([
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'PUBLISHED'),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'DRAFT'),
      supabase.from('resumes').select('*', { count: 'exact', head: true }),
      supabase.from('resumes').select('*', { count: 'exact', head: true }).eq('status', 'NEW'),
      supabase.from('client_forms').select('*', { count: 'exact', head: true }),
      supabase.from('client_forms').select('*', { count: 'exact', head: true }).eq('status', 'NEW'),
      supabase.from('client_forms').select('*', { count: 'exact', head: true }).eq('status', 'IN_PROGRESS'),
      supabase.from('client_forms').select('*', { count: 'exact', head: true }).eq('status', 'COMPLETED'),
      supabase.from('contact_submissions').select('*', { count: 'exact', head: true }),
      supabase.from('career_applications').select('*', { count: 'exact', head: true }),
      supabase.from('career_applications').select('*', { count: 'exact', head: true }).eq('status', 'NEW'),
      supabase.from('job_listings').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('appointments').select('*', { count: 'exact', head: true }),
      supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'PENDING'),
    ])

    return NextResponse.json({
      data: {
        blogs: { total: totalBlogs || 0, published: publishedBlogs || 0, draft: draftBlogs || 0 },
        resumes: { total: totalResumes || 0, new: newResumes || 0 },
        clients: { total: totalClients || 0, new: newClients || 0, inProgress: inProgressClients || 0, completed: completedClients || 0 },
        contact: { total: totalContactSubmissions || 0 },
        careers: { totalApplications: totalApplications || 0, newApplications: newApplications || 0, activeJobs: totalActiveJobs || 0 },
        appointments: { total: totalAppointments || 0, new: newAppointments || 0 },
      },
    })
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json({ error: 'Failed to fetch admin statistics' }, { status: 500 })
  }
}
