# vue-techs-logos

A list with logos company and techs


<img alt="A list with logos company and techs screenshot" width="100%" src="https://raw.githubusercontent.com/criar-art/vue-techs-logos/main/public/screen-vue-techs-logos.png" />

Install
```bash
npm install vue-techs-logos
```

## Compatibility

| vue-techs-logos | Vue |
| --- | --- |
| 0.3.x | 3.4.x / 3.5.x |
| 0.2.x | 3.4.x / 3.5.x |
| ≤ 0.1.x | 3.4.x / 3.5.x |

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```vue
import VueTechsLogos from 'vue-techs-logos';

// list all logos
<VueTechsLogos />

// single icon
<VueTechsLogos name="javascript" />

// list limited logos
<VueTechsLogos :list="['vue','javascript', 'react', 'angular']" />

// list all logos with hiddenLogos
<VueTechsLogos :hiddenLogos="['vue','javascript', 'react', 'angular', 'android']" />

// Hidden label
<VueTechsLogos name="javascript" :hiddenLabel="true" />
<VueTechsLogos :hiddenLabel="true" />

// single change label name
<VueTechsLogos name="javascript" label="New JavaScript" />

// Modification of size component
<VueTechsLogos name="javascript" size="220px" />

// Mode raw
<VueTechsLogos name="javascript" :raw="true" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | | Single tech, e.g. `"vue"` (case insensitive) |
| `list` | `string[]` | | Techs to show (takes precedence over `name`) |
| `hiddenLogos` | `string[]` | | Techs to hide from the full list |
| `label` | `string` | tech name | Custom label for a single tech |
| `hiddenLabel` | `boolean` | `false` | Show the label only as a tooltip |
| `size` | `string` | `"100px"` | Width of each logo |
| `class` | `string` | | Extra CSS class |
| `raw` | `boolean` | `false` | Render only the SVG, without figure and label |

## Available logos (218)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`amd`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `astro`, `aws`, `azure`, `backbone`, `baidu`, `biome`, `bitbucket`, `blender`, `bluesky`, `bootstrap`, `bun`, `c#`, `c++`, `capacitor`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `cloudflare`, `cobol`, `codepen`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `debian`, `deepin`, `deepseek`, `deezer`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dribbble`, `dropbox`, `drupal`, `duckduckgo`, `eclipse`, `edge`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `eslint`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `gulp`, `hbomax`, `hp`, `html`, `htmx`, `huggingface`, `ibm`, `instagram`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `kalilinux`, `karma`, `kotlin`, `kubernets`, `laravel`, `less`, `linkedin`, `linux`, `lua`, `macos`, `manjaro`, `mariadb`, `mastodon`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mysql`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `node`, `notion`, `npm`, `nuxt`, `nvidia`, `nx`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pandas`, `perplexity`, `php`, `pinia`, `pinterest`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `prettier`, `primevideo`, `prisma`, `pwa`, `python`, `qwik`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `ruby`, `rust`, `safari`, `sass`, `sentry`, `shopify`, `slack`, `slackware`, `snapdragon`, `solid`, `soundcloud`, `spacex`, `spotify`, `springboot`, `stackoverflow`, `steam`, `storybook`, `stripe`, `stylus`, `supabase`, `svelte`, `swift`, `tailwind`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `trello`, `tumblr`, `turbo`, `twitch`, `typescript`, `ubuntu`, `unity`, `unreal`, `utorrent`, `vercel`, `visualcode`, `vite`, `vitest`, `vk`, `vue`, `webpack`, `whatsapp`, `windows`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zig`
