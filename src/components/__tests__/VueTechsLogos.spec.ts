import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import VueTechsLogos from '../VueTechsLogos.vue'
import { techs } from './mock'

describe('VueTechsLogos', () => {
  it('renders properly', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', label: 'Test Vue' } })
    expect(wrapper.text()).toContain('Vue')
    expect(wrapper.text()).toContain('Test Vue')
  })
  it('renders components with loop and check name', () => {
    const wrapper = mount(VueTechsLogos)

    for (const item of techs) {
      expect(wrapper.text()).toContain(item.name)
    }
  })
  it('renders only the svg when raw', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', raw: true } })
    expect(wrapper.find('svg').exists()).toBeTruthy()
    expect(wrapper.find('figure').exists()).toBeFalsy()
  })
  it('renders only the techs of list, ignoring name', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', list: ['react', 'angular'] } })
    expect(wrapper.findAll('figure')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Vue')
  })
  it('hides the techs of hiddenLogos', () => {
    const all = mount(VueTechsLogos).findAll('figure').length
    const wrapper = mount(VueTechsLogos, { props: { hiddenLogos: ['vue', 'react'] } })
    expect(wrapper.findAll('figure')).toHaveLength(all - 2)
  })
  it('matches hiddenLogos case insensitively', () => {
    const all = mount(VueTechsLogos).findAll('figure').length
    const wrapper = mount(VueTechsLogos, { props: { hiddenLogos: ['Vue', 'REACT'] } })
    expect(wrapper.findAll('figure')).toHaveLength(all - 2)
  })
  it('applies size and tooltip label', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', size: '50px', hiddenLabel: true } })
    expect(wrapper.find('figure').attributes('style')).toContain('width: 50px')
    expect(wrapper.find('figcaption').classes()).toContain('tooltip')
  })
})
