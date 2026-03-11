import { en as newEn } from "./en";
import { no as newNo } from "./no";

export const languages = {
	no: { name: "Norsk", flag: "circle-flags:no" },
	en: { name: "English", flag: "circle-flags:uk" },
};

export const defaultLang = "no";

const legacyNo = {
	// Footer
	"footer.description":
		"Saga Byggservice leverer håndverk av høy kvalitet i Follo-regionen. Med over 20 års erfaring hjelper vi deg med alt fra oppussing til totalrenovering. Ta gjerne kontakt for en gratis befaring.",
	"footer.areas": "Områder vi dekker",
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

	// Page: Services
	"services.cta.title": "Klar for å starte ditt prosjekt?",
	"services.cta.description":
		"Ta kontakt for en uforpliktende prat og en gratis befaring.",
	"services.cta.button": "Kontakt oss i dag",

	// Page: Projects
	"projects.title": "Våre Prosjekter",
	"projects.description":
		"Se vårt utførte snekker- og tømrerarbeid. Vi leverer skreddersydde løsninger av høy kvalitet - fra plassbygde møbler og interiør til større rehabiliteringsprosjekter og utemiljø.",
	"projects.ctaUrl": "Les mer om tjenesten",

	// Page: About us
	"about.hero.title": "Håndverk av ypperste kvalitet",
	"about.hero.subtitle": "Saga Byggservice",
	"about.intro":
		"Vi er ditt lokale tømrerfirma og utfører både store og små oppdrag. For oss handler det ikke om å gjøre jobben raskest mulig, men å gjøre den best mulig – faglig solid og i tett samarbeid med deg som kunde. Vi har høy yrkesstolthet og lever av vårt rykte og ettermæle i lokalmiljøet. Derfor har vi et kompromissløst fokus på åpen dialog og tett oppfølging fra første spikerslag til ferdig prosjekt. Hos oss får du ingen ubehagelige overraskelser, og du har alltid friheten til å velge mellom timepris eller et forutsigbart fastpristilbud.",
	"about.history.title": "Vår historie",
	"about.history.text":
		"Saga Byggservice ble grunnlagt i 2004 med en enkel, men urokkelig visjon: å levere håndverk av ypperste kvalitet i Follo-regionen. Det som startet som et lite tømrerfirma i Drøbak, har gjennom to tiår med hardt arbeid vokst til et anerkjent byggefirma. I dag består vi av et dedikert team med fagfolk og har hundrevis av fornøyde kunder å vise til. Vi har kontinuerlig tilpasset oss kundenes behov, noe som blant annet har resultert i vår egen spesialiserte lakkavdeling. Her kan vi tilby skreddersydde fargeløsninger for alt fra innerdører og takrenner til håndkletørkere og brytere – i nøyaktig den fargen du ønsker. I tillegg har vi etablert et tett og stolt samarbeid med Haver Interiør for å sikre at estetikk og teknisk utførelse går hånd i hånd.",
	"about.values.title": "Hvorfor velge akkurat oss?",
	"about.values.1.title": "Kvalitet fremfor hastighet",
	"about.values.1.text":
		"Når du velger oss, velger du fagfolk med solid utdanning og høy kompetanse. Flere i teamet har omfattende faglig bakgrunn og videreutdanning innen bygg og rehabilitering. Vi gjør ikke alltid jobben raskest mulig, men vi gjør den best mulig. Hvert prosjekt får den tiden og oppmerksomheten det fortjener, med kun godkjente materialer og høyt detaljfokus. Resultatet er varige løsninger og arbeid du kan være trygg på i mange år.",
	"about.values.2.title": "Åpen dialog og trygghet",
	"about.values.2.text":
		"Tett kommunikasjon er selve grunnlaget for et godt resultat. Du har alltid en fast kontaktperson gjennom hele prosjektet, og vet til enhver tid hva som skjer. Vi har stort fokus på oppfølging slik at du føler deg trygg og ivaretatt fra første befaring til nøkkelen overleveres.",
	"about.values.3.title": "Ingen overraskelser",
	"about.values.3.text":
		"Vi tror på full åpenhet. Du velger selv om du foretrekker timepris eller fastpris. Vi gir deg et tydelig, gjennomarbeidet tilbud helt uten skjulte kostnader. Avtalene våre er ryddige, og vi arbeider systematisk med strukturert prosjektstyring for å sikre at budsjett og tidsrammer overholdes.",
	"about.values.4.title": "Ansvar og garanti",
	"about.values.4.text":
		"Vi arbeider utelukkende etter gjeldende lover, forskrifter og bransjestandarder, og vi sørger for all nødvendig dokumentasjon der det kreves. Vi gir garanti på alt utført arbeid i henhold til norsk lovverk og våre leveransevilkår. Skulle det mot formodning oppstå noe i etterkant, er vi en lokal aktør som alltid tar ansvar og rydder opp.",
	"about.team.title": "Fagfolkene bak navnet",
	"about.socials.title": "Bli med oss på byggeplassen",
	"about.socials.text":
		"Vi elsker å vise frem hverdagen vår. Følg oss for oppdateringer, før-og-etter bilder, og et innblikk i våre prosjekter.",
	"about.og.title": "Om oss",
	"about.og.description":
		"Bli kjent med teamet bak Saga Byggservice. Vi har over 20 års erfaring med totalrenovering av bolig i Drøbak, Nesodden, Ås og Vestby.",

	// Page: Contact us
	"contact.page.info.title": "La oss ta en prat",
	"contact.page.info.text":
		"Vi er alltid tilgjengelige for en uforpliktende samtale. Ta gjerne kontakt på telefon i våre åpningstider, eller send oss en e-post når det måtte passe deg.",
	"contact.page.form.title": "Beskriv prosjektet ditt",
	"contact.page.form.text":
		"Fyll ut skjemaet nedenfor med en kort beskrivelse av hva du ønsker hjelp til, så kommer vi tilbake til deg så fort vi kan for å avtale en befaring.",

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
	// Footer
	"footer.description":
		"Saga Byggservice delivers high-quality craftsmanship in the Follo region. With over 20 years of experience, we help you with everything from light renovations to complete rebuilds. Contact us for a free inspection.",
	"footer.areas": "Areas we cover",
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

	// Page: Services
	"services.cta.title": "Ready to start your project?",
	"services.cta.description":
		"Get in touch for a no-obligation chat and a free inspection.",
	"services.cta.button": "Contact us today",

	// Page: Projects
	"projects.title": "Our Projects",
	"projects.description":
		"View our completed carpentry and woodworking projects. We deliver high-quality custom solutions - from built-in furniture and interiors to major renovation projects and outdoor spaces.",
	"projects.ctaUrl": "Read more about the service",

	// Page: About
	"about.hero.title": "Craftsmanship of the highest quality",
	"about.hero.subtitle": "Saga Byggservice",
	"about.intro":
		"We are your local carpentry company, handling both large and small projects. For us, it is not about finishing the job as quickly as possible, but doing it as well as possible – professionally sound and in close collaboration with you. We take immense pride in our trade and live by our reputation in the local community. That is why we maintain an uncompromising focus on open dialogue and close follow-up from the first nail to the finished project. With us, there are no unpleasant surprises, and you always have the freedom to choose between an hourly rate or a predictable fixed-price quote.",
	"about.history.title": "Our History",
	"about.history.text":
		"Saga Byggservice was founded in 2004 with a simple but unwavering vision: to deliver premium craftsmanship in the Follo region. What started as a small carpentry business in Drøbak has, over two decades of hard work, grown into a recognized construction company. Today, we consist of a dedicated team of professionals with hundreds of satisfied customers. We have continuously adapted to our customers' needs, which has led to the creation of our own specialized paint department. Here, we can offer custom color solutions for everything from interior doors and gutters to towel heaters and switches – in exactly the color you desire. In addition, we have established a close and proud partnership with Haver Interiør to ensure that aesthetics and technical execution go hand in hand.",
	"about.values.title": "Why choose us?",
	"about.values.1.title": "Quality over speed",
	"about.values.1.text":
		"When you choose us, you are choosing professionals with solid education and high expertise. Several members of our team have an extensive professional background and further education in construction and rehabilitation. We do not always do the job the fastest, but we do it the best. Every project gets the time and attention it deserves, using only approved materials and a high focus on details. The result is durable solutions and work you can trust for many years.",
	"about.values.2.title": "Open dialogue and security",
	"about.values.2.text":
		"Close communication is the very foundation of a good result. You always have a dedicated contact person throughout the project and know exactly what is happening at all times. We focus heavily on follow-up so that you feel secure and taken care of from the first inspection until the key is handed over.",
	"about.values.3.title": "No surprises",
	"about.values.3.text":
		"We believe in full transparency. You choose whether you prefer an hourly rate or a fixed price. We provide a clear, well-thought-out quote with absolutely no hidden costs. Our agreements are tidy, and we work systematically with structured project management to ensure budgets and timelines are met.",
	"about.values.4.title": "Responsibility and warranty",
	"about.values.4.text":
		"We work exclusively according to current laws, regulations, and industry standards, and we provide all necessary documentation where required. We offer a warranty on all completed work in accordance with Norwegian legislation and our terms of delivery. Should anything unexpectedly occur afterwards, we are a local company that always takes responsibility and sorts it out.",
	"about.team.title": "The professionals behind the name",
	"about.socials.title": "Join us on-site",
	"about.socials.text":
		"We love sharing what goes on behind the scenes. Follow us for project updates, before-and-after transformations, and a glimpse into our daily work.",
	"about.og.title": "About us",
	"about.og.description":
		"Get to know the team behind Saga Byggservice. We have over 20 years of experience with complete home renovations in Drøbak, Nesodden, Ås, and Vestby.",

	// Page: Contact us
	"contact.page.info.title": "Let's have a chat",
	"contact.page.info.text":
		"We are always available for a non-binding conversation. Feel free to contact us by phone during our opening hours, or send us an email whenever it suits you.",
	"contact.page.form.title": "Describe your project",
	"contact.page.form.text":
		"Fill out the form below with a brief description of what you need help with, and we will get back to you as soon as possible to arrange an inspection.",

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
	const safeLocale = locale === "en" ? "en" : "no";

	return function t<K extends keyof typeof no>(
		key: K,
		...args: (typeof no)[K] extends (...args: infer P) => unknown
			? P
			: [variables?: Record<string, string>]
	) {
		const translation = ui[safeLocale][key] || ui["no"][key];

		if (typeof translation === "function") {
			return (translation as (...a: unknown[]) => string)(...args);
		}

		// Migration bridge for legacy regex variables
		const legacyVariables = args[0] as Record<string, string> | undefined;
		if (typeof translation === "string" && legacyVariables) {
			let text = translation;
			for (const [vKey, vValue] of Object.entries(legacyVariables)) {
				text = text.replace(new RegExp(`{${vKey}}`, "g"), vValue);
			}
			return text;
		}

		return translation as string;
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
