import { visit } from 'unist-util-visit';
import { linkTargetAttributes } from './links.ts';

/** @typedef {{ type: string, children?: unknown[] }} Root */
/** @typedef {{ type: string, url: string, data?: { hProperties?: Record<string, unknown> } }} Link */

/**
 * Gives markdown links the same new-tab rule as the rest of the site: links to other
 * sites and to files open in a new tab, while links to the site's own pages do not.
 * The attributes go into hProperties, which the markdown-to-HTML step copies onto <a>.
 */
export function remarkLinkTargets() {
	/** @param {Root} tree */
	return (tree) => {
		visit(
			tree,
			'link',
			/** @param {Link} node */ (node) => {
				const attributes = linkTargetAttributes(node.url);
				if (!attributes.target) {
					return;
				}

				node.data = node.data || {};
				node.data.hProperties = { ...node.data.hProperties, ...attributes };
			}
		);
	};
}
