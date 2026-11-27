/**
 * +page.ts
 * Loads the markdown body component for a blog post route. Running this in a
 * universal load function makes the body part of the server-rendered HTML, so
 * crawlers receive the full post text instead of an empty content container.
 */

import type { Component } from 'svelte';
import type { PageLoad } from './$types';

const blogModules = import.meta.glob('/src/routes/**/index.md');

export const load: PageLoad = async ({ data }) => {
	const modulePath = `/src/routes/(app)/blog/(content)/${data.slug}/index.md`;
	const module = (await blogModules[modulePath]()) as { default: Component };

	return {
		...data,
		Content: module.default
	};
};
