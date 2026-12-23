import { Preferences } from '@capacitor/preferences';
import type { HifzAppState, SpeechSpeed, TrackerDayProgress } from '../types/mushaf';

const STORAGE_KEY = 'alqawaidul_english_hifz_state_v1';

export const DEFAULT_HIFZ_STATE: HifzAppState = {
  activeManzilId: '1',
  tasmiMode: false,
  showAllManzils: false,
  fontSize: 16,
  nightMode: false,
  speechSpeed: 0.75,
  reminderEnabled: false,
  reminderTime: '06:30',
  streakCount: 0,
  lastStudyDate: null,
  tracker: {}
};

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function sanitizeTracker(raw: unknown): Readonly<Record<string, TrackerDayProgress>> {
  if (!isRecord(raw)) return {};
  const result: Record<string, TrackerDayProgress> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (isRecord(entry)) {
      result[key] = {
        sobok: Boolean(entry.sobok),
        sat: Boolean(entry.sat),
        tasmi: Boolean(entry.tasmi),
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : undefined
      };
    }
  }
  return result;
}

function sanitizeSpeechSpeed(raw: unknown): SpeechSpeed {
  return raw === 1.0 ? 1.0 : 0.75;
}

function parseStoredState(json: string | null): HifzAppState {
  if (!json) return DEFAULT_HIFZ_STATE;
  try {
    const parsed: unknown = JSON.parse(json);
    if (!isRecord(parsed)) return DEFAULT_HIFZ_STATE;

    const fontSizeRaw = typeof parsed.fontSize === 'number' ? parsed.fontSize : 16;
    const clampedFontSize = Math.min(22, Math.max(13, Math.round(fontSizeRaw)));

    return {
      activeManzilId:
        typeof parsed.activeManzilId === 'string' && parsed.activeManzilId.length > 0
          ? parsed.activeManzilId
          : '1',
      tasmiMode: Boolean(parsed.tasmiMode),
      showAllManzils: Boolean(parsed.showAllManzils),
      fontSize: clampedFontSize,
      nightMode: Boolean(parsed.nightMode),
      speechSpeed: sanitizeSpeechSpeed(parsed.speechSpeed),
      reminderEnabled: Boolean(parsed.reminderEnabled),
      reminderTime:
        typeof parsed.reminderTime === 'string' && /^\d{2}:\d{2}$/.test(parsed.reminderTime)
          ? parsed.reminderTime
          : '06:30',
      streakCount:
        typeof parsed.streakCount === 'number' && parsed.streakCount >= 0
          ? Math.floor(parsed.streakCount)
          : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      tracker: sanitizeTracker(parsed.tracker)
    };
  } catch {
    return DEFAULT_HIFZ_STATE;
  }
}

export function loadInitialStateSync(): HifzAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return parseStoredState(raw);
  } catch {
    return DEFAULT_HIFZ_STATE;
  }
}

export async function loadPersistedState(): Promise<HifzAppState> {
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (value) {
      return parseStoredState(value);
    }
  } catch {
    // Fallback to localStorage below
  }
  return loadInitialStateSync();
}

export async function savePersistedState(state: HifzAppState): Promise<void> {
  const serialized = JSON.stringify(state);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  try {
    await Preferences.set({ key: STORAGE_KEY, value: serialized });
  } catch {
    // Fallback already written to localStorage
  }
}
