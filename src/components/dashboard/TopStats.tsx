'use client';

import React from 'react';
import { Users, CheckCircle2, Clock, AlertTriangle, DollarSign, TrendingUp } from 'lucide-react';
import { DashboardStats, GymSettings } from '@/lib/types';

interface TopStatsProps {
  stats: DashboardStats;
  settings: GymSettings;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export default function TopStats({ stats, settings, activeFilter, setActiveFilter }: TopStatsProps) {
  const currency = settings.currency || '$';

  return (
    <div className="space-y-4">
      {/* Revenue Banner */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-gray-500 dark:text-gray-400 tracking-wider">Collected Revenue</p>
            <p className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
              {currency}{stats.monthlyRevenueCollected.toLocaleString()}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase font-bold text-gray-500 dark:text-gray-400 tracking-wider">Pending Dues</p>
            <p className="text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-400 mt-0.5">
              {currency}{stats.monthlyRevenuePending.toLocaleString()}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Member Status Pill Cards (Interactive Filter Triggers) */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {/* All Members */}
        <button
          onClick={() => setActiveFilter('all')}
          className={`p-3 rounded-2xl border text-left transition-all min-h-[72px] flex flex-col justify-between ${
            activeFilter === 'all'
              ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-950 shadow-md scale-[1.02]'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <Users className="w-4 h-4 opacity-70" />
            <span className="text-xs font-bold">All</span>
          </div>
          <span className="text-xl font-black">{stats.totalMembers}</span>
        </button>

        {/* Paid / Active */}
        <button
          onClick={() => setActiveFilter('paid')}
          className={`p-3 rounded-2xl border text-left transition-all min-h-[72px] flex flex-col justify-between ${
            activeFilter === 'paid'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20 scale-[1.02]'
              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-bold">Paid</span>
          </div>
          <span className="text-xl font-black">{stats.paidCount}</span>
        </button>

        {/* Due Soon */}
        <button
          onClick={() => setActiveFilter('due')}
          className={`p-3 rounded-2xl border text-left transition-all min-h-[72px] flex flex-col justify-between ${
            activeFilter === 'due'
              ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20 scale-[1.02]'
              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold">Due</span>
          </div>
          <span className="text-xl font-black">{stats.dueCount}</span>
        </button>

        {/* Overdue */}
        <button
          onClick={() => setActiveFilter('overdue')}
          className={`p-3 rounded-2xl border text-left transition-all min-h-[72px] flex flex-col justify-between ${
            activeFilter === 'overdue'
              ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/20 scale-[1.02]'
              : 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800 hover:border-red-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span className="text-xs font-bold">Overdue</span>
          </div>
          <span className="text-xl font-black">{stats.overdueCount}</span>
        </button>
      </div>
    </div>
  );
}
