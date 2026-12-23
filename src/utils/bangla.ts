const BANGLA_DIGITS: readonly string[] = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)] ?? digit);
}

export function formatCountdownBangla(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  const padded = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  return toBanglaDigits(padded);
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateKeyToUtcMidnight(dateKey: string): number | null {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return null;
  }
  const [y, m, d] = parts;
  if (y === undefined || m === undefined || d === undefined) {
    return null;
  }
  return Date.UTC(y, m - 1, d);
}

export function computeUpdatedStreak(
  prevStreak: number,
  lastDate: string | null,
  todayDate: string = getLocalDateKey()
): { readonly streakCount: number; readonly lastStudyDate: string } {
  if (!lastDate) {
    return { streakCount: 1, lastStudyDate: todayDate };
  }
  if (lastDate === todayDate) {
    return { streakCount: Math.max(1, prevStreak), lastStudyDate: todayDate };
  }
  const prevMs = parseDateKeyToUtcMidnight(lastDate);
  const todayMs = parseDateKeyToUtcMidnight(todayDate);
  if (prevMs !== null && todayMs !== null) {
    const diffDays = Math.round((todayMs - prevMs) / 86_400_000);
    if (diffDays === 1) {
      return { streakCount: prevStreak + 1, lastStudyDate: todayDate };
    }
  }
  return { streakCount: 1, lastStudyDate: todayDate };
}
