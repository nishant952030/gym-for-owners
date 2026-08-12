'use client';

import React from 'react';
import { Member, GymSettings } from '@/lib/types';
import { getMemberStatus, getDaysRemainingText, formatDateReadable } from '@/lib/dateUtils';
import { getWhatsAppUrl, getSmsUrl } from '@/lib/whatsapp';
import { MessageCircle, CheckCircle2, Phone, Edit2, Trash2, Calendar, DollarSign, MoreVertical, MapPin } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  settings: GymSettings;
  onRenew: (id: string) => void;
  onEdit: (member: Member) => void;
  onDelete: (id: string) => void;
}

export default function MemberCard({ member, settings, onRenew, onEdit, onDelete }: MemberCardProps) {
  const status = getMemberStatus(member.nextDueDate);
  const daysText = getDaysRemainingText(member.nextDueDate);
  const whatsappUrl = getWhatsAppUrl(member, settings);
  const smsUrl = getSmsUrl(member, settings);
  const currency = settings.currency || '$';

  // Status styling configurations
  const statusStyles = {
    paid: {
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
      dot: 'bg-emerald-500',
      label: 'Paid / Active',
      cardBorder: 'border-l-4 border-l-emerald-500',
    },
    due: {
      badge: 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      dot: 'bg-amber-500 animate-pulse',
      label: 'Due Soon',
      cardBorder: 'border-l-4 border-l-amber-500',
    },
    overdue: {
      badge: 'bg-red-100 text-red-900 dark:bg-red-950/80 dark:text-red-300 border-red-300 dark:border-red-800',
      dot: 'bg-red-500 animate-pulse-subtle',
      label: 'Overdue',
      cardBorder: 'border-l-4 border-l-red-500',
    },
  }[status];

  const initials = member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-3xl p-4 sm:p-5 border border-gray-200 dark:border-gray-700 shadow-md transition-all hover:shadow-lg ${statusStyles.cardBorder}`}
    >
      {/* Header Row: Initials, Name, Phone & Status Badge */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar Initials */}
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-extrabold text-base shadow-md shrink-0">
            {initials}
          </div>

          <div>
            <h3 className="font-extrabold text-gray-900 dark:text-white text-base sm:text-lg leading-tight">
              {member.name}
            </h3>
            <div className="flex flex-col gap-0.5 mt-0.5">
              <a
                href={`tel:${member.phone}`}
                className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>{member.phone}</span>
              </a>
              {member.address && (
                <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500 font-medium line-clamp-1">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{member.address}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Status Pill Badge */}
        <div className="flex flex-col items-end gap-1">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-xs ${statusStyles.badge}`}
          >
            <span className={`w-2 h-2 rounded-full ${statusStyles.dot}`} />
            {statusStyles.label}
          </span>
          <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">
            {daysText}
          </span>
        </div>
      </div>

      {/* Details Row: Fee, Plan & Next Due Date */}
      <div className="grid grid-cols-2 gap-2 bg-gray-50 dark:bg-gray-900/60 p-3 rounded-2xl border border-gray-100 dark:border-gray-700/50 mb-4 text-xs">
        <div>
          <span className="text-gray-400 font-semibold block text-[10px] uppercase">Plan & Fee</span>
          <span className="font-extrabold text-gray-900 dark:text-white text-sm">
            {currency}{member.feeAmount}
          </span>
          <span className="text-gray-500 dark:text-gray-400 capitalize ml-1">
            / {member.planType.replace('_', ' ')}
          </span>
        </div>

        <div>
          <span className="text-gray-400 font-semibold block text-[10px] uppercase">Next Due Date</span>
          <span className="font-extrabold text-gray-900 dark:text-white text-sm">
            {formatDateReadable(member.nextDueDate)}
          </span>
        </div>
      </div>

      {/* Notes if present */}
      {member.notes && (
        <p className="text-xs text-gray-500 dark:text-gray-400 italic mb-4 line-clamp-1 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 rounded-xl border border-amber-200/50 dark:border-amber-900/30">
          "{member.notes}"
        </p>
      )}

      {/* Primary Action Row: 48px Touch Targets */}
      <div className="flex items-center gap-2 pt-1">
        {/* 1-Click WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/25 transition-transform active:scale-95"
          title="Send 1-Click WhatsApp Payment Reminder"
        >
          <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
          <span>WhatsApp</span>
        </a>

        {/* Mark Paid Renewal Button */}
        <button
          onClick={() => onRenew(member.id)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 rounded-2xl bg-gray-900 hover:bg-black dark:bg-gray-700 dark:hover:bg-gray-600 text-white font-bold text-xs shadow-sm transition-transform active:scale-95"
          title="Renew membership by 1 month"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Mark Paid</span>
        </button>

        {/* Edit Button */}
        <button
          onClick={() => onEdit(member)}
          className="min-h-[48px] w-[48px] rounded-2xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title="Edit Member Details"
        >
          <Edit2 className="w-4 h-4" />
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(member.id)}
          className="min-h-[48px] w-[48px] rounded-2xl border border-red-200 dark:border-red-900/50 flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          title="Delete Member"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
