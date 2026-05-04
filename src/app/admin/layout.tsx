// Admin root layout - minimal, just provides HTML structure
// The sidebar/header layout is in (panel)/layout.tsx for authenticated pages
import RemoveLoader from './RemoveLoader'
import { ThemeProvider } from '@/components/theme-provider'

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <RemoveLoader />
      {children}
    </ThemeProvider>
  )
}
