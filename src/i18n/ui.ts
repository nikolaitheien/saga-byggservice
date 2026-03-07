export const languages = {
	no: { name: "Norsk", flag: "🇳🇴" },
	en: { name: "English", flag: "🇬🇧" },
};

export const defaultLang = "no";

export const ui = {
	no: {
		// Navigation
		"nav.home": "Hjem",
		"nav.services": "Tjenester",
		"nav.services.bath": "Bad",
		"nav.services.addition": "Tilbygg og påbygg",
		"nav.projects": "Prosjekter",
		"nav.about": "Om oss",
		"nav.contact": "Kontakt oss",
		"nav.ariaOpen": "Åpne meny",
		"nav.ariaClose": "Lukk meny",
		"nav.logoAlt": "Saga Byggservice Logo - Hjem",

		// Footer
		"footer.description":
			"Saga Byggservice leverer håndverk av høy kvalitet i Follo-regionen. Med over 20 års erfaring hjelper vi deg med alt fra oppussing til totalrenovering. Ta gjerne kontakt for en gratis befaring.",
		"footer.followUs": "Følg oss i hverdagen på:",
		"footer.contactTitle": "Kontakt oss",
		"footer.hours": "Man - Fre: 08:00 - 16:00",
		"footer.navTitle": "Navigasjon",
		"footer.rights": "Alle rettigheter forbeholdt.",
		"footer.orgnr": "Org.nr:",

		// Toast
		"toast.success": "Vellykket!",
	},
	en: {
		// Navigation
		"nav.home": "Home",
		"nav.services": "Services",
		"nav.services.bath": "Bathroom",
		"nav.services.addition": "Additions and extensions",
		"nav.projects": "Projects",
		"nav.about": "About us",
		"nav.contact": "Contact us",
		"nav.ariaOpen": "Open menu",
		"nav.ariaClose": "Close menu",
		"nav.logoAlt": "Saga Byggservice Logo - Home",

		// Footer
		"footer.description":
			"Saga Byggservice delivers high-quality craftsmanship in the Follo region. With over 20 years of experience, we help you with everything from light renovations to complete rebuilds. Contact us for a free inspection.",
		"footer.followUs": "Follow our daily work on:",
		"footer.contactTitle": "Contact us",
		"footer.hours": "Mon - Fri: 08:00 - 16:00",
		"footer.navTitle": "Navigation",
		"footer.rights": "All rights reserved.",
		"footer.orgnr": "Org.no:",

		// Toast
		"toast.success": "Success!",
	},
} as const;
