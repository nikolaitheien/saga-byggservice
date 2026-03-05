import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [sitemap(), icon()],

	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},

	adapter: cloudflare(),
});
