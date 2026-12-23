import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Flame,
  Gauge,
  Layers,
  Sparkles,
  Volume2
} from 'lucide-react';
import { MANZILS } from '../data/manzils';
import type {
  AppropriatePrepositionItem,
  ManzilContentBlock,
  ManzilData,
  SpeechSpeed,
  TenseRow,
  TrackerDayProgress,
  TransformationRow
} from '../types/mushaf';
import { toBanglaDigits } from '../utils/bangla';
import { AyatRuleCard } from './AyatRuleCard';
import { InlineRichText } from './InlineRichText';
import { StudyTimer } from './StudyTimer';
import { VerbRhythmList } from './VerbRhythmList';

interface ManzilReaderProps {
  readonly activeManzilId: string;
  readonly showAllManzils: boolean;
  readonly tasmiMode: boolean;
  readonly isTasmiDedicatedTab: boolean;
  readonly speechSpeed: SpeechSpeed;
  readonly streakCount: number;
  readonly tracker: Readonly<Record<string, TrackerDayProgress>>;
  readonly revealedIds: ReadonlySet<string>;
  readonly allRevealed: boolean;
  readonly onSelectManzil: (id: string) => void;
  readonly onToggleShowAll: () => void;
  readonly onToggleManzilDone: (id: string) => void;
  readonly onToggleReveal: (id: string) => void;
  readonly onToggleRevealAll: () => void;
  readonly onToggleSpeechSpeed: () => void;
  readonly onSpeak: (text: string) => void;
  readonly onTimerComplete: () => void;
}

