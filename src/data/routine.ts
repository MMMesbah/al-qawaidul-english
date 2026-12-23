import type { RoutineMethodRule, RoutineScheduleRow } from '../types/mushaf';

export const HIFZ_ROUTINE_BANNER = {
  meta: 'দৈনিক আমল ও রিভিশন পরিকল্পনা',
  title: 'পূর্ণাঙ্গ ১০ মঞ্জিল হিফজ ও খতম রুটিন (চেকলিস্ট)'
} as const;

export const HIFZ_METHOD_RULES: readonly RoutineMethodRule[] = [
  {
    id: 'routine-1',
    badge: '১',
    title: 'সবক (১০ দিনের টার্গেট)',
    description:
      'প্রতিদিন আপনার নির্ধারিত ৩০ মিনিটের স্টাডি টাইমে মাত্র ১টি করে মঞ্জিল আওয়াজ করে তিলাওয়াতের সুরে মুখস্থ করুন। ১০ দিনে ১০টি মঞ্জিল সম্পূর্ণ মুখস্থ হয়ে যাবে।'
  },
  {
    id: 'routine-2',
    badge: '২',
    title: 'সাত-সবক (দৈনিক দোহরানো)',
    description:
      'প্রতিদিন নতুন মঞ্জিল শুরু করার আগে পূর্ববর্তী ২–৩টি মঞ্জিল না দেখে একবার দ্রুত পড়ে নিন। (উপরে তাসমি মোড চালু করে পরীক্ষা দিন।)'
  },
  {
    id: 'routine-3',
    badge: '৩',
    title: 'আমুখতা ও এক দাঁড়ানোতে তাসমি',
    description:
      '১০ দিনে পুরো মুসহাফ মুখস্থ শেষ হওয়ার পর, প্রতি সপ্তাহে একদিন ১ম মঞ্জিল থেকে ১০ম মঞ্জিল পর্যন্ত এক দাঁড়ানোতে ২৫–৩০ মিনিটে পুরোটা তিলাওয়াতের মতো না দেখে শুনিয়ে দিন।'
  }
];

export const HIFZ_SCHEDULE_ROWS: readonly RoutineScheduleRow[] = [
  {
    id: '1',
    day: 'দিন ১',
    shortTitle: '১ম মঞ্জিল',
    topic: 'Parts of Speech',
    satSobok: '—'
  },
  {
    id: '2',
    day: 'দিন ২',
    shortTitle: '২য় মঞ্জিল',
    topic: 'Tense (১২টি সূত্র)',
    satSobok: '১ম মঞ্জিল'
  },
  {
    id: '3',
    day: 'দিন ৩',
    shortTitle: '৩য় মঞ্জিল',
    topic: 'Right Form of Verbs',
    satSobok: '১ম–২য় মঞ্জিল'
  },
  {
    id: '4',
    day: 'দিন ৪',
    shortTitle: '৪র্থ মঞ্জিল',
    topic: 'Subject-Verb Agreement',
    satSobok: '২য়–৩য় মঞ্জিল'
  },
  {
    id: '5',
    day: 'দিন ৫',
    shortTitle: '৫ম মঞ্জিল',
    topic: 'Voice ও Narration',
    satSobok: '৩য়–৪র্থ মঞ্জিল'
  },
  {
    id: '6',
    day: 'দিন ৬',
    shortTitle: '৬ষ্ঠ মঞ্জিল',
    topic: 'Transformation ও Degree',
    satSobok: '৪র্থ–৫ম মঞ্জিল'
  },
  {
    id: '7',
    day: 'দিন ৭',
    shortTitle: '৭ম মঞ্জিল',
    topic: 'Preposition, Article ও Tag',
    satSobok: '৫ম–৬ষ্ঠ মঞ্জিল'
  },
  {
    id: '8',
    day: 'দিন ৮',
    shortTitle: '৮ম মঞ্জিল',
    topic: 'Completing, Connectors, WH',
    satSobok: '৬ষ্ঠ–৭ম মঞ্জিল'
  },
  {
    id: '9',
    day: 'দিন ৯',
    shortTitle: '৯ম মঞ্জিল',
    topic: 'Modifiers, Punctuation',
    satSobok: '৭ম–৮ম মঞ্জিল'
  },
  {
    id: '10',
    day: 'দিন ১০',
    shortTitle: '১০ম মঞ্জিল',
    topic: '১০০টি Strong ও Weak Verbs',
    satSobok: '৮ম–৯ম মঞ্জিল'
  },
  {
    id: 'routine',
    day: 'খতম',
    shortTitle: 'সাপ্তাহিক আমুখতা ও খতম',
    topic: 'পূর্ণাঙ্গ খতম (১ম–১০ম)',
    satSobok: 'এক দাঁড়ানোতে ২৫–৩০ মি.',
    isKhatam: true
  }
];
