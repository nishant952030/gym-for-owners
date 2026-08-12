'use client';

import React from 'react';
import { Plus } from 'lucide-react';

interface FABProps {
  onClick: () => void;
}

export default function FAB({ onClick }: FABProps) {
  return (
    <button
      onClick={onClick}
      className="hidden sm:flex fixed bottom-8 right-8 z-40 items-center gap-2.5 px-6 min-h-[56px] rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all"
    >
      <Plus className="w-5 h-5 stroke-[3]" />
      <span>Add Member</span>
    </button>
  );
}
