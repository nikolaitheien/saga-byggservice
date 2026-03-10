import { defaultLang, ui } from "@/i18n/ui";

export function getTranslations(lang: string | undefined) {
	const safeLang = lang && lang in ui ? (lang as keyof typeof ui) : defaultLang;

	return function t(
		key: keyof (typeof ui)[typeof defaultLang],
		variables?: Record<string, string>,
	): string {
		let text: string = ui[safeLang][key] || ui[defaultLang][key];

		if (variables) {
			Object.entries(variables).forEach(([vKey, vValue]) => {
				text = text.replace(new RegExp(`{${vKey}}`, "g"), vValue);
			});
		}

		return text;
	};
}

export function useTranslatedPath(lang: string | undefined) {
	return function translatePath(path: string): string {
		const prefix = lang === "en" ? "/en" : "";
		const safePath = path.startsWith("/") ? path : `/${path}`;
		return prefix + safePath;
	};
}
