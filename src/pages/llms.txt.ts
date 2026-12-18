import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

import { cvLinks } from "@global/cv-links.ts";
import { PAGES, WORK_MAIL } from "@global/pages-info.ts";
import { ACTUAL_STACK_AND_TOOLS, STACK_N_TOOLS } from "@global/stack.ts";
import {
	byRecency,
	dateRange,
	FREELANCE_ID,
	isChildOf,
	isGenericWork,
} from "@utils/works.ts";

export const GET: APIRoute = async ({ site }) => {
	const url = (path: string) => new URL(path, site).href;

	const works = await getCollection("works");
	const toLine = (work: (typeof works)[number], path: string) => {
		const { company, role, where, description } = work.data;
		return `- [${company}](${url(path)}): ${role}, ${dateRange(work)}, ${where}. ${description}`;
	};

	const companies = works
		.filter(isGenericWork)
		.sort(byRecency)
		.map((work) => toLine(work, `/works/${work.id}`));
	const freelance = works
		.filter(isChildOf(FREELANCE_ID))
		.sort(byRecency)
		.map((work) => toLine(work, `/works/${work.id}`));

	const stack = ACTUAL_STACK_AND_TOOLS.map(
		(key) => STACK_N_TOOLS[key].name,
	).join(", ");
	const cvs = cvLinks.map(
		({ id, md }) => `- [${id} cv](${url(md)}): markdown version`,
	);

	const llms = `# works.c12z.io

> Portfolio of Chema Ferrández, AI Product Engineer with a growth background, based in Alicante, Spain (willing to travel). He builds full-stack products with LLMs and agents inside them, and uses user research, product analytics and experimentation to make sure they work for real users.

- Availability: open to work, remote or on site
- Languages: Spanish (native), English and Valencian (preparing certificates)
- Contact: ${WORK_MAIL}

## Pages

- [Home](${url("/")}): ${PAGES.home.description}
- [Works](${url("/works")}): ${PAGES.works.description}
- [Freelance](${url("/works/freelance")}): ${PAGES.freelance.description}
- [Now](${url("/now")}): ${PAGES.now.description}
- [Context](${url("/context")}): ${PAGES.context.description}
- [Contact](${url("/contact")}): ${PAGES.contact.description}

## Works

${companies.join("\n")}

## Freelance

${freelance.join("\n")}

## CV

${cvs.join("\n")}

## Focus

- AI products: LLM features, AI agents, agent skills, MCPs, RAG
- Product and growth: user interviews, onboarding, growth loops, product analytics, quasi-experiments
- Stack and tools: ${stack}

## Elsewhere

- [c12z.io](https://c12z.io): blog and own projects
- [skills.c12z.io](https://skills.c12z.io): open-source skills for AI agents
- [qiip.me](https://qiip.me): link toolkit for campaigns
`;

	return new Response(llms, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
