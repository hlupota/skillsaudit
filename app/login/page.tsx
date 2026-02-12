'use client'

import { useActionState } from 'react'
import { login } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Sprout } from 'lucide-react'

const initialState = {
  error: '',
}

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    const result = await login(formData);
    if (result?.error) {
      return { error: result.error };
    }
    return { error: '' };
  }, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md shadow-lg border-green-100">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <div className="bg-primary/10 p-3 rounded-full mb-4">
            <Sprout className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-serif font-bold text-center text-gray-900">
            Admin Access
          </CardTitle>
          <p className="text-sm text-muted-foreground text-center">
            Enter your credentials to view the dashboard
          </p>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                name="username" 
                type="text" 
                required 
                placeholder="admin"
                className="focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                placeholder="••••••••"
                className="focus-visible:ring-primary"
              />
            </div>
            {state?.error && (
              <p className="text-sm text-red-500 text-center font-medium">
                {state.error}
              </p>
            )}
          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white" 
              disabled={isPending}
            >
              {isPending ? 'Authenticating...' : 'Login'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
