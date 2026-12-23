import React, { useState } from 'react';
import {
  Bell,
  BellOff,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Type,
  Volume2
} from 'lucide-react';
import type { SpeechSpeed } from '../types/mushaf';
import { toBanglaDigits } from '../utils/bangla';

interface SettingsViewProps {
  readonly fontSize: number;
  readonly nightMode: boolean;
  readonly speechSpeed: SpeechSpeed;
  readonly reminderEnabled: boolean;
  readonly reminderTime: string;
  readonly onChangeFontSize: (nextSize: number) => void;
  readonly onToggleNightMode: () => void;
  readonly onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  readonly onUpdateReminder: (enabled: boolean, time: string) => void;
  readonly onTestSpeak: () => void;
  readonly onResetTracker: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  fontSize,
  nightMode,
  speechSpeed,
  reminderEnabled,
  reminderTime,
  onChangeFontSize,
  onToggleNightMode,
  onChangeSpeechSpeed,
  onUpdateReminder,
  onTestSpeak,
  onResetTracker
}) => {
  const [localTime, setLocalTime] = useState<string>(reminderTime);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-mushaf-emerald to-[#1b6b3a] text-white p-4 sm:p-5 border-b-4 border-mushaf-gold shadow-md">
        <div className="text-xs font-semibold text-amber-200 mb-0.5">
          পঠন স্বাচ্ছন্দ্য ও রিমাইন্ডার
        </div>
        <h2 className="font-serif text-lg sm:text-xl font-bold m-0">
          মুসহাফ সেটিংস ও কাস্টমাইজেশন
        </h2>
      </div>

      {/* 1. Font Size Comfort Control */}
      <section className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Type className="w-5 h-5 text-mushaf-emerald dark:text-emerald-400" />
            <h3 className="font-serif text-base font-bold text-mushaf-emerald dark:text-emerald-300 m-0">
              অক্ষরের আকার (ফন্ট সাইজ)
            </h3>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-mushaf-sage dark:bg-mushaf-nightSurface text-mushaf-emerald dark:text-amber-300">
            {toBanglaDigits(fontSize)} px
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={fontSize <= 13}
            onClick={() => onChangeFontSize(Math.max(13, fontSize - 1))}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-sage dark:bg-mushaf-nightSurface font-bold text-sm text-mushaf-emerald dark:text-emerald-300 disabled:opacity-40 active:scale-95"
          >
            অ- ছোট
          </button>

          <input
            type="range"
            min={13}
            max={22}
            step={1}
            value={fontSize}
            onChange={(e) => onChangeFontSize(Number(e.target.value))}
            aria-label="ফন্ট সাইজ স্লাইডার"
            className="flex-1 accent-mushaf-emerald cursor-pointer"
          />

          <button
            type="button"
            disabled={fontSize >= 22}
            onClick={() => onChangeFontSize(Math.min(22, fontSize + 1))}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-sage dark:bg-mushaf-nightSurface font-bold text-sm text-mushaf-emerald dark:text-emerald-300 disabled:opacity-40 active:scale-95"
          >
            অ+ বড়
          </button>
        </div>

        <div className="rounded-lg border border-mushaf-goldBorder dark:border-amber-700/60 bg-mushaf-warm dark:bg-mushaf-nightWarm p-3 text-sm">
          <span className="font-bold text-mushaf-gold dark:text-amber-400 mr-1.5">প্রিভিউ:</span>
          <span className="font-en font-semibold text-[#0f3d21] dark:text-emerald-200">
            Honesty is the best policy.
          </span>{' '}
          (সততাই সর্বোৎকৃষ্ট পন্থা।)
        </div>
      </section>

      {/* 2. Night Reading Mode */}
      <section className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {nightMode ? (
            <Moon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          ) : (
            <Sun className="w-5 h-5 text-mushaf-gold shrink-0 mt-0.5" />
          )}
          <div>
            <h3 className="font-serif text-base font-bold text-mushaf-emerald dark:text-emerald-300 m-0">
              রাতের পঠন মোড (Night Mode)
            </h3>
            <p className="m-0 mt-0.5 text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
              রাতে চোখের আরামের জন্য ডার্ক এমারেল্ড-স্লেট ও আইভরি থিম
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={nightMode}
          onClick={onToggleNightMode}
          className={`min-h-[42px] px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-colors shrink-0 ${
            nightMode
              ? 'bg-amber-500 text-emerald-950'
              : 'bg-mushaf-emerald text-white'
          }`}
        >
          {nightMode ? 'চালু আছে' : 'চালু করুন'}
        </button>
      </section>

      {/* 3. English Audio Pronunciation Speed */}
      <section className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-4 shadow-sm space-y-3">
        <div className="flex items-start gap-3">
          <Volume2 className="w-5 h-5 text-mushaf-emerald dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-base font-bold text-mushaf-emerald dark:text-emerald-300 m-0">
              ইংরেজি অডিও উচ্চারণের গতি (TTS Speed)
            </h3>
            <p className="m-0 mt-0.5 text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
              নতুন শিক্ষার্থীদের স্পষ্ট শোনার জন্য ধীর গতি (0.75x) বিশেষভাবে উপযোগী
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onChangeSpeechSpeed(0.75)}
            className={`min-h-[44px] px-3 py-2 rounded-xl border font-bold text-xs sm:text-sm transition-all ${
              speechSpeed === 0.75
                ? 'bg-mushaf-emerald border-mushaf-emerald text-white shadow-sm'
                : 'bg-mushaf-sage dark:bg-mushaf-nightSurface border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-ink dark:text-mushaf-nightIvory'
            }`}
          >
            ধীর 0.75x (শুরু)
          </button>

          <button
            type="button"
            onClick={() => onChangeSpeechSpeed(1.0)}
            className={`min-h-[44px] px-3 py-2 rounded-xl border font-bold text-xs sm:text-sm transition-all ${
              speechSpeed === 1.0
                ? 'bg-mushaf-emerald border-mushaf-emerald text-white shadow-sm'
                : 'bg-mushaf-sage dark:bg-mushaf-nightSurface border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-ink dark:text-mushaf-nightIvory'
            }`}
          >
            স্বাভাবিক 1.0x
          </button>
        </div>

        <button
          type="button"
          onClick={onTestSpeak}
          className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-mushaf-goldBorder dark:border-amber-600/70 bg-mushaf-warm dark:bg-mushaf-nightWarm text-mushaf-gold dark:text-amber-300 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-amber-50 dark:hover:bg-amber-950/40"
        >
          <Volume2 className="w-4 h-4" />
          <span>নমুনা ইংরেজি উচ্চারণ শুনুন</span>
        </button>
      </section>

      {/* 4. Daily 30-Minute Study Reminder */}
      <section className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-4 shadow-sm space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {reminderEnabled ? (
              <Bell className="w-5 h-5 text-mushaf-gold dark:text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <BellOff className="w-5 h-5 text-mushaf-muted dark:text-mushaf-nightMuted shrink-0 mt-0.5" />
            )}
            <div>
              <h3 className="font-serif text-base font-bold text-mushaf-emerald dark:text-emerald-300 m-0">
                দৈনিক ৩০ মিনিট সবক রিমাইন্ডার
              </h3>
              <p className="m-0 mt-0.5 text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
                প্রতিদিন নির্ধারিত সময়ে সবক ও সাত-সবক পড়ার অফলাইন নোটিফিকেশন
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={reminderEnabled}
            onClick={() => onUpdateReminder(!reminderEnabled, localTime)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm shrink-0 ${
              reminderEnabled
                ? 'bg-mushaf-emerald text-white'
                : 'bg-mushaf-sage dark:bg-mushaf-nightSurface border border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-ink dark:text-mushaf-nightIvory'
            }`}
          >
            {reminderEnabled ? 'চালু' : 'বন্ধ'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <label
            htmlFor="reminder-time-input"
            className="text-xs sm:text-sm font-semibold text-mushaf-ink dark:text-mushaf-nightIvory"
          >
            রিমাইন্ডার সময়:
          </label>
          <input
            id="reminder-time-input"
            type="time"
            value={localTime}
            onChange={(e) => setLocalTime(e.target.value)}
            className="min-h-[42px] px-3 py-1.5 rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-paper dark:bg-mushaf-nightBg text-sm font-en font-bold text-mushaf-ink dark:text-mushaf-nightIvory"
          />
          <button
            type="button"
            onClick={() => onUpdateReminder(true, localTime)}
            className="min-h-[42px] px-4 py-1.5 rounded-xl bg-mushaf-gold hover:bg-amber-800 text-white text-xs sm:text-sm font-bold"
          >
            সময় সেভ করুন
          </button>
        </div>
      </section>

      {/* 5. Offline Guarantee & Reset */}
      <section className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-sage/80 dark:bg-mushaf-nightSurface p-4 space-y-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-mushaf-emerald dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-mushaf-ink dark:text-mushaf-nightIvory leading-relaxed">
            <strong>১০০% অফলাইন হিফজ মুসহাফ:</strong> সকল ১০টি মঞ্জিল, ১০০টি Verb, বাংলা ফন্ট ও আপনার হিফজ অগ্রগতি ফোনের ভেতরেই সংরক্ষিত থাকে। ইন্টারনেট ছাড়াই সম্পূর্ণ সচল।
          </div>
        </div>

        <div className="pt-1 border-t border-mushaf-sageBorder dark:border-mushaf-nightBorder flex items-center justify-between gap-2">
          <span className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
            নতুন করে হিফজ খতম শুরু করতে চান?
          </span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>অগ্রগতি রিসেট</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetTracker();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-bold"
              >
                নিশ্চিত রিসেট
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] px-2.5 py-1 rounded-lg border border-mushaf-sageBorder text-xs font-bold"
              >
                বাতিল
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
