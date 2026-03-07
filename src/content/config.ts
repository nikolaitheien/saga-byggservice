import { defineCollection, z } from "astro:content";

const testimonials = defineCollection({
	type: "data",
	schema: z.object({
		name: z.string(),
		location: z.string(),
		date: z.string(),
		title: z.string(),
		featured: z.boolean().default(true),
		text: z.string(),
	}),
});

export const collections = {
	testimonials,
};
