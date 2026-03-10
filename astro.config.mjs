import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
	// 1. Environment & Deployment
	site: "https://sagabyggservice.no",
	output: "static",
	adapter: cloudflare({
		imageService: "compile",
	}),
	trailingSlash: "never",
	build: { format: "file" },

	// 2. Features
	integrations: [sitemap(), icon()],
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},

	// 3. Tooling
	vite: {
		plugins: [tailwindcss()],
	},
	i18n: {
		defaultLocale: "no",
		locales: ["no", "en"],
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
