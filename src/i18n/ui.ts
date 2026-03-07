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

		// Page: 404
		"404.description": "Beklager, vi kunne ikke finne siden du lette etter.",
		"404.heading": "Oops! Her mangler det visst noen planker...",
		"404.body":
			"Akkurat som på en byggeplass, kan ting noen ganger havne på feil sted. Siden du leter etter er enten revet, under ombygging, eller så har vi rett og slett tegnet feil på arbeidstegningene.",
		"404.back": "Bli med tilbake til trygg grunn",

		// Component: Testimonials
		"testimonials.heading": "Hva sier kundene våre?",
		"testimonials.subheading":
			"Vi lever av vårt ettermæle. Her er noen ord fra folk vi har jobbet med.",
		"testimonials.readMore": "Les mer",
		"testimonials.readLess": "Vis mindre",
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

		// Page: 404
		"404.description": "Sorry, we couldn't find the page you were looking for.",
		"404.heading": "Oops! Looks like we're missing some planks here...",
		"404.body":
			"Just like on a construction site, things can sometimes end up in the wrong place. The page you're looking for has either been torn down, is under reconstruction, or we simply drew the blueprints wrong.",
		"404.back": "Return to safe ground",

		// Component: Testimonials
		"testimonials.heading": "What do our customers say?",
		"testimonials.subheading":
			"We live by our reputation. Here are a few words from people we've worked with.",
		"testimonials.readMore": "Read more",
		"testimonials.readLess": "Show less",
	},
} as const;
