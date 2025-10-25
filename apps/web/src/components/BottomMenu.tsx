// apps/web/src/components/BottomMenu.tsx
'use client'

import React from 'react'
// import clsx from 'clsx' // <-- REMOVE this
import { cn } from '../lib/utils' // <-- ADD this
import { useRouter } from 'next/navigation' 

// FIX: Change 'clsx' to 'cn'
const MenuButton: React.FC<{label:string, onClick?:()=>void, center?:boolean}> = ({label, onClick, center}) => (
  <button onClick={onClick} className={cn("flex items-center justify-center p-2", center && "relative")}>
    <div className="text-sm">{label}</div>
  </button>
);

export default function BottomMenu({ onNavigate }: { onNavigate?:(page:string)=>void }) {
  
  const router = useRouter()

  const handleNavigate = (page: string) => {
    if (onNavigate) {
      onNavigate(page)
    } else {
      const path = page === 'main' ? '/' : `/${page}`
      router.push(path)
    }
  }

  return (
    // This div has static classes, so it doesn't need cn()
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-between px-6">
      <MenuButton label="Special" onClick={()=>handleNavigate('special')} />
      <MenuButton label="Work Bank" onClick={()=>handleNavigate('workbank')} />
      <div className="relative -translate-y-6 flex items-center justify-center">
        <div className="rounded-full bg-white shadow-xl p-4">
          <MenuButton label="Main" onClick={()=>handleNavigate('main')} center />
        </div>
      </div>
      <MenuButton label="Shop" onClick={()=>handleNavigate('shop')} />
      <MenuButton label="Archive" onClick={()=>handleNavigate('archive')} />
    </div>
  );
}