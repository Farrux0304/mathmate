import { Fraction } from '../../utils/fraction';
import { Poly } from './polynomial';
import { SolveError } from './types';

/**
 * Oddiy algebraik ifodalar tahlilchisi (parser).
 * Qo'llab-quvvatlanadi: sonlar (o'nli ham), bitta harfli o'zgaruvchi, + − × ÷ ^, qavslar,
 * yashirin ko'paytirish (2x, 3(x+1)), ² va ³ belgilar.
 */

type Token =
  | { t: 'num'; raw: string }
  | { t: 'var'; name: string }
  | { t: 'op'; v: '+' | '-' | '*' | '/' | '^' | '(' | ')' };

export type Node =
  | { k: 'num'; raw: string; value: Fraction }
  | { k: 'var'; name: string }
  | { k: 'paren'; e: Node }
  | { k: 'neg'; e: Node }
  | { k: 'add' | 'sub'; a: Node; b: Node }
  | { k: 'mul'; a: Node; b: Node; implicit: boolean }
  | { k: 'div'; a: Node; b: Node }
  | { k: 'pow'; a: Node; b: Node };

/** Kiritilgan matnni bir xil ko'rinishga keltiradi (unicode belgilar → oddiy) */
export function normalizeInput(s: string): string {
  return s
    .replace(/[−–—]/g, '-')
    .replace(/[×·∙]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(src: string): Token[] {
  const s = normalizeInput(src);
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ') {
      i++;
      continue;
    }
    if (/[0-9.,]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.,]/.test(s[j])) j++;
      const raw = s.slice(i, j).replace(',', '.');
      if ((raw.match(/\./g) ?? []).length > 1 || raw === '.') {
        throw new SolveError(`Noto‘g‘ri son: “${s.slice(i, j)}”`);
      }
      out.push({ t: 'num', raw });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      out.push({ t: 'var', name: ch.toLowerCase() });
      i++;
      continue;
    }
    if ('+-*/^()'.includes(ch)) {
      out.push({ t: 'op', v: ch as '+' });
      i++;
      continue;
    }
    if (ch === '[' || ch === '{') {
      out.push({ t: 'op', v: '(' });
      i++;
      continue;
    }
    if (ch === ']' || ch === '}') {
      out.push({ t: 'op', v: ')' });
      i++;
      continue;
    }
    throw new SolveError(`Tushunarsiz belgi: “${ch}”`);
  }
  return out;
}

class Parser {
  private pos = 0;
  constructor(private readonly tokens: Token[]) {}

  parse(): Node {
    if (this.tokens.length === 0) throw new SolveError('Ifoda bo‘sh');
    const n = this.expr();
    if (this.pos < this.tokens.length) {
      throw new SolveError('Ifodada ortiqcha belgi bor (qavslarni tekshiring)');
    }
    return n;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }
  private isOp(v: string): boolean {
    const t = this.peek();
    return t?.t === 'op' && t.v === v;
  }

  private expr(): Node {
    let n = this.term();
    while (this.isOp('+') || this.isOp('-')) {
      const op = (this.tokens[this.pos++] as { v: '+' | '-' }).v;
      const b = this.term();
      n = { k: op === '+' ? 'add' : 'sub', a: n, b };
    }
    return n;
  }

  private term(): Node {
    let n = this.unary();
    for (;;) {
      if (this.isOp('*') || this.isOp('/')) {
        const op = (this.tokens[this.pos++] as { v: string }).v;
        const b = this.unary();
        n = op === '*' ? { k: 'mul', a: n, b, implicit: false } : { k: 'div', a: n, b };
        continue;
      }
      const t = this.peek();
      // Yashirin ko'paytirish: 2x, 3(x+1), x(x-2), (x+1)(x-1)
      if (t && (t.t === 'num' || t.t === 'var' || (t.t === 'op' && t.v === '('))) {
        const b = this.power();
        n = { k: 'mul', a: n, b, implicit: true };
        continue;
      }
      return n;
    }
  }

  private unary(): Node {
    if (this.isOp('-')) {
      this.pos++;
      return { k: 'neg', e: this.unary() };
    }
    if (this.isOp('+')) {
      this.pos++;
      return this.unary();
    }
    return this.power();
  }

  /**
   * Daraja o'ngdan chapga hisoblanadi: 2^3^2 = 2^(3^2) = 512.
   * Shuning uchun ko'rsatkich yana power() orqali (rekursiv) o'qiladi.
   */
  private power(): Node {
    const base = this.primary();
    if (this.isOp('^')) {
      this.pos++;
      let exp: Node;
      if (this.isOp('-')) {
        this.pos++;
        exp = { k: 'neg', e: this.power() };
      } else if (this.isOp('+')) {
        this.pos++;
        exp = this.power();
      } else {
        exp = this.power();
      }
      return { k: 'pow', a: base, b: exp };
    }
    return base;
  }

  private primary(): Node {
    const t = this.peek();
    if (!t) throw new SolveError('Ifoda chala tugagan');
    if (t.t === 'num') {
      this.pos++;
      return { k: 'num', raw: t.raw, value: Fraction.fromDecimalString(t.raw) };
    }
    if (t.t === 'var') {
      this.pos++;
      return { k: 'var', name: t.name };
    }
    if (t.v === '(') {
      this.pos++;
      const e = this.expr();
      if (!this.isOp(')')) throw new SolveError('Yopuvchi qavs “)” yetishmayapti');
      this.pos++;
      return { k: 'paren', e };
    }
    throw new SolveError(`Kutilmagan belgi: “${t.v}”`);
  }
}

