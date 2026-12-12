// Renders the real VolumeField component outside DatoCMS with a stand-in ctx, only to take docs/preview.png.
// Not part of the published plugin.
import 'datocms-react-ui/styles.css';
import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import type { RenderFieldExtensionCtx } from 'datocms-plugin-sdk';
import VolumeField from '../src/entrypoints/VolumeField';

const tokens: Record<string, string> = {
  '--color--surface': '#ffffff',
  '--color--surface-hover': '#f4f4f4',
  '--color--surface-raised': '#ffffff',
  '--color--surface-muted': '#f7f7f7',
  '--color--ink': '#262626',
  '--color--ink-muted': '#6b6b6b',
  '--color--ink-subtle': '#8a8a8a',
  '--color--ink-placeholder': '#9a9a9a',
  '--color--border': '#dcdcdc',
  '--color--border-hover': '#b5b5b5',
  '--color--selected--surface': '#fff1ec',
  '--color--selected--border': '#ff7357',
  '--color--selected--ink': '#b23a1c',
  '--color--focus--outline': '#335eea',
  '--color--focus--border': '#335eea',
  '--color--disabled--surface': '#f0f0f0',
  '--color--disabled--ink': '#9a9a9a',
  '--color--primary--surface': '#ff7357',
  '--color--primary--ink': '#ffffff',
};

function Demo() {
  const [value, setValue] = useState<number | null>(85.7);
  const ctx = {
    mode: 'renderFieldExtension',
    field: { attributes: { field_type: 'float', api_key: 'volume' } },
    fieldPath: 'volume',
    formValues: { volume: value },
    parameters: { unit: 'gallons', lengthUnit: 'in' },
    disabled: false,
    setFieldValue: (_path: string, v: unknown) => setValue(v as number | null),
    startAutoResizer() {},
    stopAutoResizer() {},
    bodyPadding: [0, 0, 0, 0],
    theme: {},
    cssDesignTokens: tokens,
  } as unknown as RenderFieldExtensionCtx;
  return <VolumeField ctx={ctx} />;
}

createRoot(document.getElementById('root')!).render(<Demo />);
