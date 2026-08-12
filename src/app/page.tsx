'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import {
  Dumbbell, MessageCircle, CheckCircle2, Users, CreditCard,
  ArrowRight, ShieldCheck, Zap, BarChart3
} from 'lucide-react';

export default function LandingPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();

  // If already signed in, go straight to dashboard
  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Sign in failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-white overflow-hidden relative">
      {/* Background gradient blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 pt-20 pb-16 flex flex-col items-center text-center">

        {/* Logo */}
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-6">
          <Dumbbell className="w-8 h-8 text-white" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-6">
          <Zap className="w-3.5 h-3.5" />
          Built for Indian Gym Owners
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
          Manage Your Gym.{' '}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            No More Paper Registers.
          </span>
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
          Track member fees, see who&apos;s overdue at a glance, and send
          <strong className="text-white"> 1-click WhatsApp payment reminders</strong> — all from your phone.
        </p>

        {/* Sign In Button */}
        <button
          onClick={handleSignIn}
          className="group flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-900 font-bold py-4 px-8 rounded-2xl text-base shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] mb-4"
        >
          <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Sign in with Google to Open Your Dashboard
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-xs text-gray-600 mb-16">
          Free to use &nbsp;·&nbsp; Your data stays private &nbsp;·&nbsp; No credit card needed
        </p>

        {/* Feature highlights — 3 honest bullets */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {[
            {
              icon: <Users className="w-5 h-5 text-emerald-400" />,
              title: 'Member Roster',
              desc: 'Add members, track join dates, fees, and plan types in one place.',
            },
            {
              icon: <BarChart3 className="w-5 h-5 text-amber-400" />,
              title: 'Payment Status',
              desc: 'Instantly see who has paid, who is due soon, and who is overdue.',
            },
            {
              icon: <MessageCircle className="w-5 h-5 text-green-400" />,
              title: 'WhatsApp Reminders',
              desc: 'Send a polite payment reminder to any member in one tap.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white/5 border border-white/8 rounded-2xl p-5 text-left hover:bg-white/8 transition-colors"
            >
              <div className="mb-3">{f.icon}</div>
              <h3 className="font-bold text-white text-sm mb-1">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* App preview strip */}
        <div className="w-full bg-gray-900/80 border border-white/8 rounded-2xl p-5 text-left">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="ml-2 text-gray-500 text-xs font-mono">Your Gym Dashboard</span>
            <span className="ml-auto flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live
            </span>
          </div>

          {/* Mini stat row */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { label: 'Total Members', val: '—', color: 'text-white' },
              { label: 'Due Soon', val: '—', color: 'text-amber-400' },
              { label: 'Overdue', val: '—', color: 'text-red-400' },
            ].map(s => (
              <div key={s.label} className="bg-gray-800 rounded-xl p-3 text-center">
                <p className="text-[10px] text-gray-500 uppercase font-semibold">{s.label}</p>
                <p className={`text-xl font-black ${s.color}`}>{s.val}</p>
              </div>
            ))}
          </div>

          {/* Sample member row */}
          <div className="bg-gray-800 rounded-xl p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm">
                RM
              </div>
              <div>
                <p className="text-white font-bold text-sm">Your Member</p>
                <p className="text-gray-500 text-xs">Monthly — ₹1,000/mo</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded-lg bg-red-500/20 text-red-400 text-[10px] font-bold border border-red-500/20">Overdue</span>
              <span className="px-2 py-1 rounded-lg bg-emerald-600/20 text-emerald-400 text-[10px] font-bold border border-emerald-600/20">WhatsApp</span>
            </div>
          </div>

          <p className="text-center text-xs text-gray-600 mt-4">
            Sign in to see your actual gym data ↑
          </p>
        </div>

        {/* Trust footer */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-600">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Data stored securely in Firestore</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Only you can see your gym data</span>
          <span className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5 text-emerald-600" /> Completely free</span>
        </div>
      </div>
    </div>
  );
}
