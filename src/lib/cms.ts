import { type CollectionEntry, getCollection } from "astro:content";

/**
 * Fetches the cover image and gallery for a service.
 * Safely falls back to the Norwegian master if the current service is an English translation.
 */
export async function getServiceImages(service: CollectionEntry<"services">) {
	let targetService = service;

	if (service.id.startsWith("en/")) {
		const originalSlug = service.data.translationOf;

		if (originalSlug) {
			const allServices = await getCollection("services");
			const masterService = allServices.find(
				(s) =>
					s.slug === `no/${originalSlug}` ||
					s.slug.endsWith(`/${originalSlug}`),
			);

			if (masterService) {
				targetService = masterService;
			} else {
				console.error(
					`[CMS] Could not find Norwegian master for service: ${originalSlug}`,
				);
			}
		}
	}

	return {
		coverImage: targetService.data.coverImage,
		gallery: targetService.data.gallery || [],
	};
}

/**
 * Grabs the cover image and gallery for a project and combines them.
 * If the project is English, it safely fetches the images from the Norwegian master.
 */
export async function getProjectImages(project: CollectionEntry<"projects">) {
	let targetProject = project;

	if (project.id.startsWith("en/")) {
		const originalSlug = project.data.translationOf;

		if (originalSlug) {
			const allProjects = await getCollection("projects");
			const masterProject = allProjects.find(
				(p) =>
					p.id === `no/${originalSlug}` ||
					p.id.startsWith(`no/${originalSlug}/`),
			);

			if (masterProject) {
				targetProject = masterProject;
			} else {
				console.error(
					`[CMS]  Could not find Norwegian master for: ${originalSlug}`,
				);
			}
		}
	}

	return {
		coverImage: targetProject.data.coverImage,
		gallery: targetProject.data.gallery || [],
	};
}

/**
 * Henter navigasjonslenker for alle tjenester.
 * Filtrerer ut 'no/'-versjonene som master for å bygge lenker for valgt språk.
 */
export async function getServiceNavLinks(lang: string | undefined) {
	const services = await getCollection("services", ({ id }) => {
		return id.startsWith("no/");
	});

	return services.map((service) => {
		const cleanSlug = service.slug.substring(3);

		return {
			label: service.data.title,
			href: `${lang === "en" ? "/en" : ""}/tjenester/${cleanSlug}`,
		};
	});
}
