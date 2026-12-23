# Al-Qawaidul English (আল-কাওয়াইদুল ইংলিশ — ১০ মঞ্জিল হিফজ মুসহাফ)

A 100% offline-first Android mobile app designed to help Bengali-speaking beginners memorize English grammar using the Quran Hifz method (**Sobok**, **Sat-Sobok**, **Amukhta**, and **Tasmi**).

## Included Content (100% Offline)
- **১ম মঞ্জিল**: Parts of Speech (৮টি আয়াত কার্ড — শব্দের পরিচয়, Suffix ও অবস্থান)
- **২য় মঞ্জিল**: Tense-এর ১২টি সূত্র ও চেনার উপায়
- **৩য় মঞ্জিল**: Right Form of Verbs-এর ১২টি গোল্ডেন রুলস
- **৪র্থ মঞ্জিল**: Subject-Verb Agreement-এর ৮টি সূত্র
- **৫ম মঞ্জিল**: Voice Change ও Narration-এর ৬টি পরিবর্তন সূত্র
- **৬ষ্ঠ মঞ্জিল**: Sentence Transformation চার্ট (Simple, Complex, Compound) ও Degree-এর সূত্র
- **৭ম মঞ্জিল**: Preposition (AT/ON/IN ও ৫টি সূক্ষ্ম পার্থক্য), ৩০টি Appropriate Preposition, Article ও Tag Question
- **৮ম মঞ্জিল**: Completing Sentence (১০টি ছাঁচ), Sentence Connectors ও WH-Questions
- **৯ম মঞ্জিল**: Modifiers, Pronoun Referencing, Capitalization & Punctuation ও Word Formation
- **১০ম মঞ্জিল**: ১০০টি সর্বাধিক ব্যবহৃত Strong ও Weak Verbs (৪টি ছন্দ গ্রুপে: ১৫ + ৩৫ + ৩৫ + ১৫)
- **হিফজ রুটিন ও ট্র্যাকার**: ১০ দিনের দৈনিক সবক, সাত-সবক ও সাপ্তাহিক খতম তাসমি চেকলিস্ট

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
```

## Build Android APK in Android Studio

1. Sync latest web bundle to the Capacitor Android project:
   ```bash
   npx cap sync android
   ```
2. Open the `android/` directory directly in **Android Studio** (or run `npx cap open android`).
3. Wait for Gradle sync to complete, then select **Build > Build Bundle(s) / APK(s) > Build APK(s)** to generate the offline Android APK (`com.alqawaidulenglish.app`).
