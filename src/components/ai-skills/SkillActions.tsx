export const hubLink =
	"inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export const hubActionButton =
	"inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] border-current px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-mustard hover:text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export function hubPath(path: string) {
	return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;
}

const SKILL_ID_MAP: Record<string, string> = {
	blogwriter: "blog-writer",
	blogWriter: "blog-writer",
	"blog-writer": "blog-writer",
	"book-summery": "book-summary",
	"book-summary": "book-summary",
	"cover-letter-job-specific-generator": "cover-letter-generator",
	"cover-letter-generator": "cover-letter-generator",
	portfoliowriter: "portfolio-writer",
	"portfolio-writer": "portfolio-writer",
	productluncher: "product-launcher",
	"product-launcher": "product-launcher",
	productwriter: "product-writer",
	"product-writer": "product-writer",
	"resume-review--rewrite-agent": "resume-review-agent",
	"resume-review-agent": "resume-review-agent",
};

export function normalizeSkillId(slugOrName: string): string {
	const clean = slugOrName.replace(/\.md$/, "");
	if (SKILL_ID_MAP[clean]) {
		return SKILL_ID_MAP[clean];
	}
	return clean
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}
