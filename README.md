# Tub Volume Field — DatoCMS plugin

> Made by **DIVELUX Wellness** ([diveluxwellness.com](https://diveluxwellness.com/)) — a US store for portable cold plunge tubs, water chillers, portable saunas and red light therapy. Free tools: [diveluxwellness.com/tools](https://diveluxwellness.com/tools/).

A field editor for **Floating-point number** and **Integer** fields. Editors pick the tub shape (round/barrel, rectangular or oval), type the **inside** size and water depth, and press *Use … gal* (or *L*) to put the volume into the field. Handy for catalogs of cold plunge tubs, hot tubs, stock tanks and planters, or for spa and gym equipment records.

![Preview](https://raw.githubusercontent.com/divelux/datocms-plugin-tub-volume/main/docs/preview.png)

## Setup

1. Install the plugin from the DatoCMS Marketplace (search for *Tub Volume Field*).
2. Open a model, edit a number field, go to **Presentation** and choose **Tub volume (from size)**.
3. In the editor settings choose the saved unit (US gallons or liters) and whether sizes are typed in inches or centimeters.

The plugin asks for no permissions and sends no data anywhere; it only writes the number into the field.

## The math

- Round: π × (diameter ÷ 2)² × depth
- Rectangular: length × width × depth
- Oval: π × (length ÷ 2) × (width ÷ 2) × depth
- Cubic inches ÷ 231 = US gallons; cubic centimeters ÷ 1000 = liters; 1 US gallon = 3.785 liters.
- Water weight: about 8.34 lb per gallon, 1 kg per liter.

Example: a round tub 30 in across filled 28 in deep holds about 85.7 gallons, roughly 715 lb of water. A rectangular 60 × 24 in tub filled 24 in deep holds about 149.6 gallons.

If you need the fill line too (how much the water rises when someone sits in), the free [cold plunge volume calculator](https://diveluxwellness.com/tools/cold-plunge-volume-calculator/) by DIVELUX Wellness uses the same formulas and adds it.

## Development

```bash
npm install
npm run build
npm test   # vitest + Marketplace package checks
```

## License

MIT © DIVELUX
