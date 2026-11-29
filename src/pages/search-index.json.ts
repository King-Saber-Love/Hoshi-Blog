import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostUrlBySlug } from "@utils/url-utils";

export const GET: APIRoute = async () => {
	const posts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const items = posts.map((post) => ({
		url: getPostUrlBySlug(post.slug),
		meta: { title: post.data.title },
		description: post.data.description || "",
		category: post.data.category || "",
		tags: post.data.tags || [],
		body: post.body || "",
	}));

	return new Response(JSON.stringify(items), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "no-store",
		},
	});
};
