import { en as newEn } from "./en";
import { no as newNo } from "./no";

export const languages = {
	no: { name: "Norsk", flag: "circle-flags:no" },
	en: { name: "English", flag: "circle-flags:uk" },
};

export const defaultLang = "no";

const legacyNo = {
	// Toast
	"toast.success": "Vellykket!",

	// Component: Testimonials
	"testimonials.heading": "Hva sier kundene våre?",
	"testimonials.subheading":
		"Vi lever av vårt ettermæle. Her er noen ord fra folk vi har jobbet med.",
	"testimonials.readMore": "Les mer",
	"testimonials.readLess": "Vis mindre",

	// Component: Contact Form
	"contact.form.name.label": "Navn",
	"contact.form.name.placeholder": "Ola Nordmann",
	"contact.form.phone.label": "Telefon",
	"contact.form.phone.placeholder": "+47 99 99 99 99",
	"contact.form.email.label": "E-post",
	"contact.form.email.placeholder": "ola@eksempel.no",
	"contact.form.message.label": "Kort beskrivelse av prosjektet",
	"contact.form.message.placeholder":
		"Fortell oss litt om hva du ønsker hjelp til...",
	"contact.form.consent.label": "Jeg samtykker",
	"contact.form.consent.description":
		"Jeg godtar at Saga Byggservice lagrer mine detaljer for å kunne svare på min henvendelse.",
	"contact.form.btn.default": "Send henvendelse",
	"contact.form.btn.sending": "Sender...",
	"contact.form.btn.sent": "Sendt!",
	"contact.form.error.generic": "Noe gikk galt under sending: ",
	"contact.form.toast.title": "Melding sendt!",
	"contact.form.toast.message": "Vi tar kontakt med deg så snart som mulig.",

	// Section: Hero
	"section.hero.cta.primary": "Kontakt oss",
	"section.hero.cta.secondary": "Våre tjenester",
	"section.hero.kicker": "Din lokale byggmester i Follo",
	"section.hero.title.line1": "Solid håndverk,",
	"section.hero.title.highlight": "varige verdier",
	"section.hero.description":
		"Vi leverer skreddersydde løsninger og snekkerarbeid av høyeste kvalitet for ditt hjem. Med fokus på presisjon og åpen dialog, gjør vi hele byggeprosessen trygg fra første spikerslag.",

	// Section: Services
	"section.services.title": "Våre tjenester",
	"section.services.subtitle":
		"Vi tilbyr et bredt spekter av tradisjonelle tømrertjenester for privat- og næringskunder i Drøbak, Nesodden, Ås, Vestby og resten av Follo. Som totalentreprenør tar vi gjerne ansvar for hele prosessen.",
	"section.services.readMore": "Les mer",

	// Section: Process
	"section.process.title": "Slik jobber vi",
	"section.process.description":
		"Fra første befaring til ferdig prosjekt – vi sørger for en trygg, ryddig og profesjonell byggeprosess.",
	"section.process.step1.title": "Befaring og vurdering",
	"section.process.step1.desc":
		"Vi kommer hjem til deg på en uforpliktende befaring, lytter til dine behov og gir deg en ærlig vurdering samt et tydelig pristilbud.",
	"section.process.step2.title": "Planlegging",
	"section.process.step2.desc":
		"Vi utarbeider en detaljert plan for arbeidet, inkludert materialvalg og tidsramme. Du vet nøyaktig hva du får og hva det koster.",
	"section.process.step3.title": "Utførelse",
	"section.process.step3.desc":
		"Vårt team gjennomfører arbeidet med fokus på kvalitet og minimal forstyrrelse i hverdagen din. Vi koordinerer alle fagfolk.",
	"section.process.step4.title": "Ferdigstilling og overlevering",
	"section.process.step4.desc":
		"Vi rydder opp etter oss, gjør en grundig gjennomgang sammen med deg, og sørger for at du er 100% fornøyd med resultatet.",

	// Section: Projects
	"section.projects.title": "Prosjekter",
	"section.projects.description":
		"Et utvalg av vårt håndverk. Fra spesialbygde møbler til større rehabiliteringsprosjekter.",
	"section.projects.seeAll": "Se alle prosjekter",

	// Section: Home FAQ
	"home.faq.1.question": "Hva koster totalrenovering?",
	"home.faq.1.answer":
		"Prisen avhenger av omfanget og materialvalgene. Vi tilbyr både timepris og fastpris — du velger selv hva som passer best. Kontakt oss for en uforpliktende befaring og pristilbud tilpasset ditt prosjekt.",
	"home.faq.2.question": "Hvilke områder dekker dere?",
	"home.faq.2.answer":
		"Vi utfører oppdrag i hele Follo-regionen, inkludert Drøbak, Ås, Nesodden, Vestby, Ski og Oppegård. Som lokal aktør kjenner vi området godt og tilbyr personlig oppfølging.",
	"home.faq.3.question": "Hvor lang er ventetiden?",
	"home.faq.3.answer":
		"Vi har for tiden {waitTime} ventetid for nye prosjekter. Vi anbefaler å ta kontakt tidlig slik at vi kan planlegge oppstart sammen.",
	"home.faq.4.question": "Tilbyr dere gratis befaring?",
	"home.faq.4.answer":
		"Ja, vi tilbyr gratis og uforpliktende befaring. Ta kontakt så avtaler vi et tidspunkt som passer deg. Vi gir deg gjerne en vurdering og et pristilbud på stedet.",

	// Section: About Us
	"section.about.imageAlt": "Marius og Jonas fra Saga Byggservice",
	"section.about.title": "Om Saga Byggservice",
	"section.about.p1":
		"Med over 20 års erfaring i bransjen er vi ditt lokale tømrerfirma. Vi utfører store og små oppdrag i Drøbak, Nesodden, Ås og Vestby.",
	"section.about.p2_start":
		"Vi har høy yrkesstolthet og for oss handler det ikke om å gjøre jobben raskest mulig, men å gjøre den ",
	"section.about.p2_bold": "best mulig",
	"section.about.p2_end":
		" i tett dialog med deg som kunde. Velger du oss, får du fagfolk med solid kompetanse og trygg prosjektstyring.",
	"section.about.link": "Les mer om oss",
	"section.about.p3": "Følg gjerne med på vår arbeidshverdag og prosjekter på ",

	// Section: Contact
	"section.contact.title": "Klar for neste steg?",
	"section.contact.subtitle":
		"Enten du vet nøyaktig hva du vil ha, eller bare ønsker å lufte en idé - ta kontakt for en hyggelig og uforpliktende prat.",
	"section.contact.notice":
		"Merk: Vi har for tiden {waitTime} ventetid for oppstart av nye prosjekter, men vi tar gjerne en befaring og planlegger prosjektet ditt allerede nå.",
	"section.contact.orDirect": "...eller kontakt oss direkte",
	"section.contact.phone": "Telefon",
	"section.contact.email": "E-post",
	"section.contact.hoursLabel": "Åpningstider",
	"section.contact.hoursValue": "Man – Fre: 08:00 – 16:00",

	// Section: FAQ
	"section.faq.title": "Ofte stilte spørsmål",
};

