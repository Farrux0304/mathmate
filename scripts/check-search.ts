/**
 * Qidiruvni tekshirish: `npm run check:search` (`npm run check` tarkibida).
 * Biror tekshiruv o'tmasa — jarayon 1 kodi bilan tugaydi.
 */
import { ENABLED_SUBJECTS, TOPICS, VISIBLE_CATEGORIES } from '../src/content';
import { geometry } from '../src/content/geometry';
import { physics } from '../src/content/physics';
import { FORMULAS } from '../src/features/formulas/data';
import { normalize, search, tokenize } from '../src/features/search/search';

// Node.js global (loyihada @types/node yo'q — faqat kerakli qismi)
declare const process: { exit(code: number): never };

const KF = 'kvadrat-funksiya';
const KT = 'kvadrat-tengsizlik';
const TA = 'trigonometrik-ayniyatlar';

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

console.log('Mavzular (kutilgan mavzular birinchi 2 ta ichida):');
const TOPIC_CASES: Array<[string, string[]]> = [
  ['parabola', [KF]],
  ['parabolaning uchi', [KF]],
  ['diskriminant', [KT, KF]],
  ['diskriminant formulasi', [KT, KF]],
  ['keltirish', [TA]],
  ['keltirish formulalari', [TA]],
  ['kvadrat tengsizlk', [KT]],
  ['kvadrat tengsizligi', [KT]],
  ['kvad', [KF, KT]],
  ['kvardat funksiya', [KF]],
  ['квадрат функция', [KF]],
  ['Квадрат тенгсизлик', [KT]],
  ['тригонометрия', [TA]],
  ['ечим йўқ', [KT]],
  ['sin', [TA]],
  ['SINUS', [TA]],
  ['simmetriya o`qi', [KF]],
  ['funksiyalar va grafiklar', [KF]],
];
for (const [q, ids] of TOPIC_CASES) {
  const s = summary(q);
  check(`“${q}”`, ids.every((id) => s.topics.slice(0, 2).includes(id)), show(s));
}

console.log('\nEng mos mavzu birinchi turadi:');
for (const [q, id] of [
  ['kvadrat funksiya', KF],
  ['kvadrat tengsizlik', KT],
  ['tengsizlik', KT],
]) {
  check(`“${q}”`, summary(q).topics[0] === id, show(summary(q)));
}

console.log('\nOrtiqcha mavzu chiqmaydi:');
for (const q of ['kvadrat tengsizlik', 'kvadrat tengsizlk', 'tengsizlik']) {
  check(`“${q}”`, summary(q).topics.join() === KT, show(summary(q)));
}

console.log('\nBir xil natija beradigan yozuvlar:');
for (const group of [
  ['o‘zgaruvchi', 'ozgaruvchi', "o'zgaruvchi", 'o’zgaruvchi', 'oʻzgaruvchi', 'oʼzgaruvchi', 'o`zgaruvchi', 'ўзгарувчи', 'O‘ZGARUVCHI'],
  ['yig‘indi', 'yigindi', 'йиғинди'],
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
for (const q of ['kasr', 'каср', 'integral', 'qwerty', '', '   ', '?!']) {
  const s = summary(q);
  check(`“${q}”`, s.topics.length + s.formulas.length + s.calculators.length === 0, show(s));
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
  const missing = TOPICS.flatMap((t) => (t.formulas ?? []).filter((id) => !FORMULAS.some((f) => f.id === id)));
  check('formula id lari mavjud', missing.length === 0, missing.join(', ') || 'hammasi bor');
}

console.log(`\nNatija: ${passed} ta o‘tdi, ${failed} ta xato.`);
if (failed > 0) process.exit(1);
