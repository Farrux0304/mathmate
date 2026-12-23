import type { MathNode } from 'mathjs';
import { mathGraph as math } from '../../utils/math';

/** y = f(x) funksiyasi. Aniqlanmagan nuqtada NaN qaytaradi. */
export type PlotFn = (x: number) => number;

export type CompileResult =
  | { ok: true; fn: PlotFn; tex: string }
  | { ok: false; error: string };

/** O'zgaruvchi sifatida ishlatish mumkin bo'lgan konstantalar */
const CONSTANTS = new Set(['x', 'pi', 'e', 'tau', 'phi']);

/**
 * Foydalanuvchi yozuvini math.js tushunadigan ko'rinishga keltiradi:
 * "y = 2x²" → "2x^2", "ln(x)" → "log(x)", "tg(x)" → "tan(x)", "√x" → "sqrt(x)" va h.k.
 */
export function normalizeFunction(input: string): string {
  const text = input
    .trim()
    .toLowerCase()
    .replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=\s*/, '')
    .replace(/[−–—]/g, '-')
    .replace(/[×·∙]/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/π/g, 'pi')
    .replace(/√\s*([a-z0-9.]+)/g, 'sqrt($1)')
    .replace(/√/g, 'sqrt')
    .replace(/(?<![a-z])ln\b/g, 'log') // \b emas: "2ln(x)" da raqam bilan harf orasida chegara yo'q
    .replace(/(?<![a-z])lg\b/g, 'log10')
    .replace(/(?<![a-z])ctg\b/g, 'cot')
    .replace(/(?<![a-z])tg\b/g, 'tan')
    .replace(/(?<![a-z])arcsin\b/g, 'asin')
    .replace(/(?<![a-z])arccos\b/g, 'acos')
    .replace(/(?<![a-z])(?:arctg|arctan)\b/g, 'atan')
    .replace(/\bnthroot\b/g, 'nthRoot')
    // x(x-2), 2pi(x+1), e(x) → ko'paytirish. Oldida harf bo'lsa (max(, exp() — funksiya, tegilmaydi.
    .replace(/(?<![a-z])(x|pi|e)\s*\(/g, '$1*(');
  return decimalCommas(text);
}

/** Bir nechta argument oladigan funksiyalar — ular ichidagi vergul argumentlarni ajratadi */
const MULTI_ARG = new Set(['nthRoot', 'max', 'min', 'log', 'pow', 'mod', 'atan2', 'hypot', 'round']);

/**
 * O'zbekcha o'nli vergul: 2,5 → 2.5.
 * Lekin nthRoot(27,3), max(x,1) kabi ko'p argumentli funksiya ichidagi vergul — ajratuvchi, tegilmaydi.
 */
function decimalCommas(s: string): string {
  const stack: boolean[] = []; // har bir ochiq qavs uchun: ko'p argumentli funksiya qavsimi?
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') {
      const name = s.slice(0, i).match(/([a-zA-Z0-9]+)\s*$/)?.[1] ?? '';
      stack.push(MULTI_ARG.has(name));
    } else if (ch === ')') {
      stack.pop();
    } else if (ch === ',' && !stack[stack.length - 1] && /\d/.test(s[i - 1] ?? '') && /\d/.test(s[i + 1] ?? '')) {
      out += '.';
      continue;
    }
    out += ch;
  }
  return out;
}

/** math.js'ning inglizcha xato xabarini o'zbekchaga o'giradi */
function translateParseError(message: string): string {
  const pos = message.match(/char (\d+)/);
  const where = pos ? ` (${pos[1]}-belgi atrofida)` : '';
  if (/Parenthesis|parenthes/i.test(message)) return `Qavslar mos kelmayapti${where}. “(” va “)” sonini tekshiring.`;
  if (/Unexpected end/i.test(message)) return 'Funksiya chala yozilgan — oxirida son yoki x yetishmayapti.';
  if (/Value expected/i.test(message)) return `Amal belgisidan keyin son yoki x kutilgan${where}.`;
  if (/Unexpected operator/i.test(message)) return `Ortiqcha yoki noto‘g‘ri amal belgisi${where}.`;
  if (/Syntax error|Unexpected/i.test(message)) return `Funksiya yozilishida xato${where}.`;
  return 'Funksiyani tushunib bo‘lmadi. Yozilishini tekshiring.';
}

