import { vi } from 'vitest'

// jsdom has no viewport. Tests opt into eager loading when they assert SVG output.
vi.stubGlobal('IntersectionObserver', class {
  observe() {}
  unobserve() {}
  disconnect() {}
})
