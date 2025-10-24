// src/app/page.tsx
"use client"; // Add this line!
import React from 'react';
import TopBar from '@/components/TopBar'; // Fixed path
import BottomMenu from '@/components/BottomMenu'; // Fixed path
import ThreeViewer from '@/components/ThreeViewer'; // Fixed path

export default function Home() {
  const navigate = (page:string) => {
    console.log('navigate to', page);
    // implement routing later with next/navigation
  };

  return (
    <div className="min-h-screen relative pb-20"> {/* Added pb-20 to avoid overlap */}
      <TopBar onOpenOptions={() => console.log('open options')} />
      <main className="p-4">
        <ThreeViewer />
      </main>
      <BottomMenu onNavigate={navigate} />
    </div>
  );
}