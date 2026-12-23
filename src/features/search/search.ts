import { ENABLED_SUBJECTS, getCategory, TOPICS, type Topic } from '../../content';
import { FORMULAS, type Formula } from '../formulas/data';
import { CALCULATORS, type CalculatorDef } from './calculators';

/**
 * Oflayn qidiruv. Tashqi kutubxonasiz: indeks juda kichik (o'nlab yozuv), asosiy ish esa o'zbekcha
 * normalizatsiya (apostroflar, kirill, qo'shimchalar) — uni baribir o'zimiz yozishimiz kerak.
 */

/** O'zbek kirill → lotin. Apostroflar tashlab yuborilgani uchun ў → o, ғ → g. "е" alohida: so'z boshida va unlidan keyin "ye". */
const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh',
  ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h',
};

/** Yangi o'zbek alifbosi (2027-yil 22-apreldan) → apostrofsiz eski yozuv. Kontent hozircha eski alifboda. */
const NEW_LATIN: Record<string, string> = { ö: 'o', ğ: 'g', ş: 'sh', ç: 'ch' };

/** Kichik harf, apostrofsiz, faqat lotin: "O‘ZGARUVCHI", "ozgaruvchi", "özgaruvçi" va "ўзгарувчи" bir xil bo'ladi */
export function normalize(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[öğşç]/g, (ch) => NEW_LATIN[ch])
    .replace(/['‘’ʻʼ`´′]/g, '')
    .replace(/(^|[^\p{L}]|[аеёиоуўэюяы])е/gu, '$1ye')
    .replace(/[а-яёўқғҳ]/g, (ch) => CYRILLIC[ch] ?? ch)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '');
}

export function tokenize(text: string): string[] {
  return normalize(text).match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** So'rovda ma'no bermaydigan so'zlar: "diskriminant formulasi qanday" → "diskriminant" */
const STOP_WORDS = new Set(
  tokenize('formula formulasi formulalar formulalari mavzu mavzusi qanday qanaqa nima uchun va bilan yoki haqida qilib'),
);

/**
 * So'rovni so'zga (yoki uning boshiga) aylantirish uchun kerakli xatolar soni:
 * harf tushib qolgan, ortiqcha, almashgan yoki qo'shni ikki harf o'rni almashgan.
 */
function typoDistance(query: string, word: string, max: number): number {
  let prev2: number[] = [];
  let prev = Array.from({ length: word.length + 1 }, (_, j) => j);
  for (let i = 1; i <= query.length; i++) {
    const row = [i];
    for (let j = 1; j <= word.length; j++) {
      const same = query[i - 1] === word[j - 1];
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && query[i - 1] === word[j - 2] && query[i - 2] === word[j - 1]) {
        row[j] = Math.min(row[j], prev2[j - 2] + 1);
      }
    }
    if (Math.min(...row) > max) return Infinity;
    [prev2, prev] = [prev, row];
  }
  // Oxirgi qatorning eng kichigi — so'zning istalgan boshlanishi bilan solishtirish (hali yozib tugatilmagan so'z)
  return Math.min(...prev);
}

const maxTypos = (len: number) => (len >= 9 ? 2 : len >= 4 ? 1 : 0);

/** Aniq moslik: butun so'z, so'z boshi ("kvad" → kvadrat) yoki qo'shimchali so'rov ("parabolaning" → parabola) */
function directMatch(query: string, word: string): number {
  if (query === word) return 1;
  if (word.startsWith(query)) return 0.75 + (0.15 * query.length) / word.length;
  // 5 harfdan qisqa so'z o'zak hisoblanmaydi: "teng" ≠ "tengsizlik"
  if (word.length >= 5 && query.startsWith(word) && query.length - word.length <= 6) return 0.7;
  return 0;
}

function fuzzyMatch(query: string, word: string): number {
  const max = maxTypos(query.length);
  if (!max) return 0;
  const d = typoDistance(query, word, max);
  return d <= max ? 0.6 - 0.15 * d : 0;
}

