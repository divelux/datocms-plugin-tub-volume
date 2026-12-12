import { connect } from 'datocms-plugin-sdk';
import 'datocms-react-ui/styles.css';
import ConfigScreen from './entrypoints/ConfigScreen';
import FieldConfig from './entrypoints/FieldConfig';
import VolumeField from './entrypoints/VolumeField';
import { render } from './utils/render';

const EXTENSION_ID = 'tubVolume';

connect({
  renderConfigScreen(ctx) {
    return render(<ConfigScreen ctx={ctx} />);
  },
  manualFieldExtensions() {
    return [
      {
        id: EXTENSION_ID,
        name: 'Tub volume (from size)',
        type: 'editor',
        fieldTypes: ['float', 'integer'],
        configurable: true,
      },
    ];
  },
  renderManualFieldExtensionConfigScreen(fieldExtensionId, ctx) {
    if (fieldExtensionId === EXTENSION_ID) {
      return render(<FieldConfig ctx={ctx} />);
    }
  },
  renderFieldExtension(fieldExtensionId, ctx) {
    if (fieldExtensionId === EXTENSION_ID) {
      return render(<VolumeField ctx={ctx} />);
    }
  },
});
