import { defineCollection, reference, z } from "astro:content";

const services = defineCollection({
	type: "content",
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			coverImage: image().optional(),
			gallery: z.array(image()).optional(),
			translationOf: z.string().optional(),
		}),
});

const projects = defineCollection({
	type: "data",
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			category: z.string(),
			featured: z.boolean().default(false),
			coverImage: image().optional(),
			gallery: z.array(image()).optional(),
			description: z.string(),
			ctaText: z.string(),
			relatedService: reference("services"),
			translationOf: z.string().optional(),
		}),
});

const testimonials = defineCollection({
	type: "data",
	schema: z.object({
		name: z.string(),
		location: z.string(),
		date: z.string(),
		title: z.string(),
		stars: z.number().min(1).max(5).optional(),
		featured: z.boolean().optional(),
		text: z.string(),
		translationOf: z.string().optional(),
	}),
});

export const collections = {
	services,
	projects,
	testimonials,
};
