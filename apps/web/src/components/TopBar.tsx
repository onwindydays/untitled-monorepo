// apps/web/src/components/TopBar.tsx
import React from 'react';

export default function TopBar({ onOpenOptions }: { onOpenOptions: ()=>void }) {
  return (
    <div className="w-full flex items-center justify-between px-4 py-2">
      <button onClick={onOpenOptions} aria-label="options" className="text-2xl">☰</button>
      <div className="text-lg font-semibold">untitled</div>
    </div>
  );
}
