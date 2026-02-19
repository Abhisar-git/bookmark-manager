import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase.server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // If "next" is in the parameters, use it as the redirect URL (default to homepage)
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Return the user to an error page if something goes wrong
  return NextResponse.redirect(`${origin}/login?message=Could not authenticate user`)
}