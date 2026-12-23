import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface TasmiToggleProps {
  readonly tasmiMode: boolean;
  readonly onToggle: () => void;
}

export const TasmiToggle: React.FC<TasmiToggleProps> = ({ tasmiMode, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={tasmiMode}
      title="না দেখে শোনানোর অনুশীলন (তাসমি মোড)"
      className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-all active:scale-95 ${
        tasmiMode
          ? 'bg-amber-600 border-amber-200 text-white shadow-sm'
          : 'bg-white/15 border-white/30 text-white hover:bg-white/25'
      }`}
    >
      {tasmiMode ? <EyeOff className="w-4 h-4 shrink-0" /> : <Eye className="w-4 h-4 shrink-0" />}
      <span>তাসমি</span>
    </button>
  );
};
