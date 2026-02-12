import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { cookies } from 'next/headers'
import { verifySession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { UserPlus, Shield, ArrowLeft } from 'lucide-react'
import { CreateUserForm } from './create-user-form'
import { UsersTable } from './users-table'

export const dynamic = 'force-dynamic'

export default async function UserManagement() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('admin_session')?.value
  const session = sessionToken ? await verifySession(sessionToken) : null
  
  if (!session) {
    redirect('/login')
  }

  if ((session.role as string) !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-lg border-red-100">
            <CardHeader className="text-center">
                <div className="mx-auto bg-red-100 p-3 rounded-full w-fit mb-4">
                    <Shield className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle className="text-red-600">Access Denied</CardTitle>
                <CardDescription>You do not have permission to view this page. Only Administrators can manage users.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild className="w-full" variant="outline">
                    <a href="/admin">Return to Dashboard</a>
                </Button>
            </CardContent>
        </Card>
      </div>
    )
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">User Management</h1>
            <p className="text-gray-500">Manage system access and roles.</p>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <a href="/admin">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Create User Form */}
            <Card className="md:col-span-1 h-fit shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-full">
                            <UserPlus className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle>Add New User</CardTitle>
                    </div>
                    <CardDescription>Create a new account with specific access rights.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CreateUserForm />
                </CardContent>
            </Card>

            {/* Users List */}
            <Card className="md:col-span-2 shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-100 rounded-full">
                            <Shield className="h-5 w-5 text-gray-700" />
                        </div>
                        <CardTitle>System Users</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <UsersTable users={users} currentUserId={session.userId as string} />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
