import { describe, expect, it } from 'vitest';
import { convertVolume, levelRise, volume, waterWeight } from '../src/lib/volume';
import { readParams } from '../src/lib/params';

describe('volume', () => {
  it('round barrel 30 x 28 in', () => expect(volume({ shape: 'round', length: 30, width: null, depth: 28 }, 'in', 'gallons')).toBeCloseTo(85.68, 1));
  it('rectangle 60 x 24 x 24 in', () => expect(volume({ shape: 'rectangular', length: 60, width: 24, depth: 24 }, 'in', 'gallons')).toBeCloseTo(149.61, 1));
  it('oval 56 x 28 x 24 in', () => expect(volume({ shape: 'oval', length: 56, width: 28, depth: 24 }, 'in', 'gallons')).toBeCloseTo(127.95, 1));
  it('metric round 75 x 70 cm', () => expect(volume({ shape: 'round', length: 75, width: null, depth: 70 }, 'cm', 'liters')).toBeCloseTo(309.25, 1));
  it('inches to liters agrees with gallons', () => {
    const g = volume({ shape: 'rectangular', length: 60, width: 24, depth: 24 }, 'in', 'gallons')!;
    expect(volume({ shape: 'rectangular', length: 60, width: 24, depth: 24 }, 'in', 'liters')).toBeCloseTo(convertVolume(g, 'gallons', 'liters'), 6);
  });
  it('weight and rise', () => {
    expect(waterWeight(100, 'gallons')).toBeCloseTo(834, 1);
    expect(levelRise({ shape: 'round', length: 30, width: null, depth: 28 }, 'in', 180)).toBeCloseTo(6.35, 1);
  });
  it('bad input is null', () => expect(volume({ shape: 'oval', length: 56, width: null, depth: 24 }, 'in', 'gallons')).toBeNull());
  it('params default', () => expect(readParams(undefined)).toEqual({ unit: 'gallons', lengthUnit: 'in' }));
});
