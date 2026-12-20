// Site details. Edit them here.
// BASE is the sub-path the site is served from (see `base` in astro.config.mjs).
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const site = {
	name: 'Dave Alkema',
	host: 'dave', // shell prompt: guest@dave
	owner: 'dave', // contact page: finger dave
	accent: '#6cb6eb', // blue; green and the rest are in styles/global.css
	email: 'dave@websitefactory.co.nl',
	github: { label: '@deefra', url: 'https://github.com/deefra' },
	linkedin: { label: '/in/dave-alkema-7a82a4193', url: 'https://www.linkedin.com/in/dave-alkema-7a82a4193/' },
	contactIntro: "I'm open to work, collaborations, or just saying hi.",
	// POST URL of a form service (e.g. Formspree). Empty = the form opens the visitor's mail app.
	formEndpoint: 'https://formspree.io/f/mrpkyewy',
};

export const nav = [
	{ key: 'P', label: 'projects', href: `${BASE}/projects` },
	{ key: 'G', label: 'playground', href: `${BASE}/playground` },
	{ key: 'C', label: 'contact', href: `${BASE}/contact` },
] as const;
