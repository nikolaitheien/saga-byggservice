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
