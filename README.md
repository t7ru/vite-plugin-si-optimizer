# vite-plugin-si-optimizer

Preprocesses [`@icons-pack/svelte-simple-icons`](https://github.com/icons-pack/svelte-simple-icons) named imports into individual default imports, so Vite doesn't pull in the entire icon set.

```js
// in
import { SiGithub, SiFandom } from "@icons-pack/svelte-simple-icons";

// out
import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiSvelte.svelte";
import SiFandom from "@icons-pack/svelte-simple-icons/icons/SiSvelte.svelte";
```

## Install

```sh
npm install -D vite-plugin-si-optimizer
```

## Usage

```js
// vite.config.js / vite.config.ts
import { defineConfig } from "vite";
import siOptimizer from "vite-plugin-si-optimizer";

export default defineConfig({
	plugins: [siOptimizer()],
});
```

## License

[MIT](./LICENSE)
