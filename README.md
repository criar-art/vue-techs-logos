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

## Available logos (338)

Use the name in `name`, `list` or `hiddenLogos` (case insensitive):

`acer`, `adidas`, `adobe`, `adyen`, `airbnb`, `aliexpress`, `alpinejs`, `amd`, `amex`, `android`, `androidstudio`, `angular`, `ansible`, `anthropic`, `apache`, `apple`, `appstore`, `archlinux`, `arduino`, `argo`, `astro`, `asus`, `auth0`, `aws`, `azure`, `babel`, `backbone`, `baidu`, `binance`, `biome`, `bitbucket`, `bitcoin`, `blender`, `bluesky`, `bolt`, `booking`, `bootstrap`, `bun`, `burgerking`, `c`, `c#`, `c++`, `capacitor`, `cassandra`, `centos`, `chatgpt`, `chrome`, `circleci`, `cisco`, `claude`, `clerk`, `clojure`, `cloudflare`, `cobol`, `cocacola`, `codepen`, `coinbase`, `copilot`, `css`, `cursor`, `cypress`, `d3`, `dart`, `datadog`, `debian`, `deepin`, `deepseek`, `deezer`, `dell`, `deno`, `digitalocean`, `discord`, `django`, `docker`, `dotnet`, `dribbble`, `drizzle`, `dropbox`, `drupal`, `duckduckgo`, `ebanx`, `eclipse`, `edge`, `elasticsearch`, `electron`, `elementaryos`, `elixir`, `elo`, `ember`, `esbuild`, `eslint`, `ethereum`, `evernote`, `expo`, `express`, `facebook`, `fastapi`, `fastify`, `fedora`, `figma`, `firebase`, `firefox`, `flutter`, `fortran`, `freebsd`, `gatsby`, `gemini`, `git`, `github`, `githubactions`, `githubcopilot`, `gitlab`, `go`, `godot`, `google`, `googlecloud`, `grafana`, `graphql`, `graylog`, `grok`, `gulp`, `haskell`, `hbomax`, `helm`, `heroku`, `homebrew`, `hono`, `hp`, `html`, `htmx`, `hubspot`, `huggingface`, `ibm`, `ifood`, `insomnia`, `instagram`, `intel`, `intellij`, `ionic`, `java`, `javascript`, `jenkins`, `jest`, `jetbrains`, `jira`, `jquery`, `julia`, `jupyter`, `kafka`, `kalilinux`, `karma`, `klarna`, `kotlin`, `kubernets`, `langchain`, `laravel`, `lenovo`, `less`, `lg`, `linkedin`, `linux`, `lit`, `lovable`, `lua`, `macos`, `mailchimp`, `manjaro`, `mariadb`, `markdown`, `mastercard`, `mastodon`, `mcdonalds`, `mercadopago`, `meta`, `microsoft`, `mint`, `mistral`, `mongodb`, `mozilla`, `mui`, `mysql`, `n8n`, `nasa`, `neo4j`, `neovim`, `nestjs`, `netflix`, `netlify`, `next.js`, `nginx`, `nike`, `nixos`, `node`, `notion`, `npm`, `nubank`, `numpy`, `nuxt`, `nvidia`, `nx`, `obsidian`, `ollama`, `openai`, `opensuse`, `opera`, `oracle`, `pagseguro`, `pandas`, `paypal`, `perl`, `perplexity`, `php`, `picpay`, `pinia`, `pinterest`, `pix`, `playstore`, `playwright`, `pnpm`, `postgresql`, `postman`, `preact`, `prettier`, `primevideo`, `prisma`, `prometheus`, `puma`, `pwa`, `python`, `pytorch`, `qualcomm`, `qwen`, `qwik`, `r`, `rabbitmq`, `rails`, `railway`, `raspberry`, `react`, `reddit`, `redhat`, `redis`, `redux`, `remix`, `replit`, `revolut`, `ruby`, `rust`, `safari`, `salesforce`, `samsung`, `sanity`, `sap`, `sass`, `scala`, `sentry`, `shadcn`, `shopee`, `shopify`, `slack`, `slackware`, `snapchat`, `snapdragon`, `solid`, `sony`, `soundcloud`, `spacex`, `spotify`, `springboot`, `sqlite`, `stackoverflow`, `starbucks`, `steam`, `storybook`, `strapi`, `stripe`, `stylus`, `supabase`, `svelte`, `swagger`, `swift`, `tailwind`, `tanstack`, `tauri`, `teams`, `telegram`, `tensorflow`, `terraform`, `tesla`, `threads`, `threejs`, `tiktok`, `tomcat`, `tor`, `totvs`, `trello`, `trpc`, `tumblr`, `turbo`, `twilio`, `twitch`, `typescript`, `uber`, `ubuntu`, `unity`, `unreal`, `utorrent`, `v0`, `vercel`, `vim`, `visa`, `visualcode`, `vite`, `vitest`, `vivo`, `vk`, `vtex`, `vue`, `vulkan`, `webassembly`, `webpack`, `webstorm`, `whatsapp`, `windows`, `windsurf`, `wise`, `wix`, `wordpress`, `x`, `xcode`, `yandex`, `yarn`, `youtube`, `zapier`, `zara`, `zed`, `zig`, `zoom`
