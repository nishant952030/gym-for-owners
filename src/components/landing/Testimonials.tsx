'use client';

import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'David Sterling',
      gym: 'Iron House Gym (120 Members)',
      text: 'FlexFlow saved me 3+ hours every week. Before this, I was scrolling through endless WhatsApp chats to see who paid. Now I send 1-click reminders in seconds!',
      rating: 5,
    },
    {
      name: 'Rohan Sharma',
      gym: 'Pulse Fitness Studio (85 Members)',
      text: 'The status badges (Overdue vs Due Soon) make fee collection so stress-free. My members appreciate the polite WhatsApp message instead of an awkward phone call.',
      rating: 5,
    },
    {
      name: 'Elena Rostova',
      gym: 'CrossFit Vibe (150 Members)',
      text: 'Mobile-first design is what sold me. I manage member renewals directly from my phone while standing on the gym floor.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Trusted by 500+ Gym Owners
          </h2>
          <p className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Loved by Independent Gym Owners & Personal Trainers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-md flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 dark:border-gray-700/60 mt-6">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">{rev.name}</h4>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{rev.gym}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
