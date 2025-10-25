// apps/web/middleware.ts
import { NextResponse, type NextRequest } from 'next/server'

// FIX 1: Use the relative path (VS Code's "Alternative")
import { createClient } from './src/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  try {
    const { supabase, response } = createClient(request)

    // Refresh session if expired
    await supabase.auth.getSession()

    return response
  } catch (e) {
    // FIX 2: Use the 'e' variable so the linter is happy.
    console.error("Error in middleware:", e)
    
    // ...and let the page route handle the redirect
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    })
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}