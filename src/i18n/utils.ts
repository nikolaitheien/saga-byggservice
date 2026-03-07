import { defaultLang, languages, ui } from "@/i18n/ui";

export function getLangFromUrl(url: URL) {
	const [, lang] = url.pathname.split("/");
	if (lang in ui) return lang as keyof typeof ui;
	return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
	return function t(key: keyof (typeof ui)[typeof defaultLang]) {
		return ui[lang][key] || ui[defaultLang][key];
	};
}

export function getLanguageOptions(currentUrl: URL) {
	const currentPath = currentUrl.pathname;
	const baseRoute = currentPath.replace(/^\/en/, "") || "/";

	return Object.entries(languages).map(([code, { name, flag }]) => {
		const targetPath =
			code === defaultLang
				? baseRoute
				: `/${code}${baseRoute === "/" ? "" : baseRoute}`;

		return {
			code,
			name,
			flag,
			href: targetPath,
		};
	});
}
