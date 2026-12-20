# MathMate

Matematika yordamchisi: ilmiy kalkulyator, qadamma-qadam yechim va formulalar. To'liq oflayn ishlaydi.

## Ishga tushirish

```
npm install      # faqat birinchi marta
npm run dev      # so'ng brauzerda http://localhost:5173 ni oching
```

`npm run build` — tekshiruv va `dist/` papkaga tayyor build (keyinchalik Capacitor shu papkadan foydalanadi).

## Tuzilma

```
src/
  components/      umumiy UI: Header, BottomNav, MathView (KaTeX), ikonlar
  hooks/           useTheme (qorong'i/yorug'), useLocalStorage
  utils/           Fraction (aniq kasrlar), sonlarni formatlash
  features/
    registry.ts    bo'limlar ro'yxati — yangi bo'lim shu yerga qo'shiladi
    calculator/    engine (math.js), tugmalar, tarix (20 ta, localStorage)
    solver/        parser, ko'phad, solvers/ (linear, quadratic, sqrtSimplify)
    graph/         compile (funksiya tahlili), view (zoom/siljitish), GraphCanvas (canvas chizish)
    geometry/      exact (π va ildizli aniq sonlar), shapes/ (har bir shakl: hisob + chizma), Diagram (SVG)
    physics/       units (birliklar va SI), topics (mavzular), monomial + accelerated (formulalar), solve, Scheme (SVG)
    formulas/      formulalar ma'lumoti va ro'yxat ekrani
```

Yangi bo'lim (masalan, Grafik): `src/features/graph/Graph.tsx` yarating va `features/registry.ts` ga bitta yozuv qo'shing.
