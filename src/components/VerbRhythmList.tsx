import React, { useMemo, useState } from 'react';
import { Search, Volume2, X } from 'lucide-react';
import { VERB_GROUPS } from '../data/verbs';
import type { VerbGroupKey } from '../types/mushaf';
import { toBanglaDigits } from '../utils/bangla';

interface VerbRhythmListProps {
  readonly tasmiMode: boolean;
  readonly revealedIds: ReadonlySet<string>;
  readonly onToggleReveal: (id: string) => void;
  readonly onSpeak: (text: string) => void;
}

type FilterOption = 'all' | VerbGroupKey;

const FILTER_CHIPS: readonly { readonly key: FilterOption; readonly label: string }[] = [
  { key: 'all', label: 'সব ১০০টি' },
  { key: 'A', label: 'গ্রুপ-ক: তিন রূপই এক (১৫টি)' },
  { key: 'B', label: 'গ্রুপ-খ: শেষের দুই রূপ এক (৩৫টি)' },
  { key: 'C', label: 'গ্রুপ-গ: স্বরবর্ণ ও -en (৩৫টি)' },
  { key: 'D', label: 'গ্রুপ-ঘ: কনফিউজিং জুটি (১৫টি)' }
];

export const VerbRhythmList: React.FC<VerbRhythmListProps> = ({
  tasmiMode,
  revealedIds,
  onToggleReveal,
  onSpeak
}) => {
  const [selectedGroup, setSelectedGroup] = useState<FilterOption>('all');
  const [verbQuery, setVerbQuery] = useState<string>('');

  const normalizedQuery = verbQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return VERB_GROUPS.filter((g) => selectedGroup === 'all' || g.key === selectedGroup)
      .map((group) => {
        if (!normalizedQuery) return group;
        const matchedItems = group.items.filter(
          (v) =>
            v.forms.toLowerCase().includes(normalizedQuery) ||
            v.meaning.toLowerCase().includes(normalizedQuery) ||
            v.banglaNumber.includes(normalizedQuery) ||
            String(v.id).includes(normalizedQuery)
        );
        return { ...group, items: matchedItems };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedGroup, normalizedQuery]);

  const totalVisibleCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.items.length, 0),
    [filteredGroups]
  );

  return (
    <div className="space-y-4">
      {/* Group Filter Chips + Inline Quick Verb Search */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="ভার্ব গ্রুপ ফিল্টার">
          {FILTER_CHIPS.map((chip) => {
            const active = selectedGroup === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setSelectedGroup(chip.key)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all active:scale-95 ${
                  active
                    ? 'bg-mushaf-emerald border-mushaf-emerald text-white shadow-sm'
                    : 'bg-mushaf-card dark:bg-mushaf-nightCard border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-emerald dark:text-emerald-300 hover:bg-mushaf-sage dark:hover:bg-mushaf-nightSurface'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-mushaf-muted dark:text-mushaf-nightMuted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={verbQuery}
            onChange={(e) => setVerbQuery(e.target.value)}
            placeholder="১০০ ভার্বের মধ্যে খুঁজুন (যেমন: Break, ভাঙা, ৫১)..."
            aria-label="ভার্ব খুঁজুন"
            className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard text-sm text-mushaf-ink dark:text-mushaf-nightIvory placeholder:text-mushaf-muted/75 dark:placeholder:text-mushaf-nightMuted/70 focus:outline-none focus:ring-2 focus:ring-mushaf-emerald dark:focus:ring-emerald-500"
          />
          {verbQuery && (
            <button
              type="button"
              onClick={() => setVerbQuery('')}
              aria-label="সার্চ মুছুন"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-mushaf-muted hover:bg-mushaf-sage dark:hover:bg-mushaf-nightSurface"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {normalizedQuery && (
          <p className="text-xs font-semibold text-mushaf-muted dark:text-mushaf-nightMuted">
            পাওয়া গেছে: {toBanglaDigits(totalVisibleCount)}টি Verb
          </p>
        )}
      </div>

      {/* Rendered Verb Groups */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-6 text-center text-sm text-mushaf-muted dark:text-mushaf-nightMuted">
          কোনো Verb পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।
        </div>
      ) : (
        filteredGroups.map((group) => (
          <section key={group.key} className="space-y-2.5">
            <h3 className="font-serif text-base sm:text-lg font-bold text-mushaf-emerald dark:text-amber-300 pb-1.5 border-b-2 border-mushaf-goldBorder dark:border-amber-700/60">
              {group.title}
            </h3>

            <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard overflow-hidden shadow-sm">
              {/* Header Bar */}
              <div className="hidden sm:grid sm:grid-cols-12 bg-mushaf-emerald text-white text-xs sm:text-sm font-bold border-b-2 border-mushaf-gold px-3.5 py-2.5">
                <div className="col-span-1">ক্রম</div>
                <div className="col-span-6">V1 – V2 – V3</div>
                <div className="col-span-3">বাংলা অর্থ</div>
                <div className="col-span-2 text-right">উচ্চারণ</div>
              </div>

              <div className="divide-y divide-mushaf-sageBorder dark:divide-mushaf-nightBorder">
                {group.items.map((verb, index) => {
                  const rowId = `verb-row-${verb.id}`;
                  const isRevealed = revealedIds.has(rowId);
                  const blurred = tasmiMode && !isRevealed;
                  const isEven = index % 2 === 1;

                  return (
                    <div
                      key={verb.id}
                      onClick={() => {
                        if (tasmiMode) onToggleReveal(rowId);
                      }}
                      role={tasmiMode ? 'button' : undefined}
                      tabIndex={tasmiMode ? 0 : undefined}
                      onKeyDown={
                        tasmiMode
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onToggleReveal(rowId);
                              }
                            }
                          : undefined
                      }
                      className={`px-3.5 py-2.5 sm:grid sm:grid-cols-12 sm:items-center gap-2 transition-colors ${
                        isEven
                          ? 'bg-mushaf-sage/75 dark:bg-mushaf-nightSurface/60'
                          : 'bg-mushaf-card dark:bg-mushaf-nightCard'
                      } ${tasmiMode ? 'cursor-pointer hover:bg-amber-50/70 dark:hover:bg-amber-950/30' : ''}`}
                    >
                      {/* Mobile + Desktop Layout with Zero Horizontal Overflow */}
                      <div className="flex items-center justify-between gap-2 sm:contents">
                        <div className="flex items-center gap-2.5 min-w-0 sm:col-span-7">
                          <span className="w-7 h-7 rounded-full bg-mushaf-emerald/10 dark:bg-emerald-900/60 border border-mushaf-goldBorder dark:border-amber-600/50 text-mushaf-emerald dark:text-amber-300 font-serif font-bold text-xs inline-flex items-center justify-center shrink-0">
                            {verb.banglaNumber}
                          </span>
                          <span
                            className={`font-en font-bold text-[0.95rem] text-[#0f3d21] dark:text-emerald-200 break-words ${
                              blurred ? 'tasmi-blur' : 'tasmi-revealed'
                            }`}
                          >
                            {verb.forms}
                          </span>
                        </div>

                        <div className="hidden sm:block sm:col-span-3">
                          <span
                            className={`text-sm font-medium text-mushaf-ink dark:text-mushaf-nightIvory ${
                              blurred ? 'tasmi-blur' : 'tasmi-revealed'
                            }`}
                          >
                            {verb.meaning}
                          </span>
                        </div>

                        <div className="shrink-0 sm:col-span-2 sm:text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSpeak(verb.speakText);
                            }}
                            aria-label={`${verb.speakText} উচ্চারণ শুনুন`}
                            className="min-h-[34px] px-2.5 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-white dark:bg-mushaf-nightBg text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 hover:bg-amber-50 dark:hover:bg-amber-950/60 active:scale-95 transition-all"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>শুনুন</span>
                          </button>
                        </div>
                      </div>

                      {/* Mobile Meaning Line */}
                      <div className="mt-1 pl-9 sm:hidden">
                        <span
                          className={`text-xs font-medium text-mushaf-muted dark:text-mushaf-nightMuted ${
                            blurred ? 'tasmi-blur' : 'tasmi-revealed'
                          }`}
                        >
                          অর্থ: <strong className="text-mushaf-ink dark:text-mushaf-nightIvory">{verb.meaning}</strong>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ))
      )}
    </div>
  );
};