/** Ifodadagi noma'lum nomlarni topadi (faqat x va ma'lum funksiyalarga ruxsat) */
function findUnknownName(node: MathNode): string | null {
  let problem: string | null = null;
  node.traverse((n, path, parent) => {
    if (problem || n.type !== 'SymbolNode') return;
    const name = (n as unknown as { name: string }).name;
    const isFunctionName = parent?.type === 'FunctionNode' && path === 'fn';
    if (isFunctionName) {
      const known = typeof (math as unknown as Record<string, unknown>)[name] === 'function';
      if (!known) problem = `Noma’lum funksiya: “${name}”. Masalan: sin, cos, tg, sqrt, ln, lg, abs.`;
    } else if (!CONSTANTS.has(name)) {
      problem = `Noma’lum belgi: “${name}”. Grafik uchun faqat x o‘zgaruvchisidan foydalaning.`;
    }
  });
  return problem;
}

/**
 * Asosi ko'rsatilmagan log bormi: log(x). Uni kimdir o'nli, kimdir natural deb tushunadi.
 * log(8, 2) va log10(x) — aniq, ularga tegilmaydi. ln almashtirilishidan OLDINGI matn tekshiriladi.
 */
function hasAmbiguousLog(input: string): boolean {
  const text = input.toLowerCase();
  for (const m of text.matchAll(/(?<![a-z])log(?![a-z0-9])\s*/g)) {
    let depth = 0;
    let hasBase = false;
    for (let i = m.index + m[0].length; i < text.length; i++) {
      if (text[i] === '(') depth++;
      else if (text[i] === ')') depth--;
      else if (text[i] === ',' && depth === 1) hasBase = true;
      if (depth <= 0) break; // qavs yopildi yoki log'dan keyin qavs umuman yo'q
    }
    if (!hasBase) return true;
  }
  return false;
}

/** Funksiya matnini tahlil qilib, tez hisoblanadigan f(x) yasaydi. */
export function compileFunction(input: string): CompileResult {
  const src = normalizeFunction(input);
  if (!src) return { ok: false, error: 'Funksiyani kiriting, masalan: x^2 - 4' };
  if (src.includes('=')) {
    return { ok: false, error: 'Faqat o‘ng tomonni yozing: “y = 2x + 1” o‘rniga “2x + 1”.' };
  }

  if (hasAmbiguousLog(input)) {
    return { ok: false, error: 'log o‘rniga ln (natural) yoki lg (o‘nli) yozing.' };
  }

  let node: MathNode;
  try {
    node = math.parse(src);
  } catch (e) {
    return { ok: false, error: translateParseError(e instanceof Error ? e.message : '') };
  }

  const unknown = findUnknownName(node);
  if (unknown) return { ok: false, error: unknown };

  const compiled = node.compile();
  const scope = { x: 0 };
  const fn: PlotFn = (x) => {
    scope.x = x;
    try {
      const v = compiled.evaluate(scope);
      return typeof v === 'number' && Number.isFinite(v) ? v : NaN;
    } catch {
      return NaN;
    }
  };

  // Funksiya hech bo'lmaganda bir nechta nuqtada haqiqiy son berishini tekshiramiz
  let anyFinite = false;
  for (let i = -50; i <= 50 && !anyFinite; i++) {
    if (Number.isFinite(fn(i * 0.37))) anyFinite = true;
  }
  if (!anyFinite) {
    // Hisoblashda ishlatib bo'lmaydigan tur (masalan, matritsa) yoki hamma joyda aniqlanmagan
    try {
      const sample = compiled.evaluate({ x: 1 });
      if (typeof sample !== 'number' && !math.isComplex(sample)) {
        return { ok: false, error: 'Natija son emas — funksiya y = f(x) ko‘rinishida bo‘lishi kerak.' };
      }
    } catch {
      /* quyidagi umumiy xabar ko'rsatiladi */
    }
    return { ok: false, error: 'Bu funksiya haqiqiy sonlarda aniqlanmagan (masalan, manfiy sondan ildiz).' };
  }

  let tex = src;
  try {
    tex = node.toTex({ parenthesis: 'keep', implicit: 'hide' });
  } catch {
    /* LaTeX bo'lmasa oddiy matn ko'rsatiladi */
  }

  return { ok: true, fn, tex };
}
