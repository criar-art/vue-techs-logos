import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import jsonminify from 'jsonminify';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve the output directory path
const outputDir = path.resolve(__dirname, '../dist');

// Read the current package.json
const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf-8'));
const BUNDLE_NAME = 'vue-techs-logos';

// Vue versions supported by the published bundle (vue is external)
const VUE_PEER_RANGE = '^3.4.0';
const PEERS = ['vue'];

// Read the bare imports of the built ESM bundle and declare them as dependencies,
// using the version ranges from the root package.json.
function runtimeDependencies() {
  const bundle = fs.readFileSync(path.join(outputDir, `${BUNDLE_NAME}.js`), 'utf-8');
  const specifiers = [...bundle.matchAll(/(?<![@\w$.])(?:from|import)\s*["']([^"'./:][^"':]*)["']/g)].map((m) => m[1]);
  const names = new Set(
    specifiers.map((s) => (s.startsWith('@') ? s.split('/').slice(0, 2).join('/') : s.split('/')[0]))
  );
  const deps = {};
  for (const name of [...names].sort()) {
    if (PEERS.includes(name)) continue;
    const range = pkg.dependencies?.[name];
    if (!range) throw new Error(`Bundle imports "${name}" but it is not in package.json dependencies`);
    deps[name] = range;
  }
  return deps;
}

const runtimeDeps = runtimeDependencies();

// Modify the package.json for the dist folder
const distPackageJson = {
  name: pkg.name,
  version: pkg.version,
  author: pkg.author,
  description: pkg.description,
  repository: pkg.repository,
  bugs: pkg.bugs,
  private: false,
  type: "module",
  keywords: pkg.keywords,
  homepage: pkg.homepage,
  peerDependencies: {
    vue: VUE_PEER_RANGE,
  },
  // Packages the bundle imports at runtime (externalized in vite-module.config.ts)
  ...(Object.keys(runtimeDeps).length ? { dependencies: runtimeDeps } : {}),
  // The library entry injects its CSS; the individual logos have no side effects.
  sideEffects: ['./vue-techs-logos.js', './vue-techs-logos.umd.cjs'],
  files: [
    'vue-techs-logos.umd.cjs',
    'vue-techs-logos.js',
    'vue-techs-logos.d.ts',
    'meta.d.ts',
    'icons.js',
    'icons.cjs',
    'icons.d.ts'
  ],
  main: "./vue-techs-logos.umd.cjs",
  module: "./vue-techs-logos.js",
  types: './vue-techs-logos.d.ts',
  exports: {
    ".": {
      "types": "./vue-techs-logos.d.ts",
      "import": "./vue-techs-logos.js",
      "require": "./vue-techs-logos.umd.cjs"
    },
    "./icons": {
      "types": "./icons.d.ts",
      "import": "./icons.js",
      "require": "./icons.cjs"
    },
    "./package.json": "./package.json"
  }
};

// Minify the modified package.json
const minifiedJson = jsonminify(JSON.stringify(distPackageJson, null, 2));

// Write the minified package.json to the dist folder
fs.writeFileSync(
  path.join(outputDir, 'package.json'),
  minifiedJson
);

console.log('Minified dist package.json generated successfully.');

// Optionally copy README
fs.copyFileSync(path.resolve(__dirname, '../README.md'), path.join(outputDir, 'README.md'));
console.log('README.md copied to dist.');

// Optionally copy declaration file
// The main declaration is hand-written, meta.d.ts and icons.d.ts are generated
// from the sources so they always match the list of logos.
const srcDir = path.resolve(__dirname, '../src');
fs.copyFileSync(path.resolve(__dirname, '../vue-techs-logos.d.ts'), path.join(outputDir, 'vue-techs-logos.d.ts'));
const meta = fs.readFileSync(path.join(srcDir, 'meta.ts'), 'utf-8')
  .replace(/export const techCategories: ([^=]+) = \[[\s\S]*?\];/, 'export declare const techCategories: $1;');
fs.writeFileSync(path.join(outputDir, 'meta.d.ts'), meta);
const logos = [...fs.readFileSync(path.join(srcDir, 'icons.ts'), 'utf-8').matchAll(/as (\w+) \}/g)].map((m) => m[1]);
fs.writeFileSync(
  path.join(outputDir, 'icons.d.ts'),
  "import type { FunctionalComponent, SVGAttributes } from 'vue';\n\nexport type LogoComponent = FunctionalComponent<SVGAttributes>;\n\n" +
    logos.map((name) => `export declare const ${name}: LogoComponent;`).join('\n') + '\n'
);
console.log(`Declarations written (${logos.length} logos).`);

// Remove unnecessary files from dist
const filesToRemove = ['favicon.ico', 'screen-vue-techs-logos.png'];

filesToRemove.forEach(file => {
  const filePath = path.join(outputDir, file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`${file} removed from dist.`);
  } else {
    console.warn(`${file} not found in dist, skipping removal.`);
  }
});
