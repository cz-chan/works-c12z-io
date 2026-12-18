import { z } from "astro/zod";

const OG_IMAGE = "/og-image.webp";
const OG_IMAGE_ALT = "chema ferrandez's works";

export const WORK_MAIL = "work@c12z.io";

const IMAGE_SCHEMA = z
	.object({
		src: z.string().default(OG_IMAGE),
		alt: z.string().default(OG_IMAGE_ALT),
	})
	.default({ src: OG_IMAGE, alt: OG_IMAGE_ALT });

const PAGES_INFO_SCHEMA = z.object({
	heading: z.string().toLowerCase(),
	title: z.string().max(60),
	description: z.string().min(110).max(160),
	ogImage: IMAGE_SCHEMA,
});

// one key per static page, so a typo in PAGES.<page> is a type error
const PAGES_SCHEMA = z.object({
	home: PAGES_INFO_SCHEMA,
	works: PAGES_INFO_SCHEMA,
	freelance: PAGES_INFO_SCHEMA,
	context: PAGES_INFO_SCHEMA,
	now: PAGES_INFO_SCHEMA,
	contact: PAGES_INFO_SCHEMA,
	error: PAGES_INFO_SCHEMA,
});

export const PAGES = PAGES_SCHEMA.parse({
	home: {
		heading: "cz's works",
		title: "companies and projects i've been involved with",
		description:
			"chema ferrandez, ai product engineer with a growth background. every company and freelance project i've worked on: what i built and what it moved.",
	},
	works: {
		heading: "my works",
		title: "companies i've been involved with",
		description:
			"the companies i've worked at, from growth and product to ai product engineering: what i built at each one, when, from where, and what it moved.",
	},
	freelance: {
		heading: "freelance works",
		title: "projects i've been involved with",
		description:
			"the freelance projects i've taken on as an independent ai product engineer: who the client was, what i built for them, and what it moved.",
	},
	context: {
		heading: "my context",
		title: "who i am, what i do, and why",
		description:
			"ai, product, growth and behavior. who i am, how i work, and why i care as much about the people who use a product as about the code behind it.",
	},
	now: {
		heading: "what i'm doing",
		title: "what i'm building and learning right now",
		description:
			"what i'm building, studying and practicing right now: ai agents, rag, open-source projects and courses, so you can see how i keep up to date.",
	},
	contact: {
		heading: "do we work?",
		title: "let's talk about your product",
		description:
			"building a product with ai inside, or one that needs users? message me, tell me what you're working on, and let's see if it makes sense to work together.",
	},
	// not indexed: the og only has to say the page is gone
	error: {
		heading: "page not found",
		title: "Esta página no está disponible",
		description:
			"the page you're looking for isn't available: it may have been moved or may never have existed. go back to the home page and continue from there.",
		ogImage: { alt: "page not available" },
	},
});
