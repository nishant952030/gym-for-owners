'use client';

import React from 'react';
import { Smartphone, MessageSquare, ShieldCheck, Zap, BellRing, Users } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Smartphone,
      title: '1. Replace Paper Registers',
      subtitle: 'Zero-clutter member roster on your phone',
      description: 'Ditch lost paper notebooks and bulky Excel sheets. Manage member names, join dates, plan types, and fee payment histories in under 2 minutes.',
      badge: 'Mobile First',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: MessageSquare,
      title: '2. 1-Click WhatsApp Reminders',
      subtitle: 'Collect fees 3x faster without awkward calls',
      description: 'Tap one button on any overdue member card to launch WhatsApp with a pre-filled, polite fee renewal message. Works instantly on mobile and desktop.',
      badge: 'Zero Friction',
      color: 'from-teal-500 to-cyan-600',
    },
    {
      icon: ShieldCheck,
      title: '3. 100% Offline & Private',
      subtitle: 'Your data stays on your device safely',
      description: 'Built with local IndexedDB storage. Works without internet, loads in 100ms, and costs zero monthly server maintenance fees. Export JSON backups anytime.',
      badge: 'Private & Secure',
      color: 'from-cyan-500 to-blue-600',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Engineered for Small Gym Owners
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Everything You Need to Track Gym Fees in 3 Simple Steps
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            No complex setup, no software installation, and no training needed. Start managing your gym members in under 120 seconds.
          </p>
        </div>

        {/* 3-Point Value Proposition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-7 h-7 stroke-[2.2]" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
