import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  ExternalLink,
  Flame,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { MANZILS } from '../data/manzils';
import {
  HIFZ_METHOD_RULES,
  HIFZ_ROUTINE_BANNER,
  HIFZ_SCHEDULE_ROWS
} from '../data/routine';
import type { TrackerDayProgress } from '../types/mushaf';
import { toBanglaDigits } from '../utils/bangla';

export type TrackerField = 'sobok' | 'sat' | 'tasmi';

interface HifzTrackerProps {
  readonly tracker: Readonly<Record<string, TrackerDayProgress>>;
  readonly streakCount: number;
  readonly onToggleField: (rowId: string, field: TrackerField) => void;
  readonly onJumpToManzil: (manzilId: string) => void;
  readonly onResetTracker: () => void;
}

export const HifzTracker: React.FC<HifzTrackerProps> = ({
  tracker,
  streakCount,
  onToggleField,
  onJumpToManzil,
  onResetTracker
}) => {
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  let sobokCompletedCount = 0;
  let satCompletedCount = 0;
  let tasmiCompletedCount = 0;

  for (let i = 1; i <= 10; i++) {
    const row = tracker[String(i)];
    if (row?.sobok) sobokCompletedCount++;
    if (row?.sat) satCompletedCount++;
    if (row?.tasmi) tasmiCompletedCount++;
  }

  const khatamRow = tracker.routine;
  const nextSobok = MANZILS.find((m) => !tracker[m.id]?.sobok) ?? null;
  const targetOrder = nextSobok ? nextSobok.order : 11;
  const satSobokList = MANZILS.filter(
    (m) => m.order < targetOrder && m.order >= Math.max(1, targetOrder - 3)
  );

  return (
    <div className="space-y-4">
      {/* Emerald & Gold Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-mushaf-emerald to-[#1b6b3a] text-white p-4 sm:p-5 border-b-4 border-mushaf-gold shadow-md flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-amber-200 mb-0.5">
            {HIFZ_ROUTINE_BANNER.meta}
          </div>
          <h2 className="font-serif text-lg sm:text-xl font-bold leading-snug m-0">
            {HIFZ_ROUTINE_BANNER.title}
          </h2>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-amber-200/80 bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>ট্র্যাকার রিসেট করুন</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetTracker();
                setConfirmReset(false);
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
            >
              হ্যাঁ, রিসেট
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/20 text-white text-xs font-bold"
            >
              বাতিল
            </button>
          </div>
        )}
      </div>

      {/* Overview Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-mushaf-muted dark:text-mushaf-nightMuted">
            <BookOpen className="w-3.5 h-3.5 text-mushaf-emerald dark:text-emerald-400" />
            <span>সবক সম্পন্ন</span>
          </div>
          <div className="font-serif text-xl font-bold text-mushaf-emerald dark:text-emerald-300 mt-1">
            {toBanglaDigits(sobokCompletedCount)} / ১০
          </div>
        </div>

        <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-mushaf-muted dark:text-mushaf-nightMuted">
            <Sparkles className="w-3.5 h-3.5 text-mushaf-gold dark:text-amber-400" />
            <span>সাত-সবক</span>
          </div>
          <div className="font-serif text-xl font-bold text-mushaf-gold dark:text-amber-300 mt-1">
            {toBanglaDigits(satCompletedCount)} / ১০
          </div>
        </div>

        <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-mushaf-muted dark:text-mushaf-nightMuted">
            <Award className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>তাসমি পরীক্ষা</span>
          </div>
          <div className="font-serif text-xl font-bold text-mushaf-emerald dark:text-emerald-300 mt-1">
            {toBanglaDigits(tasmiCompletedCount + (khatamRow?.tasmi ? 1 : 0))} / ১১
          </div>
        </div>

        <div className="rounded-xl border border-mushaf-goldBorder dark:border-amber-700/60 bg-mushaf-warm dark:bg-mushaf-nightWarm p-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
            <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>ধারাবাহিকতা</span>
          </div>
          <div className="font-serif text-xl font-bold text-mushaf-gold dark:text-amber-300 mt-1">
            {toBanglaDigits(streakCount)} দিন
          </div>
        </div>
      </div>

      {/* Today's Recommendation Box */}
      <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-sage dark:bg-mushaf-nightSurface p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-bold text-mushaf-gold dark:text-amber-400">
            আজকের নির্ধারিত আমল
          </div>
          <div className="text-sm font-bold text-mushaf-ink dark:text-mushaf-nightIvory">
            {nextSobok
              ? `সবক: ${nextSobok.shortTitle} (${nextSobok.topicSummary})`
              : 'পূর্ণাঙ্গ ১০ মঞ্জিল সম্পন্ন! সাপ্তাহিক এক দাঁড়ানোতে খতম তাসমি দিন।'}
          </div>
          {satSobokList.length > 0 && (
            <div className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
              সাত-সবক দোহরানো: {satSobokList.map((m) => m.shortTitle).join(', ')}
            </div>
          )}
        </div>

        {nextSobok && (
          <button
            type="button"
            onClick={() => onJumpToManzil(nextSobok.id)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-mushaf-emerald hover:bg-mushaf-emeraldHover text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
          >
            <span>আজকের সবকে যান</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 3 Quran Hifz Method Pillar Cards */}
      <div className="space-y-2.5">
        {HIFZ_METHOD_RULES.map((rule) => (
          <article
            key={rule.id}
            className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder border-l-4 border-l-mushaf-emerald dark:border-l-emerald-500 bg-mushaf-card dark:bg-mushaf-nightCard p-3.5 flex items-start gap-3 shadow-sm"
          >
            <span className="w-8 h-8 rounded-full bg-mushaf-emerald dark:bg-emerald-800 border-2 border-mushaf-goldBorder dark:border-amber-400 text-white font-serif font-bold text-sm inline-flex items-center justify-center shrink-0 mt-0.5">
              {rule.badge}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-base font-bold text-mushaf-emerald dark:text-emerald-300 mb-1">
                {rule.title}
              </h3>
              <p className="m-0 text-sm text-mushaf-ink dark:text-mushaf-nightIvory leading-relaxed">
                {rule.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive 10-Day + Weekly Khatam Checklist */}
      <section className="space-y-2.5">
        <h3 className="font-serif text-base sm:text-lg font-bold text-mushaf-emerald dark:text-amber-300 pb-1.5 border-b-2 border-mushaf-goldBorder dark:border-amber-700/60">
          ১০ দিনের দৈনিক হিফজ ও তাসমি ট্র্যাকার (স্বয়ংক্রিয়ভাবে সেভ হয়)
        </h3>

        <div className="space-y-2.5">
          {HIFZ_SCHEDULE_ROWS.map((item) => {
            const progress = tracker[item.id] ?? { sobok: false, sat: false, tasmi: false };
            const allThreeDone = progress.sobok && progress.sat && progress.tasmi;

            return (
              <div
                key={item.id}
                className={`rounded-xl border p-3.5 shadow-sm transition-colors ${
                  item.isKhatam
                    ? 'border-mushaf-goldBorder dark:border-amber-600/70 bg-mushaf-warm dark:bg-mushaf-nightWarm'
                    : allThreeDone
                      ? 'border-emerald-500/70 bg-mushaf-sage/65 dark:bg-mushaf-nightSurface'
                      : 'border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-block rounded-md bg-mushaf-emerald text-white text-xs font-bold px-2 py-0.5">
                        {item.day}
                      </span>
                      {!item.isKhatam ? (
                        <button
                          type="button"
                          onClick={() => onJumpToManzil(item.id)}
                          className="font-serif font-bold text-base text-mushaf-emerald dark:text-emerald-300 hover:underline text-left inline-flex items-center gap-1"
                        >
                          <span>
                            {item.shortTitle} — {item.topic}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        </button>
                      ) : (
                        <span className="font-serif font-bold text-base text-mushaf-gold dark:text-amber-300">
                          {item.shortTitle} — {item.topic}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted mt-1">
                      সাত-সবক (আগের পড়া): <strong>{item.satSobok}</strong>
                    </div>
                  </div>
                </div>

                {/* 3 Large Tap-Target Toggle Buttons: সবক | সাত-সবক | তাসমি */}
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { field: 'sobok', label: 'সবক' },
                      { field: 'sat', label: 'সাত-সবক' },
                      { field: 'tasmi', label: 'তাসমি' }
                    ] as const
                  ).map(({ field, label }) => {
                    const checked = progress[field];
                    return (
                      <button
                        key={field}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleField(item.id, field)}
                        className={`min-h-[42px] px-2.5 py-1.5 rounded-lg border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                          checked
                            ? 'bg-mushaf-emerald border-mushaf-emerald text-white shadow-sm'
                            : 'bg-white dark:bg-mushaf-nightBg border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-ink dark:text-mushaf-nightIvory hover:border-mushaf-emerald'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            checked
                              ? 'bg-amber-400 border-amber-300 text-emerald-950'
                              : 'border-mushaf-muted/50 dark:border-mushaf-nightMuted/50'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
