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
	"page.about-us.og.title": "About us | Saga Byggservice",
	"page.about-us.og.description":
		"Meet your local carpentry experts in Follo. Dedicated to premium craftsmanship, professional pride, and a transparent building process. Discover our story here.",
	"page.about-us.title": "Your local carpenter",
	"page.about-us.intro.title": "About Saga Byggservice",
	"page.about-us.intro":
		"We are your local carpentry company, handling both large and small projects. For us, it is not about finishing the job as quickly as possible, but doing it as well as possible – professionally sound and in close collaboration with you. We take immense pride in our trade and live by our reputation in the local community. That is why we maintain an uncompromising focus on open dialogue and close follow-up from the first nail to the finished project. With us, there are no unpleasant surprises, and you always have the freedom to choose between an hourly rate or a predictable fixed-price quote.",
	"page.about-us.team.title": "The professionals behind the name",
	"page.about-us.history.title": "Our history",
	"page.about-us.history.body":
		"Saga Byggservice was founded in 2004 with a simple but unwavering vision: to deliver premium craftsmanship in the Follo region. What started as a small carpentry business in Drøbak has, over two decades of hard work, grown into a recognized construction company. Today, we consist of a dedicated team of professionals with hundreds of satisfied customers. We have continuously adapted to our customers' needs, which has led to the creation of our own specialized paint department. Here, we can offer custom color solutions for everything from interior doors and gutters to towel heaters and switches – in exactly the color you desire. In addition, we have established a close and proud partnership with Haver Interiør to ensure that aesthetics and technical execution go hand in hand.",
	"page.about-us.socials.title": "Join us on-site!",
	"page.about-us.socials.description":
		"We love sharing what goes on behind the scenes. Follow us for project updates, before-and-after transformations, and a glimpse into our daily work.",
	"page.about-us.values.title": "Why choose us?",
	"page.about-us.values.1.title": "Quality over speed",
	"page.about-us.values.1.body":
		"When you choose us, you are choosing professionals with solid education and high expertise. Several members of our team have an extensive professional background and further education in construction and rehabilitation. We do not always do the job the fastest, but we do it the best. Every project gets the time and attention it deserves, using only approved materials and a high focus on details. The result is durable solutions and work you can trust for many years.",
	"page.about-us.values.2.title": "Open dialogue and security",
	"page.about-us.values.2.body":
		"Close communication is the very foundation of a good result. You always have a dedicated contact person throughout the project and know exactly what is happening at all times. We focus heavily on follow-up so that you feel secure and taken care of from the first inspection until the key is handed over.",
	"page.about-us.values.3.title": "No surprises",
	"page.about-us.values.3.body":
		"We believe in full transparency. You choose whether you prefer an hourly rate or a fixed price. We provide a clear, well-thought-out quote with absolutely no hidden costs. Our agreements are tidy, and we work systematically with structured project management to ensure budgets and timelines are met.",
	"page.about-us.values.4.title": "Responsibility and warranty",
	"page.about-us.values.4.body":
		"We work exclusively according to current laws, regulations, and industry standards, and we provide all necessary documentation where required. We offer a warranty on all completed work in accordance with Norwegian legislation and our terms of delivery. Should anything unexpectedly occur afterwards, we are a local company that always takes responsibility and sorts it out.",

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

	// Privacy Policy
	"page.privacy-policy.og.title": "Privacy policy | Saga Byggservice",
	"page.privacy-policy.og.description":
		"Read more about how we collect, store, and use your data.",
	"page.privacy-policy.title": "Privacy Policy",
	"page.privacy-policy.last-updated": "Last updated:",
	"page.privacy-policy.date": "March 2026",
	"page.privacy-policy.s1.title": "1. Data Controller",
	"page.privacy-policy.s1.body":
		"Saga Byggservice (Org.no: 914 617 974) is the data controller for the personal information collected on this website.",
	"page.privacy-policy.s2.title": "2. What information we collect",
	"page.privacy-policy.s2.body": "When you use our contact form, we collect:",
	"page.privacy-policy.s2.list.1": "Name",
	"page.privacy-policy.s2.list.2": "Phone number",
	"page.privacy-policy.s2.list.3": "Email address",
	"page.privacy-policy.s2.list.4": "Information about your project",
	"page.privacy-policy.s3.title": "3. Purpose of collection",
	"page.privacy-policy.s3.body":
		"The information is used exclusively to respond to your inquiry, contact you for a chat, and potentially arrange an on-site consultation. The information is sent directly to our company email.",
	"page.privacy-policy.s4.title": "4. Local storage in the browser",
	"page.privacy-policy.s4.body":
		"To provide a better user experience, we save a draft of the contact form locally in your browser for up to 1 hour. This prevents you from losing the information you have entered if you accidentally close the tab. This information is not sent to our servers until you actively press the send button.",
	"page.privacy-policy.s5.title": "5. Your rights",
	"page.privacy-policy.s5.body":
		"You have the right to request access, correction, or deletion of the personal data we process about you. Contact us at sagabyggservice@gmail.com to exercise your rights.",

	// 404
	"page.404.description":
		"Sorry, we couldn't find the page you're looking for.",
	"page.404.heading": "Did we navigate to the wrong construction site?",
	"page.404.body":
		"Just like in construction, you can sometimes end up at the wrong address. The page you're looking for has either been torn down, is under reconstruction, or we drew the blueprints wrong.",
	"page.404.go-back": "Return to safe ground",

	// -------------------
	// Components
	// -------------------

	// Toast
	"component.toast.success": "Success!",

	// Contact Form
	"component.contact-form.name.label": "Name",
	"component.contact-form.name.placeholder": "John Doe",
	"component.contact-form.phone.label": "Phone",
	"component.contact-form.phone.placeholder": "+47 999 99 999",
	"component.contact-form.email.label": "Email",
	"component.contact-form.email.placeholder": "john@example.com",
	"component.contact-form.message.label": "Project description",
	"component.contact-form.message.placeholder":
		"Tell us a bit about what you need help with...",
	"component.contact-form.consent.label": "I agree",
	"component.contact-form.consent.description":
		"I agree that Saga Byggservice stores my details to respond to my inquiry.",
	"component.contact-form.button.idle": "Send inquiry",
	"component.contact-form.button.sending": "Sending...",
	"component.contact-form.button.success": "Sent!",
	"component.contact-form.error.generic":
		"Something went wrong while sending: ",
	"component.contact-form.toast.success-title": "Message sent!",
	"component.contact-form.toast.success-message":
		"We will get back to you as soon as possible.",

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
