import { en } from "@/i18n/en";
import { no } from "@/i18n/no";

export const languages = {
	no: { name: "Norsk", flag: "circle-flags:no" },
	en: { name: "English", flag: "circle-flags:uk" },
};

export const ui = { no, en } as const;

/**
 * Hook for text translations.
 * Usage: const t = useTranslation(Astro.currentLocale);
 */
export function useTranslation(locale: string | undefined) {
	const activeLocale = locale === "en" ? "en" : "no";

	return function t<K extends keyof typeof no>(
		key: K,
		...args: (typeof no)[K] extends (...args: infer P) => unknown ? P : []
	): string {
		const dictionary = ui[activeLocale] as Record<string, unknown>;
		const fallback = ui.no as Record<string, unknown>;

		const translation = dictionary[key as string] || fallback[key as string];

		if (typeof translation === "function") {
			return (translation as (...a: unknown[]) => string)(...args);
		}

		return String(translation);
	};
}

/**
 * Hook for URL localization.
 * Usage: const lp = useLocalizedPath(Astro.currentLocale);
 */
export function useLocalizedPath(locale: string | undefined) {
	const safeLocale = locale === "en" ? "en" : "no";

	return function lp(path: string): string {
		const prefix = safeLocale === "en" ? "/en" : "";
		const safePath = path.startsWith("/") ? path : `/${path}`;

		// Strip trailing slash on hash link (e.g. /en/#tjenester -> /en#tjenester)
		if (prefix === "/en" && safePath.startsWith("/#")) {
			return `/en${safePath.substring(1)}`;
		}

		if (safePath === "/" && prefix === "/en") return "/en";
		return prefix + safePath;
	};
}

/**
 * Function to get alternate language paths for hreflang tags.
 * Usage: const alternates = getAlternatePaths(Astro.url.pathname);
 */
export function getAlternatePaths(pathname: string): {
	no: string;
	en: string;
} {
	// Strip trailing slash to keep URLs consistent (unless it's exactly "/")
	const path =
		pathname.endsWith("/") && pathname.length > 1
			? pathname.slice(0, -1)
			: pathname;

	// Check if the current path is already the English route
	const isEnglish = path === "/en" || path.startsWith("/en/");

	// Calculate paths
	const noPath = isEnglish ? path.replace(/^\/en/, "") || "/" : path;
	const enPath = isEnglish ? path : `/en${path === "/" ? "" : path}`;

	return {
		no: noPath,
		en: enPath,
	};
}
