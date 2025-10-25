// apps/web/app/login/page.tsx
'use client'

// FIX 1: Use a relative path to go up two directories (from /app/login)
import { createClient } from '../../lib/supabase/client' 

import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared' // This is now used (Fix 2)
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// FIX 3: Import types for the callback parameters
import type { AuthChangeEvent, Session } from '@supabase/supabase-js'

export default function LoginPage() {
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      
      // FIX 3: Add explicit types and rename 'session' to '_session'
      //        to tell the linter it's intentionally unused.
      (event: AuthChangeEvent, _session: Session | null) => {
        if (event === 'SIGNED_IN') {
          router.push('/')
          router.refresh() // Ensures server components reload with new session
        }
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [supabase, router])

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#1a1a1a'
    }}>
      <div style={{ width: '340px' }}>
        <h2 style={{color: 'white', textAlign: 'center', marginBottom: '1.5rem'}}>
          {/* FIX 4: Use HTML entities for quotes */}
          Welcome to &quot;untitled&quot;
        </h2>
        <Auth
          supabaseClient={supabase}
          // FIX 2 & 5: Corrected the typo 'ThemeSopa' to 'ThemeSupa'
          appearance={{ theme: ThemeSupa }}
          theme="dark"
          providers={['google', 'github']}
          redirectTo={`${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`}
        />
      </div>
    </div>
  )
}