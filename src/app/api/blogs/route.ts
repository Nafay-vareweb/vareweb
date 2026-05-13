import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

// GET /api/blogs - List blogs with pagination, search, status filter
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '10', 10)
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    const category = searchParams.get('category') || ''
    const slug = searchParams.get('slug') || ''

    const skip = (page - 1) * limit
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)

    let query = supabase
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(skip, skip + limit - 1)

    if (slug) {
      query = query.eq('slug', slug)
    }

    if (status) {
      query = query.eq('status', status)
    }

    if (category) {
      query = query.eq('category', category)
    }

    if (search) {
      query = query.or(`title.ilike.%${search}%,excerpt.ilike.%${search}%,author_name.ilike.%${search}%`)
    }

    const { data: blogs, count: total, error } = await query

    if (error) throw error

    // Map to camelCase for frontend compatibility
    const mappedBlogs = blogs.map(blog => ({
      ...blog,
      featuredImage: blog.featured_image,
      authorName: blog.author_name,
      publishedAt: blog.published_at,
      createdAt: blog.created_at,
      updatedAt: blog.updated_at,
    }))

    return NextResponse.json({
      data: mappedBlogs,
      pagination: {
        page,
        limit,
        total: total || 0,
        totalPages: Math.ceil((total || 0) / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching blogs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blogs' },
      { status: 500 }
    )
  }
}

// POST /api/blogs - Create a new blog post
export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, slug, excerpt, content, featuredImage, category, tags, status, authorName } = body

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: 'Title, slug, and content are required' },
        { status: 400 }
      )
    }

    const publishedAt = status === 'PUBLISHED' ? new Date().toISOString() : null

    const { data: blog, error } = await supabase
      .from('blog_posts')
      .insert([
        {
          title,
          slug,
          excerpt,
          content,
          featured_image: featuredImage,
          category,
          tags: Array.isArray(tags) ? tags : [],
          status: status || 'DRAFT',
          author_name: authorName,
          published_at: publishedAt,
        }
      ])
      .select()
      .single()

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json(
          { error: 'A blog post with this slug already exists' },
          { status: 409 }
        )
      }
      throw error
    }

    return NextResponse.json({ data: blog }, { status: 201 })
  } catch (error) {
    console.error('Error creating blog post:', error)
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    )
  }
}
