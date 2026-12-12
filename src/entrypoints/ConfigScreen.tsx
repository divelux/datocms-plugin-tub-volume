import type { RenderConfigScreenCtx } from 'datocms-plugin-sdk';
import { Canvas } from 'datocms-react-ui';

type Props = { ctx: RenderConfigScreenCtx };

export default function ConfigScreen({ ctx }: Props) {
  return (
    <Canvas ctx={ctx}>
      <p>This plugin has no global settings.</p>
      <p>
        Open a model, edit a <strong>Floating-point number</strong> or <strong>Integer</strong> field, go to the{' '}
        <strong>Presentation</strong> tab and choose <strong>Tub volume (from size)</strong> as the field editor. In the
        editor settings pick the saved unit (US gallons or liters) and whether sizes are typed in inches or centimeters.
      </p>
      <p>
        Editors then type the inside size of a round, rectangular or oval tub and press <em>Use this volume</em>. The
        plugin also shows the water weight and the other unit.
      </p>
    </Canvas>
  );
}
