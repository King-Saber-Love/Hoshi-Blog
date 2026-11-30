import { defineCollection, z } from "astro:content";
import { normalizeCategoryPath } from "../utils/category-utils";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		// Slash-separated hierarchy, e.g. "技术/前端". Normalized so that
		// "技术 / 前端", "/技术/前端/" and "技术//前端" share one key.
		category: z
			.string()
			.optional()
			.nullable()
			.default("")
			.transform((value) => normalizeCategoryPath(value)),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
