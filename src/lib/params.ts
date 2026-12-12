import type { LengthUnit, VolumeUnit } from './volume';

export type Params = { unit: VolumeUnit; lengthUnit: LengthUnit };
export const DEFAULT_PARAMS: Params = { unit: 'gallons', lengthUnit: 'in' };

export function readParams(raw: unknown): Params {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    unit: r.unit === 'liters' ? 'liters' : 'gallons',
    lengthUnit: r.lengthUnit === 'cm' ? 'cm' : 'in',
  };
}
