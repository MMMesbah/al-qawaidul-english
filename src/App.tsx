import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  EyeOff,
  Moon,
  Search,
  Settings,
  Sun
} from 'lucide-react';
import { HifzTracker, type TrackerField } from './components/HifzTracker';
import { ManzilReader } from './components/ManzilReader';
import { SearchModal } from './components/SearchModal';
import { SettingsView } from './components/SettingsView';
import { TasmiToggle } from './components/TasmiToggle';
import { MANZILS } from './data/manzils';
import { ALL_VERBS } from './data/verbs';
import {
  cancelDailyStudyReminder,
  scheduleDailyStudyReminder
} from './services/notifications';
import {
  DEFAULT_HIFZ_STATE,
  loadInitialStateSync,
  loadPersistedState,
  savePersistedState
} from './services/storage';
import { speakEnglishText } from './services/tts';
import type { ActiveTab, HifzAppState, SpeechSpeed } from './types/mushaf';
import { computeUpdatedStreak, getLocalDateKey } from './utils/bangla';

function collectAllRevealableIds(): readonly string[] {
  const ids: string[] = [];
  for (const manzil of MANZILS) {
    for (const block of manzil.blocks) {
      if (block.type === 'rules') {
        for (const r of block.rules) ids.push(r.id);
      } else if (block.type === 'tense-table') {
        for (const row of block.rows) ids.push(row.id);
      } else if (block.type === 'transformation-table') {
        for (const row of block.rows) ids.push(row.id);
      } else if (block.type === 'appropriate-prepositions') {
        for (const [left, right] of block.pairs) {
          ids.push(`prep-item-${left.id}`);
          ids.push(`prep-item-${right.id}`);
        }
      }
    }
  }
  for (const v of ALL_VERBS) {
    ids.push(`verb-row-${v.id}`);
  }
  return ids;
}

const ALL_REVEALABLE_IDS: readonly string[] = collectAllRevealableIds();

