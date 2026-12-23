import React from 'react';
import type { InlineSegment } from '../types/mushaf';

interface InlineRichTextProps {
  readonly segments: readonly InlineSegment[];
}

export const InlineRichText: React.FC<InlineRichTextProps> = ({ segments }) => {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'en') {
          return (
            <span
              key={idx}
              className="font-en font-semibold text-[#0f3d21] dark:text-emerald-300 break-words"
            >
              {seg.text}
            </span>
          );
        }
        if (seg.kind === 'formula') {
          return (
            <span
              key={idx}
              className="inline-block rounded-md border border-mushaf-sageBorder dark:border-emerald-700/70 bg-mushaf-sage dark:bg-emerald-950/80 px-2 py-0.5 my-0.5 font-en text-[0.92em] font-bold text-mushaf-emerald dark:text-amber-300 break-words"
            >
              {seg.text}
            </span>
          );
        }
        if (seg.kind === 'bold') {
          return (
            <strong key={idx} className="font-bold text-mushaf-ink dark:text-mushaf-nightIvory">
              {seg.text}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      })}
    </>
  );
};
