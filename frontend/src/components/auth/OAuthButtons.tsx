'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Github, Mail } from 'lucide-react'
import { useAuth } from '@/components/providers/AuthProvider'
import toast from 'react-hot-toast'

interface OAuthButtonsProps {
  onSuccess?: () => void
}

export function OAuthButtons({ onSuccess }: OAuthButtonsProps) {
  const [loading, setLoading] = useState<'google' | 'github' | null>(null)
  const { login } = useAuth()

  const handleGoogleLogin = async () => {
    setLoading('google')
    try {
      // In a real app, you'd integrate with Google OAuth
      // For now, we'll simulate the flow
      toast.error('Google OAuth not configured yet')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(null)
    }
  }

  const handleGithubLogin = async () => {
    setLoading('github')
    try {
      // In a real app, you'd integrate with GitHub OAuth
      // For now, we'll simulate the flow
      toast.error('GitHub OAuth not configured yet')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          onClick={handleGoogleLogin}
          disabled={loading !== null}
          className="w-full"
        >
          <Mail className="mr-2 h-4 w-4" />
          {loading === 'google' ? 'Loading...' : 'Google'}
        </Button>

        <Button
          variant="outline"
          onClick={handleGithubLogin}
          disabled={loading !== null}
          className="w-full"
        >
          <Github className="mr-2 h-4 w-4" />
          {loading === 'github' ? 'Loading...' : 'GitHub'}
        </Button>
      </div>
    </div>
  )
}
