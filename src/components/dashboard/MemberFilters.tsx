'use client';

import React from 'react';
import { Search, Filter, SortAsc, RefreshCw, X } from 'lucide-react';

interface MemberFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  totalFilteredCount: number;
}

export default function MemberFilters({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  sortBy,
  setSortBy,
  totalFilteredCount,
}: MemberFiltersProps) {
  return (
    <div className="space-y-3">
      {/* Search & Sort Row */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search member name or phone..."
            className="w-full min-h-[48px] pl-10 pr-10 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="relative shrink-0">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="min-h-[48px] px-3 pr-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm appearance-none cursor-pointer"
          >
            <option value="dueDateAsc">Due Date (Earliest)</option>
            <option value="nameAsc">Name (A - Z)</option>
            <option value="feeDesc">Fee (Highest)</option>
          </select>
          <SortAsc className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Filter Tabs & Count */}
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-gray-500 dark:text-gray-400">
          Showing <span className="text-gray-900 dark:text-white font-bold">{totalFilteredCount}</span> members
        </span>

        {activeFilter !== 'all' && (
          <button
            onClick={() => setActiveFilter('all')}
            className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <RefreshCw className="w-3 h-3" /> Reset Filter
          </button>
        )}
      </div>
    </div>
  );
}
