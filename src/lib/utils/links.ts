/**
 * links.ts
 * Decides whether a link leaves the site. Links to other sites open in a new tab,
 * while links to this site's own pages and files stay in the current tab.
 */

const SITE_HOSTS = new Set(['joonyoung.me', 'www.joonyoung.me']);

export function isExternalLink(href: string): boolean {
	// Paths, queries, and fragments without a scheme always resolve on this site.
	if (!/^([a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return false;

	try {
		const url = new URL(href, 'https://joonyoung.me');
		// mailto:, tel:, and similar schemes hand off to another app, not a new tab.
		if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
		return !SITE_HOSTS.has(url.hostname);
	} catch {
		return true;
	}
}

/** Anchor attributes to spread onto an <a>: new-tab attributes for external links only. */
export function linkTargetAttributes(href: string): { target?: string; rel?: string } {
	return isExternalLink(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
