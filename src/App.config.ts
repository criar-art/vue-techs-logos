import { version as vueVersion } from 'vue';
import pkg from '../package.json';
const appVersion = pkg.version;

export const configApp = {
  name: 'vue-techs-logos',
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
      language: 'tsx',
      content: `import VueTechsLogos from 'vue-techs-logos'

<!-- all logos -->
<VueTechsLogos />`,
    },
    {
      name: 'Single logo',
      language: 'tsx',
      content: `<VueTechsLogos name="vue" />
<VueTechsLogos name="vue" label="Vue 3" />`,
    },
    {
      name: 'list',
      language: 'tsx',
      content: `<VueTechsLogos :list="['vue', 'react', 'angular', 'svelte']" />`,
    },
    {
      name: 'hiddenLogos',
      language: 'tsx',
      content: `<VueTechsLogos :hiddenLogos="['android', 'apple', 'windows']" />`,
    },
    {
      name: 'category and search',
      language: 'tsx',
      content: `<VueTechsLogos category="ai" />
<VueTechsLogos :category="['frontend', 'backend']" search="js" />`,
    },
    {
      name: 'link, mono and size',
      language: 'tsx',
      content: `<VueTechsLogos :list="['vue', 'vite', 'vitest']" link mono size="80px" />`,
    },
    {
      name: 'hiddenLabel',
      language: 'tsx',
      content: `<VueTechsLogos name="vue" hiddenLabel />`,
    },
    {
      name: 'raw',
      language: 'tsx',
      content: `<VueTechsLogos name="vue" raw />
<VueTechsLogos category="brazil" raw />`,
    },
    {
      name: 'Individual logos',
      language: 'tsx',
      content: `// Only the imported logos end up in your bundle
import { ClaudeLogo, VueLogo } from 'vue-techs-logos/icons'

<ClaudeLogo />
<VueLogo style="font-size: 48px" />`,
    },
    {
      name: 'Helpers',
      language: 'tsx',
      content: `import { filterTechs, getTech, techCategories } from 'vue-techs-logos'

filterTechs({ category: 'brazil', search: 'pay' }) // PicPay
getTech('claude')?.url // https://claude.ai`,
    },
  ],
}