const legacyEn = {
	// Toast
	"toast.success": "Success!",

	// Component: Testimonials
	"testimonials.heading": "What do our customers say?",
	"testimonials.subheading":
		"We live by our reputation. Here are a few words from people we've worked with.",
	"testimonials.readMore": "Read more",
	"testimonials.readLess": "Show less",

	// Component: Contact Form
	"contact.form.name.label": "Name",
	"contact.form.name.placeholder": "John Doe",
	"contact.form.phone.label": "Phone",
	"contact.form.phone.placeholder": "+47 99 99 99 99",
	"contact.form.email.label": "Email",
	"contact.form.email.placeholder": "john@example.com",
	"contact.form.message.label": "Brief description of the project",
	"contact.form.message.placeholder":
		"Tell us a bit about what you need help with...",
	"contact.form.consent.label": "I consent",
	"contact.form.consent.description":
		"I agree that Saga Byggservice can store my details to respond to my inquiry.",
	"contact.form.btn.default": "Send message",
	"contact.form.btn.sending": "Sending...",
	"contact.form.btn.sent": "Sent!",
	"contact.form.error.generic": "Something went wrong while sending: ",
	"contact.form.toast.title": "Message sent!",
	"contact.form.toast.message": "We will contact you as soon as possible.",

	// Section: Hero
	"section.hero.cta.primary": "Contact us",
	"section.hero.cta.secondary": "Our services",
	"section.hero.kicker": "Your local carpenter in Follo",
	"section.hero.title.line1": "Solid craftsmanship,",
	"section.hero.title.highlight": "lasting value",
	"section.hero.description":
		"We deliver custom solutions and premium carpentry for your home. With a focus on precision and open dialogue, we ensure a safe and seamless building process from start to finish.",

	// Section: Services
	"section.services.title": "Our Services",
	"section.services.subtitle":
		"We offer a wide range of traditional carpentry services for residential and commercial clients in Drøbak, Nesodden, Ås, Vestby, and the rest of Follo. As a general contractor, we gladly take responsibility for the entire process.",
	"section.services.readMore": "Read more",

	// Section: Process
	"section.process.title": "How we work",
	"section.process.description":
		"From the initial inspection to the completed project – we ensure a safe, tidy, and professional building process.",
	"section.process.step1.title": "Inspection and assessment",
	"section.process.step1.desc":
		"We visit your home for a no-obligation inspection, listen to your needs, and provide an honest assessment along with a clear quote.",
	"section.process.step2.title": "Planning",
	"section.process.step2.desc":
		"We develop a detailed plan for the work, including material choices and a timeframe. You know exactly what you are getting and what it costs.",
	"section.process.step3.title": "Execution",
	"section.process.step3.desc":
		"Our team carries out the work with a focus on quality and minimal disruption to your daily life. We coordinate all tradespeople.",
	"section.process.step4.title": "Completion and handover",
	"section.process.step4.desc":
		"We clean up after ourselves, conduct a thorough review with you, and ensure you are 100% satisfied with the result.",

	// Section: Projects
	"section.projects.title": "Projects",
	"section.projects.description":
		"A selection of our craftsmanship. From custom-built furniture to major rehabilitation projects.",
	"section.projects.seeAll": "See all projects",

	// Section: FAQ
	"home.faq.1.question": "What does a complete renovation cost?",
	"home.faq.1.answer":
		"The price depends on the scope and choice of materials. We offer both hourly rates and fixed prices — you choose what suits you best. Contact us for a non-binding inspection and a quote tailored to your project.",
	"home.faq.2.question": "Which areas do you cover?",
	"home.faq.2.answer":
		"We carry out projects throughout the Follo region, including Drøbak, Ås, Nesodden, Vestby, Ski, and Oppegård. As a local contractor, we know the area well and offer personal follow-up.",
	"home.faq.3.question": "How long is the waiting time?",
	"home.faq.3.answer":
		"We currently have an estimated {waitTime} wait time for new projects. We recommend contacting us early so we can plan the start together.",
	"home.faq.4.question": "Do you offer free inspections?",
	"home.faq.4.answer":
		"Yes, we offer free, non-binding inspections. Get in touch and we'll arrange a time that suits you. We are happy to provide an assessment and a quote on-site.",

	// Section: About us
	"section.about.imageAlt": "Marius and Jonas from Saga Byggservice",
	"section.about.title": "About Saga Byggservice",
	"section.about.p1":
		"With over 20 years of experience in the industry, we are your local carpentry firm. We carry out large and small projects in Drøbak, Nesodden, Ås, and Vestby.",
	"section.about.p2_start":
		"We take great pride in our work, and for us, it is not about doing the job as fast as possible, but doing it ",
	"section.about.p2_bold": "the best way possible",
	"section.about.p2_end":
		" in close dialogue with you as a customer. If you choose us, you get professionals with solid expertise and secure project management.",
	"section.about.link": "Read more about us",
	"section.about.p3": "Feel free to follow our daily work and projects on ",

	// Section: Contact
	"section.contact.title": "Ready for the next step?",
	"section.contact.subtitle":
		"Whether you know exactly what you want or just want to pitch an idea - get in touch for a pleasant, no-obligation chat.",
	"section.contact.notice":
		"Note: We currently have an estimated {waitTime} wait time for starting new projects, but we are happy to do an inspection and start planning your project now.",
	"section.contact.orDirect": "...or contact us directly",
	"section.contact.phone": "Phone",
	"section.contact.email": "Email",
	"section.contact.hoursLabel": "Opening Hours",
	"section.contact.hoursValue": "Mon – Fri: 08:00 – 16:00",

	// Section: FAQ
	"section.faq.title": "Frequently Asked Questions",
};

const no = { ...legacyNo, ...newNo } as const;
const en = { ...legacyEn, ...newEn } as const;
export const ui = { no, en } as const;

/**
 * Hook for text translations.
 * Usage: const t = useTranslation(Astro.currentLocale);
 */
export function useTranslation(locale: string | undefined) {
	const activeLocale = locale === "en" ? "en" : "no";

	return function t<K extends keyof typeof no>(
		key: K,
		...args: (typeof no)[K] extends (...args: infer P) => unknown
			? P
			: [variables?: Record<string, string>]
	): string {
		const dictionary = ui[activeLocale] as Record<string, unknown>;
		const fallback = ui.no as Record<string, unknown>;

		const translation = dictionary[key as string] || fallback[key as string];

		if (typeof translation === "function") {
			return (translation as (...a: unknown[]) => string)(...args);
		}

		const legacyVariables = args[0] as Record<string, string> | undefined;
		if (typeof translation === "string" && legacyVariables) {
			let text = translation;
			for (const [vKey, vValue] of Object.entries(legacyVariables)) {
				text = text.replace(new RegExp(`{${vKey}}`, "g"), vValue);
			}
			return text;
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
		if (safePath === "/" && prefix === "/en") return "/en";
		return prefix + safePath;
	};
}
