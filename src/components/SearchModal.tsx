import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, Volume2, X } from 'lucide-react';
import { SEARCH_INDEX, type SearchDocument } from '../data/searchIndex';
import { toBanglaDigits } from '../utils/bangla';

interface SearchModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onSelectResult: (manzilId: string) => void;
  readonly onSpeak: (text: string) => void;
}

const QUICK_SUGGESTIONS: readonly string[] = [
  'Noun',
  'Present Perfect',
  'It is high time',
  'Voice',
  'Preposition',
  'Tag Question',
  'Break',
  'সততা'
];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
  onSpeak
}) => {
  const [query, setQuery] = useState<string>('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const results: readonly SearchDocument[] = useMemo(() => {
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter((doc) =>
      tokens.every((tok) => doc.searchBlob.includes(tok))
    ).slice(0, 50);
  }, [trimmed]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-2 sm:p-4 pt-safe"
      role="dialog"
      aria-modal="true"
      aria-label="মুসহাফ অনুসন্ধান"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-paper dark:bg-mushaf-nightBg shadow-2xl flex flex-col overflow-hidden mt-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input Header */}
        <div className="p-3.5 bg-mushaf-emerald text-white border-b-2 border-mushaf-gold flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-emerald-900 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="বাংলা বা ইংরেজি যেকোনো সূত্র, উদাহরণ বা Verb খুঁজুন..."
              className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl bg-white text-mushaf-ink text-sm font-medium placeholder:text-mushaf-muted/75 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="মুছুন"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-mushaf-muted hover:bg-mushaf-sage"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold shrink-0"
          >
            বন্ধ
          </button>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          {!trimmed ? (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-mushaf-muted dark:text-mushaf-nightMuted m-0">
                ১০টি মঞ্জিলের সকল গ্রামার সূত্র, ১২টি Tense, ৩০টি Appropriate Preposition এবং ১০০টি Verb-এর মধ্য থেকে তাৎক্ষণিক খুঁজুন:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SUGGESTIONS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="min-h-[36px] px-3 py-1.5 rounded-full border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard text-xs font-bold text-mushaf-emerald dark:text-emerald-300 hover:border-mushaf-gold"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-mushaf-muted dark:text-mushaf-nightMuted">
              “{query}” দিয়ে কোনো সূত্র বা শব্দ পাওয়া যায়নি।
            </div>
          ) : (
            <>
              <div className="text-xs font-bold text-mushaf-muted dark:text-mushaf-nightMuted">
                ফলাফল পাওয়া গেছে: {toBanglaDigits(results.length)}টি
              </div>

              <div className="space-y-2.5">
                {results.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-xl border border-mushaf-sageBorder dark:border-mushaf-nightBorder bg-mushaf-card dark:bg-mushaf-nightCard p-3 shadow-sm hover:border-mushaf-emerald transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="rounded-md bg-mushaf-emerald text-white text-[0.72rem] font-bold px-2 py-0.5">
                          {doc.manzilShort}
                        </span>
                        <span className="text-xs font-semibold text-mushaf-gold dark:text-amber-400">
                          {doc.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {doc.speakText && (
                          <button
                            type="button"
                            onClick={() => onSpeak(doc.speakText ?? '')}
                            className="min-h-[32px] px-2.5 py-1 rounded-full border border-mushaf-goldBorder dark:border-amber-600/70 bg-mushaf-warm dark:bg-mushaf-nightWarm text-mushaf-gold dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>শুনুন</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onSelectResult(doc.manzilId);
                            onClose();
                          }}
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-mushaf-emerald text-white text-xs font-bold inline-flex items-center gap-1"
                        >
                          <span>মঞ্জিলে যান</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="font-serif font-bold text-sm sm:text-base text-mushaf-emerald dark:text-emerald-300 break-words">
                      {doc.badge}. {doc.title}
                    </div>
                    <p className="m-0 mt-1 text-xs text-mushaf-muted dark:text-mushaf-nightMuted leading-relaxed break-words">
                      {doc.snippet}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
