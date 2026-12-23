/**
 * Qidiruvni tekshirish: `npm run check:search` (`npm run check` tarkibida).
 * Biror tekshiruv o'tmasa — jarayon 1 kodi bilan tugaydi.
 */
import { ENABLED_SUBJECTS, recentTopics, TOPICS, VISIBLE_CATEGORIES } from '../src/content';
import { geometry } from '../src/content/geometry';
import { physics } from '../src/content/physics';
import { FORMULAS } from '../src/features/formulas/data';
import { normalize, search, tokenize } from '../src/features/search/search';

// Node.js global (loyihada @types/node yo'q — faqat kerakli qismi)
declare const process: { exit(code: number): never };

const KF = 'kvadrat-funksiya';
const KT = 'kvadrat-tengsizlik';
const TA = 'trigonometrik-ayniyatlar';
const KTENG = 'kvadrat-tenglama';

let failed = 0;
let passed = 0;

function check(name: string, ok: boolean, got: unknown) {
  if (ok) {
    passed++;
    console.log(`  ✓ ${name}  →  ${String(got)}`);
  } else {
    failed++;
    console.error(`  ✗ ${name}  →  ${String(got)}`);
  }
}

const summary = (q: string) => {
  const r = search(q);
  return {
    topics: r.topics.map((t) => t.id),
    formulas: r.formulas.map((f) => f.formula.id),
    calculators: r.calculators.map((c) => c.id as string),
  };
};
const show = (s: ReturnType<typeof summary>) =>
  `[${s.topics.join(', ')}] [${s.formulas.join(', ')}] [${s.calculators.join(', ')}]`;

console.log('Mavzular (kutilgan mavzular birinchi 2 ta ichida, boshqa chegara alohida yozilgan):');
const TOPIC_CASES: Array<[query: string, ids: string[], limit?: number]> = [
  ['parabola', [KF]],
  ['parabolaning uchi', [KF]],
  ['diskriminant', [KTENG, KT, KF], 3],
  ['diskriminant formulasi', [KTENG, KT, KF], 3],
  ['keltirish', [TA]],
  ['keltirish formulalari', [TA]],
  ['kvadrat tengsizlk', [KT]],
  ['kvadrat tengsizligi', [KT]],
  ['kvad', [KTENG, KF, KT], 4],
  ['kvardat funksiya', [KF]],
  ['квадрат функция', [KF]],
  ['Квадрат тенгсизлик', [KT]],
  ['тригонометрия', [TA]],
  ['ечим йўқ', [KT]],
  ['sin', [TA]],
  ['SINUS', [TA]],
  ['simmetriya o`qi', [KF]],
  ['funksiyalar va grafiklar', [KF]],
  ['kasr', ['oddiy-kasrlar']],
  ['каср', ['oddiy-kasrlar']],
  ['foiz', ['foiz-nisbat']],
  ['ekub', ['ekub-ekuk']],
  ['daraja', ['daraja-xossalari']],
  ['ildiz', ['ildizlar']],
  ['viyet', [KTENG]],
  ['sistema', ['tenglamalar-sistemasi']],
  ['qisqa kopaytirish', ['qisqa-kopaytirish']],
  ['kopaytuvchilarga ajratish', ['kopaytuvchilarga-ajratish']],
  ['chiziqli tenglama', ['chiziqli-tenglama']],
  ['çiziqli tenglama', ['chiziqli-tenglama']],
  ['ÇİZİQLİ TENGLAMA', ['chiziqli-tenglama']],
  ['köpaytiriş', ['qisqa-kopaytirish']],
  ['qisqa köpaytiriş', ['qisqa-kopaytirish']],
];
for (const [q, ids, limit = 2] of TOPIC_CASES) {
  const s = summary(q);
  check(`“${q}”`, ids.every((id) => s.topics.slice(0, limit).includes(id)), show(s));
}

console.log('\nEng mos mavzu birinchi turadi:');
for (const [q, id] of [
  ['kvadrat funksiya', KF],
  ['kvadrat tengsizlik', KT],
  ['tengsizlik', KT],
  ['kvadrat tenglama', KTENG],
  ['kasr', 'oddiy-kasrlar'],
  ['foiz', 'foiz-nisbat'],
  ['ekub', 'ekub-ekuk'],
  ['daraja', 'daraja-xossalari'],
  ['ildiz', 'ildizlar'],
]) {
  check(`“${q}”`, summary(q).topics[0] === id, show(summary(q)));
}

console.log('\nOrtiqcha mavzu chiqmaydi:');
for (const q of ['kvadrat tengsizlik', 'kvadrat tengsizlk', 'tengsizlik']) {
  check(`“${q}”`, summary(q).topics.join() === KT, show(summary(q)));
}

