import React from 'react';
import { Eye, Volume2 } from 'lucide-react';
import type { AyatRule } from '../types/mushaf';
import { InlineRichText } from './InlineRichText';

interface AyatRuleCardProps {
  readonly rule: AyatRule;
  readonly tasmiMode: boolean;
  readonly isRevealed: boolean;
  readonly onToggleReveal: (id: string) => void;
  readonly onSpeak: (text: string) => void;
}

export const AyatRuleCard: React.FC<AyatRuleCardProps> = ({
  rule,
  tasmiMode,
  isRevealed,
  onToggleReveal,
  onSpeak
}) => {
  const blurred = tasmiMode && !isRevealed;

  const handleCardClick = (): void => {
    if (tasmiMode) {
      onToggleReveal(rule.id);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      role={tasmiMode ? 'button' : undefined}
      tabIndex={tasmiMode ? 0 : undefined}
      onKeyDown={
        tasmiMode
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleReveal(rule.id);
              }
            }
          : undefined
      }
      className={`rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder border-l-4 border-l-mushaf-emerald dark:border-l-emerald-500 bg-mushaf-card dark:bg-mushaf-nightCard p-3.5 sm:p-4 mb-3 shadow-sm transition-all ${
        tasmiMode
          ? 'cursor-pointer hover:border-mushaf-gold dark:hover:border-amber-500 active:scale-[0.995]'
          : ''
      }`}
    >
      {/* Header Row: Circular Gold-Bordered Bangla Badge + Bold Bangla Title */}
      <div className="flex items-start justify-between gap-2.5 mb-2">
        <div className="flex items-start gap-3 min-w-0">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-mushaf-emerald dark:bg-emerald-800 border-2 border-mushaf-goldBorder dark:border-amber-400 text-white font-serif font-bold text-sm inline-flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
          >
            {rule.badge}
          </span>
          <h3 className="font-serif text-[1.06rem] sm:text-[1.12rem] font-bold text-mushaf-emerald dark:text-emerald-300 leading-snug break-words">
            {rule.title}
          </h3>
        </div>

        {tasmiMode && (
          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-950/70 border border-mushaf-goldBorder dark:border-amber-700/60 px-2 py-0.5 text-[0.72rem] font-semibold text-amber-900 dark:text-amber-300">
            <Eye className="w-3 h-3" />
            {isRevealed ? 'দেখানো' : 'দেখুন'}
          </span>
        )}
      </div>

      {/* Recall Target Body */}
      <div className={blurred ? 'tasmi-blur' : 'tasmi-revealed'}>
        {/* Highlighted Formula Pill */}
        {rule.formulaHighlight && (
          <div className="mb-2">
            <span className="inline-block rounded-md border border-mushaf-goldBorder dark:border-amber-700/60 bg-mushaf-sage dark:bg-mushaf-nightSurface px-2.5 py-1 font-en text-[0.88rem] font-bold text-mushaf-emerald dark:text-amber-300 break-words">
              সূত্র: {rule.formulaHighlight}
            </span>
          </div>
        )}

        {/* Short Cue Lines */}
        {rule.lines && rule.lines.length > 0 && (
          <div className="space-y-1.5 text-[0.96rem]">
            {rule.lines.map((line, i) => (
              <p key={i} className="m-0 leading-relaxed break-words">
                {line.label && (
                  <span className="font-bold text-mushaf-emerald dark:text-emerald-300 mr-1.5">
                    {line.label}
                  </span>
                )}
                <InlineRichText segments={line.segments} />
              </p>
            ))}
          </div>
        )}

        {/* Structured Bullets */}
        {rule.bullets && rule.bullets.length > 0 && (
          <ul className="mt-1.5 mb-2 pl-4 space-y-1.5 list-disc text-[0.95rem]">
            {rule.bullets.map((bullet, i) => (
              <li key={i} className="leading-relaxed break-words">
                {bullet.prefix && (
                  <strong className="font-bold text-mushaf-ink dark:text-mushaf-nightIvory mr-1.5">
                    {bullet.prefix}
                  </strong>
                )}
                <InlineRichText segments={bullet.segments} />
              </li>
            ))}
          </ul>
        )}

        {/* Warm Example Box with Bangla Meaning + Audio Speak Button */}
        {rule.example && (
          <div className="mt-2.5 rounded-r-lg border-l-[3px] border-l-mushaf-gold dark:border-l-amber-400 bg-mushaf-warm dark:bg-mushaf-nightWarm px-3 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1 text-[0.93rem] leading-relaxed break-words">
              <span className="font-bold text-mushaf-gold dark:text-amber-400 mr-1.5">উদা:</span>
              <span className="font-en font-semibold text-[#0f3d21] dark:text-emerald-200">
                {rule.example.english}
              </span>
              {rule.example.bangla && (
                <span className="block sm:inline sm:ml-1.5 text-[0.9rem] text-mushaf-muted dark:text-mushaf-nightMuted">
                  ({rule.example.bangla})
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSpeak(rule.example?.speakText ?? '');
              }}
              aria-label={`ইংরেজি উচ্চারণ শুনুন: ${rule.example.speakText}`}
              className="min-h-[36px] px-3 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-white dark:bg-mushaf-nightCard text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 hover:bg-amber-50 dark:hover:bg-amber-950/50 active:scale-95 transition-all"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>শুনুন</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
