import type { InlineSegment } from '../types/mushaf';
import { MANZILS } from './manzils';
import { VERB_GROUPS } from './verbs';

export interface SearchDocument {
  readonly id: string;
  readonly manzilId: string;
  readonly manzilShort: string;
  readonly category: string;
  readonly badge: string;
  readonly title: string;
  readonly snippet: string;
  readonly speakText?: string;
  readonly searchBlob: string;
}

function segmentsToText(segments: readonly InlineSegment[]): string {
  return segments.map((s) => s.text).join('');
}

function buildSearchIndex(): readonly SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const manzil of MANZILS) {
    for (const block of manzil.blocks) {
      if (block.type === 'rules') {
        for (const rule of block.rules) {
          const lineTexts = (rule.lines ?? []).map(
            (l) => `${l.label ? `${l.label} ` : ''}${segmentsToText(l.segments)}`
          );
          const bulletTexts = (rule.bullets ?? []).map(
            (b) => `${b.prefix ? `${b.prefix} ` : ''}${segmentsToText(b.segments)}`
          );
          const exText = rule.example
            ? `${rule.example.english} ${rule.example.bangla ?? ''}`
            : '';
          const combined = [...lineTexts, ...bulletTexts].join(' • ');
          const searchBlob = `${manzil.shortTitle} ${manzil.fullTitle} ${rule.title} ${rule.formulaHighlight ?? ''} ${combined} ${exText}`.toLowerCase();

          docs.push({
            id: rule.id,
            manzilId: manzil.id,
            manzilShort: manzil.shortTitle,
            category: manzil.topicSummary,
            badge: rule.badge,
            title: rule.title,
            snippet: rule.example
              ? `${combined.slice(0, 140)}${combined.length > 140 ? '...' : ''} — উদা: ${rule.example.english}`
              : combined,
            speakText: rule.example?.speakText,
            searchBlob
          });
        }
      } else if (block.type === 'tense-table') {
        for (const row of block.rows) {
          const structureText = segmentsToText(row.structure);
          const cluesText = segmentsToText(row.clues);
          const snippet = `গঠন: ${structureText} • চিহ্ন: ${cluesText} • উদা: ${row.modelEn}`;
          docs.push({
            id: row.id,
            manzilId: manzil.id,
            manzilShort: manzil.shortTitle,
            category: 'Tense (১২টি সূত্র)',
            badge: row.number,
            title: `${row.nameEn} (${row.nameBn})`,
            snippet,
            speakText: row.speakText,
            searchBlob: `${manzil.shortTitle} ${row.nameEn} ${row.nameBn} ${structureText} ${cluesText} ${row.modelEn}`.toLowerCase()
          });
        }
      } else if (block.type === 'transformation-table') {
        for (const row of block.rows) {
          const s = segmentsToText(row.simple);
          const cx = segmentsToText(row.complex);
          const cp = segmentsToText(row.compound);
          const snippet = `Simple: ${s} • Complex: ${cx} • Compound: ${cp}`;
          docs.push({
            id: row.id,
            manzilId: manzil.id,
            manzilShort: manzil.shortTitle,
            category: 'Transformation চার্ট',
            badge: row.meaningBold.split('.')[0] ?? '•',
            title: `${row.meaningBold} ${row.meaningNote}`,
            snippet,
            searchBlob: `${manzil.shortTitle} transformation ${row.meaningBold} ${row.meaningNote} ${s} ${cx} ${cp}`.toLowerCase()
          });
        }
      } else if (block.type === 'appropriate-prepositions') {
        for (const [left, right] of block.pairs) {
          for (const item of [left, right]) {
            const text = segmentsToText(item.segments);
            docs.push({
              id: `prep-${item.id}`,
              manzilId: manzil.id,
              manzilShort: manzil.shortTitle,
              category: 'Appropriate Preposition',
              badge: item.banglaNumber,
              title: text,
              snippet: `৭ম মঞ্জিল • Appropriate Preposition #${item.banglaNumber}`,
              speakText: item.speakText,
              searchBlob: `${manzil.shortTitle} appropriate preposition ${text} ${item.speakText}`.toLowerCase()
            });
          }
        }
      }
    }
  }

  for (const group of VERB_GROUPS) {
    for (const verb of group.items) {
      docs.push({
        id: `verb-${verb.id}`,
        manzilId: '10',
        manzilShort: '১০ম মঞ্জিল',
        category: group.shortLabel,
        badge: verb.banglaNumber,
        title: `${verb.forms} — ${verb.meaning}`,
        snippet: `${group.title}`,
        speakText: verb.speakText,
        searchBlob: `১০ম মঞ্জিল verb ${group.title} ${verb.forms} ${verb.meaning} ${verb.speakText} ${verb.id} ${verb.banglaNumber}`.toLowerCase()
      });
    }
  }

  return docs;
}

export const SEARCH_INDEX: readonly SearchDocument[] = buildSearchIndex();
