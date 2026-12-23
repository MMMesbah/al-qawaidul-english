import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import type { SpeechSpeed } from '../types/mushaf';

export function sanitizeEnglishForSpeech(raw: string): string {
  return raw
    .replace(/\(.*?\)/g, '')
    .replace(/↔|→/g, '. ')
    .replace(/\s*–\s*/g, ', ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\bX\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function stopSpeech(): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await TextToSpeech.stop();
      return;
    } catch {
      // Fall through to Web Speech API
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export async function speakEnglishText(
  rawText: string,
  rate: SpeechSpeed
): Promise<{ readonly ok: boolean; readonly errorMessage?: string }> {
  const cleanText = sanitizeEnglishForSpeech(rawText);
  if (!cleanText) {
    return { ok: false, errorMessage: 'উচ্চারণের জন্য ইংরেজি টেক্সট পাওয়া যায়নি।' };
  }

  if (Capacitor.isNativePlatform()) {
    try {
      await TextToSpeech.stop().catch(() => undefined);
      await TextToSpeech.speak({
        text: cleanText,
        lang: 'en-US',
        rate,
        pitch: 1.0,
        volume: 1.0,
        category: 'ambient'
      });
      return { ok: true };
    } catch {
      // Fall back to Web Speech API if native TTS engine fails
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
      return { ok: true };
    } catch {
      return { ok: false, errorMessage: 'অডিও উচ্চারণ চালু করা যায়নি।' };
    }
  }

  return {
    ok: false,
    errorMessage: 'এই ডিভাইসে ইংরেজি অডিও উচ্চারণ (TTS) সমর্থিত নয়।'
  };
}
