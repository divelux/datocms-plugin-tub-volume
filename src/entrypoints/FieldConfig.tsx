import type { RenderManualFieldExtensionConfigScreenCtx } from 'datocms-plugin-sdk';
import { Canvas, Form, SelectField } from 'datocms-react-ui';
import { readParams } from '../lib/params';

type Props = { ctx: RenderManualFieldExtensionConfigScreenCtx };
type Opt = { label: string; value: string };

const UNITS: Opt[] = [
  { label: 'US gallons', value: 'gallons' },
  { label: 'Liters', value: 'liters' },
];
const LENGTHS: Opt[] = [
  { label: 'Inches', value: 'in' },
  { label: 'Centimeters', value: 'cm' },
];

export default function FieldConfig({ ctx }: Props) {
  const p = readParams(ctx.parameters);
  const set = (key: string, value: string) => ctx.setParameters({ ...p, [key]: value });
  return (
    <Canvas ctx={ctx}>
      <Form>
        <SelectField
          id="unit"
          name="unit"
          label="Saved unit"
          value={UNITS.find((o) => o.value === p.unit)}
          selectInputProps={{ options: UNITS }}
          onChange={(o) => set('unit', (o as Opt).value)}
        />
        <SelectField
          id="lengthUnit"
          name="lengthUnit"
          label="Size entered in"
          value={LENGTHS.find((o) => o.value === p.lengthUnit)}
          selectInputProps={{ options: LENGTHS }}
          onChange={(o) => set('lengthUnit', (o as Opt).value)}
        />
      </Form>
    </Canvas>
  );
}
