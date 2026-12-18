interface NavLink {
	label: string;
	note: string;
	href: string;
	download?: string;
	/** mobile 2-col grid only: fixed cell instead of source order (desktop keeps source order) */
	mobileCell?: { row: number; column: number };
}

export const homeLinks: NavLink[] = [
	{ label: "past works", note: "what have i been working on?", href: "/works" },
	{
		label: "what i'm doing",
		note: "what i'm building and learning",
		href: "/now",
		mobileCell: { row: 2, column: 1 },
	},
	{
		label: "own projects",
		note: "things i have built",
		href: "https://c12z.io/proyectos",
	},
	{
		label: "my context",
		note: "who am i",
		href: "/context",
		mobileCell: { row: 3, column: 1 },
	},
	{ label: "do we work?", note: "send me an email", href: "/contact" },
];
