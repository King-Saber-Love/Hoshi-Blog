import { type CollectionEntry, getCollection } from "astro:content";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getCategoryUrl } from "@utils/url-utils.ts";
import { categorySegments } from "./category-utils";

// // Retrieve posts and sort them by publication date
async function getRawSortedPosts() {
	const allBlogPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const sorted = allBlogPosts.sort((a, b) => {
		const dateA = new Date(a.data.published);
		const dateB = new Date(b.data.published);
		return dateA > dateB ? -1 : 1;
	});
	return sorted;
}

export async function getSortedPosts() {
	const sorted = await getRawSortedPosts();

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].slug;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].slug;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}
export type PostForList = {
	slug: string;
	data: CollectionEntry<"posts">["data"];
};
export async function getSortedPostsList(): Promise<PostForList[]> {
	const sortedFullPosts = await getRawSortedPosts();

	// delete post.body
	const sortedPostsList = sortedFullPosts.map((post) => ({
		slug: post.slug,
		data: post.data,
	}));

	return sortedPostsList;
}
export type Tag = {
	name: string;
	count: number;
};

export async function getTagList(): Promise<Tag[]> {
	const allBlogPosts = await getCollection<"posts">("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const countMap: { [key: string]: number } = {};
	allBlogPosts.forEach((post: { data: { tags: string[] } }) => {
		post.data.tags.forEach((tag: string) => {
			if (!countMap[tag]) countMap[tag] = 0;
			countMap[tag]++;
		});
	});

	// sort tags
	const keys: string[] = Object.keys(countMap).sort((a, b) => {
		return a.toLowerCase().localeCompare(b.toLowerCase());
	});

	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

export type CategoryNode = {
	/** Leaf segment of the path, e.g. "前端" for "技术/前端". */
	name: string;
	/** Normalized full path, e.g. "技术/前端". `""` means uncategorized. */
	path: string;
	/** Posts whose category is exactly this path. */
	count: number;
	/** Posts in this node and all of its descendants. */
	totalCount: number;
	url: string;
	children: CategoryNode[];
};

export type Category = {
	name: string;
	path: string;
	count: number;
	totalCount: number;
	url: string;
};

type MutableNode = {
	name: string;
	path: string;
	count: number;
	children: Map<string, MutableNode>;
};

function compareNames(a: string, b: string): number {
	return a.toLowerCase().localeCompare(b.toLowerCase());
}

async function getPublishedPosts() {
	return getCollection<"posts">("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});
}

/**
 * Build the category hierarchy from post frontmatter.
 *
 * Every ancestor of a category exists as a node even when no post sits exactly
 * on it (a post in "技术/前端" still creates "技术" with `count: 0`), so the tree
 * can always be navigated from the root.
 */
export async function getCategoryTree(): Promise<CategoryNode[]> {
	const allBlogPosts = await getPublishedPosts();
	const root = new Map<string, MutableNode>();

	const getOrCreate = (segments: string[]): MutableNode => {
		let siblings = root;
		let node: MutableNode | undefined;
		let path = "";
		for (const segment of segments) {
			path = path === "" ? segment : `${path}/${segment}`;
			node = siblings.get(segment);
			if (!node) {
				node = { name: segment, path, count: 0, children: new Map() };
				siblings.set(segment, node);
			}
			siblings = node.children;
		}
		// `node` is defined whenever segments is non-empty; the uncategorized
		// bucket is created by the caller below.
		return node as MutableNode;
	};

	for (const post of allBlogPosts) {
		const segments = categorySegments(post.data.category);
		if (segments.length === 0) {
			const key = "";
			const existing = root.get(key);
			if (existing) {
				existing.count++;
			} else {
				root.set(key, {
					name: i18n(I18nKey.uncategorized),
					path: "",
					count: 1,
					children: new Map(),
				});
			}
			continue;
		}
		getOrCreate(segments).count++;
	}

	const toNode = (node: MutableNode): CategoryNode => {
		const children = [...node.children.values()]
			.map(toNode)
			.sort((a, b) => compareNames(a.name, b.name));
		const totalCount =
			node.count + children.reduce((sum, child) => sum + child.totalCount, 0);
		return {
			name: node.name,
			path: node.path,
			count: node.count,
			totalCount,
			url: getCategoryUrl(node.path),
			children,
		};
	};

	return [...root.values()].map(toNode).sort((a, b) => compareNames(a.name, b.name));
}

/** Flat, depth-first view of {@link getCategoryTree}. */
export async function getCategoryList(): Promise<Category[]> {
	return flattenCategoryTree(await getCategoryTree()).map((row) => ({
		name: row.node.name,
		path: row.node.path,
		count: row.node.count,
		totalCount: row.node.totalCount,
		url: row.node.url,
	}));
}

export type CategoryRow = {
	node: CategoryNode;
	depth: number;
};

/** Flatten a category tree in display order, keeping each node's depth. */
export function flattenCategoryTree(
	nodes: CategoryNode[],
	startDepth = 0,
): CategoryRow[] {
	const rows: CategoryRow[] = [];
	const walk = (list: CategoryNode[], depth: number) => {
		for (const node of list) {
			rows.push({ node, depth });
			walk(node.children, depth + 1);
		}
	};
	walk(nodes, startDepth);
	return rows;
}
