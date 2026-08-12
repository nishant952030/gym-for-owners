'use client';

import React, { useState } from 'react';
import { Member, GymSettings, PlanType } from '@/lib/types';
import { getTodayString, calculateNextDueDate } from '@/lib/dateUtils';
import { X, UserPlus, Phone, DollarSign, Calendar, FileText, MapPin } from 'lucide-react';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newMember: Omit<Member, 'id'>) => Promise<void>;
  settings: GymSettings;
}

export default function AddMemberModal({ isOpen, onClose, onAdd, settings }: AddMemberModalProps) {
  const currency = settings.currency || '$';
  const today = getTodayString();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [joinDate, setJoinDate] = useState(today);
  const [planType, setPlanType] = useState<PlanType>('monthly');
  const defaultFee = settings.defaultFee && settings.defaultFee >= 100 ? settings.defaultFee : (currency === '₹' ? 1000 : 35);
  const [feeAmount, setFeeAmount] = useState<number>(defaultFee);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setFeeAmount(settings.defaultFee && settings.defaultFee >= 100 ? settings.defaultFee : (currency === '₹' ? 1000 : 35));
    }
  }, [isOpen, settings.defaultFee, currency]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('🔵 handleSubmit triggered. name:', name.trim(), 'phone:', phone.trim());

    if (!name.trim() || !phone.trim()) {
      console.warn('⚠️ Validation failed: name or phone is empty');
      return;
    }

    setSaving(true);
    setError(null);

    const nextDueDate = calculateNextDueDate(joinDate, planType);
    console.log('🔵 Calling onAdd with nextDueDate:', nextDueDate);

    try {
      await onAdd({
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim() || undefined,
        joinDate,
        lastPaidDate: joinDate,
        nextDueDate,
        planType,
        feeAmount: Number(feeAmount) || settings.defaultFee,
        notes: notes.trim() || undefined,
        active: true,
      });
      console.log('✅ onAdd succeeded');
      setName('');
      setPhone('');
      setAddress('');
      setNotes('');
      onClose();
    } catch (err: unknown) {
      console.error('❌ Add Member FAILED — full error:', err);
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg.includes('permission') || msg.includes('PERMISSION_DENIED')
        ? '⚠️ Firestore permissions error. Go to Firebase Console → Firestore → Rules and allow writes.'
        : `Error: ${msg}`);
    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-gray-900 dark:text-white text-base">Quick Add Member</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Add member to gym roster</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          {/* Member Name */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
              Member Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Marcus Vance"
              className="w-full min-h-[48px] px-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
              WhatsApp / Mobile Number *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 9634060320"
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
              Address (Optional)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. House No. 42, Civil Lines, New Delhi"
                className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Fee & Plan Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
                Fee Amount ({currency})
              </label>
              <input
                type="number"
                required
                value={feeAmount}
                onChange={(e) => setFeeAmount(Number(e.target.value))}
                className="w-full min-h-[48px] px-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
                Plan Cycle
              </label>
              <select
                value={planType}
                onChange={(e) => setPlanType(e.target.value as PlanType)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
              >
                <option value="monthly">Monthly (1 mo)</option>
                <option value="quarterly">Quarterly (3 mo)</option>
                <option value="half_yearly">Half Yearly (6 mo)</option>
                <option value="annual">Annual (12 mo)</option>
              </select>
            </div>
          </div>

          {/* Joining Date */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={joinDate}
              onChange={(e) => setJoinDate(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 dark:text-gray-300 mb-1">
              Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Prefers morning workouts"
              className="w-full min-h-[48px] px-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Error message */}
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs leading-relaxed">
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[52px] rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] text-white font-extrabold text-base shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
            >
              {saving ? (
                <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving...</>
              ) : 'Add Member to Roster'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
