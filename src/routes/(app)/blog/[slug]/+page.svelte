<!--
	+page.svelte
	Renders an individual blog post route. It receives post metadata from the server,
	receives the matching markdown body from the universal load function, and enhances rendered markdown with
	consistent spacing, link styling, image borders, and click-to-fullscreen images.
-->

<script lang="ts">
	import type { PageData } from './$types';

	// Route data includes the slug and frontmatter for the resolved blog post.
	let { data }: { data: PageData } = $props();
	let post = $derived(data.post);

	// Absolute URLs use the production origin, matching the canonical link in the root layout.
	const SITE_URL = 'https://joonyoung.me';
	const AUTHOR = { '@type': 'Person', name: 'Joonyoung Park', url: `${SITE_URL}/about` };

	let url = $derived(`${SITE_URL}/blog/${data.slug}`);
	let description = $derived(post.description || `${post.title}. A post by Joonyoung Park.`);
	let modified = $derived(post.updated || post.date);

	// BlogPosting structured data lets search engines show the date and author with the result.
	// Escaping "<" keeps post text from closing the inline script element early.
	let jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: post.title,
			description,
			datePublished: post.date,
			dateModified: modified,
			inLanguage: post.lang || 'ko',
			author: AUTHOR,
			mainEntityOfPage: url,
			url
		}).replace(/</g, '\\u003c')
	);

	// The markdown body is resolved in the universal load function so it is server-rendered.
	let Content = $derived(data.Content);
	let postContainerEl = $state<HTMLDivElement | null>(null);

	// Markdown child nodes are padded unless the node wraps an image, which gets centered instead.
	function addPaddingToElements() {
		const container = postContainerEl;
		if (container) {
			const children = container.children;
			for (const child of children) {
				if (!child.children[0] || child.children[0].tagName !== 'IMG') {
					child.classList.add('sm:px-10');
				} else if (child.children[0] && child.children[0].tagName === 'IMG') {
					child.classList.add('py-5', 'flex', 'flex-col', 'items-center');
				}
			}
		}
	}

	// Add shared image styling and fullscreen behavior after markdown content is mounted.
	function formatImages() {
		const postContainer = postContainerEl;
		if (postContainer) {
			const images = postContainer.getElementsByTagName('img');
			for (let img of images) {
				img.classList.add('rounded', 'border', 'border-gray-400', 'w-full', 'cursor-pointer');
				img.addEventListener('click', handleImageClick);
			}
		}
	}

	// Markdown links get a hover underline to match the rest of the site.
	function addHoverEffectToLinks() {
		const postContainer = postContainerEl;
		if (postContainer) {
			const links = postContainer.getElementsByTagName('a');
			for (let link of links) {
				link.classList.add('hover:underline');
			}
		}
	}

	// Captions are emitted as emphasized text, so this aligns them with the image above.
	function alignImageCaptionsCenter() {
		const postContainer = postContainerEl;
		if (postContainer) {
			const captions = postContainer.getElementsByTagName('em');
			for (let caption of captions) {
				caption.classList.add('align-center');
			}
		}
	}

	// Clicking a post image opens an overlay preview that can be dismissed by clicking anywhere.
	function handleImageClick(event: MouseEvent) {
		const img = event.target as HTMLImageElement;

		const fullscreenContainer = document.createElement('div');
		fullscreenContainer.id = 'fullscreen-container';
		fullscreenContainer.classList.add(
			'fixed',
			'inset-0',
			'bg-black',
			'bg-opacity-75',
			'flex',
			'items-center',
			'justify-center',
			'z-50',
			'p-10'
		);

		const fullscreenImage = document.createElement('img');
		fullscreenImage.src = img.src;
		fullscreenImage.classList.add('max-w-full', 'max-h-full');

		fullscreenContainer.appendChild(fullscreenImage);
		document.body.appendChild(fullscreenContainer);

		fullscreenContainer.addEventListener('click', () => {
			document.body.removeChild(fullscreenContainer);
		});
	}

	// Cleanup prevents repeated MutationObserver runs from stacking duplicate image listeners.
	function cleanup() {
		const postContainer = postContainerEl;
		if (postContainer) {
			const images = postContainer.getElementsByTagName('img');
			for (let img of images) {
				img.removeEventListener('click', handleImageClick);
			}
		}
	}

	// Run all post-body enhancements together whenever markdown output changes.
	function setupPage() {
		cleanup();
		addPaddingToElements();
		formatImages();
		addHoverEffectToLinks();
		alignImageCaptionsCenter();
	}

	// Watch the markdown container because the dynamic component renders asynchronously.
	$effect(() => {
		if (!postContainerEl) {
			return;
		}

		const observer = new MutationObserver(() => {
			setupPage();
		});

		observer.observe(postContainerEl, { childList: true, subtree: true });
		setupPage();

		return () => {
			observer.disconnect();
			cleanup();
		};
	});
</script>

<svelte:head>
	<title>{post.title}</title>
	<meta name="description" content={description} />

	<!-- Open Graph tags drive link previews in messengers and social feeds. -->
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="joonyoung park" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={(post.lang || 'ko') === 'ko' ? 'ko_KR' : 'en_US'} />
	<meta property="article:published_time" content={post.date} />
	<meta property="article:modified_time" content={modified} />
	<meta name="twitter:card" content="summary" />

	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- Blog post header centers the title and date before the rendered markdown body. -->
<article class="flex flex-col items-center py-20">
	<h1 class="font-biryani font-semibold text-3xl text-center">{post.title}</h1>
	<time datetime={post.date} class="font-ibm mt-1 text-lg">{post.date}</time>

	<div class="mt-5 font-ibm">
		<!-- Markdown body renders through the component resolved by the route load function. -->
		<div
			class="font-light hyphenate break-keep flex flex-col space-y-5"
			id="post-container"
			bind:this={postContainerEl}
		>
			<Content />
		</div>
	</div>
</article>

<style>
	/*
		Tailwind preflight resets headings, lists, and blockquotes, so long-form markdown needs
		explicit typography. ID-scoped selectors outrank the utility classes added at runtime.
	*/
	#post-container :global(h2) {
		font-size: 1.5rem;
		font-weight: 600;
		margin-top: 3rem;
	}

	#post-container :global(h3) {
		font-size: 1.25rem;
		font-weight: 500;
		margin-top: 2rem;
	}

	#post-container :global(h4) {
		font-size: 1.125rem;
		font-weight: 500;
		margin-top: 1.5rem;
	}

	#post-container :global(strong) {
		font-weight: 600;
	}

	#post-container :global(ul) {
		list-style: disc;
		padding-left: 1.5rem;
	}

	#post-container :global(ol) {
		list-style: decimal;
		padding-left: 1.5rem;
	}

	#post-container :global(blockquote) {
		border-left: 4px solid #9ca3af;
		background-color: #f9fafb;
		border-radius: 0.25rem;
		padding: 0.75rem 1rem;
	}

	#post-container :global(blockquote > * + *) {
		margin-top: 0.5rem;
	}

	/* Match the sm:px-10 indent that other top-level markdown blocks receive. */
	@media (min-width: 640px) {
		#post-container > :global(blockquote) {
			margin-inline: 2.5rem;
		}

		#post-container > :global(ul),
		#post-container > :global(ol) {
			padding-left: 4rem;
		}
	}
</style>
