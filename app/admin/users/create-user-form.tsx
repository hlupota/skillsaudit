'use client'

import { useActionState } from 'react'
import { createUser } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { UserPlus } from 'lucide-react'

const initialState = {
  error: '',
  success: false
}

export function CreateUserForm() {
  const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    const result = await createUser(prevState, formData);
    if (result?.error) {
      return { error: result.error, success: false };
    }
    return { error: '', success: true };
  }, initialState)

  return (
    <form action={formAction} className="space-y-4">
        <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" name="username" required placeholder="jdoe" />
        </div>
        <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required placeholder="••••••" />
        </div>
        <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <select 
                name="role" 
                id="role" 
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
            >
                <option value="USER">User (View Only)</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
            </select>
        </div>
        
        {state?.error && (
            <p className="text-sm text-red-500 font-medium">{state.error}</p>
        )}
        
        {state?.success && (
            <p className="text-sm text-green-600 font-medium">User created successfully!</p>
        )}

        <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? 'Creating...' : 'Create User'}
        </Button>
    </form>
  )
}