console.log('\nBir xil natija beradigan yozuvlar:');
for (const group of [
  ['o‘zgaruvchi', 'ozgaruvchi', "o'zgaruvchi", 'o’zgaruvchi', 'oʻzgaruvchi', 'oʼzgaruvchi', 'o`zgaruvchi', 'ўзгарувчи', 'O‘ZGARUVCHI', 'özgaruvçi', 'ÖZGARUVÇİ', 'o\u0308zgaruvc\u0327i'],
  ['yig‘indi', 'yigindi', 'йиғинди', 'yiğindi'],
  ['ko‘paytirish', 'kopaytirish', 'кўпайтириш', 'köpaytiriş'],
  ['noma’lum', 'noma‘lum', 'nomalum', 'номаълум'],
]) {
  const first = show(summary(group[0]));
  const same = group.every((q) => show(summary(q)) === first && normalize(q) === normalize(group[0]));
  check(group.join(' = '), same && summary(group[0]).topics.length > 0, first);
}

console.log('\nFormulalar va hisoblagichlar:');
check('“parabola uchi” → formula', summary('parabola uchi').formulas[0] === 'quad-func-vertex', show(summary('parabola uchi')));
check('“ikkilangan” → formula', summary('ikkilangan').formulas[0] === 'trig-double', show(summary('ikkilangan')));
for (const [q, id] of [
  ['kalkulyator', 'calculator'],
  ['hisoblash', 'calculator'],
  ['калькулятор', 'calculator'],
  ['grafik', 'graph'],
  ['chizish', 'graph'],
  ['tenglama', 'solver'],
  ['yechish', 'solver'],
  ['yechuvchi', 'solver'],
  ['tengsizlik', 'solver'],
]) {
  check(`“${q}”`, summary(q).calculators.includes(id), show(summary(q)));
}

console.log('\nBo‘sh natija:');
for (const q of ['logarifm', 'логарифм', 'integral', 'qwerty', '', '   ', '?!']) {
  const s = summary(q);
  check(`“${q}”`, s.topics.length + s.formulas.length + s.calculators.length === 0, show(s));
}

console.log('\nTasodifiy so‘zlar xato bermaydi:');
for (const [a, b] of [
  ['şaklini', 'shaklini'],
  ['çşöğ', 'chshog'],
  ['ğ', 'g'],
]) {
  check(`“${a}” = “${b}”`, show(summary(a)) === show(summary(b)), show(summary(a)));
}

console.log('\nYashirilgan fanlar (geometriya, fizika):');
{
  const topics = [geometry, physics].flatMap((s) => s.chapters.flatMap((c) => c.topics));
  const formulas = FORMULAS.filter((f) => f.topic !== 'algebra');
  const hiddenIds = new Set(formulas.map((f) => f.id));
  // So'rovlar: yashirilgan mavzu va formulalardagi har bir nom, ibora va so'z
  const texts = [...topics.map((t) => t.title), ...formulas.flatMap((f) => [f.name, f.description]), 'geometriya', 'fizika'];
  const queries = [...new Set([...texts, ...texts.flatMap(tokenize)])];
  const visible = new Set(TOPICS.map((t) => t.id));
  const leaks = queries.filter((q) => {
    const r = search(q);
    return (
      r.topics.some((t) => !visible.has(t.id) || t.category === 'geometriya' || t.category === 'fizika') ||
      r.formulas.some((f) => hiddenIds.has(f.formula.id))
    );
  });
  check('faqat algebra yoqilgan', ENABLED_SUBJECTS.join() === 'algebra', ENABLED_SUBJECTS.join());
  check(`${queries.length} ta so‘rovda chiqmadi`, leaks.length === 0, leaks.slice(0, 5).join('; ') || 'yo‘q');
  check('bo‘limlar', VISIBLE_CATEGORIES.every((c) => c.subject === 'algebra'), VISIBLE_CATEGORIES.map((c) => c.id).join(', '));
}

console.log('\nKontent:');
{
  const ids = TOPICS.map((t) => t.id);
  check('mavzu id lari takrorlanmas', new Set(ids).size === ids.length, ids.join(', '));
  check('addedAt: YYYY-MM-DD', TOPICS.every((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.addedAt)), TOPICS.map((t) => t.addedAt).join(', '));
  // ‘ faqat o‘ va g‘ da, tutuq belgisi — ’
  const badApostrophes = JSON.stringify([TOPICS, FORMULAS]).match(/[\p{L}’]*(?<![og])‘[\p{L}‘’]*/giu) ?? [];
  check('tutuq belgisi to‘g‘ri (ya’ni, ma’no)', badApostrophes.length === 0, badApostrophes.join(', ') || 'hammasi to‘g‘ri');
  const recent = recentTopics();
  const dates = TOPICS.map((t) => t.addedAt).sort().reverse();
  check('yangi qo‘shilganlar: eng so‘nggi 5 ta', recent.map((t) => t.addedAt).join() === dates.slice(0, 5).join(), recent.map((t) => t.id).join(', '));
  const missing = TOPICS.flatMap((t) => (t.formulas ?? []).filter((id) => !FORMULAS.some((f) => f.id === id)));
  check('formula id lari mavjud', missing.length === 0, missing.join(', ') || 'hammasi bor');
}

console.log(`\nNatija: ${passed} ta o‘tdi, ${failed} ta xato.`);
if (failed > 0) process.exit(1);
