<script setup lang="ts">
import { computed, h, type FunctionalComponent } from 'vue'
import { filterTechs, getTech } from '@/filter'
import TechLogo from './TechLogo.vue'
// Names are plain strings here; the published typings (vue-techs-logos.d.ts) suggest the known names.
import type { Tech, TechCategory } from '@/types'

const props = withDefaults(defineProps<{
  /** Render a single logo by tech name */
  name?: string
  /** Show only these techs */
  list?: string[]
  /** Show all techs except these */
  hiddenLogos?: string[]
  /** Show only the techs of these categories */
  category?: TechCategory | TechCategory[]
  /** Show only the techs whose name contains this text */
  search?: string
  /** Size of each logo circle, e.g. "80px" (default "120px") */
  size?: string
  /** Custom caption for a single logo */
  label?: string
  /** Hide the caption (shown as tooltip) */
  hiddenLabel?: boolean
  /** Defer logos in collections until they approach the viewport. */
  lazy?: boolean
  /** Link each logo to the tech's website (opens in a new tab) */
  link?: boolean
  /** Show the logos in grayscale, in color on hover */
  mono?: boolean
  class?: string
  /** Render only the SVG icon(s), without wrapper/caption */
  raw?: boolean
}>(), { lazy: true })

// Single logo mode: `name` matches a tech and no `list` was given
const tech = computed((): Tech | undefined => {
  return props.name && !props.list ? getTech(props.name) : undefined
})

const listTechs = computed(() =>
  filterTechs({
    list: props.list,
    hiddenLogos: props.hiddenLogos,
    category: props.category,
    search: props.search,
  }),
)

// Wraps its content in a link to the tech's website when `href` is given
const MaybeLink: FunctionalComponent<{ href?: string; label?: string }> = (linkProps, { slots }) =>
  linkProps.href
    ? h('a', { class: 'tech-link', href: linkProps.href, 'aria-label': linkProps.label, target: '_blank', rel: 'noopener noreferrer' }, slots.default?.())
    : slots.default?.()

const items = computed(() => (tech.value ? [tech.value] : listTechs.value))
const sizeStyle = computed(() => (props.size ? { '--vtl-size': props.size } : undefined))
</script>

<template>
  <template v-if="raw">
    <MaybeLink v-for="item of items" :key="item.name" :href="link ? item.url : undefined">
      <TechLogo :tech="item" :eager="!!tech || !lazy" :mono="mono" />
    </MaybeLink>
  </template>
  <MaybeLink v-else-if="tech" :href="link ? tech.url : undefined">
    <figure class="tech-container" :class="[tech.name.toLowerCase(), props.class, { mono }]" :style="sizeStyle">
      <TechLogo :tech="tech" eager />
      <figcaption :class="{ tooltip: hiddenLabel }" :title="label || tech.name">{{ label || tech.name }}</figcaption>
    </figure>
  </MaybeLink>
  <section v-else class="techs" :class="props.class">
    <MaybeLink v-for="item of items" :key="item.name" :href="link ? item.url : undefined">
      <figure class="tech-container" :class="[item.name.toLowerCase(), { mono }]" :style="sizeStyle">
        <TechLogo :tech="item" :eager="!lazy" />
        <figcaption :class="{ tooltip: hiddenLabel }" :title="item.name">{{ item.name }}</figcaption>
      </figure>
    </MaybeLink>
  </section>
</template>

<style lang="scss">
.techs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  .title {
    width: 100%;
    text-align: center;
    margin-top: 2rem;
  }
}

figure.tech-container {
  background: transparent;
  border: 1px solid var(--vtl-background);
  border-radius: 50%;
  width: var(--vtl-size, 120px);
  height: var(--vtl-size, 120px);
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  transition: .3s all;
  > figcaption {
    max-inline-size: 86%;
    overflow-wrap: anywhere;
    line-height: 1.2;
    &:not(.tooltip) {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
    }
  }

  &:hover {
    background: var(--vtl-background);
    border-color: var(--vtl-background);
    transform: scale(1.1);
  }
  svg {
    width: auto;
    max-width: calc(var(--vtl-size, 120px) * .52);
    height: calc(var(--vtl-size, 120px) * .42);
    margin-bottom: .2rem;
  }
  .tech-icon-placeholder {
    display: block;
    width: calc(var(--vtl-size, 120px) * .42);
    height: calc(var(--vtl-size, 120px) * .42);
    margin-bottom: .2rem;
  }
}

