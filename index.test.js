import { expect, test } from "bun:test";
import siOptimizer from "./index.js";

const plugin = siOptimizer();
const transform = (code) => plugin.transform.handler(code);

test("rewrites named imports to per-icon default imports", () => {
	const input = `import { SiGithub, SiFandom } from "@icons-pack/svelte-simple-icons";`;
	expect(transform(input).code).toBe(
		[
			`import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";`,
			`import SiFandom from "@icons-pack/svelte-simple-icons/icons/SiFandom";`,
		].join("\n"),
	);
});

test("preserves aliases", () => {
	const input = `import { SiGithub as GhIcon } from "@icons-pack/svelte-simple-icons";`;
	expect(transform(input).code).toBe(
		`import GhIcon from "@icons-pack/svelte-simple-icons/icons/SiGithub";`,
	);
});

test("handles single quotes, multiline and trailing commas", () => {
	const input = `import {\n\tSiGithub,\n\tSiFandom,\n} from '@icons-pack/svelte-simple-icons'`;
	expect(transform(input).code).toBe(
		[
			`import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";`,
			`import SiFandom from "@icons-pack/svelte-simple-icons/icons/SiFandom";`,
		].join("\n"),
	);
});

test("returns undefined when nothing matches", () => {
	expect(transform(`import { X } from "other-package";`)).toBeUndefined();
});

test("leaves surrounding code untouched", () => {
	const input = [
		`import { X } from "other-package";`,
		`import { SiGithub } from "@icons-pack/svelte-simple-icons";`,
		`console.log(SiGithub);`,
	].join("\n");
	const { code } = transform(input);
	expect(code).toContain(`import { X } from "other-package";`);
	expect(code).toContain(
		`import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";`,
	);
	expect(code).toContain(`console.log(SiGithub);`);
});
