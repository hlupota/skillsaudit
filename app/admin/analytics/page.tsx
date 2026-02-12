import { prisma } from '@/lib/prisma'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/auth'
import AnalyticsDashboard from './analytics-dashboard'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AnalyticsPage() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null

  if (!session) {
    redirect('/login')
  }

  // Fetch all employee data
  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">Analytics Dashboard</h1>
            <p className="text-gray-500">Comprehensive visualization of skills audit data.</p>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <a href="/admin">
                <ArrowLeft className="h-4 w-4" />
                Back to Admin
            </a>
          </Button>
        </div>

        <AnalyticsDashboard employees={employees} />
      </div>
    </div>
  )
}
