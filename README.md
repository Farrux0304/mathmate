# MathMate

Matematika yordamchisi: ilmiy kalkulyator, qadamma-qadam yechim va formulalar. To'liq oflayn ishlaydi.

## Ishga tushirish

```
npm install      # faqat birinchi marta
npm run dev      # so'ng brauzerda http://localhost:5173 ni oching
```

`npm run build` — tekshiruv va `dist/` papkaga tayyor build (keyinchalik Capacitor shu papkadan foydalanadi).

`npm run check` — tengsizlik yechuvchisi sinovlari (`scripts/check-inequalities.ts`). Har bir javob kutilgan matn bilan aynan solishtiriladi va sinov nuqtalarida tekshiriladi; xato bo'lsa buyruq muvaffaqiyatsiz tugaydi.

## Android APK yasash

Kerak: Android Studio (ichidagi Java 21 va Android SDK yetarli). `npm run android:apk` — saytni build qiladi, `android/` ga ko'chiradi (`npx cap sync android`) va debug APK yasaydi: `android/app/build/outputs/apk/debug/app-debug.apk`.
Faqat Android loyihasini yangilash: `npm run android:sync`. Java/SDK topilmasa, `JAVA_HOME` va `ANDROID_HOME` ni ko'rsating (skript: `scripts/android-apk.mjs`).
APK ni telefonga o'tkazib o'rnating (sozlamalarda "noma'lum manbalardan o'rnatish"ga ruxsat bering). `appId` (`uz.mathmate.app`) vaqtincha — `capacitor.config.ts` da.

## Versiya

Versiya faqat `package.json` dagi `version` da yoziladi (`npm version 0.7.1 --no-git-tag-version`). Ilovadagi "Versiya …" yozuvi, Android `versionName` va `versionCode` (major·10000 + minor·100 + patch) shundan olinadi. O'zgarishlar ro'yxati: `CHANGELOG.md`.

## Tuzilma

Pastki menyu: **Fanlar**, **Kalkulyator**, **Grafik**. Fanlar → fan (Algebra, Geometriya, Fizika) → boblar → mavzu.
Mavzu sahifasida bloklar: Nazariya, Formulalar, Hisoblagich, Misollar. Mazmuni yo'q bloklar o'rniga "Bu mavzu tez orada qo'shiladi" xabari chiqadi.

```
src/
  content/         fanlar kontenti: algebra.ts, geometry.ts, physics.ts, types.ts
  components/      umumiy UI: Header, BottomNav, MathView (KaTeX), ikonlar
  hooks/           useTheme (qorong'i/yorug'), useLocalStorage
  features/
    registry.ts    pastki menyu (3 ta bo'lim)
    subjects/      Fanlar, Fan va Mavzu sahifalari, navigatsiya (nav.ts), hisoblagichlar xaritasi (meta.tsx)
    calculator/    ilmiy kalkulyator
    graph/         funksiya grafigi
    solver/        tenglama yechuvchi (mavzular ichidan ochiladi)
    geometry/      planimetriya shakllari (mavzular ichidan ochiladi)
    physics/       fizika hisoblagichi (mavzular ichidan ochiladi)
    formulas/      formulalar ma'lumoti, FormulaCard, "Barcha formulalar" ekrani
```

## Yangi mavzu qo'shish

Faqat `src/content/<fan>.ts` faylidagi kerakli bobga yozuv qo'shing — kod o'zgarmaydi:

```ts
{
  id: 'yangi-mavzu',            // fan ichida takrorlanmas
  title: 'Mavzu nomi',
  kind: 'topic',                // 'topic' | 'problems' | 'lab' | 'project'
  tools: ['graph'],             // ixtiyoriy: 'solver' | 'graph' | 'geometry' | 'physics'
  physicsTopics: ['newton'],    // ixtiyoriy: fizika hisoblagichidagi bo'limlar
  formulas: ['pythagoras'],     // ixtiyoriy: features/formulas/data.ts dagi id lar
  theory: ['Xatboshi...'],      // ixtiyoriy
  examples: [{ problem: '...', answer: '...' }], // ixtiyoriy
  theoryTable: { head: [...], rows: [[...]] },    // ixtiyoriy: nazariya ostidagi jadval
  sources: [{ title: '...', url: 'https://...' }], // ixtiyoriy: sahifa pastidagi "Manbalar"
  verified: true,               // darslik bilan tekshirilgach; yo'q/false bo'lsa ogohlantirish chiqadi
}
```
