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
} as const;
