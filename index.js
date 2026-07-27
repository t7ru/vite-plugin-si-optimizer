const PATTERN =
	/import\s+\{([^}]+)\}\s+from\s+["']@icons-pack\/svelte-simple-icons["'];?/g;
export default function siOptimizer() {
	return {
		name: "vite-plugin-si-optimizer",
		enforce: "pre",
		transform: {
			filter: {
				id: { exclude: /node_modules/ },
				code: "@icons-pack/svelte-simple-icons",
			},
			handler(code) {
				const result = code.replace(PATTERN, (_, imports) =>
					imports
						.split(",")
						.map((s) => s.trim())
						.filter(Boolean)
						.map((s) => {
							const [name, alias] = s.split(/\s+as\s+/);
							return `import ${alias || name} from "@icons-pack/svelte-simple-icons/icons/${name}";`;
						})
						.join("\n"),
				);
				if (result === code) return;
				return { code: result };
			},
		},
	};
}
