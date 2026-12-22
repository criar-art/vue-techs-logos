import { defineAsyncComponent, h, type Component, type FunctionalComponent } from 'vue'
import type { Tech } from './types'

// Same box as the logo while its file downloads, so nothing moves
const Placeholder: FunctionalComponent = () => h('span', { class: 'tech-icon-placeholder', 'aria-hidden': 'true' })

// One async component per logo, created once (module scope): after the first
// download the logo renders synchronously everywhere it is used.
const asyncLogos = new Map<string, Component>()

export function logo(tech: Tech): Component {
  let component = asyncLogos.get(tech.name)
  if (!component) {
    component = defineAsyncComponent({ loader: tech.load, loadingComponent: Placeholder, delay: 0 })
    asyncLogos.set(tech.name, component)
  }
  return component
}
