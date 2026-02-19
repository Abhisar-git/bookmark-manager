'use client'

import { createClient } from '@/utils/supabase.client'
import { Chrome } from 'lucide-react'

export default function LoginPage() {
  const supabase = createClient()

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // This MUST match your redirect URI in Supabase and Google Console
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-950 text-white">
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-gray-800 bg-gray-900 p-10 shadow-2xl">
        <div className="flex flex-col items-center gap-2">
          <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-2xl font-bold">B</span>
          </div>
          <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to manage your bookmarks</p>
        </div>

        <button
          onClick={handleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-gray-200 active:scale-[0.98]"
        >
          <Chrome className="h-5 w-5" />
          Continue with Google
        </button>

        <p className="text-xs text-center text-gray-500 px-4">
          By continuing, you agree to our terms of service and privacy policy.
        </p>
      </div>
    </div>
  )
}