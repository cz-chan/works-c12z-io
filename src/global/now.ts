// what i'm doing right now: edit this file to update the /now page
export const NOW_UPDATED = new Date("2026-12-01");

export interface Course {
	name: string;
	/** url of the course itself */
	course?: string;
	/** url of the github repo built during the course */
	repo?: string;
	/** url to the degree */
	degree?: string;
}

export interface NowItem {
	name: string;
	note: string;
	status: string;
	href?: string;
	/** shown as a collapsible nested list under the row */
	courses?: Course[];
}

export interface NowSection {
	title: string;
	items: NowItem[];
}

export const NOW_SECTIONS: NowSection[] = [
	{
		title: "building",
		items: [
			{
				name: "skills.c12z.io",
				note: "open-source skills for ai coding agents",
				status: "published",
				href: "https://skills.c12z.io",
			},
			{
				name: "qiip.me",
				note: "adding dynamic qrs and a branded url shortener",
				status: "published",
				href: "https://qiip.me",
			},
			{
				name: "squint.me",
				note: "is a page readable by search engines and ai?",
				status: "wip",
			},
		],
	},
	{
		title: "learning",
		items: [
			{
				name: "ai product engineer",
				note: "retrieval-augmented generation and agent design",
				status: "since 2026",
				courses: [
					{
						name: "rag & ai agents",
						course: "https://www.commitacademy.io/curso-ai-engineering",
						repo: "https://github.com/cz-chan/ai/tree/main/courses/commit-academy/ai-engineering",
					},
				],
			},
			{
				name: "web application development",
				note: "associate degree (daw)",
				status: "since sep 2025",
			},
			{
				name: "software developer",
				note: "typescript, node, react, design patterns, docker, ai...",
				status: "self-study",
				courses: [
					{
						name: "design (ai) patterns and clean arch",
						repo: "https://github.com/cz-chan/patterns",
					},
					{
						name: "postgreSQL",
						course: "https://cursos.devtalles.com/courses/sql-con-postgres",
					},
					{
						name: "node",
						course:
							"https://cursos.devtalles.com/courses/nodejs-de-cero-a-experto",
						repo: "https://github.com/cz-chan/node-learnings",
					},
					{
						name: "websockets",
						course: "https://cursos.devtalles.com/courses/react-sockets",
						repo: "https://github.com/cz-chan/websockets",
					},
					{
						name: "react & react native + expo",
						course: "https://cursos.devtalles.com/courses/react-native-expo",
					},
				],
			},
			{
				name: "growth & marketing",
				note: "acquisition, activation, retention & experimentation",
				status: "self-study & working",
				courses: [
					{
						name: "growth rockstar",
						course: "https://www.growthrockstar.com/curso-growth-rockstar",
						degree: "https://www.growthrockstar.com/alumni/chema-ferrndez",
					},
					{
						name: "product hackers. cro & experimentation",
						course: "https://go.producthackers.com/master-growth",
						degree:
							"/images/cro-and-experimentation-product-hackers-degree.webp",
					},
					{
						name: "cxl: growth marketing degree",
						course:
							"https://cxl.com/institute/programs/growth-marketing-training/",
						degree: "https://cxl.com/institute/credential/9092826/",
					},
					{
						name: "cxl: growth strategy",
						course:
							"https://cxl.com/institute/online-course/growth-strategy-online-course/",
						degree: "https://cxl.com/institute/credential/9080264/",
					},
				],
			},
			{
				name: "SEO and AEO/GEO",
				note: "how pages rank on google and in llms",
				status: "self-study",
				courses: [
					{
						name: "build agents for SEO & AEO",
						course: "https://ranki.academy/curso-ia-seo/",
					},
					{
						name: "programmatic SEO",
						course: "https://ranki.academy/curso-programmatic-seo/",
					},
				],
			},
			{
				name: "behavioral science",
				note: "how people decide and form habits through reading books",
				status: "self-study",
			},
		],
	},
];
