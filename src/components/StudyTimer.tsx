import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { formatCountdownBangla } from '../utils/bangla';

const THIRTY_MINUTES_SECONDS = 30 * 60;

interface StudyTimerProps {
  readonly onComplete: () => void;
}

export const StudyTimer: React.FC<StudyTimerProps> = ({ onComplete }) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(THIRTY_MINUTES_SECONDS);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return undefined;

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          setRunning(false);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [running, onComplete]);

  const progressPercent = Math.round(
    ((THIRTY_MINUTES_SECONDS - secondsLeft) / THIRTY_MINUTES_SECONDS) * 100
  );

  const handleReset = (): void => {
    setRunning(false);
    setSecondsLeft(THIRTY_MINUTES_SECONDS);
  };

  if (!expanded && !running && secondsLeft === THIRTY_MINUTES_SECONDS) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard text-mushaf-emerald dark:text-amber-300 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm hover:border-mushaf-emerald transition-colors"
      >
        <Timer className="w-4 h-4 shrink-0 text-mushaf-gold dark:text-amber-400" />
        <span>৩০:০০ হিফজ টাইমার</span>
      </button>
    );
  }

  return (
    <div className="w-full rounded-xl border border-mushaf-goldBorder dark:border-amber-700/50 bg-mushaf-warm dark:bg-mushaf-nightSurface px-3.5 py-2.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-mushaf-gold dark:text-amber-400 shrink-0" />
          <div>
            <span className="text-xs font-semibold text-mushaf-muted dark:text-mushaf-nightMuted block leading-tight">
              দৈনিক ৩০ মিনিট সবক টাইমার
            </span>
            <span className="font-serif text-lg font-bold text-mushaf-emerald dark:text-amber-300 tracking-wide">
              {formatCountdownBangla(secondsLeft)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-mushaf-emerald hover:bg-mushaf-emeraldHover text-white text-xs font-semibold inline-flex items-center gap-1 transition-transform active:scale-95"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'বিরতি' : 'শুরু'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="টাইমার রিসেট করুন"
            className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard text-mushaf-ink dark:text-mushaf-nightIvory text-xs font-semibold inline-flex items-center gap-1 hover:bg-mushaf-sage dark:hover:bg-mushaf-nightBg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>রিসেট</span>
          </button>

          {!running && secondsLeft === THIRTY_MINUTES_SECONDS && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="min-h-[38px] px-2 py-1.5 text-xs font-semibold text-mushaf-muted dark:text-mushaf-nightMuted hover:underline"
            >
              লুকান
            </button>
          )}
        </div>
      </div>

      <div className="mt-2 h-1.5 w-full rounded-full bg-amber-200/60 dark:bg-emerald-950 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-mushaf-emerald to-mushaf-gold transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};
