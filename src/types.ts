import type { Component } from 'vue'
import type { TechCategory, TechName } from './meta'

export type { TechCategory, TechName }

/** Any string is accepted (names are case insensitive); known names are suggested. */
export type TechNameInput = TechName | (string & {})

export interface Tech {
  name: TechName
  /** Downloads the logo (each logo is a separate file, fetched only when shown) */
  load: () => Promise<{ default: Component }>
  url: string
  category: TechCategory
}

export interface TechFilter {
  /** Show only these techs */
  list?: TechNameInput[]
  /** Show all techs except these */
  hiddenLogos?: TechNameInput[]
  /** Show only the techs of these categories */
  category?: TechCategory | TechCategory[]
  /** Show only the techs whose name contains this text */
  search?: string
}
