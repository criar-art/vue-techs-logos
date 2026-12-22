import type { DefineComponent } from 'vue';

export interface VueTechsLogosProps {
  /** Name of a single tech, e.g. "vue" (case insensitive). */
  name?: string;
  /** Names of the techs to show; takes precedence over `name`. */
  list?: string[];
  /** Names of the techs to hide from the full list. */
  hiddenLogos?: string[];
  /** Custom label for a single tech. */
  label?: string;
  /** Show the label only as a tooltip. */
  hiddenLabel?: boolean;
  /** Width of each logo, e.g. "50px" (default "100px"). */
  size?: string;
  /** Extra CSS class. */
  class?: string;
  /** Render only the SVG, without figure and label. */
  raw?: boolean;
}

declare const VueTechsLogos: DefineComponent<VueTechsLogosProps>;
export default VueTechsLogos;
