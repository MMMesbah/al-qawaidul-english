import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

const DAILY_REMINDER_ID = 1010;

export interface ReminderResult {
  readonly ok: boolean;
  readonly message: string;
}

function parseTimeString(time: string): { readonly hour: number; readonly minute: number } {
  const [hStr, mStr] = time.split(':');
  const hour = Number(hStr);
  const minute = Number(mStr);
  if (
    Number.isNaN(hour) ||
    Number.isNaN(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return { hour: 6, minute: 30 };
  }
  return { hour, minute };
}

export async function cancelDailyStudyReminder(): Promise<ReminderResult> {
  if (!Capacitor.isNativePlatform()) {
    return {
      ok: true,
      message: 'দৈনিক রিমাইন্ডার বন্ধ করা হয়েছে।'
    };
  }
  try {
    await LocalNotifications.cancel({
      notifications: [{ id: DAILY_REMINDER_ID }]
    });
    return {
      ok: true,
      message: 'দৈনিক হিফজ রিমাইন্ডার বন্ধ করা হয়েছে।'
    };
  } catch {
    return {
      ok: false,
      message: 'রিমাইন্ডার বন্ধ করতে সমস্যা হয়েছে।'
    };
  }
}

export async function scheduleDailyStudyReminder(time: string): Promise<ReminderResult> {
  const { hour, minute } = parseTimeString(time);

  if (!Capacitor.isNativePlatform()) {
    return {
      ok: true,
      message: `রিমাইন্ডার সময় (${time}) সংরক্ষিত হয়েছে (অ্যান্ড্রয়েড অ্যাপে নোটিফিকেশন বাজবে)।`
    };
  }

  try {
    const currentPerm = await LocalNotifications.checkPermissions();
    if (currentPerm.display !== 'granted') {
      const requested = await LocalNotifications.requestPermissions();
      if (requested.display !== 'granted') {
        return {
          ok: false,
          message: 'নোটিফিকেশন অনুমতি দেওয়া হয়নি। ফোনের সেটিংস থেকে অনুমতি দিন।'
        };
      }
    }

    await LocalNotifications.cancel({
      notifications: [{ id: DAILY_REMINDER_ID }]
    }).catch(() => undefined);

    await LocalNotifications.schedule({
      notifications: [
        {
          id: DAILY_REMINDER_ID,
          title: 'আল-কাওয়াইদুল ইংলিশ — আজকের ৩০ মিনিটের সবক',
          body: 'আজকের মঞ্জিল সবক ও সাত-সবক তিলাওয়াতের সুরে মুখস্থ করার সময় হয়েছে।',
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true
          }
        }
      ]
    });

    return {
      ok: true,
      message: `প্রতিদিন ${time}-এ ৩০ মিনিটের হিফজ রিমাইন্ডার চালু হয়েছে।`
    };
  } catch {
    return {
      ok: false,
      message: 'রিমাইন্ডার সেট করতে সমস্যা হয়েছে।'
    };
  }
}
