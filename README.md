# MathMate

Matematika yordamchisi: ilmiy kalkulyator, qadamma-qadam yechim va formulalar. To'liq oflayn ishlaydi.

## Ishga tushirish

```
npm install      # faqat birinchi marta
npm run dev      # so'ng brauzerda http://localhost:5173 ni oching
```

`npm run build` — tekshiruv va `dist/` papkaga tayyor build (keyinchalik Capacitor shu papkadan foydalanadi).

`npm run check` — uchta sinov: tengsizlik yechuvchisi (`check:inequalities`), kalkulyator (`check:calculator`) va qidiruv (`check:search`). Xato bo'lsa buyruq muvaffaqiyatsiz tugaydi.

## Android APK yasash

Kerak: Android Studio (ichidagi Java 21 va Android SDK yetarli). `npm run android:apk` — saytni build qiladi, `android/` ga ko'chiradi (`npx cap sync android`) va debug APK yasaydi: `android/app/build/outputs/apk/debug/app-debug.apk`.
Faqat Android loyihasini yangilash: `npm run android:sync`. Java/SDK topilmasa, `JAVA_HOME` va `ANDROID_HOME` ni ko'rsating (skript: `scripts/android-apk.mjs`).
APK ni telefonga o'tkazib o'rnating (sozlamalarda "noma'lum manbalardan o'rnatish"ga ruxsat bering). `appId` (`uz.mathmate.app`) vaqtincha — `capacitor.config.ts` da.

## Versiya

Versiya faqat `package.json` dagi `version` da yoziladi (`npm version 0.7.1 --no-git-tag-version`). Ilovadagi "Versiya …" yozuvi, Android `versionName` va `versionCode` (major·10000 + minor·100 + patch) shundan olinadi. O'zgarishlar ro'yxati: `CHANGELOG.md`.

## Tuzilma

Pastki menyu: **Qidiruv**, **Kalkulyator**, **Grafik**. Qidiruv → bo'lim yoki qidiruv natijasi → mavzu.
Mavzu sahifasida bloklar: Formulalar, Jadval, Eslatmalar, Misollar, Sinab ko'r, Manbalar.

```
src/
  config.ts        FEEDBACK_URL — fikr bildirish havolasi (bo'sh bo'lsa tugmalar ko'rinmaydi)
  content/         mavzular: algebra.ts, bo'limlar: categories.ts, yoqilgan fanlar: index.ts (ENABLED_SUBJECTS)
                   geometry.ts va physics.ts — hozircha yashirilgan
  components/      umumiy UI: Header, BottomNav, MathView (KaTeX), FeedbackButton, ikonlar
  hooks/           useTheme (qorong'i/yorug'), useLocalStorage, useMathKeyboard, useNative
  utils/           math.ts, openExternal.ts (tashqi havolalarni ochish)
  features/
    registry.ts    pastki menyu (3 ta bo'lim)
    browse/        bosh sahifa, bo'lim va mavzu sahifalari, navigatsiya (nav.ts), hisoblagichlar xaritasi (meta.tsx)
    search/        oflayn qidiruv (search.ts) va hisoblagichlar ro'yxati (calculators.ts)
    calculator/    ilmiy kalkulyator
    graph/         funksiya grafigi
    solver/        tenglama va tengsizlik yechuvchi (mustaqil sahifa va mavzular ichida)
    geometry/      planimetriya shakllari (hozircha yashirilgan)
    physics/       fizika hisoblagichi (hozircha yashirilgan)
    formulas/      formulalar ma'lumoti va FormulaCard
```

## Yangi mavzu qo'shish

`src/content/algebra.ts` dagi ro'yxatga yozuv qo'shing — kod o'zgarmaydi:

```ts
{
  id: 'yangi-mavzu',            // takrorlanmas
  title: 'Mavzu nomi',
  kind: 'topic',                // 'topic' | 'problems' | 'lab' | 'project'
  category: 'tenglamalar',      // src/content/categories.ts dagi bo'lim
  addedAt: '2026-12-31',        // qo'shilgan sana ("Yangi qo'shilganlar" uchun)
  keywords: ['sinonim'],        // qidiruv uchun so'zlar
  tools: ['graph'],             // ixtiyoriy: 'solver' | 'graph' | 'geometry' | 'physics'
  physicsTopics: ['newton'],    // ixtiyoriy: fizika hisoblagichidagi bo'limlar
  formulas: ['pythagoras'],     // ixtiyoriy: features/formulas/data.ts dagi id lar
  theory: ['Xatboshi...'],      // ixtiyoriy
  examples: [{ problem: '...', answer: '...' }], // ixtiyoriy
  theoryTable: { head: [...], rows: [[...]] },    // ixtiyoriy: nazariya ostidagi jadval
  sources: [{ title: '...', url: 'https://...' }], // ixtiyoriy: sahifa pastidagi "Manbalar"
  verified: true,               // to'liq tekshirilgach; yo'q/false bo'lsa ogohlantirish chiqadi
}
```
