<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import VueTechsLogos from './components/VueTechsLogos.vue'
import Nucleus, { NucleusBox } from 'nucleus-vue'
import techs from './techs'
import { filterTechs } from './filter'
import { techCategories } from './meta'
import type { TechCategory } from './types'
import { configApp } from './App.config'

type Option = 'raw' | 'hiddenLabel' | 'mono' | 'link'

const OPTIONS: { id: Option; label: string; icon: string }[] = [
  { id: 'raw', label: 'Raw', icon: "<path d=\"m8 8-5 4 5 4M16 8l5 4-5 4M13.5 5l-3 14\"/>" },
  { id: 'hiddenLabel', label: 'Hidden label', icon: "<path d=\"M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.8 10.1 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3\"/>" },
  { id: 'mono', label: 'Mono', icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>" },
  { id: 'link', label: 'Link', icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>" },
]
const searchIcon = "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>"

const stored = (key: Option) => JSON.parse(localStorage.getItem(key) || 'false') as boolean

const search = ref('')
const category = ref<TechCategory>()
const options = ref<Record<Option, boolean>>({
  raw: stored('raw'),
  hiddenLabel: stored('hiddenLabel'),
  mono: stored('mono'),
  link: stored('link'),
})
watch(options, (value) => {
  for (const [key, on] of Object.entries(value)) localStorage.setItem(key, JSON.stringify(on))
}, { deep: true })

const results = computed(() => filterTechs({ search: search.value, category: category.value }))
const countOf = (id: TechCategory) => techs.filter((tech) => tech.category === id).length
</script>

<template>
  <Nucleus :config="configApp">
    <NucleusBox class="example" :title="`List of techs (${techs.length})`">
      <div class="demo-catalog">
        <div class="demo-controls">
          <label class="search-field">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true" v-html="searchIcon" />
            <input type="search" v-model="search" placeholder="Search logo name..." aria-label="Search logo name" />
          </label>

          <div class="categories" role="group" aria-label="Categories">
            <button type="button" :aria-pressed="!category" @click="category = undefined">
              All <span>{{ techs.length }}</span>
            </button>
            <button v-for="item of techCategories" :key="item.id" type="button" :aria-pressed="category === item.id"
              @click="category = item.id">
              {{ item.label }} <span>{{ countOf(item.id) }}</span>
            </button>
          </div>

          <div class="demo-results">
            <p class="results" aria-live="polite">Showing {{ results.length }} of {{ techs.length }} logos</p>
            <span class="demo-load-status" role="status">Loading logos…</span>
          </div>
        </div>

        <div class="demo-logo-toolbar" role="group" aria-label="Options">
          <button v-for="option of OPTIONS" :key="option.id" type="button" :aria-pressed="options[option.id]"
            :disabled="option.id === 'hiddenLabel' && options.raw" @click="options[option.id] = !options[option.id]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true" v-html="option.icon" />
            <span>{{ option.label }}</span>
          </button>
        </div>

        <div class="demo-logo-grid" :class="{ 'is-raw': options.raw }">
          <VueTechsLogos :search="search" :category="category" :raw="options.raw" :hiddenLabel="options.hiddenLabel"
            :mono="options.mono" :link="options.link" />
        </div>
        <div v-if="!results.length" class="not-found">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="100" height="100" viewBox="-20 0 190 190">
            <path fill="var(--vtl-background-svg)" fill-rule="evenodd"
              d="m38.155 140.475 10.833-78.364 43.881 4.946 18.568 23.955-8.041 57.109-65.241-7.646Zm45.858-46.473 4.814-22.195-34.781-3.5-9.854 67.15 54.143 6.627 6.542-45.275-20.864-2.807Zm-24.242 29.593c-.377-.496-3.721-3.296-4.35-4.162 8.899-9.911 30.629-9.788 36.664 3.324-1.005.371-5.495 2.315-6.375 2.81-2.518-7.317-17.265-9.625-25.939-1.972Zm16.732-27.096-3.666 2.76-5.515-6.642-7.507 4.03-3.029-5.07 6.829-3.426-4.526-5.452 5.5-3.68 4.39 6.439 7.819-3.925 2.356 4.73-7.047 3.784 4.396 6.452Z"
              clip-rule="evenodd" />
          </svg>
          <p>No logos found matching your search.</p>
        </div>
      </div>
    </NucleusBox>
  </Nucleus>
</template>

<style lang="scss">
@use './demo-controls.scss';
</style>
