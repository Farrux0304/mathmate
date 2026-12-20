import { Fraction } from '../../utils/fraction';

/** Fizik kattalik turi (o'lchami) */
export type DimId =
  | 'length'
  | 'time'
  | 'mass'
  | 'speed'
  | 'accel'
  | 'force'
  | 'energy'
  | 'power'
  | 'pressure'
  | 'area'
  | 'volume'
  | 'density';

export interface Unit {
  id: string;
  /** Ro'yxatda ko'rinadigan oddiy yozuv */
  label: string;
  /** LaTeX yozuvi */
  tex: string;
  /** 1 shu birlik = factor · SI birlik (aniq kasr) */
  factor: Fraction;
  /** O'tkazish izohi */
  note?: string;
}

const u = (id: string, label: string, tex: string, factor: Fraction = Fraction.ONE, note?: string): Unit => ({
  id,
  label,
  tex,
  factor,
  note,
});

/** Har bir o'lcham uchun birliklar. Birinchisi — SI birlik. */
export const UNITS: Record<DimId, Unit[]> = {
  length: [
    u('m', 'm', '\\text{m}'),
    u('km', 'km', '\\text{km}', new Fraction(1000), '1 km = 1000 m'),
    u('sm', 'sm', '\\text{sm}', new Fraction(1, 100), '1 sm = 0,01 m'),
    u('mm', 'mm', '\\text{mm}', new Fraction(1, 1000), '1 mm = 0,001 m'),
  ],
  time: [
    u('s', 's', '\\text{s}'),
    u('min', 'min', '\\text{min}', new Fraction(60), '1 min = 60 s'),
    u('soat', 'soat', '\\text{soat}', new Fraction(3600), '1 soat = 3600 s'),
  ],
  mass: [
    u('kg', 'kg', '\\text{kg}'),
    u('g', 'g', '\\text{g}', new Fraction(1, 1000), '1 g = 0,001 kg'),
    u('t', 't', '\\text{t}', new Fraction(1000), '1 t (tonna) = 1000 kg'),
  ],
  speed: [
    u('m/s', 'm/s', '\\text{m/s}'),
    u('km/soat', 'km/soat', '\\text{km/soat}', new Fraction(5, 18), '1 km/soat = 1000 m / 3600 s = 5/18 m/s'),
  ],
  accel: [u('m/s2', 'm/s²', '\\text{m/s}^2')],
  force: [u('N', 'N', '\\text{N}'), u('kN', 'kN', '\\text{kN}', new Fraction(1000), '1 kN = 1000 N')],
  energy: [u('J', 'J', '\\text{J}'), u('kJ', 'kJ', '\\text{kJ}', new Fraction(1000), '1 kJ = 1000 J')],
  power: [u('Vt', 'Vt', '\\text{Vt}'), u('kVt', 'kVt', '\\text{kVt}', new Fraction(1000), '1 kVt = 1000 Vt')],
  pressure: [
    u('Pa', 'Pa', '\\text{Pa}'),
    u('kPa', 'kPa', '\\text{kPa}', new Fraction(1000), '1 kPa = 1000 Pa'),
    u('MPa', 'MPa', '\\text{MPa}', new Fraction(1000000), '1 MPa = 1 000 000 Pa'),
  ],
  area: [
    u('m2', 'm²', '\\text{m}^2'),
    u('sm2', 'sm²', '\\text{sm}^2', new Fraction(1, 10000), '1 sm² = 0,0001 m²'),
    u('mm2', 'mm²', '\\text{mm}^2', new Fraction(1, 1000000), '1 mm² = 0,000001 m²'),
  ],
  volume: [
    u('m3', 'm³', '\\text{m}^3'),
    u('l', 'l (litr)', '\\text{l}', new Fraction(1, 1000), '1 l = 0,001 m³'),
    u('sm3', 'sm³', '\\text{sm}^3', new Fraction(1, 1000000), '1 sm³ = 0,000001 m³'),
  ],
  density: [
    u('kg/m3', 'kg/m³', '\\text{kg/m}^3'),
    u('g/sm3', 'g/sm³', '\\text{g/sm}^3', new Fraction(1000), '1 g/sm³ = 1000 kg/m³'),
  ],
};

export const siUnit = (dim: DimId) => UNITS[dim][0];

export function findUnit(dim: DimId, id: string | undefined): Unit {
  return UNITS[dim].find((x) => x.id === id) ?? UNITS[dim][0];
}
