'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Users, Settings, PlusCircle, Dumbbell } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAddModal: () => void;
  onOpenSettingsModal: () => void;
}

export default function MobileNav({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  onOpenSettingsModal,
}: MobileNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around">
        {/* Roster / Dashboard */}
        <button
          onClick={() => setActiveTab('roster')}
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[48px] rounded-xl transition-colors ${
            activeTab === 'roster'
              ? 'text-emerald-600 dark:text-emerald-400 font-extrabold'
              : 'text-gray-500 dark:text-gray-400 font-medium hover:text-gray-800 dark:hover:text-gray-200'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">Roster</span>
        </button>

        {/* Home Landing Link */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center min-w-[56px] min-h-[48px] rounded-xl text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">Landing</span>
        </Link>

        {/* Center FAB Quick Add */}
        <button
          onClick={onOpenAddModal}
          className="flex flex-col items-center justify-center -mt-5"
          aria-label="Add Member"
        >
          <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-500/40 p-3 hover:scale-105 active:scale-95 transition-transform">
            <PlusCircle className="w-7 h-7 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">Quick Add</span>
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettingsModal}
          className="flex flex-col items-center justify-center min-w-[56px] min-h-[48px] rounded-xl text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 tracking-tight">Settings</span>
        </button>
      </div>
    </div>
  );
}
