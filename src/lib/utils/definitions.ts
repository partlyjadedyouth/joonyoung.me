export interface LinkDetails {
	type: string;
	url: string;
}

export interface Project {
	id: string;
	year: string;
	title: string;
	// Optional compact title for cards; the full title is still used on the project page.
	shortTitle?: string;
	description: string;
	thumbnail: string;
	tags: string[];
	role: string;
	award?: string;
	links: LinkDetails[];
}

export interface BlogPost {
	id: string;
	date: string;
	title: string;
	// Search-snippet and link-preview summary; not shown on archive cards.
	description?: string;
	// Last substantive revision (YYYY-MM-DD); falls back to date for dateModified.
	updated?: string;
	// BCP 47 language of the post body; defaults to 'ko' when omitted.
	lang?: string;
}
