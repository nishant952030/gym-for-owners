'use client';

import React from 'react';
import Link from 'next/link';
import { Dumbbell, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-gray-950 font-bold">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">FlexFlow Gym Tracker</span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              The high-performance, mobile-first gym fee register and member management app. Track monthly dues, view high-contrast status badges, and send 1-click WhatsApp payment reminders.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Target Keywords</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>Simple gym member tracker</li>
              <li>WhatsApp gym renewal software</li>
              <li>Gym fee register app</li>
              <li>Offline gym member billing</li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home Landing Page</Link></li>
              <li><Link href="/dashboard" className="hover:text-emerald-400 transition-colors">Live App Dashboard</Link></li>
              <li><a href="#features" className="hover:text-emerald-400 transition-colors">3-Point Value Prop</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing & Trial</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} FlexFlow Inc. All rights reserved. Built for mobile viewports (375px–430px).</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for gym owners worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