export function parseExpression(src: string): Node {
  return new Parser(tokenize(src)).parse();
}

/** Ifodadagi barcha o'zgaruvchilar nomlari */
export function collectVars(n: Node, acc = new Set<string>()): Set<string> {
  switch (n.k) {
    case 'var':
      acc.add(n.name);
      break;
    case 'num':
      break;
    case 'paren':
    case 'neg':
      collectVars(n.e, acc);
      break;
    default:
      collectVars(n.a, acc);
      collectVars(n.b, acc);
  }
  return acc;
}

/** AST → ko'phad */
export function toPoly(n: Node): Poly {
  switch (n.k) {
    case 'num':
      return Poly.constant(n.value);
    case 'var':
      return Poly.variable();
    case 'paren':
      return toPoly(n.e);
    case 'neg':
      return toPoly(n.e).neg();
    case 'add':
      return toPoly(n.a).add(toPoly(n.b));
    case 'sub':
      return toPoly(n.a).sub(toPoly(n.b));
    case 'mul':
      return toPoly(n.a).mul(toPoly(n.b));
    case 'div':
      return toPoly(n.a).div(toPoly(n.b));
    case 'pow': {
      const e = toPoly(n.b);
      if (!e.isConstant() || !e.coef(0).isInteger()) {
        throw new SolveError('Daraja ko‘rsatkichi butun son bo‘lishi kerak');
      }
      const k = e.coef(0).toNumber();
      const base = toPoly(n.a);

      // Asos son bo'lsa (masalan 2^3^2 yoki 2^-1) — aniq kasr sifatida hisoblaymiz
      if (base.isConstant()) {
        const b = base.coef(0);
        if (Math.abs(k) > 64) throw new SolveError('Daraja ko‘rsatkichi juda katta');
        if (k < 0 && b.isZero()) throw new SolveError('Nolni manfiy darajaga ko‘tarib bo‘lmaydi');
        try {
          const p = b.pow(Math.abs(k));
          return Poly.constant(k < 0 ? Fraction.ONE.div(p) : p);
        } catch {
          throw new SolveError('Natija juda katta son bo‘lib ketdi');
        }
      }

      // Asosda o'zgaruvchi bo'lsa — ko'phad darajasi
      if (k < 0) throw new SolveError('O‘zgaruvchini manfiy darajaga ko‘tarish hozircha qo‘llab-quvvatlanmaydi');
      if (k > 6) throw new SolveError('Daraja ko‘rsatkichi juda katta');
      return base.pow(k);
    }
  }
}

const stripParen = (n: Node): Node => (n.k === 'paren' ? n.e : n);

/** AST → LaTeX (foydalanuvchi yozganiday, qavslari bilan) */
export function toLatex(n: Node): string {
  switch (n.k) {
    case 'num':
      return n.raw;
    case 'var':
      return n.name;
    case 'paren':
      return `\\left(${toLatex(n.e)}\\right)`;
    case 'neg':
      return `-${toLatex(n.e)}`;
    case 'add':
      return `${toLatex(n.a)} + ${toLatex(n.b)}`;
    case 'sub':
      return `${toLatex(n.a)} - ${toLatex(n.b)}`;
    case 'mul': {
      const a = toLatex(n.a);
      const b = toLatex(n.b);
      if (n.implicit && !/^[\d.]/.test(b)) return `${a}${b}`;
      return `${a} \\cdot ${b}`;
    }
    case 'div':
      return `\\frac{${toLatex(stripParen(n.a))}}{${toLatex(stripParen(n.b))}}`;
    case 'pow':
      return `${toLatex(n.a)}^{${toLatex(stripParen(n.b))}}`;
  }
}

export interface ParsedEquation {
  left: Node;
  right: Node;
  variable: string;
  leftPoly: Poly;
  rightPoly: Poly;
  /** Foydalanuvchi yozganidek LaTeX */
  tex: string;
}

/** "2x + 3 = 7" ko'rinishidagi tenglamani tahlil qiladi. */
export function parseEquation(src: string): ParsedEquation {
  const parts = normalizeInput(src).split('=');
  if (parts.length !== 2) {
    throw new SolveError('Tenglamada bitta “=” belgisi bo‘lishi kerak');
  }
  if (!parts[0].trim() || !parts[1].trim()) {
    throw new SolveError('“=” belgisining ikki tomonida ham ifoda bo‘lishi kerak');
  }
  const left = parseExpression(parts[0]);
  const right = parseExpression(parts[1]);
  const vars = collectVars(left, collectVars(right));
  if (vars.size > 1) {
    throw new SolveError(`Faqat bitta o‘zgaruvchi bo‘lishi kerak (topildi: ${[...vars].join(', ')})`);
  }
  const variable = vars.size ? [...vars][0] : 'x';
  return {
    left,
    right,
    variable,
    leftPoly: toPoly(left),
    rightPoly: toPoly(right),
    tex: `${toLatex(left)} = ${toLatex(right)}`,
  };
}
