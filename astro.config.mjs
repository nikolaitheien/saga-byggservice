import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
	// 1. Environment & Deployment
	site: "http://localhost:4321",
	output: "static",
	adapter: cloudflare({
		imageService: "compile",
	}),

	// 2. Astro Core Features
	integrations: [sitemap(), icon()],
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},

	// 3. Low-level Tooling
	vite: {
		plugins: [tailwindcss()],
	},
});
