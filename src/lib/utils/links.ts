/**
 * links.ts
 * Decides which links open in a new tab: links to other sites, and links to files
 * such as PDFs even when the site serves them. Links to this site's own pages stay
 * in the current tab.
 */

const SITE_ORIGIN = 'https://joonyoung.me';
const SITE_HOSTS = new Set(['joonyoung.me', 'www.joonyoung.me']);

// A last path segment with an extension, e.g. "cv.pdf", names a file rather than a page.
const FILE_EXTENSION = /\.([a-z\d]+)$/i;
const PAGE_EXTENSIONS = new Set(['html', 'htm']);

export function isExternalLink(href: string): boolean {
	// Paths, queries, and fragments without a scheme always resolve on this site.
	if (!/^([a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return false;

	try {
		const url = new URL(href, SITE_ORIGIN);
		// mailto:, tel:, and similar schemes hand off to another app, not a new tab.
		if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
		return !SITE_HOSTS.has(url.hostname);
	} catch {
		return true;
	}
}

export function isAttachmentLink(href: string): boolean {
	try {
		const { pathname } = new URL(href, SITE_ORIGIN);
		const extension = pathname.match(FILE_EXTENSION)?.[1].toLowerCase();
		return extension !== undefined && !PAGE_EXTENSIONS.has(extension);
	} catch {
		return false;
	}
}

/** Anchor attributes to spread onto an <a>: new-tab attributes for external links and files. */
export function linkTargetAttributes(href: string): { target?: string; rel?: string } {
	return isExternalLink(href) || isAttachmentLink(href)
		? { target: '_blank', rel: 'noopener noreferrer' }
		: {};
}
