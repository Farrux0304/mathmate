import { Fraction } from '../../utils/fraction';
import { distanceFormula, timelessFormula, velocityFormula } from './accelerated';
import { monomialFormula } from './monomial';
import type { Quantity, Topic } from './types';

const qty = (key: string, sym: string, plain: string, name: string, dim: Quantity['dim'], sign: Quantity['sign'] = 'positive'): Quantity => ({
  key,
  sym,
  plain,
  name,
  dim,
  sign,
});

/** Fizika mavzulari. Yangi mavzu — shu ro'yxatga bitta yozuv (va Scheme.tsx da sxema). */
export const TOPICS: Topic[] = [
  {
    id: 'uniform',
    name: 'Tekis harakat',
    formulas: [
      monomialFormula({
        id: 'v=s/t',
        tex: 'v = \\frac{s}{t}',
        note: 'Tekis harakatda tezlik — yo‘lning vaqtga nisbati.',
        quantities: [qty('v', 'v', 'v', 'tezlik', 'speed'), qty('s', 's', 's', 'yo‘l', 'length'), qty('t', 't', 't', 'vaqt', 'time')],
        lhs: 'v',
        factors: [
          { key: 's', exp: 1 },
          { key: 't', exp: -1 },
        ],
      }),
    ],
  },
  {
    id: 'accelerated',
    name: 'Tekis tezlanuvchan harakat',
    formulas: [velocityFormula, distanceFormula, timelessFormula],
  },
  {
    id: 'freefall',
    name: 'Erkin tushish',
    formulas: [
      monomialFormula({
        id: 'h=gt2/2',
        tex: 'h = \\frac{g t^2}{2}',
        note: 'Boshlang‘ich tezliksiz erkin tushishda tushish balandligi.',
        quantities: [qty('h', 'h', 'h', 'balandlik', 'length'), qty('t', 't', 't', 'tushish vaqti', 'time')],
        usesG: true,
        lhs: 'h',
        k: new Fraction(1, 2),
        factors: [
          { key: 'g', exp: 1 },
          { key: 't', exp: 2 },
        ],
      }),
      monomialFormula({
        id: 'v=gt',
        tex: 'v = g t',
        note: 'Erkin tushayotgan jism tezligi har sekundda g ga ortadi.',
        quantities: [qty('v', 'v', 'v', 'tezlik', 'speed'), qty('t', 't', 't', 'tushish vaqti', 'time')],
        usesG: true,
        lhs: 'v',
        factors: [
          { key: 'g', exp: 1 },
          { key: 't', exp: 1 },
        ],
      }),
    ],
  },
  {
    id: 'newton',
    name: 'Nyuton qonuni',
    formulas: [
      monomialFormula({
        id: 'F=ma',
        tex: 'F = m a',
        note: 'Nyutonning ikkinchi qonuni: kuch massa va tezlanish ko‘paytmasiga teng.',
        quantities: [qty('F', 'F', 'F', 'kuch', 'force'), qty('m', 'm', 'm', 'massa', 'mass'), qty('a', 'a', 'a', 'tezlanish', 'accel')],
        lhs: 'F',
        factors: [
          { key: 'm', exp: 1 },
          { key: 'a', exp: 1 },
        ],
      }),
    ],
  },
  {
    id: 'weight',
    name: 'Og‘irlik kuchi',
    formulas: [
      monomialFormula({
        id: 'P=mg',
        tex: 'P = m g',
        note: 'Og‘irlik kuchi — massa va erkin tushish tezlanishi ko‘paytmasi.',
        quantities: [qty('P', 'P', 'P', 'og‘irlik kuchi', 'force'), qty('m', 'm', 'm', 'massa', 'mass')],
        usesG: true,
        lhs: 'P',
        factors: [
          { key: 'm', exp: 1 },
          { key: 'g', exp: 1 },
        ],
      }),
    ],
  },
  {
    id: 'work',
    name: 'Ish va quvvat',
    formulas: [
      monomialFormula({
        id: 'A=Fs',
        tex: 'A = F s',
        note: 'Mexanik ish — kuch va kuch yo‘nalishidagi yo‘l ko‘paytmasi.',
        quantities: [qty('A', 'A', 'A', 'ish', 'energy'), qty('F', 'F', 'F', 'kuch', 'force'), qty('s', 's', 's', 'yo‘l', 'length')],
        lhs: 'A',
        factors: [
          { key: 'F', exp: 1 },
          { key: 's', exp: 1 },
        ],
      }),
      monomialFormula({
        id: 'N=A/t',
        tex: 'N = \\frac{A}{t}',
        note: 'Quvvat — vaqt birligida bajarilgan ish.',
        quantities: [qty('N', 'N', 'N', 'quvvat', 'power'), qty('A', 'A', 'A', 'ish', 'energy'), qty('t', 't', 't', 'vaqt', 'time')],
        lhs: 'N',
        factors: [
          { key: 'A', exp: 1 },
          { key: 't', exp: -1 },
        ],
      }),
    ],
  },
  {
    id: 'pressure',
    name: 'Bosim',
    formulas: [
      monomialFormula({
        id: 'p=F/S',
        tex: 'p = \\frac{F}{S}',
        note: 'Bosim — sirtga perpendikulyar ta’sir etuvchi kuchning yuzaga nisbati.',
        quantities: [qty('p', 'p', 'p', 'bosim', 'pressure'), qty('F', 'F', 'F', 'kuch', 'force'), qty('S', 'S', 'S', 'yuza', 'area')],
        lhs: 'p',
        factors: [
          { key: 'F', exp: 1 },
          { key: 'S', exp: -1 },
        ],
      }),
    ],
  },
  {
    id: 'density',
    name: 'Zichlik',
    formulas: [
      monomialFormula({
        id: 'rho=m/V',
        tex: '\\rho = \\frac{m}{V}',
        note: 'Zichlik — moddaning hajm birligidagi massasi.',
        quantities: [qty('rho', '\\rho', 'ρ', 'zichlik', 'density'), qty('m', 'm', 'm', 'massa', 'mass'), qty('V', 'V', 'V', 'hajm', 'volume')],
        lhs: 'rho',
        factors: [
          { key: 'm', exp: 1 },
          { key: 'V', exp: -1 },
        ],
      }),
    ],
  },
];