.tech-icon-placeholder {
  display: inline-block;
  width: 50px;
  height: 50px;
}


.tech-icon-placeholder {
  position: relative;
  flex: none;
  vertical-align: middle;
}

.tech-icon-placeholder::before {
  content: '';
  position: absolute;
  inset: 50% auto auto 50%;
  inline-size: .6rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: color-mix(in srgb, var(--vtl-background-svg, currentColor) 12%, transparent);
  translate: -50% -50%;
}

.tech-icon-loading::before {
  inline-size: 1.05rem;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--vtl-background-svg, currentColor) 18%, transparent);
  border-block-start-color: var(--nucleus-accent, var(--vtl-background-svg, currentColor));
  background: transparent;
}

.tech-icon-unavailable::before {
  content: '–';
  inline-size: auto;
  background: transparent;
  color: var(--vtl-background-svg, currentColor);
}

@media (prefers-reduced-motion: no-preference) {
  .tech-icon-loading::before {
    animation: tech-logo-spin .75s linear infinite;
  }
}

@keyframes tech-logo-spin {
  to { rotate: 1turn; }
}

a.tech-link {
  color: inherit;
  text-decoration: none;
  border-radius: 50%;
  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
}

.mono svg,
svg.mono {
  filter: grayscale(1);
  opacity: .7;
  transition: .3s filter, .3s opacity;
}

.mono:hover svg,
svg.mono:hover,
a.tech-link:focus-visible .mono svg {
  filter: none;
  opacity: 1;
}

.tech-icon {
  width: 50px;
  height: 50px;
}

figure {
  position: relative;
  text-align: center;
  margin: .2rem;
  figcaption {
    font-size: .7rem;
    &.tooltip {
      position: absolute;
      bottom: 2%;
      background: var(--vtl-background-tooltip);
      box-shadow: 0 4px 10px var(--vtl-shadow-tooltip);
      padding: 0.2rem 0.5rem;
      border-radius: 5px;
      pointer-events: none;
      opacity: 0;
      transition: .3s all;
      color: #fff;
    }
  }
  &:hover {
    figcaption.tooltip {
      opacity: 1;
      pointer-events: all;
    }
  }
}

body {
  --vtl-background: rgba(0,0,0, .05);
  --vtl-background-tooltip: #444;
  --vtl-shadow-tooltip: rgba(0,0,0,.2);
  --vtl-text: #000;
  --vtl-background-svg: #000;
  --vtl-background-svg-invert: #fff;
  --vtl-background-gradient: linear-gradient(228deg, rgba(238,238,238,1) 0%, rgba(255,255,255,1) 60%);
}

body.darkmode {
  --vtl-background: rgba(0,0,0, .5);
  --vtl-background-tooltip: #444;
  --vtl-shadow-tooltip: rgba(0,0,0,.2);
  --vtl-text: #fff;
  --vtl-background-svg: #fff;
  --vtl-background-svg-invert: #000;
  --vtl-svg-dark: #fff;
  --vtl-background-gradient: linear-gradient(228deg, rgb(24, 24, 24) 0%, rgb(38, 38, 38) 60%);
}

@media (prefers-color-scheme: light) {
  :root {
    --vtl-background: rgba(0,0,0, .05);
    --vtl-background-tooltip: #444;
    --vtl-shadow-tooltip: rgba(0,0,0,.2);
    --vtl-text: #000;
    --vtl-background-svg: #000;
    --vtl-background-svg-invert: #fff;
    --vtl-background-gradient: linear-gradient(228deg, rgba(238,238,238,1) 0%, rgba(255,255,255,1) 60%);
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --vtl-background: rgba(0,0,0, .5);
    --vtl-background-tooltip: #444;
    --vtl-shadow-tooltip: rgba(0,0,0,.2);
    --vtl-text: #fff;
    --vtl-background-svg: #fff;
    --vtl-background-svg-invert: #000;
    --vtl-background-gradient: linear-gradient(228deg, rgb(24, 24, 24) 0%, rgb(38, 38, 38) 60%);
  }
}
</style>
