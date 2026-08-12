'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: 'How does the 1-Click WhatsApp payment reminder work?',
      a: 'Each member card in your FlexFlow roster features a WhatsApp button. Clicking it automatically opens the WhatsApp app on your smartphone or web browser with a pre-filled, polite message including member name, fee amount, and due date.',
    },
    {
      q: 'Is my gym member data stored safely and privately?',
      a: 'Yes! FlexFlow runs locally on your browser using IndexedDB/LocalStorage encryption. Your data stays 100% on your device, ensuring total privacy. You can also export full JSON backups anytime.',
    },
    {
      q: 'Can I use FlexFlow on my mobile phone like an app?',
      a: 'Absolutely! FlexFlow is built mobile-first and is PWA (Progressive Web App) ready. You can tap "Add to Home Screen" on iOS Safari or Chrome to install FlexFlow as a standalone app icon.',
    },
    {
      q: 'What happens when a member pays their monthly gym fee?',
      a: 'Simply click "Mark Paid" on the member card. FlexFlow automatically logs the payment date and advances the next due date by 1 month (or according to their plan).',
    },
    {
      q: 'Why should I switch from paper registers or Excel sheets?',
      a: 'Paper registers get misplaced and Excel requires opening a computer. FlexFlow allows you to look up any member, check status badges (Paid, Due, Overdue), and send reminders right from your smartphone in under 5 seconds.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Frequently Asked Questions
        </h2>
        <p className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Everything You Need to Know
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left font-bold text-gray-900 dark:text-white text-base hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-emerald-500 shrink-0 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-sm text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700/50 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
