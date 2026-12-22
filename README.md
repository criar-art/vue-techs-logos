# vue-techs-logos

A list with logos company and techs


<img alt="A list with logos company and techs screenshot" width="100%" src="https://raw.githubusercontent.com/criar-art/vue-techs-logos/main/public/screen-vue-techs-logos.png" />

Install
```bash
npm install vue-techs-logos
```

## Compatibility

| vue-techs-logos | Vue |
| --- | --- |
| 0.2.x | 3.4.x / 3.5.x |
| ≤ 0.1.x | 3.4.x / 3.5.x |

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```vue
import VueTechsLogos from 'vue-techs-logos';

// list all logos
<VueTechsLogos />

// single icon
<VueTechsLogos name="javascript" />

// list limited logos
<VueTechsLogos :list="['vue','javascript', 'react', 'angular']" />

// list all logos with hiddenLogos
<VueTechsLogos :hiddenLogos="['vue','javascript', 'react', 'angular', 'android']" />

// Hidden label
<VueTechsLogos name="javascript" :hiddenLabel="true" />
<VueTechsLogos :hiddenLabel="true" />

// single change label name
<VueTechsLogos name="javascript" label="New JavaScript" />

// Modification of size component
<VueTechsLogos name="javascript" size="220px" />

// Mode raw
<VueTechsLogos name="javascript" :raw="true" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | | Single tech, e.g. `"vue"` (case insensitive) |
| `list` | `string[]` | | Techs to show (takes precedence over `name`) |
| `hiddenLogos` | `string[]` | | Techs to hide from the full list |
| `label` | `string` | tech name | Custom label for a single tech |
| `hiddenLabel` | `boolean` | `false` | Show the label only as a tooltip |
| `size` | `string` | `"100px"` | Width of each logo |
| `class` | `string` | | Extra CSS class |
| `raw` | `boolean` | `false` | Render only the SVG, without figure and label |
