import { defaultLang, languages, ui } from "@/i18n/ui";

export function getTranslations(lang: string | undefined) {
	const safeLang = lang && lang in ui ? (lang as keyof typeof ui) : defaultLang;

	return function t(key: keyof (typeof ui)[typeof defaultLang]) {
		return ui[safeLang][key] || ui[defaultLang][key];
	};
}

export function getLanguageOptions(currentPath: string) {
	return Object.entries(languages).map(([code, { name, flag }]) => {
		return {
			code,
			name,
			flag,
			href: getRelativeLocaleUrl(code, currentPath),
		};
	});
}

export function getRelativeLocaleUrl(
	lang: string | undefined,
	currentPath: string,
): string {
	const prefix = lang === "en" ? "/en" : "";
	const basePath = currentPath.replace(/^\/en(?=\/|$)/, "").replace(/\/$/, "");
	return prefix + basePath || "/";
}
