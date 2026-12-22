import type { Component, DefineComponent } from 'vue';
import type { TechCategory, TechName } from './meta';

export type { TechCategory, TechName };
export { techCategories } from './meta';

/** Any string is accepted (names are case insensitive); known names are suggested. */
export type TechNameInput = TechName | (string & {});

export interface Tech {
  name: TechName;
  /** Downloads the logo (each logo is a separate file, fetched only when shown) */
  load: () => Promise<{ default: Component }>;
  url: string;
  category: TechCategory;
}

export interface TechFilter {
  /** Show only these techs */
  list?: TechNameInput[];
  /** Show all techs except these */
  hiddenLogos?: TechNameInput[];
  /** Show only the techs of these categories */
  category?: TechCategory | TechCategory[];
  /** Show only the techs whose name contains this text */
  search?: string;
}

export interface VueTechsLogosProps extends TechFilter {
  /** Name of a single tech, e.g. "vue" (case insensitive). */
  name?: TechNameInput;
  /** Custom label for a single tech. */
  label?: string;
  /** Show the label only as a tooltip. */
  hiddenLabel?: boolean;
  /** Defer logos in collections until they approach the viewport (default true). */
  lazy?: boolean;
  /** Link each logo to the tech's website (opens in a new tab). */
  link?: boolean;
  /** Show the logos in grayscale, in color on hover. */
  mono?: boolean;
  /** Size of each logo circle, e.g. "80px" (default "120px"). */
  size?: string;
  /** Extra CSS class. */
  class?: string;
  /** Render only the SVG, without figure and label. */
  raw?: boolean;
}

/** All logos, in the default order. */
export declare const techs: Tech[];
/** Find a tech by name (case insensitive). */
export declare function getTech(name: string): Tech | undefined;
/** Apply list / hiddenLogos / category / search, keeping the default order. */
export declare function filterTechs(filter?: TechFilter, items?: Tech[]): Tech[];

declare const VueTechsLogos: DefineComponent<VueTechsLogosProps>;
export default VueTechsLogos;
