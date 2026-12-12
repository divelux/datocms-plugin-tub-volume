import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { RenderFieldExtensionCtx } from 'datocms-plugin-sdk';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VolumeField from '../src/entrypoints/VolumeField';

afterEach(cleanup);

function fakeCtx(fieldType: 'float' | 'integer', value: unknown, parameters: Record<string, string> = {}) {
  return {
    mode: 'renderFieldExtension',
    field: { attributes: { field_type: fieldType, api_key: 'volume' } },
    fieldPath: 'volume',
    formValues: { volume: value },
    parameters,
    disabled: false,
    setFieldValue: vi.fn(),
    startAutoResizer: vi.fn(),
    stopAutoResizer: vi.fn(),
    bodyPadding: [0, 0, 0, 0],
    theme: { primaryColor: 'rgb(255, 115, 87)', accentColor: 'rgb(51, 94, 234)' },
    cssDesignTokens: {},
  } as unknown as RenderFieldExtensionCtx & { setFieldValue: ReturnType<typeof vi.fn> };
}

describe('VolumeField', () => {
  it('saves gallons for a rectangular tub', () => {
    const ctx = fakeCtx('float', null);
    render(<VolumeField ctx={ctx} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'rectangular' } });
    fireEvent.change(screen.getByLabelText(/Length/), { target: { value: '60' } });
    fireEvent.change(screen.getByLabelText(/Width/), { target: { value: '24' } });
    fireEvent.change(screen.getByLabelText(/Water depth/), { target: { value: '24' } });
    expect(screen.getByText(/1248 lb/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Use 149.6 gal' }));
    expect(ctx.setFieldValue).toHaveBeenCalledWith('volume', 149.6);
  });
  it('integer field in liters from cm', () => {
    const ctx = fakeCtx('integer', 300, { unit: 'liters', lengthUnit: 'cm' });
    render(<VolumeField ctx={ctx} />);
    expect(screen.getByText(/Saved: 300 L \(= 79.3 gal\)/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/Diameter/), { target: { value: '75' } });
    fireEvent.change(screen.getByLabelText(/Water depth/), { target: { value: '70' } });
    fireEvent.click(screen.getByRole('button', { name: 'Use 309 L' }));
    expect(ctx.setFieldValue).toHaveBeenCalledWith('volume', 309);
  });
});
