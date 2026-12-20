import type { ShapeDef } from '../types';
import { circle } from './circle';
import { parallelogram } from './parallelogram';
import { rectangle } from './rectangle';
import { rightTriangle } from './rightTriangle';
import { square } from './square';
import { trapezoid } from './trapezoid';
import { triangle } from './triangle';

/** Geometriya bo'limidagi shakllar. Yangi shakl — shu ro'yxatga bitta yozuv. */
export const SHAPES: ShapeDef[] = [square, rectangle, triangle, circle, parallelogram, trapezoid, rightTriangle];
