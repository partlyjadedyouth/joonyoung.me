/**
 * hooks.server.ts
 * Fills the <html lang> placeholder in app.html per request. Blog posts declare
 * their body language in frontmatter (Korean by default), while every other page
 * on the site is written in English.
 */

import type { Handle } from '@sveltejs/kit/hooks';
import { getAllPosts } from './routes/(app)/blog/_data';

const DEFAULT_LANG = 'en';

// Resolved once at startup; the post list is fixed at build time.
const postLangs = new Map(getAllPosts().map((post) => [`/blog/${post.id}`, post.lang || 'ko']));

export const handle: Handle = ({ event, resolve }) => {
	// Trailing slashes are stripped so "/blog/x/" maps to the same post as "/blog/x".
	const path = event.url.pathname.replace(/\/+$/, '');
	const lang = postLangs.get(path) ?? DEFAULT_LANG;

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