export const App: React.FC = () => {
  const [appState, setAppState] = useState<HifzAppState>(() => loadInitialStateSync());
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    loadInitialStateSync().tasmiMode ? 'tasmi' : 'mushaf'
  );
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  }, []);

  // Hydrate from Capacitor Preferences on mount
  useEffect(() => {
    let mounted = true;
    loadPersistedState()
      .then((loaded) => {
        if (!mounted) return;
        setAppState(loaded);
        if (loaded.tasmiMode) {
          setActiveTab((prev) => (prev === 'mushaf' ? 'tasmi' : prev));
        }
        setHydrated(true);
      })
      .catch(() => {
        if (mounted) setHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync font size & night mode to root HTML element
  useEffect(() => {
    document.documentElement.style.setProperty('--app-font-size', `${appState.fontSize}px`);
    document.documentElement.classList.toggle('dark', appState.nightMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', appState.nightMode ? '#0b1512' : '#14532d');
    }
  }, [appState.fontSize, appState.nightMode]);

  // Persist state whenever it changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    void savePersistedState(appState);
  }, [appState, hydrated]);

  const handleToggleTasmiMode = useCallback(() => {
    setRevealedIds(new Set());
    setAppState((prev) => {
      const nextTasmi = !prev.tasmiMode;
      showToast(
        nextTasmi
          ? 'তাসমি মোড চালু — কার্ডে ট্যাপ করে উত্তর মিলিয়ে নিন'
          : 'তাসমি মোড বন্ধ করা হয়েছে'
      );
      if (activeTab === 'mushaf' && nextTasmi) {
        setActiveTab('tasmi');
      } else if (activeTab === 'tasmi' && !nextTasmi) {
        setActiveTab('mushaf');
      }
      return { ...prev, tasmiMode: nextTasmi };
    });
  }, [activeTab, showToast]);

  const handleBottomTabSelect = useCallback(
    (tab: ActiveTab) => {
      setActiveTab(tab);
      if (tab === 'mushaf') {
        setRevealedIds(new Set());
        setAppState((prev) => (prev.tasmiMode ? { ...prev, tasmiMode: false } : prev));
      } else if (tab === 'tasmi') {
        setRevealedIds(new Set());
        setAppState((prev) => {
          if (!prev.tasmiMode) {
            showToast('তাসমি মোড চালু — না দেখে মুখস্থ শোনান');
            return { ...prev, tasmiMode: true };
          }
          return prev;
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [showToast]
  );

  const handleSelectManzil = useCallback((manzilId: string) => {
    setAppState((prev) => ({
      ...prev,
      showAllManzils: false,
      activeManzilId: manzilId
    }));
    setActiveTab((prev) => (prev === 'tasmi' ? 'tasmi' : 'mushaf'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleShowAll = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      showAllManzils: !prev.showAllManzils
    }));
  }, []);

  const handleToggleTrackerField = useCallback(
    (rowId: string, field: TrackerField) => {
      setAppState((prev) => {
        const current = prev.tracker[rowId] ?? { sobok: false, sat: false, tasmi: false };
        const nextChecked = !current[field];
        const today = getLocalDateKey();

        const streakUpdate = nextChecked
          ? computeUpdatedStreak(prev.streakCount, prev.lastStudyDate, today)
          : { streakCount: prev.streakCount, lastStudyDate: prev.lastStudyDate };

        return {
          ...prev,
          streakCount: streakUpdate.streakCount,
          lastStudyDate: streakUpdate.lastStudyDate,
          tracker: {
            ...prev.tracker,
            [rowId]: {
              ...current,
              [field]: nextChecked,
              updatedAt: today
            }
          }
        };
      });
    },
    []
  );

  const handleToggleManzilDone = useCallback(
    (manzilId: string) => {
      const wasDone = Boolean(appState.tracker[manzilId]?.sobok);
      handleToggleTrackerField(manzilId, 'sobok');
      showToast(
        !wasDone
          ? 'মাশাআল্লাহ! মঞ্জিল মুখস্থ সম্পন্ন হিসেবে সংরক্ষিত হয়েছে।'
          : 'সম্পন্ন চিহ্ন সরানো হয়েছে।'
      );
    },
    [appState.tracker, handleToggleTrackerField, showToast]
  );

  const handleToggleReveal = useCallback((itemId: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  }, []);

  const allRevealed = useMemo(
    () => revealedIds.size >= ALL_REVEALABLE_IDS.length,
    [revealedIds.size]
  );

  const handleToggleRevealAll = useCallback(() => {
    setRevealedIds((prev) => {
      if (prev.size >= ALL_REVEALABLE_IDS.length) {
        return new Set();
      }
      return new Set(ALL_REVEALABLE_IDS);
    });
  }, []);

  const handleSpeak = useCallback(
    async (text: string) => {
      const res = await speakEnglishText(text, appState.speechSpeed);
      if (!res.ok && res.errorMessage) {
        showToast(res.errorMessage);
      }
    },
    [appState.speechSpeed, showToast]
  );

  const handleToggleSpeechSpeed = useCallback(() => {
    setAppState((prev) => {
      const nextSpeed: SpeechSpeed = prev.speechSpeed === 0.75 ? 1.0 : 0.75;
      showToast(
        nextSpeed === 0.75
          ? 'উচ্চারণ গতি: ধীর (0.75x)'
          : 'উচ্চারণ গতি: স্বাভাবিক (1.0x)'
      );
      return { ...prev, speechSpeed: nextSpeed };
    });
  }, [showToast]);

  const handleChangeSpeechSpeed = useCallback(
    (speed: SpeechSpeed) => {
      setAppState((prev) => ({ ...prev, speechSpeed: speed }));
      showToast(
        speed === 0.75 ? 'উচ্চারণ গতি: ধীর (0.75x)' : 'উচ্চারণ গতি: স্বাভাবিক (1.0x)'
      );
    },
    [showToast]
  );

  const handleChangeFontSize = useCallback((nextSize: number) => {
    const clamped = Math.min(22, Math.max(13, nextSize));
    setAppState((prev) => ({ ...prev, fontSize: clamped }));
  }, []);

  const handleToggleNightMode = useCallback(() => {
    setAppState((prev) => {
      const nextNight = !prev.nightMode;
      showToast(nextNight ? 'রাতের পঠন মোড চালু হয়েছে' : 'দিনের মুসহাফ পেপার থিম চালু হয়েছে');
      return { ...prev, nightMode: nextNight };
    });
  }, [showToast]);

  const handleUpdateReminder = useCallback(
    async (enabled: boolean, time: string) => {
      if (enabled) {
        const res = await scheduleDailyStudyReminder(time);
        showToast(res.message);
        if (res.ok) {
          setAppState((prev) => ({
            ...prev,
            reminderEnabled: true,
            reminderTime: time
          }));
        }
      } else {
        const res = await cancelDailyStudyReminder();
        showToast(res.message);
        setAppState((prev) => ({
          ...prev,
          reminderEnabled: false,
          reminderTime: time
        }));
      }
    },
    [showToast]
  );

  const handleResetTracker = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      tracker: DEFAULT_HIFZ_STATE.tracker,
      streakCount: 0,
      lastStudyDate: null
    }));
    showToast('হিফজ ট্র্যাকার নতুন করে শুরু করা হয়েছে।');
  }, [showToast]);

  const handleTimerComplete = useCallback(() => {
    setAppState((prev) => {
      const today = getLocalDateKey();
      const streak = computeUpdatedStreak(prev.streakCount, prev.lastStudyDate, today);
      return {
        ...prev,
        streakCount: streak.streakCount,
        lastStudyDate: streak.lastStudyDate
      };
    });
    showToast('মাশাআল্লাহ! আপনার ৩০ মিনিটের হিফজ সবক সেশন পূর্ণ হয়েছে।');
  }, [showToast]);

  return (
    <div className="min-h-dvh flex flex-col bg-mushaf-paper dark:bg-mushaf-nightBg text-mushaf-ink dark:text-mushaf-nightIvory transition-colors">
      {/* Sticky Top Mushaf Bar with Android Safe-Area Top Padding */}
      <header className="sticky top-0 z-30 bg-mushaf-emerald/95 dark:bg-[#0d261d]/95 backdrop-blur-xs text-white border-b-[3px] border-mushaf-gold shadow-md pt-safe">
        <div className="max-w-4xl mx-auto px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-base sm:text-xl font-bold leading-tight text-white truncate m-0">
              আল-কাওয়াইদুল ইংলিশ
            </h1>
            <p className="text-[0.72rem] sm:text-xs text-amber-200 truncate m-0">
              ১০ মঞ্জিল হিফজ মুসহাফ • সবক • সাত-সবক • তাসমি
            </p>
          </div>

          {/* Top Action Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <TasmiToggle tasmiMode={appState.tasmiMode} onToggle={handleToggleTasmiMode} />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="সূত্র ও শব্দ খুঁজুন"
              title="খুঁজুন"
              className="min-h-[40px] min-w-[40px] p-2 rounded-lg border border-white/30 bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center active:scale-95 transition-all"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleChangeFontSize(appState.fontSize - 1)}
              aria-label="ফন্ট ছোট করুন"
              disabled={appState.fontSize <= 13}
              className="hidden sm:inline-flex min-h-[40px] px-2.5 py-1.5 rounded-lg border border-white/30 bg-white/15 hover:bg-white/25 text-white text-xs font-bold items-center justify-center disabled:opacity-40"
            >
              অ-
            </button>

            <button
              type="button"
              onClick={() => handleChangeFontSize(appState.fontSize + 1)}
              aria-label="ফন্ট বড় করুন"
              disabled={appState.fontSize >= 22}
              className="hidden sm:inline-flex min-h-[40px] px-2.5 py-1.5 rounded-lg border border-white/30 bg-white/15 hover:bg-white/25 text-white text-xs font-bold items-center justify-center disabled:opacity-40"
            >
              অ+
            </button>

            <button
              type="button"
              onClick={handleToggleNightMode}
              aria-label="নাইট মোড পরিবর্তন করুন"
              title="নাইট মোড"
              className="min-h-[40px] min-w-[40px] p-2 rounded-lg border border-white/30 bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center active:scale-95 transition-all"
            >
              {appState.nightMode ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-3.5 pt-3.5 pb-safe-main">
        {(activeTab === 'mushaf' || activeTab === 'tasmi') && (
          <ManzilReader
            activeManzilId={appState.activeManzilId}
            showAllManzils={appState.showAllManzils}
            tasmiMode={appState.tasmiMode}
            isTasmiDedicatedTab={activeTab === 'tasmi'}
            speechSpeed={appState.speechSpeed}
            streakCount={appState.streakCount}
            tracker={appState.tracker}
            revealedIds={revealedIds}
            allRevealed={allRevealed}
            onSelectManzil={handleSelectManzil}
            onToggleShowAll={handleToggleShowAll}
            onToggleManzilDone={handleToggleManzilDone}
            onToggleReveal={handleToggleReveal}
            onToggleRevealAll={handleToggleRevealAll}
            onToggleSpeechSpeed={handleToggleSpeechSpeed}
            onSpeak={handleSpeak}
            onTimerComplete={handleTimerComplete}
          />
        )}

        {activeTab === 'routine' && (
          <HifzTracker
            tracker={appState.tracker}
            streakCount={appState.streakCount}
            onToggleField={handleToggleTrackerField}
            onJumpToManzil={handleSelectManzil}
            onResetTracker={handleResetTracker}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            fontSize={appState.fontSize}
            nightMode={appState.nightMode}
            speechSpeed={appState.speechSpeed}
            reminderEnabled={appState.reminderEnabled}
            reminderTime={appState.reminderTime}
            onChangeFontSize={handleChangeFontSize}
            onToggleNightMode={handleToggleNightMode}
            onChangeSpeechSpeed={handleChangeSpeechSpeed}
            onUpdateReminder={handleUpdateReminder}
            onTestSpeak={() =>
              void handleSpeak('Honesty is the best policy. He reads the Quran daily.')
            }
            onResetTracker={handleResetTracker}
          />
        )}
      </main>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectManzil}
        onSpeak={handleSpeak}
      />

      {/* Toast Notification Pill */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] rounded-full bg-mushaf-emerald dark:bg-emerald-800 border border-amber-300/60 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-xl text-center pointer-events-none"
        >
          {toastMessage}
        </div>
      )}

      {/* Fixed Bottom Navigation Bar with Android Safe-Area Bottom Padding */}
      <nav
        aria-label="প্রধান নেভিগেশন"
        className="fixed bottom-0 inset-x-0 z-30 bg-mushaf-card/95 dark:bg-mushaf-nightCard/95 backdrop-blur-md border-t border-mushaf-sageBorder dark:border-mushaf-nightBorder shadow-[0_-2px_12px_rgba(0,0,0,0.07)] pb-safe"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-4 px-2 pt-1">
          {(
            [
              { id: 'mushaf', label: 'মুসহাফ', Icon: BookOpen },
              { id: 'tasmi', label: 'তাসমি', Icon: EyeOff },
              { id: 'routine', label: 'রুটিন', Icon: CalendarCheck },
              { id: 'settings', label: 'সেটিংস', Icon: Settings }
            ] as const
          ).map(({ id, label, Icon }) => {
            const isCurrent = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleBottomTabSelect(id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`min-h-[52px] py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-xs font-bold transition-colors ${
                  isCurrent
                    ? 'text-mushaf-emerald dark:text-amber-300'
                    : 'text-mushaf-muted dark:text-mushaf-nightMuted hover:text-mushaf-emerald dark:hover:text-emerald-300'
                }`}
              >
                <span
                  className={`px-3.5 py-0.5 rounded-full transition-colors ${
                    isCurrent
                      ? 'bg-mushaf-emerald/12 dark:bg-amber-400/15'
                      : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default App;
