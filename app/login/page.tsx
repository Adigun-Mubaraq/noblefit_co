'use client'

import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
    } else {
      window.location.href = '/admin'
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-off-black">
      <div className="w-full max-w-md p-8 space-y-6 bg-charcoal border border-border rounded-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-cream">Admin Login</h1>
          <p className="text-muted-foreground">Access your dashboard</p>
        </div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-off-black border-border text-cream"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-off-black border-border text-cream"
            />
          </div>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button onClick={handleLogin} className="w-full bg-gold text-off-black hover:bg-cream">
          Login
        </Button>
      </div>
    </div>
  )
}
