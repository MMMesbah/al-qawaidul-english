# Antigravity Build Prompt — Al-Qawaidul English (আল-কাওয়াইদুল ইংলিশ)

Build a 100% offline-first Android mobile app named **"Al-Qawaidul English"** (Bangla title: **"আল-কাওয়াইদুল ইংলিশ — ১০ মঞ্জিল হিফজ মুসহাফ"**) designed to help Bengali-speaking beginners memorize English grammar using the Quran Hifz method (Sobok, Sat-Sobok, Amukhta, and Tasmi).

## 1. Source Data File (Already in This Folder)
- Read `Al_Qawaidul_Englishiyyah_Hifz_Mushaf.html` in this project directory.
- Extract 100% of the content from all 10 Manzils (Parts of Speech, 12 Tenses, 12 Right Form of Verbs rules, 8 Subject-Verb Agreement rules, Voice & Narration, Transformation & Degree, Preposition/Article/Tag Question + 30 Appropriate Prepositions, Completing Sentence/Connectors/WH-Questions, Modifiers/Pronoun Referencing/Punctuation/Word Formation, and all 100 Strong & Weak Verbs in 4 rhythmic groups) plus the 10-day Hifz routine into strongly typed TypeScript modules under `src/data/`. Do not drop or shorten any rule, example, or verb.

## 2. Tech Stack & Android Studio Build Setup
- Scaffold a Vite + React + TypeScript (`strict: true`, no `any`) + Tailwind CSS project.
- Add Capacitor Android (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`) with:
  - App Name: `Al-Qawaidul English`
  - App ID: `com.alqawaidulenglish.app`
- Use `@capacitor/preferences` (with `localStorage` fallback) for persistent Hifz progress, `@capacitor-community/text-to-speech` (with Web Speech API fallback) for English audio pronunciation, and `@capacitor/local-notifications` for daily 30-minute study reminders.
- Bundle `Noto Serif Bengali`, `Noto Sans Bengali`, and `Inter` locally in `public/fonts/` so Bengali conjuncts render crisply completely offline.

## 3. Mushaf UI/UX Design System
- **Light Mode (Default Mushaf Paper)**: Background `#fdfcf8`, Card `#ffffff`, Primary Emerald `#14532d`, Gold Accent `#b45309`, Soft Sage `#f2f7f4`, Warm Example Box `#faf6ec`, Ink `#1c2421`.
- **Night Reading Mode**: Dark emerald-slate theme with high-contrast ivory text for comfortable night recitation.
- Mobile-first layout with Android safe-area padding, bottom navigation (`মুসহাফ`, `তাসমি`, `রুটিন`, `সেটিংস`), large tap targets, and zero horizontal overflow.

## 4. Core Hifz & Retention Features
1. **Ayat-Style Rule Cards**: Circular gold-bordered Bangla number badge (`১`, `২`, `৩`...), bold Bangla title, highlighted formula pill, clear short cues, and an example box with Bangla meaning.
2. **Tasmi Mode (তাসমি / না দেখে শোনানো মোড)**: One-tap toggle in the top bar that blurs formulas, structures, and examples; tapping any card or table row reveals it for instant self-testing.
3. **English Audio Pronunciation (শুনুন)**: Speaker button on every English example and all 100 verbs with a speed toggle (`ধীর 0.75x` for beginners and `স্বাভাবিক 1.0x`).
4. **Daily Sobok, Sat-Sobok & Amukhta Tracker**:
   - Dashboard banner showing "আজকের সবক" (next uncompleted Manzil), "আজকের সাত-সবক" (previous 2–3 Manzils), progress bar (`X / ১০ মঞ্জিল`), and daily streak counter.
   - Interactive 10-day + weekly Khatam checklist (`সবক`, `সাত-সবক`, `তাসমি`) saved locally.
5. **30-Minute Hifz Study Timer**: Optional countdown timer (`৩০:০০`) on the reading screen.
6. **100 Verbs Rhythmic Filter & Search**: Filter chips for all 4 verb groups (Group A: 15, Group B: 35, Group C: 35, Group D: 15) plus instant Bangla/English keyword search across all 10 Manzils.
7. **Reading Comfort**: Adjustable font size (`অ-` / `অ+`), night mode toggle, and daily study reminder time picker.

## 5. Implementation & Verification Steps
1. Scaffold the project, configure strict TypeScript and Tailwind CSS, and extract all 10 Manzils + 100 Verbs from `Al_Qawaidul_Englishiyyah_Hifz_Mushaf.html` into `src/data/manzils.ts` and `src/data/verbs.ts`.
2. Build modular components (`ManzilReader`, `AyatRuleCard`, `VerbRhythmList`, `TasmiToggle`, `HifzTracker`, `StudyTimer`, `SearchModal`, `SettingsView`).
3. Run `npm run typecheck` and `npm run build` and verify zero errors.
4. Initialize and sync Android (`npx cap add android && npx cap sync android`) so I can open the `android/` folder directly in Android Studio and build the APK.
