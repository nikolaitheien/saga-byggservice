export const no = {
	// Navigation
	"nav.home": "Hjem",
	"nav.services": "Tjenester",
	"nav.projects": "Prosjekter",
	"nav.about-us": "Om oss",
	"nav.contact-us": "Kontakt oss",
	"nav.dekstop.top-bar.locations": "Follo og omegn",
	"nav.mobile.menu": "Meny",
	"nav.mobile.menu.open": "Åpne meny",
	"nav.mobile.menu.close": "Lukk meny",
	"nav.logo-alt": "Hjem - Saga Byggservice logo",
} as const;

export type TranslationDictionary = Record<keyof typeof no, string>;
