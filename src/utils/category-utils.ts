const SEPARATOR = "/";

/**
 * Normalize a hierarchical category path.
 *
 * `" 技术 / 前端 "`, `"技术//前端"` and `"/技术/前端/"` all become `"技术/前端"`.
 * Empty or whitespace-only input becomes `""`, which is the "uncategorized" key.
 *
 * Kept dependency-free so it can be used from content schemas, server utilities
 * and client-side Svelte components alike.
 */
export function normalizeCategoryPath(category: string | null | undefined): string {
	if (!category) return "";
	return category
		.split(SEPARATOR)
		.map((segment) => segment.trim())
		.filter((segment) => segment.length > 0)
		.join(SEPARATOR);
}

/** Split a normalized category path into its segments. `""` yields `[]`. */
export function categorySegments(category: string | null | undefined): string[] {
	const normalized = normalizeCategoryPath(category);
	return normalized === "" ? [] : normalized.split(SEPARATOR);
}

/**
 * Whether a post category belongs to `ancestor` (itself or any descendant).
 * `isInCategory("技术/前端/React", "技术")` is `true`.
 */
export function isInCategory(
	category: string | null | undefined,
	ancestor: string | null | undefined,
): boolean {
	const child = normalizeCategoryPath(category);
	const parent = normalizeCategoryPath(ancestor);
	if (parent === "") return child === "";
	return child === parent || child.startsWith(`${parent}${SEPARATOR}`);
}
