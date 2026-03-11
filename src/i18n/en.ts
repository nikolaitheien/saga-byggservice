import type { TranslationDictionary } from "./no";

export const en: TranslationDictionary = {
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
	"footer.opening-hours": "Mon - Fri: 08:00 - 16:00",
	"footer.navigation": "Navigation",
	"footer.copyright": (year: number) =>
		`© ${year} Saga Byggservice. All rights reserved.`,
	"footer.privacy-policy": "Privacy policy",
	"footer.org-nr": "Org.nr: 914 617 974",

	// -------------------
	// Pages
	// -------------------

	// Home

	// Services
	"page.services.cta.title": "Ready to start your project?",
	"page.services.cta.description":
		"Feel free to get in touch for a friendly, no-obligation chat about your project. If you'd like to take things further, we're happy to provide a free on-site consultation.",
	"page.services.cta.button": "Get in touch today",

	// Projects
	"page.projects.title": "Projects",
	"page.projects.description":
		"Take a look at our some of our completed projects. We take pride in delivering tailored, high-quality results, whether we're building custom furniture, renovating your home, or creating a perfect outdoor area.",
	"page.projects.cta.url": (service: string) => `Read more about ${service}`,

	// About us

	// Contact us

	// 404
	"page.404.description":
		"Sorry, we couldn't find the page you're looking for.",
	"page.404.heading": "Did we navigate to the wrong construction site?",
	"page.404.body":
		"Just like in construction, you can sometimes end up at the wrong address. The page you're looking for has either been torn down, is under reconstruction, or we drew the blueprints wrong.",
	"page.404.go-back": "Return to safe ground",
} as const;
