'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, Globe } from 'lucide-react';
import { detectUserCurrency } from '@/lib/currency';

export default function Hero() {
  const [currencySymbol, setCurrencySymbol] = useState('₹');

  useEffect(() => {
    const detected = detectUserCurrency();
    setCurrencySymbol(detected.symbol);
  }, []);

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Glow background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/15 dark:bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            #1 Gym Member Tracker & WhatsApp Fee Software for India
          </div>

          {/* H1 Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.15]">
            Replace Paper Registers.{' '}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Collect Gym Fees 3x Faster.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
            Zero friction gym member management software for <strong className="text-gray-900 dark:text-white font-bold">Hefty Gym</strong> and gym owners in India & worldwide. Track monthly dues, view status badges (Paid, Due, Overdue), and send polite <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">1-Click WhatsApp payment reminders</strong> instantly.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[52px] px-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-base shadow-xl shadow-emerald-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Free Demo — Launch Hefty Gym App
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-2xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              View Pricing ({currencySymbol === '₹' ? 'INR ₹' : 'USD $'})
            </a>
          </div>

          {/* Trust bullet points */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Tailored for India (+91) & Global</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>1-Click WhatsApp & SMS Reminders</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Auto Currency Detection ({currencySymbol})</span>
            </div>
          </div>
        </div>

        {/* Interactive App Mockup Graphic */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-3 sm:p-5 bg-gray-900 shadow-2xl border border-gray-800 ring-1 ring-white/10">
            {/* Phone Top Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="ml-2 font-mono text-[11px] text-gray-300">Hefty Gym Live Dashboard (+91 9634060320)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-400 font-semibold">Active Sync</span>
              </div>
            </div>

            {/* Mock Dashboard Preview */}
            <div className="bg-gray-950 rounded-2xl p-4 sm:p-6 space-y-4">
              {/* Quick Summary Cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-gray-900 p-3 rounded-xl border border-gray-800 text-center sm:text-left">
                  <p className="text-[10px] sm:text-xs text-gray-400 uppercase font-semibold">Total Members</p>
                  <p className="text-lg sm:text-2xl font-bold text-white">68</p>
                </div>
                <div className="bg-amber-950/40 p-3 rounded-xl border border-amber-800/40 text-center sm:text-left">
                  <p className="text-[10px] sm:text-xs text-amber-400 uppercase font-semibold">Due Soon</p>
                  <p className="text-lg sm:text-2xl font-bold text-amber-300">8</p>
                </div>
                <div className="bg-red-950/40 p-3 rounded-xl border border-red-800/40 text-center sm:text-left">
                  <p className="text-[10px] sm:text-xs text-red-400 uppercase font-semibold">Overdue</p>
                  <p className="text-lg sm:text-2xl font-bold text-red-300">4</p>
                </div>
              </div>

              {/* Sample Member Card with WhatsApp Button */}
              <div className="bg-gray-900 rounded-xl p-4 border border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm">
                    RS
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-base">Rahul Sharma</h4>
                      <span className="px-2 py-0.5 rounded-md bg-red-500/20 border border-red-500/40 text-red-400 font-bold text-[10px]">
                        5 Days Overdue
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">+91 9634060320 • Monthly Plan ({currencySymbol}1,000/mo)</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href="https://wa.me/919634060320?text=Hi%20Rahul!%20Friendly%20reminder%20from%20Hefty%20Gym.%20Your%20gym%20fee%20of%20%E2%82%B91000%20is%20due.%20Thank%20you!"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-transform active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                    WhatsApp Reminder
                  </a>
                  <span className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-gray-800 text-xs font-semibold text-gray-300">
                    Mark Paid
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
