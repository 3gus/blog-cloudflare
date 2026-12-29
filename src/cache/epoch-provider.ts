import type { CacheProviderFactory } from "astro";

/**
 * Route cache provider for the mastrigus-redirects edge Worker.
 *
 * That Worker caches rendered pages and keys them by the "epoch" value in the
 * CACHE_EPOCH KV namespace. EmDash calls `invalidate()` after every content,
 * menu, widget or settings write, so bumping the epoch here drops every cached
 * page and visitors see the change within about a minute (KV propagation).
 */
const factory: CacheProviderFactory = () => ({
	name: "mastrigus-epoch",
	setHeaders() {
		return new Headers();
	},
	async invalidate() {
		// Imported lazily: the provider is also loaded at build time, outside workerd.
		const { env } = await import("cloudflare:workers");
		const kv = (env as Record<string, unknown>).CACHE_EPOCH as KVNamespace | undefined;
		await kv?.put("epoch", String(Date.now()));
	},
});

export default factory;
