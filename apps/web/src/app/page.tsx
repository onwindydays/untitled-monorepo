// apps/web/src/app/page.tsx
import { redirect } from 'next/navigation'
import { createClient } from '../lib/supabase/server' 
import TopBar from "../components/TopBar";
import BottomMenu from "../components/BottomMenu"; // <-- This import is now fixed
import ThreeViewer from "../components/ThreeViewer";

async function signOut() {
  'use server'
  const supabase = await createClient()
  await supabase.auth.signOut()
  return redirect('/login')
}

// No 'navigate' function needed here anymore

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <main className="relative h-screen w-screen">
      
      {/* This 'TopBar' error is STILL expected. We fix it in the next step. */}
      <TopBar user={user} signOut={signOut} />
      
      <ThreeViewer />
      
      {/* FIX: Render BottomMenu with no props. The error is now gone. */}
      <BottomMenu />

    </main>
  )
}