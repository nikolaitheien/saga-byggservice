import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

import markdoc from "@astrojs/markdoc";

export default defineConfig({
    // 1. Environment & Deployment
    site: "https://sagabyggservice.no",
    output: "static",
    adapter: cloudflare({
        imageService: "compile",
    }),
    redirects: {
        "/admin": "/keystatic",
    },

    // 2. Astro Core Features
    integrations: [sitemap(), icon(), react(), keystatic(), markdoc()],
    prefetch: {
        prefetchAll: true,
        defaultStrategy: "hover",
    },

    // 3. Low-level Tooling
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