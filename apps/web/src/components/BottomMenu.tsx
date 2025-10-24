// apps/web/src/components/BottomMenu.tsx
import React from 'react';
import clsx from 'clsx';

const MenuButton: React.FC<{label:string, onClick?:()=>void, center?:boolean}> = ({label, onClick, center}) => (
  <button onClick={onClick} className={clsx("flex items-center justify-center p-2", center && "relative")}>
    <div className="text-sm">{label}</div>
  </button>
);

export default function BottomMenu({ onNavigate }: { onNavigate:(page:string)=>void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t flex items-center justify-between px-6">
      <MenuButton label="Special" onClick={()=>onNavigate('special')} />
      <MenuButton label="Work Bank" onClick={()=>onNavigate('workbank')} />
      <div className="relative -translate-y-6 flex items-center justify-center">
        <div className="rounded-full bg-white shadow-xl p-4">
          <MenuButton label="Main" onClick={()=>onNavigate('main')} center />
        </div>
      </div>
      <MenuButton label="Shop" onClick={()=>onNavigate('shop')} />
      <MenuButton label="Archive" onClick={()=>onNavigate('archive')} />
    </div>
  );
}