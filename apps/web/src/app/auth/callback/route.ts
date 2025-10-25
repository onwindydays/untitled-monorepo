// apps/web/app/auth/callback/route.ts
import { NextResponse } from 'next/server'
import { createClient } from '../../../lib/supabase/server' // Use relative path

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  
  // Get 'next' path from params, default to '/'
  const next = searchParams.get('next') ?? '/'

  if (code) {
    // Use the try...catch block
    try {
      // FIX 1: await the client
      const supabase = await createClient() 
      
      // FIX 2: await the exchange
      await supabase.auth.exchangeCodeForSession(code)
    } catch (error) {
      console.error('Auth callback error:', error)
      // Redirect to a dedicated error page
      return NextResponse.redirect(`${origin}/auth/error`)
    }
  }

  // Redirect to the original 'next' path (or home)
  return NextResponse.redirect(`${origin}${next}`)
}