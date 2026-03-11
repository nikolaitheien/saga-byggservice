export const no = {
	// -------------------
	// Common
	// -------------------

	// General
	"common.phone": "Telefon",
	"common.email": "E-post",

	// Business
	"common.opening-hours.title": "Åpningstider",
	"common.opening-hours": "Man - Fre: 08:00 - 16:00",

	// General FAQ
	"common.faq.1.question": "Hva koster totalrenovering?",
	"common.faq.1.answer":
		"Prisen avhenger av omfanget og materialvalgene. Vi tilbyr både timepris og fastpris — du velger selv hva som passer best. Kontakt oss for en uforpliktende befaring og pristilbud tilpasset ditt prosjekt.",
	"common.faq.2.question": "Hvilke områder dekker dere?",
	"common.faq.2.answer":
		"Vi utfører oppdrag i hele Follo-regionen, inkludert Drøbak, Ås, Nesodden, Vestby, Ski og Oppegård. Som lokal aktør kjenner vi området godt og tilbyr personlig oppfølging.",
	"common.faq.3.question": "Hvor lang er ventetiden?",
	"common.faq.3.answer": (waitTime: string) =>
		`Vi har for tiden omtrent ${waitTime} ventetid for nye prosjekter. Vi anbefaler å ta kontakt tidlig slik at vi kan planlegge oppstart sammen.`,
	"common.faq.4.question": "Tilbyr dere gratis befaring?",
	"common.faq.4.answer":
		"Ja, vi tilbyr gratis og uforpliktende befaring. Ta kontakt så avtaler vi et tidspunkt som passer deg. Vi gir deg gjerne en vurdering og et pristilbud på stedet.",

	// -------------------
	// Pages
	// -------------------

	// Home

	// Services
	"page.services.og.title": (service: string) =>
		`${service} | Saga Byggservice`,
	"page.services.og.description": (service_description: string) =>
		`${service_description}`,
	"page.services.cta.title": "Klar for å starte prosjektet ditt?",
	"page.services.cta.description":
		"Det er bare å ta kontakt for en uforpliktende prat. Vi kommer gjerne på en gratis befaring dersom du ønsker et pristilbud på ditt prosjekt.",
	"page.services.cta.button": "Ta kontakt i dag",

	// Projects
	"page.projects.og.title": "Prosjekter | Saga Byggservice",
	"page.projects.og.description":
		"Utforsk vårt galleri av ferdigstilte snekker- og tømrerprosjekter i Follo. Se alt fra plassbygde møbler til totalrenoveringer - bli inspirert til ditt neste prosjekt.",
	"page.projects.title": "Prosjekter",
	"page.projects.description":
		"Se et utvalg av våre tidligere prosjekter. Vi legger vår yrkesstolthet i å levere skreddersydde løsninger av høy kvalitet, enten vi bygger plassbygde møbler, renoverer boligen din eller skaper den perfekte uteplassen.",
	"page.projects.cta.url": (service: string) => `Les mer om ${service}`,

	// About us

	// Contact us
	"page.contact-us.og.title": "Kontakt oss | Saga Byggservice",
	"page.contact-us.og.description":
		"Skal du pusse opp eller bygge nytt? Kontakt oss for en uforpliktende prat og gratis befaring i Follo og omegn.",
	"page.contact-us.hero.title": "Klar for neste steg?",
	"page.contact-us.hero.description":
		"Enten du vet nøyaktig hva du vil ha, eller du bare ønsker å lufte en idé - ta kontakt for en hyggelig og uforpliktende prat.",
	"page.contact-us.hero.img.alt": "Kontakt - Saga Byggservice",
	"page.contact-us.contact.title": "La oss ta en prat",
	"page.contact-us.contact.description":
		"Vi er alltid tilgjengelige for en uforpliktende samtale. Ta gjerne kontakt på telefon i våre åpningstider, eller send oss en e-post når det måtte passe deg.",
	"page.contact-us.form.title": "Beskriv prosjektet ditt",
	"page.contact-us.form.description":
		"Fyll ut skjemaet nedenfor med en kort beskrivelse av hva du ønsker hjelp til, så kommer vi tilbake til deg så fort vi kan for å avtale en befaring.",
	"page.contact-us.form.wait-time": (waitTime: string) =>
		`Merk: Vi har for tiden omtrent ${waitTime} ventetid for oppstart av nye prosjekter, men vi tar gjerne en befaring og planlegger prosjektet ditt allerede nå.`,
	"page.contact-us.faq.title":
		"Fortsatt usikker? Her er noen vanlige spørsmål...",

	// 404
	"page.404.description": "Beklager, vi fant ikke siden du lette etter.",
	"page.404.heading": "Har vi navigert til feil byggeplass?",
	"page.404.body":
		"Akkurat som i byggebransjen, kan man noen ganger havne på feil adresse. Siden du leter etter er enten revet, under ombygging, eller så har vi tegnet feil på arbeidstegningene.",
	"page.404.go-back": "Bli med tilbake til trygg grunn",

	// -------------------
	// Components
	// -------------------

	// -------------------
	// Others
	// -------------------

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
	"footer.navigation": "Navigasjon",
	"footer.copyright": (year: number) =>
		`© ${year} Saga Byggservice. Alle rettigheter forbeholdt.`,
	"footer.privacy-policy": "Personvernserklæring",
	"footer.org-nr": "Org.no: 914 617 974",
} as const;

export type TranslationDictionary = {
	[K in keyof typeof no]: (typeof no)[K] extends string
		? string
		: (typeof no)[K];
};
