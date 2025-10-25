// apps/web/src/components/TopBar.tsx
'use client' // This must be a client component to be interactive

import { cn } from "../lib/utils" // This path alias should be correct
import { User } from "@supabase/supabase-js" // Import the User type

// Define the props we are passing in from page.tsx
type TopBarProps = {
  className?: string
  user: User // The authenticated user object
  signOut: () => Promise<never> // The Server Action
}

// FIX: Use 'export default function' to match the import in page.tsx
export default function TopBar({ className, user, signOut }: TopBarProps) {

  const handleSignOut = () => {
    // This calls the Server Action passed from page.tsx
    signOut()
  }

  return (
    <nav
      className={cn(
        "absolute top-0 left-0 z-10 flex w-full items-center justify-between p-4",
        className,
      )}
    >
      <div className="text-lg font-bold">untitled</div>
      
      {/* This is the new UI for showing the user and sign-out button */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '1rem',
        color: 'white', // Assuming text should be white
      }}>
        <span>{user.email?.split('@')[0]}</span>
        <button 
          onClick={handleSignOut}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Sign Out
        </button>
      </div>
    </nav>
  )
}