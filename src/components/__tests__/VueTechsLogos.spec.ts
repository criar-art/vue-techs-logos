import { afterEach, describe, it, expect, vi } from 'vitest'

import { enableAutoUnmount, mount, type VueWrapper } from '@vue/test-utils'
import allTechs from '@/techs'
import { filterTechs, getTech } from '@/filter'
import { techCategories } from '@/meta'
import VueTechsLogos from '../VueTechsLogos.vue'
import { techs } from './mock'

enableAutoUnmount(afterEach)

const loaded = (wrapper: VueWrapper, count = 1) =>
  vi.waitFor(() => expect(wrapper.findAll('svg')).toHaveLength(count), { timeout: 10000 })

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
  it('renders only the svg when raw', async () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', raw: true } })
    await loaded(wrapper)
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
  it('keeps the old names of merged logos working', () => {
    expect(getTech('HTML5')?.name).toBe('HTML')
    expect(getTech('turbo')?.name).toBe('Turborepo')
    expect(filterTechs({ list: ['Linux Tux'] }).map((t) => t.name)).toEqual(['Linux'])
  })

  it('has no repeated logos', () => {
    const names = allTechs.map((t) => t.name.toLowerCase())
    expect(new Set(names).size).toBe(names.length)
  })

  it('matches hiddenLogos case insensitively', () => {
    const all = mount(VueTechsLogos).findAll('figure').length
    const wrapper = mount(VueTechsLogos, { props: { hiddenLogos: ['Vue', 'REACT'] } })
    expect(wrapper.findAll('figure')).toHaveLength(all - 2)
  })
  it('applies size and tooltip label', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', size: '50px', hiddenLabel: true } })
    expect(wrapper.find('figure').attributes('style')).toContain('--vtl-size: 50px')
    expect(wrapper.find('figcaption').classes()).toContain('tooltip')
  })
  it('filters by category and search', () => {
    const wrapper = mount(VueTechsLogos, { props: { category: 'brazil', search: 'pay' } })
    expect(wrapper.findAll('figcaption').map((el) => el.text())).toEqual(['PicPay'])
  })
  it('accepts several categories', () => {
    const ai = filterTechs({ category: 'ai' }).length
    const os = filterTechs({ category: 'os' }).length
    expect(filterTechs({ category: ['ai', 'os'] })).toHaveLength(ai + os)
  })
  it('every tech has a category from techCategories', () => {
    const ids = techCategories.map((c) => c.id) as string[]
    expect(allTechs.every((t) => ids.includes(t.category))).toBe(true)
  })
  it('uses a custom label for a single logo', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', label: 'Vue 3' } })
    expect(wrapper.find('figcaption').text()).toBe('Vue 3')
  })
  it('links to the website', () => {
    const wrapper = mount(VueTechsLogos, { props: { name: 'claude', link: true } })
    const a = wrapper.find('a')
    expect(a.attributes('href')).toBe('https://claude.ai')
    expect(a.attributes('target')).toBe('_blank')
    expect(a.attributes('rel')).toBe('noopener noreferrer')
    expect(a.find('figure').exists()).toBe(true)
  })
  it('links raw icons too', async () => {
    const wrapper = mount(VueTechsLogos, { props: { list: ['vue', 'react'], raw: true, link: true, lazy: false } })
    await loaded(wrapper, 2)
    expect(wrapper.findAll('a > svg')).toHaveLength(2)
  })
  it('reserves the space, then shows the downloaded logo', async () => {
    vi.resetModules()
    const { default: Fresh } = await import('../VueTechsLogos.vue')
    const wrapper = mount(Fresh, { props: { name: 'ollama' } })
    expect(wrapper.find('.tech-icon-placeholder').exists()).toBe(true)
    await loaded(wrapper)
    expect(wrapper.find('.tech-icon-placeholder').exists()).toBe(false)
    expect(wrapper.find('svg').attributes('aria-label')).toBe('Ollama logo')
  })
  it('adds an accessible name to every logo', async () => {
    const wrapper = mount(VueTechsLogos, { props: { list: ['claude', 'vue'], lazy: false } })
    await loaded(wrapper, 2)
    const labels = wrapper.findAll('svg').map((el) => [el.attributes('role'), el.attributes('aria-label')])
    expect(labels).toEqual([['img', 'Vue logo'], ['img', 'Claude logo']])
  })
  it('applies mono to figures and raw icons', async () => {
    expect(mount(VueTechsLogos, { props: { list: ['vue'], mono: true } }).find('figure').classes()).toContain('mono')
    const wrapper = mount(VueTechsLogos, { props: { name: 'vue', raw: true, mono: true } })
    await loaded(wrapper)
    const raw = wrapper.find('svg')
    expect(raw.classes()).toEqual(expect.arrayContaining(['tech-icon', 'mono']))
  })
})