export interface FormulaHit {
  formula: Formula;
  /** Formula turgan mavzu — bosilganda shu sahifa ochiladi */
  topic: Topic;
}

type Entry =
  | { kind: 'topic'; item: Topic }
  | { kind: 'formula'; item: FormulaHit }
  | { kind: 'calculator'; item: CalculatorDef };

type IndexedEntry = Entry & { fields: Array<{ words: string[]; weight: number }> };

const field = (weight: number, ...texts: string[]) => ({ weight, words: [...new Set(texts.flatMap(tokenize))] });

/** Mavzudagi formulalar (yashirilgan fanlarnikisiz) */
const formulasOf = (topic: Topic): Formula[] =>
  (topic.formulas ?? []).flatMap((id) => FORMULAS.filter((f) => f.id === id && ENABLED_SUBJECTS.includes(f.topic)));

function buildIndex(): IndexedEntry[] {
  const index: IndexedEntry[] = [];
  const seen = new Set<string>();
  const formulas: IndexedEntry[] = [];

  for (const topic of TOPICS) {
    const own = formulasOf(topic);
    index.push({
      kind: 'topic',
      item: topic,
      fields: [
        field(10, topic.title),
        field(6, ...topic.keywords),
        field(3, getCategory(topic.category).title),
        field(3, ...own.map((f) => f.name)),
        field(1, ...own.map((f) => f.description)),
      ],
    });
    // Bir formula bir nechta mavzuda bo'lsa, birinchisiga olib boradi
    for (const formula of own) {
      if (seen.has(formula.id)) continue;
      seen.add(formula.id);
      const legend = (formula.legend ?? []).map(([, text]) => text);
      formulas.push({
        kind: 'formula',
        item: { formula, topic },
        fields: [field(10, formula.name), field(2, formula.description, ...legend)],
      });
    }
  }
  for (const calc of CALCULATORS) {
    index.push({ kind: 'calculator', item: calc, fields: [field(10, calc.title), field(6, ...calc.keywords)] });
  }
  return [...index, ...formulas];
}

const INDEX = buildIndex();

export interface SearchResults {
  topics: Topic[];
  formulas: FormulaHit[];
  calculators: CalculatorDef[];
}

export function search(query: string): SearchResults {
  const results: SearchResults = { topics: [], formulas: [], calculators: [] };
  const all = [...new Set(tokenize(query))];
  const meaningful = all.filter((t) => !STOP_WORDS.has(t));
  const words = meaningful.length ? meaningful : all;
  if (!words.length) return results;

  // scores[so'z][yozuv]
  const scores = words.map((q) => {
    const by = (match: (q: string, w: string) => number) =>
      INDEX.map((e) => Math.max(...e.fields.map((f) => f.weight * Math.max(0, ...f.words.map((w) => match(q, w))))));
    const direct = by(directMatch);
    // Xatoga chidamli solishtirish faqat so'z hech qayerda aniq uchramasa — ortiqcha natijalar chiqmasin
    return direct.some((s) => s > 0) ? direct : by(fuzzyMatch);
  });

  const ranked = INDEX.map((entry, i) => ({
    entry,
    matched: scores.filter((s) => s[i] > 0).length,
    score: scores.reduce((sum, s) => sum + s[i], 0),
  }));
  // Avval hamma so'zi mos kelganlar; bunday yozuv bo'lmasa — so'zlarining yarmidan ko'pi mos kelganlar
  const full = ranked.filter((r) => r.matched === words.length);
  const hits = full.length ? full : ranked.filter((r) => r.matched > words.length / 2);
  hits.sort((a, b) => b.score - a.score);

  for (const { entry } of hits) {
    if (entry.kind === 'topic') results.topics.push(entry.item);
    else if (entry.kind === 'formula') results.formulas.push(entry.item);
    else results.calculators.push(entry.item);
  }
  return results;
}
