import type { TranslationDictionary } from "./no";

export const en: TranslationDictionary = {
	// -------------------
	// Common
	// -------------------

	// General
	"common.phone": "Phone",
	"common.email": "Email",

	// Business related
	"common.opening-hours.title": "Opening hours",
	"common.opening-hours": "Mon - Fri: 08:00 - 16:00",

	// General FAQ
	"common.faq.1.question": "What does a complete renovation cost?",
	"common.faq.1.answer":
		"The price depends on the scope and choice of materials. We offer both hourly rates and fixed prices — you choose what suits you best. Contact us for a non-binding inspection and a quote tailored to your project.",
	"common.faq.2.question": "Which areas do you cover?",
	"common.faq.2.answer":
		"We carry out projects throughout the Follo region, including Drøbak, Ås, Nesodden, Vestby, Ski, and Oppegård. As a local contractor, we know the area well and offer personal follow-up.",
	"common.faq.3.question": "How long is the waitlist?",
	"common.faq.3.answer": (waitTime: string) =>
		`We currently have an estimated ${waitTime} waitlist for new projects. We recommend contacting us early so we can plan the start together.`,
	"common.faq.4.question": "Do you offer free consultations?",
	"common.faq.4.answer":
		"Yes, we offer free, non-binding inspections. Get in touch and we'll arrange a time that suits you. We are happy to provide an assessment and a quote on-site.",

	// -------------------
	// Pages
	// -------------------

	// Home

	// Services
	"page.services.og.title": (service: string) =>
		`${service} | Saga Byggservice`,
	"page.services.og.description": (service_description: string) =>
		`${service_description}`,
	"page.services.cta.title": "Ready to start your project?",
	"page.services.cta.description":
		"Feel free to get in touch for a friendly, no-obligation chat about your project. If you'd like to take things further, we're happy to provide a free on-site consultation.",
	"page.services.cta.button": "Get in touch today",

	// Projects
	"page.projects.og.title": "Projects | Saga Byggservice",
	"page.projects.og.description":
		"Explore our gallery of completed carpentry and renovation projects in the Follo region. From bespoke furniture to full home rebuilds—get inspired for your next project.",
	"page.projects.title": "Projects",
	"page.projects.description":
		"Take a look at our some of our completed projects. We take pride in delivering tailored, high-quality results, whether we're building custom furniture, renovating your home, or creating a perfect outdoor area.",
	"page.projects.cta.url": (service: string) => `Read more about ${service}`,

	// About us

	// Contact us
	"page.contact-us.og.title": "Contact us | Saga Byggservice",
	"page.contact-us.og.description":
		"Planning a renovation or a new build? Get in touch for a free on-site consultation and a no-obligation quote.",
	"page.contact-us.hero.title": "Ready for the next step?",
	"page.contact-us.hero.description":
		"From detailed visions to early-stage concepts, we're here to help. Reach out for a friendly, no-strings-attached conversation about your project.",
	"page.contact-us.hero.img.alt": "Contact - Saga Byggservice",
	"page.contact-us.contact.title": "Let's have a chat",
	"page.contact-us.contact.description":
		"We're always available for a no-obligation conversation. Feel free to call us during business hours, or send us an email at your convenience.",
	"page.contact-us.form.title": "Describe your project",
	"page.contact-us.form.description":
		"Fill out the form below with a brief description of what you need help with, and we will get back to you as soon as possible to arrange an inspection.",
	"page.contact-us.form.wait-time": (waitTime: string) =>
		`Note: We currently have an estimated ${waitTime} wait time for starting new projects, but we are happy to do an inspection and start planning your project now.`,
	"page.contact-us.faq.title":
		"Fortsatt usikker? Her er noen vanlige spørsmål...",

	// 404
	"page.404.description":
		"Sorry, we couldn't find the page you're looking for.",
	"page.404.heading": "Did we navigate to the wrong construction site?",
	"page.404.body":
		"Just like in construction, you can sometimes end up at the wrong address. The page you're looking for has either been torn down, is under reconstruction, or we drew the blueprints wrong.",
	"page.404.go-back": "Return to safe ground",

	// -------------------
	// Others
	// -------------------

	// Navigation
	"nav.home": "Home",
	"nav.services": "Services",
	"nav.projects": "Projects",
	"nav.about-us": "About us",
	"nav.contact-us": "Contact us",
	"nav.dekstop.top-bar.locations": "The Follo region",
	"nav.mobile.menu": "Menu",
	"nav.mobile.menu.open": "Open menu",
	"nav.mobile.menu.close": "Close menu",
	"nav.logo-alt": "Home - Saga Byggservice logo",

	// Footer
	"footer.description":
		"Saga Byggservice delivers high-quality craftsmanship in the Follo region. With over 20 years of experience, we help you with everything from light renovations to complete rebuilds. Contact us for a free inspection.",
	"footer.areas-covered": "Areas we cover",
	"footer.contact-us": "Contact us",
	"footer.navigation": "Navigation",
	"footer.copyright": (year: number) =>
		`© ${year} Saga Byggservice. All rights reserved.`,
	"footer.privacy-policy": "Privacy policy",
	"footer.org-nr": "Org.nr: 914 617 974",
} as const;
