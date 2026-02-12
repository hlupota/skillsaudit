import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { logout } from '@/app/actions'
import { verifySession } from '@/lib/auth'
import { Users, FileDown, BarChart3, Building2, MapPin, Briefcase, LayoutDashboard, LogOut } from 'lucide-react'
import { SubmissionsTable } from './submissions-table'
import { Badge } from '@/components/ui/badge'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null

  if (!session) {
    redirect('/login')
  }

  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: 'desc' }
  })

  // Calculate quick stats
  const uniqueDepartments = new Set(employees.map(e => e.department)).size
  const uniqueClusters = new Set(employees.map(e => e.cluster)).size
  const uniquePositions = new Set(employees.map(e => e.position)).size

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-primary/10 p-2 rounded-lg">
                <LayoutDashboard className="h-5 w-5 text-primary" />
             </div>
             <span className="font-bold text-xl text-gray-900 tracking-tight">Admin<span className="text-primary">Panel</span></span>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-2 text-sm text-gray-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <span>Signed in as</span>
                <span className="font-semibold text-gray-900">{session.username as string}</span>
                <Badge variant={
                    (session.role as string) === 'ADMIN' ? 'destructive' :
                    (session.role as string) === 'MANAGER' ? 'default' :
                    'secondary'
                } className="ml-1 h-5 text-[10px] px-1.5">
                    {session.role as string}
                </Badge>
             </div>
             <form action={logout}>
              <Button variant="ghost" size="sm" type="submit" className="text-gray-500 hover:text-red-600 hover:bg-red-50">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif tracking-tight">Dashboard Overview</h1>
            <p className="text-gray-500 mt-1 text-lg">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {(session.role as string) === 'ADMIN' && (
               <Button asChild variant="outline" className="gap-2 shadow-sm bg-white hover:bg-slate-50 border-slate-200">
                 <a href="/admin/users">
                   <Users className="h-4 w-4 text-blue-600" />
                   Manage Users
                 </a>
               </Button>
            )}

            <Button asChild className="gap-2 shadow-md bg-primary hover:bg-primary/90 text-white">
                <a href="/admin/analytics">
                    <BarChart3 className="h-4 w-4" />
                    Analytics Dashboard
                </a>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-full">
                        <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Responses</p>
                        <h3 className="text-2xl font-bold text-gray-900">{employees.length}</h3>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                        <Building2 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Departments</p>
                        <h3 className="text-2xl font-bold text-gray-900">{uniqueDepartments}</h3>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 rounded-full">
                        <Briefcase className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Positions</p>
                        <h3 className="text-2xl font-bold text-gray-900">{uniquePositions}</h3>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white hover:shadow-lg transition-all duration-200">
                <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-full">
                        <MapPin className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Clusters</p>
                        <h3 className="text-2xl font-bold text-gray-900">{uniqueClusters}</h3>
                    </div>
                </CardContent>
            </Card>
        </div>

        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-white border-b px-6 py-4">
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle className="text-xl font-bold text-gray-900">Recent Submissions</CardTitle>
                    <CardDescription>A list of the most recent employee skills audits submitted.</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <SubmissionsTable employees={employees} currentUserRole={session.role as string} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
