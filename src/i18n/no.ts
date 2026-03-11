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

	// Footer
	"footer.description":
		"Saga Byggservice leverer håndverk av høy kvalitet i Follo-regionen. Med over 20 års erfaring hjelper vi deg med alt fra oppussing til totalrenovering. Ta gjerne kontakt for en gratis befaring.",
	"footer.areas-covered": "Områder vi dekker",
	"footer.contact-us": "Kontakt oss",
	"footer.opening-hours": "Man - Fre: 08:00 - 16:00",
	"footer.navigation": "Navigasjon",
	"footer.copyright": (year: number) =>
		`© ${year} Saga Byggservice. Alle rettigheter forbeholdt.`,
	"footer.privacy-policy": "Personvernserklæring",
	"footer.org-nr": "Org.no: 914 617 974",

	// -------------------
	// Pages
	// -------------------

	// 404
	"page.404.description": "Beklager, vi fant ikke siden du lette etter.",
	"page.404.heading": "Har vi navigert til feil byggeplass?",
	"page.404.body":
		"Akkurat som i byggebransjen, kan man noen ganger havne på feil adresse. Siden du leter etter er enten revet, under ombygging, eller så har vi tegnet feil på arbeidstegningene.",
	"page.404.go-back": "Bli med tilbake til trygg grunn",
} as const;

export type TranslationDictionary = {
	[K in keyof typeof no]: (typeof no)[K] extends string
		? string
		: (typeof no)[K];
};