export const ManzilReader: React.FC<ManzilReaderProps> = ({
  activeManzilId,
  showAllManzils,
  tasmiMode,
  isTasmiDedicatedTab,
  speechSpeed,
  streakCount,
  tracker,
  revealedIds,
  allRevealed,
  onSelectManzil,
  onToggleShowAll,
  onToggleManzilDone,
  onToggleReveal,
  onToggleRevealAll,
  onToggleSpeechSpeed,
  onSpeak,
  onTimerComplete
}) => {
  // Compute Sobok, Sat-Sobok, and overall progress
  let completedCount = 0;
  let nextSobokManzil: ManzilData | null = null;

  for (const m of MANZILS) {
    if (tracker[m.id]?.sobok) {
      completedCount++;
    } else if (!nextSobokManzil) {
      nextSobokManzil = m;
    }
  }

  // Previous 2-3 Manzils relative to today's Sobok (or last 3 Manzils if all 10 completed)
  const targetOrder = nextSobokManzil ? nextSobokManzil.order : 11;
  const satSobokManzils = MANZILS.filter(
    (m) => m.order < targetOrder && m.order >= Math.max(1, targetOrder - 3)
  );

  const visibleManzils = showAllManzils
    ? MANZILS
    : MANZILS.filter((m) => m.id === activeManzilId);

  const currentIdx = MANZILS.findIndex((m) => m.id === activeManzilId);

  const renderTenseTable = (rows: readonly TenseRow[]): React.ReactNode => {
    return (
      <div className="space-y-3 mb-4">
        {/* Desktop 4-Column Mushaf Table */}
        <div className="hidden md:block rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard overflow-hidden shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-mushaf-emerald text-white border-b-2 border-mushaf-gold text-left text-sm">
                <th className="p-3 w-[22%]">Tense-এর নাম</th>
                <th className="p-3 w-[30%]">মূল গঠন সূত্র (Structure)</th>
                <th className="p-3 w-[24%]">চেনার উপায় (চিহ্ন)</th>
                <th className="p-3 w-[24%]">আদর্শ উদাহরণ (Model)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mushaf-sageBorder dark:divide-mushaf-nightBorder text-sm">
              {rows.map((row, i) => {
                const isRevealed = revealedIds.has(row.id);
                const blurred = tasmiMode && !isRevealed;
                return (
                  <tr
                    key={row.id}
                    onClick={() => {
                      if (tasmiMode) onToggleReveal(row.id);
                    }}
                    className={`${
                      i % 2 === 1
                        ? 'bg-mushaf-sage/75 dark:bg-mushaf-nightSurface/60'
                        : 'bg-mushaf-card dark:bg-mushaf-nightCard'
                    } ${tasmiMode ? 'cursor-pointer hover:bg-amber-50/70 dark:hover:bg-amber-950/30' : ''}`}
                  >
                    <td className="p-3 align-top">
                      <strong className="text-mushaf-emerald dark:text-emerald-300 block">
                        {row.number}. {row.nameEn}
                      </strong>
                      <span className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
                        {row.nameBn}
                      </span>
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <InlineRichText segments={row.structure} />
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <InlineRichText segments={row.clues} />
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-en font-semibold text-[#0f3d21] dark:text-emerald-200">
                          {row.modelEn}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSpeak(row.speakText);
                          }}
                          className="min-h-[32px] px-2.5 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-white dark:bg-mushaf-nightBg text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>শুনুন</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Ayat-Style Tense Cards (Zero Horizontal Overflow) */}
        <div className="md:hidden space-y-3">
          {rows.map((row) => {
            const isRevealed = revealedIds.has(row.id);
            const blurred = tasmiMode && !isRevealed;
            return (
              <article
                key={row.id}
                onClick={() => {
                  if (tasmiMode) onToggleReveal(row.id);
                }}
                className={`rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder border-l-4 border-l-mushaf-emerald dark:border-l-emerald-500 bg-mushaf-card dark:bg-mushaf-nightCard p-3.5 shadow-sm ${
                  tasmiMode ? 'cursor-pointer active:scale-[0.995]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-mushaf-emerald dark:bg-emerald-800 border-2 border-mushaf-goldBorder dark:border-amber-400 text-white font-serif font-bold text-sm inline-flex items-center justify-center shrink-0">
                      {row.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-base text-mushaf-emerald dark:text-emerald-300 leading-tight">
                        {row.nameEn}
                      </h3>
                      <span className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
                        {row.nameBn}
                      </span>
                    </div>
                  </div>
                  {tasmiMode && (
                    <span className="text-[0.72rem] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-mushaf-goldBorder dark:border-amber-700/60 shrink-0">
                      {isRevealed ? 'দেখানো' : 'দেখুন'}
                    </span>
                  )}
                </div>

                <div className={`space-y-1.5 text-[0.94rem] ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                  <div className="rounded-md border border-mushaf-goldBorder dark:border-amber-700/60 bg-mushaf-sage dark:bg-mushaf-nightSurface px-2.5 py-1.5">
                    <span className="font-bold text-mushaf-emerald dark:text-amber-300 mr-1.5">
                      গঠন:
                    </span>
                    <InlineRichText segments={row.structure} />
                  </div>
                  <p className="m-0 leading-relaxed">
                    <span className="font-bold text-mushaf-emerald dark:text-emerald-300 mr-1.5">
                      চিহ্ন:
                    </span>
                    <InlineRichText segments={row.clues} />
                  </p>
                  <div className="rounded-r-lg border-l-[3px] border-l-mushaf-gold dark:border-l-amber-400 bg-mushaf-warm dark:bg-mushaf-nightWarm px-3 py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className="font-bold text-mushaf-gold dark:text-amber-400 mr-1.5">
                        উদা:
                      </span>
                      <span className="font-en font-semibold text-[#0f3d21] dark:text-emerald-200 break-words">
                        {row.modelEn}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeak(row.speakText);
                      }}
                      className="min-h-[36px] px-3 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-white dark:bg-mushaf-nightCard text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>শুনুন</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTransformationTable = (rows: readonly TransformationRow[]): React.ReactNode => {
    return (
      <div className="space-y-3 mb-4">
        {/* Desktop Table */}
        <div className="hidden md:block rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard overflow-hidden shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-mushaf-emerald text-white border-b-2 border-mushaf-gold text-left text-sm">
                <th className="p-3 w-[19%]">বাক্যের অর্থ / ভাব</th>
                <th className="p-3 w-[27%]">Simple (১টি Finite Verb)</th>
                <th className="p-3 w-[27%]">Complex (Main + Sub Clause)</th>
                <th className="p-3 w-[27%]">Compound (And / But / Or)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mushaf-sageBorder dark:divide-mushaf-nightBorder text-sm">
              {rows.map((row, i) => {
                const isRevealed = revealedIds.has(row.id);
                const blurred = tasmiMode && !isRevealed;
                return (
                  <tr
                    key={row.id}
                    onClick={() => {
                      if (tasmiMode) onToggleReveal(row.id);
                    }}
                    className={`${
                      i % 2 === 1
                        ? 'bg-mushaf-sage/75 dark:bg-mushaf-nightSurface/60'
                        : 'bg-mushaf-card dark:bg-mushaf-nightCard'
                    } ${tasmiMode ? 'cursor-pointer hover:bg-amber-50/70 dark:hover:bg-amber-950/30' : ''}`}
                  >
                    <td className="p-3 align-top">
                      <strong className="text-mushaf-emerald dark:text-emerald-300">
                        {row.meaningBold}
                      </strong>{' '}
                      <span className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
                        {row.meaningNote}
                      </span>
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <InlineRichText segments={row.simple} />
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <InlineRichText segments={row.complex} />
                    </td>
                    <td className={`p-3 align-top ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                      <InlineRichText segments={row.compound} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Transformation Cards */}
        <div className="md:hidden space-y-3">
          {rows.map((row) => {
            const isRevealed = revealedIds.has(row.id);
            const blurred = tasmiMode && !isRevealed;
            return (
              <article
                key={row.id}
                onClick={() => {
                  if (tasmiMode) onToggleReveal(row.id);
                }}
                className={`rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder border-l-4 border-l-mushaf-gold bg-mushaf-card dark:bg-mushaf-nightCard p-3.5 shadow-sm ${
                  tasmiMode ? 'cursor-pointer active:scale-[0.995]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="font-serif font-bold text-base text-mushaf-emerald dark:text-amber-300">
                    {row.meaningBold}{' '}
                    <span className="font-sans text-xs font-medium text-mushaf-muted dark:text-mushaf-nightMuted">
                      {row.meaningNote}
                    </span>
                  </div>
                  {tasmiMode && (
                    <span className="text-[0.72rem] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-mushaf-goldBorder dark:border-amber-700/60">
                      {isRevealed ? 'দেখানো' : 'দেখুন'}
                    </span>
                  )}
                </div>

                <div className={`space-y-1.5 text-sm ${blurred ? 'tasmi-blur' : 'tasmi-revealed'}`}>
                  <div className="rounded-lg bg-mushaf-sage/75 dark:bg-mushaf-nightSurface px-2.5 py-1.5">
                    <span className="font-bold text-mushaf-emerald dark:text-emerald-300 mr-1.5">
                      Simple:
                    </span>
                    <InlineRichText segments={row.simple} />
                  </div>
                  <div className="rounded-lg bg-mushaf-warm dark:bg-mushaf-nightWarm px-2.5 py-1.5">
                    <span className="font-bold text-mushaf-gold dark:text-amber-400 mr-1.5">
                      Complex:
                    </span>
                    <InlineRichText segments={row.complex} />
                  </div>
                  <div className="rounded-lg bg-mushaf-sage/75 dark:bg-mushaf-nightSurface px-2.5 py-1.5">
                    <span className="font-bold text-mushaf-emerald dark:text-emerald-300 mr-1.5">
                      Compound:
                    </span>
                    <InlineRichText segments={row.compound} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  };

  const renderPrepCell = (item: AppropriatePrepositionItem): React.ReactNode => {
    const cellId = `prep-item-${item.id}`;
    const isRevealed = revealedIds.has(cellId);
    const blurred = tasmiMode && !isRevealed;

    return (
      <div
        key={item.id}
        onClick={() => {
          if (tasmiMode) onToggleReveal(cellId);
        }}
        role={tasmiMode ? 'button' : undefined}
        tabIndex={tasmiMode ? 0 : undefined}
        onKeyDown={
          tasmiMode
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggleReveal(cellId);
                }
              }
            : undefined
        }
        className={`px-3 py-2.5 flex items-center justify-between gap-2 ${
          tasmiMode ? 'cursor-pointer hover:bg-amber-50/70 dark:hover:bg-amber-950/30' : ''
        }`}
      >
        <div className="min-w-0 flex-1 text-sm leading-snug break-words">
          <strong className="text-mushaf-emerald dark:text-amber-300 mr-1.5">
            {item.banglaNumber}.
          </strong>
          <span className={blurred ? 'tasmi-blur' : 'tasmi-revealed'}>
            <InlineRichText segments={item.segments} />
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSpeak(item.speakText);
          }}
          aria-label={`${item.speakText} উচ্চারণ শুনুন`}
          className="min-h-[32px] px-2.5 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-white dark:bg-mushaf-nightBg text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 shrink-0"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>শুনুন</span>
        </button>
      </div>
    );
  };

  const renderBlock = (block: ManzilContentBlock, index: number): React.ReactNode => {
    if (block.type === 'rules') {
      return (
        <div key={index}>
          {block.rules.map((rule) => (
            <AyatRuleCard
              key={rule.id}
              rule={rule}
              tasmiMode={tasmiMode}
              isRevealed={revealedIds.has(rule.id)}
              onToggleReveal={onToggleReveal}
              onSpeak={onSpeak}
            />
          ))}
        </div>
      );
    }

    if (block.type === 'tense-table') {
      return <React.Fragment key={index}>{renderTenseTable(block.rows)}</React.Fragment>;
    }

    if (block.type === 'transformation-table') {
      return <React.Fragment key={index}>{renderTransformationTable(block.rows)}</React.Fragment>;
    }

    if (block.type === 'appropriate-prepositions') {
      const leftList = block.pairs.map((p) => p[0]);
      const rightList = block.pairs.map((p) => p[1]);

      return (
        <section key={index} className="my-4 space-y-2.5">
          <h3 className="font-serif text-base sm:text-lg font-bold text-mushaf-emerald dark:text-amber-300 pb-1.5 border-b-2 border-mushaf-goldBorder dark:border-amber-700/60">
            {block.heading}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard overflow-hidden shadow-sm">
              <div className="bg-mushaf-emerald text-white text-xs sm:text-sm font-bold px-3.5 py-2 border-b-2 border-mushaf-gold">
                {block.leftColumnTitle}
              </div>
              <div className="divide-y divide-mushaf-sageBorder dark:divide-mushaf-nightBorder">
                {leftList.map((item) => renderPrepCell(item))}
              </div>
            </div>

            <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard overflow-hidden shadow-sm">
              <div className="bg-mushaf-emerald text-white text-xs sm:text-sm font-bold px-3.5 py-2 border-b-2 border-mushaf-gold">
                {block.rightColumnTitle}
              </div>
              <div className="divide-y divide-mushaf-sageBorder dark:divide-mushaf-nightBorder">
                {rightList.map((item) => renderPrepCell(item))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (block.type === 'verbs-chart') {
      return (
        <VerbRhythmList
          key={index}
          tasmiMode={tasmiMode}
          revealedIds={revealedIds}
          onToggleReveal={onToggleReveal}
          onSpeak={onSpeak}
        />
      );
    }

    return null;
  };

  return (
    <div className="space-y-3.5">
      {/* Daily Sobok, Sat-Sobok & Amukhta Dashboard Banner */}
      <section
        aria-label="আজকের হিফজ ড্যাশবোর্ড"
        className="rounded-2xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-sage/85 dark:bg-mushaf-nightCard p-3.5 shadow-sm space-y-2.5"
      >
        {/* Top Row: Progress Count + Bar + Streak Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-mushaf-emerald dark:text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-mushaf-ink dark:text-mushaf-nightIvory">
              হিফজ অগ্রগতি: {toBanglaDigits(completedCount)} / ১০ মঞ্জিল
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/70 border border-mushaf-goldBorder dark:border-amber-700/60 px-2.5 py-0.5 text-xs font-bold text-amber-900 dark:text-amber-300">
            <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>ধারাবাহিকতা: {toBanglaDigits(streakCount)} দিন</span>
          </div>
        </div>

        <div
          className="h-2.5 w-full rounded-full bg-[#d9e6de] dark:bg-mushaf-nightBg overflow-hidden"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={10}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-mushaf-emeraldHover to-mushaf-gold transition-all duration-300"
            style={{ width: `${completedCount * 10}%` }}
          />
        </div>

        {/* Today's Sobok & Today's Sat-Sobok Quick Jump Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
          <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightSurface px-3 py-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[0.72rem] font-bold uppercase tracking-wide text-mushaf-gold dark:text-amber-400 block">
                আজকের সবক
              </span>
              {nextSobokManzil ? (
                <button
                  type="button"
                  onClick={() => onSelectManzil(nextSobokManzil.id)}
                  className="text-left text-xs sm:text-sm font-bold text-mushaf-emerald dark:text-emerald-300 hover:underline truncate block"
                >
                  {nextSobokManzil.shortTitle}: {nextSobokManzil.topicSummary}
                </button>
              ) : (
                <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  মাশাআল্লাহ! ১০ মঞ্জিল খতম সম্পন্ন
                </span>
              )}
            </div>
            {nextSobokManzil && (
              <button
                type="button"
                onClick={() => onSelectManzil(nextSobokManzil.id)}
                className="min-h-[32px] px-2.5 py-1 rounded-lg bg-mushaf-emerald text-white text-xs font-semibold shrink-0"
              >
                পড়ুন
              </button>
            )}
          </div>

          <div className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightSurface px-3 py-2">
            <span className="text-[0.72rem] font-bold uppercase tracking-wide text-mushaf-muted dark:text-mushaf-nightMuted block mb-1">
              আজকের সাত-সবক (পূর্ববর্তী ২–৩ মঞ্জিল)
            </span>
            {satSobokManzils.length === 0 ? (
              <span className="text-xs text-mushaf-muted dark:text-mushaf-nightMuted">
                ১ম মঞ্জিল শেষে ২য় দিন থেকে সাত-সবক শুরু হবে
              </span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {satSobokManzils.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectManzil(m.id)}
                    className="px-2 py-0.5 rounded-md border border-mushaf-goldBorder dark:border-amber-700/60 bg-mushaf-warm dark:bg-mushaf-nightWarm text-xs font-bold text-mushaf-emerald dark:text-amber-300 hover:border-mushaf-gold"
                  >
                    {m.shortTitle}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Utility Bar: Audio Speed Toggle + 30-Minute Study Timer + Show All Manzils */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSpeechSpeed}
              title="ইংরেজি উচ্চারণের গতি পরিবর্তন করুন"
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightSurface text-xs sm:text-sm font-semibold text-mushaf-ink dark:text-mushaf-nightIvory inline-flex items-center gap-1.5 shadow-sm hover:border-mushaf-emerald"
            >
              <Gauge className="w-4 h-4 text-mushaf-emerald dark:text-emerald-400 shrink-0" />
              <span>গতি: {speechSpeed === 0.75 ? 'ধীর 0.75x' : 'স্বাভাবিক 1.0x'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleShowAll}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors ${
                showAllManzils
                  ? 'bg-mushaf-emerald border-mushaf-emerald text-white'
                  : 'bg-mushaf-card dark:bg-mushaf-nightSurface border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-emerald dark:text-emerald-300'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span>সব মঞ্জিল</span>
            </button>
          </div>

          <StudyTimer onComplete={onTimerComplete} />
        </div>
      </section>

      {/* Manzil Navigation Pill Strip */}
      <nav aria-label="মঞ্জিল নেভিগেশন" className="-mx-1 px-1">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {MANZILS.map((m) => {
            const isActive = !showAllManzils && activeManzilId === m.id;
            const isDone = Boolean(tracker[m.id]?.sobok);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectManzil(m.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-bold whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 transition-all active:scale-95 ${
                  isActive
                    ? 'bg-mushaf-emerald border-mushaf-emerald text-white shadow-sm'
                    : isDone
                      ? 'bg-mushaf-card dark:bg-mushaf-nightCard border-emerald-600 dark:border-emerald-500 text-mushaf-emerald dark:text-emerald-300'
                      : 'bg-mushaf-card dark:bg-mushaf-nightCard border-mushaf-sageBorder dark:border-mushaf-nightBorder text-mushaf-emerald dark:text-mushaf-nightIvory hover:bg-mushaf-sage dark:hover:bg-mushaf-nightSurface'
                }`}
              >
                {isDone && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-amber-300' : 'bg-emerald-600 dark:bg-emerald-400'
                    }`}
                  />
                )}
                <span>{m.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Tasmi Mode Active Banner */}
      {tasmiMode && (
        <div className="rounded-xl border border-mushaf-goldBorder dark:border-amber-600/70 border-l-4 border-l-mushaf-gold bg-mushaf-goldLight dark:bg-amber-950/50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-amber-950 dark:text-amber-200">
          <div className="text-xs sm:text-sm leading-snug flex-1 min-w-[200px]">
            <strong>
              {isTasmiDedicatedTab
                ? 'তাসমি পরীক্ষা প্যানেল চালু:'
                : 'তাসমি (না দেখে শোনানো) মোড চালু:'}
            </strong>{' '}
            সূত্র ও উদাহরণ ঝাপসা করা আছে। মুখস্থ বলার পর যেকোনো কার্ড বা সারিতে ট্যাপ করে মিলিয়ে নিন।
          </div>
          <button
            type="button"
            onClick={onToggleRevealAll}
            className="min-h-[36px] px-3 py-1 rounded-lg bg-mushaf-gold hover:bg-amber-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
          >
            {allRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{allRevealed ? 'সব লুকান' : 'সব দেখান'}</span>
          </button>
        </div>
      )}

      {/* Active Manzil Sections */}
      <div className="space-y-8">
        {visibleManzils.map((manzil) => {
          const isDone = Boolean(tracker[manzil.id]?.sobok);
          return (
            <section key={manzil.id} id={`manzil-${manzil.id}`} className="space-y-3.5">
              {/* Emerald & Gold Mushaf Header Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-mushaf-emerald to-[#1b6b3a] text-white p-4 sm:p-5 border-b-4 border-mushaf-gold shadow-md flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-amber-200 mb-0.5">
                    {manzil.metaBanner}
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold leading-snug m-0 break-words">
                    {manzil.fullTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleManzilDone(manzil.id)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl border-[1.5px] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-all active:scale-95 shrink-0 ${
                    isDone
                      ? 'bg-emerald-600 border-emerald-200 text-white shadow-sm'
                      : 'bg-white/15 border-amber-200 text-white hover:bg-white/25'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{isDone ? 'মুখস্থ সম্পন্ন' : 'মুখস্থ সম্পন্ন চিহ্নিত করুন'}</span>
                </button>
              </div>

              {/* Content Blocks */}
              <div>{manzil.blocks.map((block, idx) => renderBlock(block, idx))}</div>
            </section>
          );
        })}
      </div>

      {/* Previous / Next Manzil Step Navigation */}
      {!showAllManzils && (
        <div className="pt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx <= 0}
            onClick={() => {
              const prev = MANZILS[currentIdx - 1];
              if (prev) onSelectManzil(prev.id);
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl border-[1.5px] border-mushaf-emerald dark:border-emerald-500 bg-mushaf-card dark:bg-mushaf-nightCard text-mushaf-emerald dark:text-emerald-300 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-mushaf-emerald hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>পূর্ববর্তী মঞ্জিল</span>
          </button>

          <button
            type="button"
            disabled={currentIdx < 0 || currentIdx >= MANZILS.length - 1}
            onClick={() => {
              const next = MANZILS[currentIdx + 1];
              if (next) onSelectManzil(next.id);
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl border-[1.5px] border-mushaf-emerald dark:border-emerald-500 bg-mushaf-card dark:bg-mushaf-nightCard text-mushaf-emerald dark:text-emerald-300 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-mushaf-emerald hover:text-white transition-colors"
          >
            <span>পরবর্তী মঞ্জিল</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
