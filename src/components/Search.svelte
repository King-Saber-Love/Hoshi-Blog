<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { url } from "@utils/url-utils.ts";
import { onMount } from "svelte";
import type { SearchResult } from "@/global";

interface LocalSearchItem {
	url: string;
	meta: { title: string };
	description: string;
	category: string;
	tags: string[];
	body: string;
}

let keywordDesktop = "";
let keywordMobile = "";
let result: SearchResult[] = [];
let isSearching = false;
let pagefindLoaded = false;
let initialized = false;
let localIndex: LocalSearchItem[] | null = null;

const escapeHtml = (text: string): string =>
	text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const escapeRegExp = (text: string): string =>
	text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlight = (text: string, keyword: string): string => {
	const escaped = escapeHtml(text);
	const pattern = new RegExp(escapeRegExp(escapeHtml(keyword)), "ig");
	return escaped.replace(pattern, (match) => `<mark>${match}</mark>`);
};

const excerptAround = (text: string, keyword: string, radius = 70): string => {
	const idx = text.toLowerCase().indexOf(keyword.toLowerCase());
	if (idx < 0) {
		return escapeHtml(text.slice(0, 140));
	}
	const start = Math.max(0, idx - radius);
	const end = Math.min(text.length, idx + keyword.length + radius);
	const slice = `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
	return highlight(slice, keyword);
};

const searchLocal = (items: LocalSearchItem[], keyword: string): SearchResult[] => {
	const q = keyword.trim().toLowerCase();
	if (!q) return [];

	const scored: Array<SearchResult & { score: number }> = [];
	for (const item of items) {
		const title = item.meta.title || "";
		const description = item.description || "";
		const tags = (item.tags || []).join(" ");
		const haystack = [title, description, item.category || "", tags, item.body || ""]
			.join("\n")
			.toLowerCase();
		if (!haystack.includes(q)) continue;

		let score = 0;
		if (title.toLowerCase().includes(q)) score += 100;
		if (description.toLowerCase().includes(q)) score += 40;
		if ((item.category || "").toLowerCase().includes(q)) score += 20;
		if (tags.toLowerCase().includes(q)) score += 20;
		if ((item.body || "").toLowerCase().includes(q)) score += 10;

		let excerpt: string;
		if (description.toLowerCase().includes(q)) {
			excerpt = highlight(description, keyword.trim());
		} else if ((item.body || "").toLowerCase().includes(q)) {
			excerpt = excerptAround(item.body, keyword.trim());
		} else if (title.toLowerCase().includes(q)) {
			excerpt = highlight(description || title, keyword.trim());
		} else {
			excerpt = escapeHtml(description || item.body.slice(0, 140));
		}

		scored.push({
			url: item.url,
			meta: { title },
			excerpt,
			score,
		});
	}

	scored.sort((a, b) => b.score - a.score);
	return scored.map(({ score: _score, ...rest }) => rest);
};

const loadLocalIndex = async (): Promise<LocalSearchItem[]> => {
	if (localIndex) return localIndex;
	const response = await fetch(url("/search-index.json"));
	if (!response.ok) {
		throw new Error(`Failed to load search index: ${response.status}`);
	}
	localIndex = (await response.json()) as LocalSearchItem[];
	return localIndex;
};

const closePanel = (): void => {
	document.getElementById("search-panel")?.classList.add("float-panel-closed");
};

const togglePanel = () => {
	const panel = document.getElementById("search-panel");
	panel?.classList.toggle("float-panel-closed");
};

const setPanelVisibility = (show: boolean, isDesktop: boolean): void => {
	const panel = document.getElementById("search-panel");
	if (!panel || !isDesktop) return;

	if (show) {
		panel.classList.remove("float-panel-closed");
	} else {
		panel.classList.add("float-panel-closed");
	}
};

const search = async (keyword: string, isDesktop: boolean): Promise<void> => {
	if (!keyword) {
		setPanelVisibility(false, isDesktop);
		result = [];
		return;
	}

	if (!initialized) {
		return;
	}

	isSearching = true;

	try {
		let searchResults: SearchResult[] = [];

		if (import.meta.env.PROD && pagefindLoaded && window.pagefind) {
			const response = await window.pagefind.search(keyword);
			searchResults = await Promise.all(
				response.results.map((item) => item.data()),
			);
		} else {
			searchResults = searchLocal(await loadLocalIndex(), keyword);
		}

		result = searchResults;
		setPanelVisibility(result.length > 0, isDesktop);
	} catch (error) {
		console.error("Search error:", error);
		result = [];
		setPanelVisibility(false, isDesktop);
	} finally {
		isSearching = false;
	}
};

onMount(() => {
	const initializeSearch = () => {
		initialized = true;
		pagefindLoaded =
			typeof window !== "undefined" &&
			!!window.pagefind &&
			typeof window.pagefind.search === "function";
		console.log("Pagefind status on init:", pagefindLoaded);
		if (keywordDesktop) search(keywordDesktop, true);
		if (keywordMobile) search(keywordMobile, false);
	};

	if (import.meta.env.DEV) {
		initializeSearch();
	} else {
		document.addEventListener("pagefindready", () => {
			console.log("Pagefind ready event received.");
			initializeSearch();
		});
		document.addEventListener("pagefindloaderror", () => {
			console.warn(
				"Pagefind load error event received. Search will fall back to the local index.",
			);
			initializeSearch();
		});

		// Fallback in case events are not caught or pagefind is already loaded by the time this script runs
		setTimeout(() => {
			if (!initialized) {
				console.log("Fallback: Initializing search after timeout.");
				initializeSearch();
			}
		}, 2000); // Adjust timeout as needed
	}
});

$: if (initialized && keywordDesktop) {
	(async () => {
		await search(keywordDesktop, true);
	})();
}

$: if (initialized && keywordMobile) {
	(async () => {
		await search(keywordMobile, false);
	})();
}
</script>

<!-- search bar for desktop view -->
<div id="search-bar" class="hidden md:flex relative transition-all items-center h-10 w-full max-w-xl rounded-lg
      bg-black/[0.04] hover:bg-black/[0.06] focus-within:bg-black/[0.06]
      dark:bg-white/5 dark:hover:bg-white/10 dark:focus-within:bg-white/10
">
    <Icon icon="material-symbols:search" class="absolute text-[1.25rem] pointer-events-none ml-3 transition my-auto text-black/30 dark:text-white/30"></Icon>
    <input placeholder="{i18n(I18nKey.search)}" bind:value={keywordDesktop} on:focus={() => search(keywordDesktop, true)}
           class="transition-all pl-10 pr-3 text-sm bg-transparent outline-0
         h-full w-full text-black/50 dark:text-white/50"
    >
</div>

<!-- toggle btn for phone/tablet view -->
<button on:click={togglePanel} aria-label="Search Panel" id="search-switch"
        class="btn-plain scale-animation md:!hidden rounded-lg w-10 h-10 active:scale-90">
    <Icon icon="material-symbols:search" class="text-[1.25rem]"></Icon>
</button>

<!-- search panel -->
<div id="search-panel" class="float-panel float-panel-closed search-panel absolute z-50 left-0 right-0 top-12 w-full shadow-2xl rounded-2xl p-2">

    <!-- search bar inside panel for phone/tablet -->
    <div id="search-bar-inside" class="flex relative md:hidden transition-all items-center h-11 rounded-xl
      bg-black/[0.04] hover:bg-black/[0.06] focus-within:bg-black/[0.06]
      dark:bg-white/5 dark:hover:bg-white/10 dark:focus-within:bg-white/10
  ">
        <Icon icon="material-symbols:search" class="absolute text-[1.25rem] pointer-events-none ml-3 transition my-auto text-black/30 dark:text-white/30"></Icon>
        <input placeholder="Search" bind:value={keywordMobile}
               class="pl-10 absolute inset-0 text-sm bg-transparent outline-0
               focus:w-60 text-black/50 dark:text-white/50"
        >
    </div>

    <!-- search results -->
    {#each result as item}
        <a href={item.url} on:click={closePanel}
           class="transition first-of-type:mt-2 md:first-of-type:mt-0 group block
       rounded-xl text-lg px-3 py-2 hover:bg-[var(--btn-plain-bg-hover)] active:bg-[var(--btn-plain-bg-active)]">
            <div class="transition text-90 inline-flex font-bold group-hover:text-[var(--primary)]">
                {item.meta.title}<Icon icon="fa6-solid:chevron-right" class="transition text-[0.75rem] translate-x-1 my-auto text-[var(--primary)]"></Icon>
            </div>
            <div class="transition text-sm text-50">
                {@html item.excerpt}
            </div>
        </a>
    {/each}
</div>

<style>
  input:focus {
    outline: 0;
  }
  .search-panel {
    max-height: calc(100vh - 5.5rem);
    overflow-y: auto;
  }
</style>
