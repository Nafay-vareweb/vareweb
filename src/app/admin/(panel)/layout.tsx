'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  Users,
  ClipboardList,
  Mail,
  Briefcase,
  UserCog,
  LogOut,
  ArrowLeft,
  Menu,
  ExternalLink,
  ChevronDown,
  User,
  Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { ThemeToggle } from '@/components/theme-toggle'

// Role-based navigation configuration
const roleNavItems: Record<string, Array<{
  label: string
  href: string
  icon: React.ElementType
}>> = {
  ADMIN: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Blog Posts', href: '/admin/blogs', icon: FileText },
    { label: 'Resumes/CVs', href: '/admin/resumes', icon: Users },
    { label: 'Careers', href: '/admin/careers', icon: Briefcase },
    { label: 'Client Forms', href: '/admin/clients', icon: ClipboardList },
    { label: 'Contact Messages', href: '/admin/contact', icon: Mail },
    { label: 'User Management', href: '/admin/users', icon: UserCog },
  ],
  BLOG_MANAGER: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Blog Posts', href: '/admin/blogs', icon: FileText },
  ],
  CV_CHECKER: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Resumes/CVs', href: '/admin/resumes', icon: Users },
    { label: 'Careers', href: '/admin/careers', icon: Briefcase },
  ],
  CLIENT_CHECKER: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Client Forms', href: '/admin/clients', icon: ClipboardList },
    { label: 'Contact Messages', href: '/admin/contact', icon: Mail },
  ],
}

const roleLabels: Record<string, string> = {
  ADMIN: 'Administrator',
  BLOG_MANAGER: 'Blog Manager',
  CV_CHECKER: 'CV Checker',
  CLIENT_CHECKER: 'Client Checker',
}

const roleColors: Record<string, string> = {
  ADMIN: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  BLOG_MANAGER: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  CV_CHECKER: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  CLIENT_CHECKER: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
}

function SidebarNav({ userRole, onNavigate }: { userRole: string; onNavigate?: () => void }) {
  const pathname = usePathname()
  const items = roleNavItems[userRole] || roleNavItems['CV_CHECKER']

  return (
    <nav className="flex flex-col gap-1 px-3 py-4" role="navigation" aria-label="Admin navigation">
      {/* Brand */}
      <div className="mb-6 px-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 gradient-purple rounded-lg flex items-center justify-center shadow-lg shadow-vare-purple/20">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          <div>
            <h2 className="text-base font-bold text-vare-slate dark:text-slate-100 tracking-tight">VareWeb</h2>
          </div>
        </div>
        <p className="text-xs text-vare-gray dark:text-slate-400 mt-1 font-medium">Admin Workspace</p>
        <Badge className={cn('mt-2 text-[10px] font-medium', roleColors[userRole])}>
          <Shield className="h-2.5 w-2.5 mr-1" />
          {roleLabels[userRole] || userRole}
        </Badge>
      </div>

      {/* Nav Items */}
      {items.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 relative overflow-hidden group',
              isActive
                ? 'bg-vare-purple text-white shadow-md shadow-vare-purple/30 dark:shadow-vare-purple/10'
                : 'text-vare-slate dark:text-slate-300 hover:bg-vare-purple/10 dark:hover:bg-slate-800/60 hover:text-vare-purple dark:hover:text-purple-300'
            )}
          >
            {isActive && (
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            )}
            <Icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        )
      })}

      {/* Bottom Links */}
      <div className="mt-auto border-t border-vare-border dark:border-slate-800/60 pt-4 space-y-1">
        <Link
          href="/admin/profile"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-vare-gray dark:text-slate-400 transition-all duration-200 hover:bg-vare-ice dark:hover:bg-slate-800/60 hover:text-vare-slate dark:hover:text-slate-200"
        >
          <User className="h-4 w-4 shrink-0" />
          My Profile
        </Link>
        <a
          href="/"
          data-no-loader="true"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-vare-gray dark:text-slate-400 transition-all duration-200 hover:bg-vare-ice dark:hover:bg-slate-800/60 hover:text-vare-slate dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          Back to Website
        </a>
      </div>
    </nav>
  )
}

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  type User = { name: string; role: string; username: string }
  const [user, setUser] = useState<User>({ name: 'Admin', role: 'ADMIN', username: 'admin' })
  const [loggingOut, setLoggingOut] = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function checkAuth() {
      const { createClient } = await import('@/utils/supabase/client')
      const supabase = createClient()
      const { data: { user: supabaseUser }, error } = await supabase.auth.getUser()

      if (error || !supabaseUser) {
        router.push('/admin/login')
        return
      }

      setUser({
        name: supabaseUser.user_metadata?.full_name || supabaseUser.email?.split('@')[0] || 'Admin',
        role: supabaseUser.user_metadata?.role || 'ADMIN',
        username: supabaseUser.email || 'admin'
      })
    }
    checkAuth()
  }, [router])

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      const { createClient } = await import('@/utils/supabase/client')
      const supabase = createClient()
      await supabase.auth.signOut()
      toast.success('Logged out successfully')
      router.push('/admin/login')
    } catch {
      toast.error('Logout failed')
      setLoggingOut(false)
    }
  }
  return (
    <div className="admin-theme min-h-screen bg-background">
      <div className="min-h-screen flex bg-vare-ice dark:bg-slate-950 dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white/70 dark:bg-slate-950/50 backdrop-blur-2xl border-r border-vare-border dark:border-slate-800/60 z-30 transition-colors duration-300">
        <SidebarNav userRole={user.role} />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-vare-border dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl px-4 sm:px-6 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 dark:bg-slate-950 dark:border-slate-800">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                </SheetHeader>
                <SidebarNav userRole={user.role} onNavigate={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
            <div>
              <h1 className="text-lg font-bold text-vare-slate dark:text-slate-100 hidden sm:block tracking-tight">Administration</h1>
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2 border-vare-purple/30 text-vare-purple hover:bg-vare-purple hover:text-white transition-all duration-200" asChild>
              <a href="/" data-no-loader="true">
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">View Website</span>
              </a>
            </Button>

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-3 hover:bg-vare-ice dark:hover:bg-slate-800/60 rounded-full sm:rounded-lg">
                  <div className="w-8 h-8 rounded-full gradient-purple flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs font-bold">{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-vare-slate dark:text-slate-200 leading-tight">{user.name}</p>
                    <p className="text-[10px] text-vare-gray dark:text-slate-400">{roleLabels[user.role]}</p>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-vare-gray dark:text-slate-400 hidden sm:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 dark:bg-slate-900 dark:border-slate-800">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium text-vare-slate dark:text-slate-200">{user.name}</p>
                  <p className="text-xs text-vare-gray dark:text-slate-400">@{user.username}</p>
                </div>
                <DropdownMenuSeparator className="dark:bg-slate-800" />
                <DropdownMenuItem asChild className="dark:focus:bg-slate-800 dark:hover:bg-slate-800 cursor-pointer">
                  <Link href="/admin/profile" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="dark:bg-slate-800" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="text-red-600 focus:text-red-600 dark:focus:text-red-400 dark:text-red-400 dark:focus:bg-slate-800 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  {loggingOut ? 'Signing out...' : 'Sign Out'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-transparent">
          {children}
        </main>
      </div>
    </div>
  </div>
  )
}
