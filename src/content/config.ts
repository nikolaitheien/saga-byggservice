import { defineCollection, reference, z } from "astro:content";

export const collections = {
	services: defineCollection({
		type: "content",
		schema: ({ image }) =>
			z.object({
				title: z.string(),
				description: z.string(),
				coverImage: image(),
				gallery: z.array(image().optional()).optional(),
				process: z
					.array(
						z.object({
							title: z.string(),
							description: z.string(),
						}),
					)
					.min(2)
					.max(4)
					.optional(),
				faqs: z
					.array(
						z.object({
							question: z.string(),
							answer: z.string(),
						}),
					)
					.optional(),
			}),
	}),
	projects: defineCollection({
		type: "data",
		schema: ({ image }) =>
			z.object({
				title: z.string(),
				category: z.string(),
				featured: z.boolean().default(false),
				coverImage: image().optional(),
				gallery: z.array(image().optional()).optional(),
				description: z.string(),
				ctaText: z.string(),
				relatedService: reference("services").optional(),
			}),
	}),
	testimonials: defineCollection({
		type: "data",
		schema: z.object({
			name: z.string(),
			location: z.string(),
			date: z.string(),
			title: z.string(),
			stars: z.number().min(1).max(5).default(5),
			featured: z.boolean().default(false),
			text: z.string(),
		}),
	}),
	team: defineCollection({
		type: "data",
		schema: ({ image }) =>
			z.object({
				name: z.string(),
				role: z.string(),
				image: image().optional(),
				phone: z.string().optional(),
				email: z.string().optional(),
				order: z.number().default(10),
			}),
	}),
};
