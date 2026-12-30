/**
 * Hand-picked categories for the home page strip and the mobile menu.
 * Static on purpose: per-category counts cost thousands of D1 row reads per view.
 */
export const TOPICS = [
	{ slug: "blogging", label: "Blogging" },
	{ slug: "gadget", label: "Gadget" },
	{ slug: "tutorial-komputer", label: "Tutorial Komputer" },
	{ slug: "curhat", label: "Curhat" },
	{ slug: "info-kesehatan", label: "Info Kesehatan" },
	{ slug: "wisata", label: "Wisata" },
	{ slug: "bisnis", label: "Bisnis" },
	{ slug: "desain-grafis", label: "Desain Grafis" },
	{ slug: "kabar-trenggalek", label: "Kabar Trenggalek" },
	{ slug: "pemerintahan-desa", label: "Pemerintahan Desa" },
	{ slug: "lowongan-kerja", label: "Lowongan Kerja" },
];

type Term = { slug: string; label: string };

/**
 * The one category to show above a title. Terms come sorted by label, so a
 * hand-picked topic wins over a side category, and "Tak Berkategori" never shows.
 */
export function primaryCategory(terms: readonly Term[] | undefined): Term | undefined {
	const real = (terms ?? []).filter((t) => t.slug !== "tak-berkategori");
	return real.find((t) => TOPICS.some((topic) => topic.slug === t.slug)) ?? real[0];
}
