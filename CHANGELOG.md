# O'zgarishlar

## 0.10.3

- Ilova faqat tik (portrait) holatda ishlaydi, telefon yotqizilganda aylanmaydi. Gorizontal rejim keyingi versiyada.
- Kichik telefonlar (320–360 px): uzun formulalar kesilmaydi, sig‘guncha kichrayadi; bo‘lim nomlari so‘z o‘rtasidan bo‘linmaydi; sarlavha uzun bo‘lsa ikkinchi qatorga o‘tadi; yechuvchida kiritish maydoni kengaydi.
- Planshetda tarkib markazda, kengligi 640 px gacha.
- Telefonda katta shrift yoqilganda (130–150%) sahifalar, kalkulyator va ekran klaviaturasi sig‘adi.
- Telefon klaviaturasi ochilganda pastki menyu yashirinadi va kiritish maydoni ko‘rinib turadi; ochiq klaviaturada kontent holat paneli tagiga kirmaydi.
- "Kvadrat va kub ildizlar" sahifasida butun ekran siljib ketishi tuzatildi.

## 0.10.2

- Fikr bildirish havolasi qo‘shildi: bosh sahifa, mavzu sahifasi va bo‘sh qidiruv natijasidagi tugmalar ishlaydi.

## 0.10.1

- Qidiruv yangi o‘zbek alifbosini ham tushunadi: ö, ğ, ş, ç ("çiziqli" = "chiziqli", "köpaytiriş" = "ko‘paytirish").
- "Sinab ko‘r" bo‘limi hisoblagichi mos kelmaydigan mavzulardan olib tashlandi.
- Tutuq belgisi to‘g‘rilandi: ya’ni, ma’nosi, noma’lum.
- Kvadrat tenglama eslatmasida jadvalga ishora to‘g‘rilandi.

## 0.10.0

- 10 ta yangi mavzu: oddiy kasrlar; foiz, nisbat va proporsiya; EKUB va EKUK; daraja xossalari; ildizlar; qisqa ko‘paytirish formulalari; ko‘paytuvchilarga ajratish; chiziqli tenglama; kvadrat tenglama; tenglamalar sistemasi.
- 19 ta yangi formula kartasi. Keng formulalar 360 px ekranga sig‘adigan qilib qatorlarga bo‘lindi.
- Bosh sahifada yangi bo‘limlar: Sonlar va kasrlar, Darajalar va ildizlar, Ifodalarni soddalashtirish, Tenglamalar.
- Qidiruv tekshiruvi yangi mavzular bilan kengaytirildi.

## 0.9.0

- Yangi tuzilma: fan, bob va sinf o‘rniga qidiruv va bo‘limlar. Mavzular yassi ro‘yxatda, har biri bitta bo‘limga tegishli.
- Bosh ekran ("Qidiruv"): oflayn qidiruv, bo‘limlar, yangi qo‘shilgan mavzular va hisoblagichlar.
- Qidiruv apostroflarning barcha turini, kirill yozuvini, so‘z boshini va 1–2 harfli xatolarni tushunadi. Formula bosilsa, mavzu sahifasi shu kartada ochiladi.
- Tenglama va tengsizlik yechuvchi mustaqil sahifada ham ochiladi.
- Fikr bildirish tugmalari (havola `src/config.ts` da; bo‘sh bo‘lsa ko‘rinmaydi). Tashqi havolalar telefonda `@capacitor/browser` orqali ochiladi.
- Geometriya va Fizika vaqtincha yashirildi (`src/content/index.ts` dagi `ENABLED_SUBJECTS`).
- "Barcha formulalar" ekrani olib tashlandi: formulalar endi qidiruvdan topiladi.
- Yangi tekshiruv: `npm run check:search`.

## 0.8.1

- Kalkulyator: ctg, arcsin, arccos, arctg, |x| va n! qo'shildi ("2nd" tugmasi), yozuvlar maktabdagidek: tg, ctg, lg, ln.
- Grafik: asosi yozilmagan log(x) o'rniga ln yoki lg so'raladi; 2ln(x), 3tg(x) kabi yozuvlar ishlaydi.
- Fizika: irratsional javob bitta kasr ko'rinishida — (−1 + √41)/2.

## 0.8.0

- Yechuvchi va grafik uchun umumiy ekran klaviaturasi.

## 0.7.3

- Mavzu sahifasi qayta tuzildi: formulalar va jadvallar birinchi, nazariya qisqartirildi.

## 0.7.2

- Trigonometrik ayniyatlar mavzusi: 11 ta formula kartasi, nazariya, 10 ta misol.

## 0.7.1

- Kvadrat funksiya mavzusi qo'shildi, kvadrat tengsizlik darslik atamalariga moslandi, ∞ yozuvi birxillashtirildi.

## 0.7.0

- **Asosiy bo'limlar:** Fanlar, ilmiy kalkulyator va funksiya grafigi. To'liq oflayn ishlaydi, yorug' va qorong'i rejim bor.
- **Tuzilma:** Fan → Bob → Mavzu (Algebra, Geometriya, Fizika). Yechuvchi, shakllar va fizika hisoblagichlari mavzular ichidan ochiladi.
- **Tengsizlik yechuvchi:** chiziqli va kvadrat tengsizliklar qadamma-qadam, aniq ildizlar, son o'qi va parabola sxemasi bilan. "Kvadrat tengsizlik" mavzusi to'ldirildi.
- **Android:** Capacitor asosida sinov (debug) APK, "orqaga" tugmasi va status bar moslashuvi.
- **Kalkulyator:** telefon ekraniga scrollsiz sig'adi, tugmalar bo'sh joyga qarab moslashadi, yotiq holat uchun ikki ustunli ko'rinish.
