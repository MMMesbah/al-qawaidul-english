export type VerbGroupKey = 'A' | 'B' | 'C' | 'D';

export interface VerbEntry {
  readonly id: number;
  readonly banglaNumber: string;
  readonly group: VerbGroupKey;
  readonly forms: string;
  readonly speakText: string;
  readonly meaning: string;
}

export interface VerbGroup {
  readonly key: VerbGroupKey;
  readonly shortLabel: string;
  readonly title: string;
  readonly countLabel: string;
  readonly items: readonly VerbEntry[];
}

export type InlineSegment =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'en'; readonly text: string }
  | { readonly kind: 'formula'; readonly text: string }
  | { readonly kind: 'bold'; readonly text: string };

export interface RuleLine {
  readonly label?: string;
  readonly segments: readonly InlineSegment[];
}

export interface RuleBullet {
  readonly prefix?: string;
  readonly segments: readonly InlineSegment[];
}

export interface RuleExample {
  readonly english: string;
  readonly bangla?: string;
  readonly speakText: string;
}

export interface AyatRule {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly formulaHighlight?: string;
  readonly lines?: readonly RuleLine[];
  readonly bullets?: readonly RuleBullet[];
  readonly afterLines?: readonly RuleLine[];
  readonly example?: RuleExample;
}

export interface TenseRow {
  readonly id: string;
  readonly number: string;
  readonly nameEn: string;
  readonly nameBn: string;
  readonly structure: readonly InlineSegment[];
  readonly clues: readonly InlineSegment[];
  readonly modelEn: string;
  readonly speakText: string;
}

export interface TransformationRow {
  readonly id: string;
  readonly meaningBold: string;
  readonly meaningNote: string;
  readonly simple: readonly InlineSegment[];
  readonly complex: readonly InlineSegment[];
  readonly compound: readonly InlineSegment[];
}

export interface AppropriatePrepositionItem {
  readonly id: number;
  readonly banglaNumber: string;
  readonly segments: readonly InlineSegment[];
  readonly speakText: string;
}

export type ManzilContentBlock =
  | { readonly type: 'rules'; readonly rules: readonly AyatRule[] }
  | { readonly type: 'tense-table'; readonly rows: readonly TenseRow[] }
  | { readonly type: 'transformation-table'; readonly rows: readonly TransformationRow[] }
  | {
      readonly type: 'appropriate-prepositions';
      readonly heading: string;
      readonly leftColumnTitle: string;
      readonly rightColumnTitle: string;
      readonly pairs: readonly [AppropriatePrepositionItem, AppropriatePrepositionItem][];
    }
  | { readonly type: 'verbs-chart' };

export interface ManzilData {
  readonly id: string;
  readonly order: number;
  readonly shortTitle: string;
  readonly dayLabel: string;
  readonly metaBanner: string;
  readonly fullTitle: string;
  readonly topicSummary: string;
  readonly satSobokLabel: string;
  readonly satSobokIds: readonly string[];
  readonly blocks: readonly ManzilContentBlock[];
}

export interface RoutineMethodRule {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
}

export interface RoutineScheduleRow {
  readonly id: string;
  readonly day: string;
  readonly shortTitle: string;
  readonly topic: string;
  readonly satSobok: string;
  readonly isKhatam?: boolean;
}

export interface TrackerDayProgress {
  readonly sobok: boolean;
  readonly sat: boolean;
  readonly tasmi: boolean;
  readonly updatedAt?: string;
}

export type SpeechSpeed = 0.75 | 1.0;

export interface HifzAppState {
  readonly activeManzilId: string;
  readonly tasmiMode: boolean;
  readonly showAllManzils: boolean;
  readonly fontSize: number;
  readonly nightMode: boolean;
  readonly speechSpeed: SpeechSpeed;
  readonly reminderEnabled: boolean;
  readonly reminderTime: string; // "HH:MM"
  readonly streakCount: number;
  readonly lastStudyDate: string | null; // "YYYY-MM-DD"
  readonly tracker: Readonly<Record<string, TrackerDayProgress>>;
}

export type ActiveTab = 'mushaf' | 'tasmi' | 'routine' | 'settings';
