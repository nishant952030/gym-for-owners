'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import { saveOwnerSettings, getOwnerSettings, DEFAULT_SETTINGS } from '@/lib/firestoreDb';
import { Dumbbell, Building2, User, Phone, DollarSign, CheckCircle, ChevronRight } from 'lucide-react';

export default function OnboardingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    gymName: '',
    ownerName: user?.displayName || '',
    phone: '',
    currency: '₹',
    defaultFee: 1000,
  });

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/login');
        return;
      }
      // If already onboarded, go to dashboard
      getOwnerSettings(user.uid).then((settings) => {
        if (settings && settings.gymName) {
          router.replace('/dashboard');
        }
      });
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.displayName) {
      setForm(f => ({ ...f, ownerName: user.displayName || '' }));
    }
  }, [user]);

  const handleSubmit = async () => {
    if (!user || !form.gymName.trim()) return;
    setSubmitting(true);
    try {
      await saveOwnerSettings(user.uid, {
        ...DEFAULT_SETTINGS,
        gymName: form.gymName.trim(),
        ownerName: form.ownerName.trim() || user.displayName || '',
        phone: form.phone.trim(),
        currency: form.currency,
        defaultFee: form.defaultFee,
        whatsappTemplate: `Hi {name}! 👋 Friendly reminder from ${form.gymName.trim()}. Your monthly gym fee of {currency}{amount} is due on {dueDate}. Please renew to keep your workout streak going! 🏋️‍♂️ Thank you!`,
      });
      router.replace('/dashboard');
    } catch (err) {
      console.error('Onboarding save error:', err);
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] flex items-center justify-center px-4 overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-3">
            <Dumbbell className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">Set Up Your Gym</h1>
          <p className="text-gray-400 text-sm mt-1 text-center">
            Hi {user.displayName?.split(' ')[0] || 'there'}! Let&apos;s set up your gym in 30 seconds.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
          <div className="space-y-4">
            {/* Gym Name */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Gym Name <span className="text-emerald-400">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="e.g. Hefty Gym, Power Zone..."
                  value={form.gymName}
                  onChange={e => setForm(f => ({ ...f, gymName: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                  autoFocus
                />
              </div>
            </div>

            {/* Owner Name */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                Your Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Your full name"
                  value={form.ownerName}
                  onChange={e => setForm(f => ({ ...f, ownerName: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                WhatsApp Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="tel"
                  placeholder="+91 9999999999"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                />
              </div>
            </div>

            {/* Currency + Default Fee */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                  Currency
                </label>
                <select
                  value={form.currency}
                  onChange={e => setForm(f => ({ ...f, currency: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                >
                  <option value="₹" className="bg-[#1a2035]">₹ INR</option>
                  <option value="$" className="bg-[#1a2035]">$ USD</option>
                  <option value="€" className="bg-[#1a2035]">€ EUR</option>
                  <option value="£" className="bg-[#1a2035]">£ GBP</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">
                  Default Fee
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <input
                    type="number"
                    min={0}
                    value={form.defaultFee}
                    onChange={e => setForm(f => ({ ...f, defaultFee: Number(e.target.value) }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-3 py-3 text-white text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!form.gymName.trim() || submitting}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 active:scale-[0.98]"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Setting up...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Launch My Dashboard
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <p className="text-center text-xs text-gray-600 mt-4">
          You can update these settings anytime from the dashboard.
        </p>
      </div>
    </div>
  );
}
