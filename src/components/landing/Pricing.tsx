'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Globe } from 'lucide-react';
import { detectUserCurrency } from '@/lib/currency';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [currencyMode, setCurrencyMode] = useState<'INR' | 'USD'>('INR');

  useEffect(() => {
    const detected = detectUserCurrency();
    setCurrencyMode(detected.isIndia ? 'INR' : 'USD');
  }, []);

  const prices = {
    INR: {
      symbol: '₹',
      starter: '₹0',
      proMonthly: '₹799',
      proAnnual: '₹499',
    },
    USD: {
      symbol: '$',
      starter: '$0',
      proMonthly: '$12',
      proAnnual: '$9',
    },
  }[currencyMode];

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Simple & Transparent Pricing
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Start Free. Upgrade As Your Gym Grows.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            No credit card required. Built for Hefty Gym and small gym owners in India & worldwide.
          </p>

          {/* Currency Switcher & Billing Toggle */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {/* Currency selector toggle */}
            <div className="inline-flex items-center gap-1 p-1 bg-gray-200 dark:bg-gray-800 rounded-xl border border-gray-300 dark:border-gray-700">
              <button
                onClick={() => setCurrencyMode('INR')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  currencyMode === 'INR'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                🇮🇳 India (INR ₹)
              </button>
              <button
                onClick={() => setCurrencyMode('USD')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  currencyMode === 'USD'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                🌐 Global (USD $)
              </button>
            </div>

            {/* Monthly vs Annual */}
            <div className="flex items-center gap-3">
              <span className={`text-sm font-semibold ${!annual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className="relative w-14 h-8 rounded-full bg-emerald-500 p-1 transition-colors focus:outline-none"
                aria-label="Toggle annual billing"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                    annual ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-sm font-semibold flex items-center gap-1.5 ${annual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                Annual
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold border border-emerald-300 dark:border-emerald-800">
                  Save 20%
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Free Starter Tier */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Free Starter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Perfect for new gyms & independent trainers</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-gray-900 dark:text-white">{prices.starter}</span>
                <span className="text-gray-500 text-sm font-medium">/ forever free</span>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Up to 25 Active Members</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Status Badges (Paid, Due, Overdue)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>1-Click WhatsApp Reminders</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Local Device Data Storage</span>
                </li>
              </ul>
            </div>

            <Link
              href="/dashboard"
              className="w-full inline-flex items-center justify-center min-h-[48px] px-6 rounded-2xl border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 font-bold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Start Free Demo
            </Link>
          </div>

          {/* Pro Gym Owner Tier */}
          <div className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 text-white rounded-3xl p-8 border-2 border-emerald-500 shadow-2xl flex flex-col justify-between">
            <div className="absolute -top-3.5 right-8 px-4 py-1 rounded-full bg-emerald-500 text-gray-950 font-black text-xs uppercase tracking-wider shadow-md">
              Most Popular
            </div>

            <div>
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white">Pro Gym Owner</h3>
                <p className="text-sm text-gray-400">Unlimited members, custom WhatsApp templates & JSON backup</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">
                  {annual ? prices.proAnnual : prices.proMonthly}
                </span>
                <span className="text-gray-400 text-sm font-medium">/ month {annual ? '(billed annually)' : ''}</span>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-gray-300">
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span><strong>Unlimited</strong> Member Roster</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Custom WhatsApp Message Templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>JSON Export / Local Backup Sync</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>SMS Fallback & Phone Call Integration</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Financial Revenue Reports & Analytics</span>
                </li>
              </ul>
            </div>

            <Link
              href="/dashboard"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-extrabold text-sm shadow-xl shadow-emerald-500/30 transition-transform active:scale-95"
            >
              Start 14-Day Free Trial
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
