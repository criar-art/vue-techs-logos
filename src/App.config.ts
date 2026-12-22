import { version as vueVersion } from 'vue';
import pkg from '../package.json';
const appVersion = pkg.version;

export const configApp = {
  name: 'vue-techs-logos',
  packageManagers: ['pnpm', 'yarn', 'bun'] as const,
  npm: 'https://www.npmjs.com/package/vue-techs-logos',
  github: 'https://github.com/criar-art/vue-techs-logos',
  linkedin: 'https://www.linkedin.com/in/lucasferreiralimax',
  appVersion,
  vueVersion,
  stepsInstall: [
    {
      name: 'Install',
      language: 'bash',
      content: `npm install vue-techs-logos`,
    },
    {
      name: 'Usage',
      language: 'html',
      content: `<script setup>
import VueTechsLogos from 'vue-techs-logos'
</script>

<template>
  <!-- all logos -->
  <VueTechsLogos />
</template>`,
    },
    {
      name: 'Single logo',
      language: 'html',
      content: `<VueTechsLogos name="vue" />
<VueTechsLogos name="vue" label="Vue 3" />`,
    },
    {
      name: 'list',
      language: 'html',
      content: `<VueTechsLogos :list="['vue', 'react', 'angular', 'svelte']" />`,
    },
    {
      name: 'hiddenLogos',
      language: 'html',
      content: `<VueTechsLogos :hiddenLogos="['android', 'apple', 'windows']" />`,
    },
    {
      name: 'category and search',
      language: 'html',
      content: `<VueTechsLogos category="ai" />
<VueTechsLogos :category="['frontend', 'backend']" search="js" />`,
    },
    {
      name: 'link, mono and size',
      language: 'html',
      content: `<VueTechsLogos :list="['vue', 'vite', 'vitest']" link mono size="80px" />`,
    },
    {
      name: 'hiddenLabel',
      language: 'html',
      content: `<VueTechsLogos name="vue" hiddenLabel />`,
    },
    {
      name: 'raw',
      language: 'html',
      content: `<VueTechsLogos name="vue" raw />
<VueTechsLogos category="brazil" raw />`,
    },
    {
      name: 'Helpers',
      language: 'typescript',
      content: `import { filterTechs, getTech, techCategories } from 'vue-techs-logos'

filterTechs({ category: 'brazil', search: 'pay' }) // PicPay
getTech('claude')?.url // https://claude.ai

// Each logo is a separate file, downloaded only when shown:
// <VueTechsLogos name="claude" /> loads just the Claude logo`,
    },
  ],
}
