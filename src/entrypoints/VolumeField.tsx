import type { RenderFieldExtensionCtx } from 'datocms-plugin-sdk';
import { Button, Canvas, TextInput } from 'datocms-react-ui';
import { useState } from 'react';
import { readParams } from '../lib/params';
import { convertVolume, round, toNumber, volume, waterWeight, type Shape } from '../lib/volume';
import s from './VolumeField.module.css';

type Props = { ctx: RenderFieldExtensionCtx };

function getPath(obj: unknown, path: string): unknown {
  return path
    .split('.')
    .reduce<unknown>((o, key) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[key] : undefined), obj);
}

const SYM = { gallons: 'gal', liters: 'L' } as const;

export default function VolumeField({ ctx }: Props) {
  const p = readParams(ctx.parameters);
  const isInt = ctx.field.attributes.field_type === 'integer';
  const saved = toNumber(getPath(ctx.formValues, ctx.fieldPath));
  const [shape, setShape] = useState<Shape>('round');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [depth, setDepth] = useState('');
  const lu = p.lengthUnit;
  const other = p.unit === 'gallons' ? 'liters' : 'gallons';

  const v = volume(
    { shape, length: toNumber(length), width: shape === 'round' ? null : toNumber(width), depth: toNumber(depth) },
    lu,
    p.unit,
  );
  const out = v === null ? null : round(v, isInt ? 0 : 1);

  return (
    <Canvas ctx={ctx}>
      <div className={s.grid}>
        <label className={s.field}>
          Shape
          <select className={s.select} value={shape} disabled={ctx.disabled} onChange={(e) => setShape(e.target.value as Shape)}>
            <option value="round">Round (barrel)</option>
            <option value="rectangular">Rectangular</option>
            <option value="oval">Oval</option>
          </select>
        </label>
        <label className={s.field}>
          {shape === 'round' ? 'Diameter' : 'Length'} ({lu})
          <TextInput id="len" name="len" type="number" value={length} disabled={ctx.disabled} onChange={setLength} />
        </label>
        {shape !== 'round' && (
          <label className={s.field}>
            Width ({lu})
            <TextInput id="wid" name="wid" type="number" value={width} disabled={ctx.disabled} onChange={setWidth} />
          </label>
        )}
        <label className={s.field}>
          Water depth ({lu})
          <TextInput id="dep" name="dep" type="number" value={depth} disabled={ctx.disabled} onChange={setDepth} />
        </label>
      </div>
      <div className={s.row}>
        <Button
          buttonSize="s"
          buttonType="primary"
          disabled={ctx.disabled || out === null}
          onClick={() => out !== null && ctx.setFieldValue(ctx.fieldPath, out)}
        >
          {out === null ? 'Use this volume' : `Use ${out} ${SYM[p.unit]}`}
        </Button>
        {v !== null && (
          <span className={s.hint}>
            Water weight about {Math.round(waterWeight(v, p.unit))} {p.unit === 'gallons' ? 'lb' : 'kg'}
          </span>
        )}
      </div>
      <p className={s.hint} aria-live="polite">
        {saved === null
          ? 'Type the inside size of the tub.'
          : `Saved: ${saved} ${SYM[p.unit]} (= ${round(convertVolume(saved, p.unit, other), 1)} ${SYM[other]})`}
      </p>
    </Canvas>
  );
}
