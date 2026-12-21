<!--
	+page.svelte
	Renders an individual project detail page. It receives frontmatter metadata from
	the server load function, receives the matching markdown body from the universal load function, and then
	applies consistent spacing, link styling, and image presentation to the rendered
	markdown content.
-->

<script lang="ts">
	import LinkContainer from '#lib/components/LinkContainer.svelte';
	import awardIcon from '#lib/images/award.png';
	import type { PageData } from './$types';

	// Route data includes the URL slug and project frontmatter found on the server.
	let { data }: { data: PageData } = $props();
	let project = $derived(data.project);
	let slug = $derived(data.slug);

	// Split colon-delimited titles into primary title and subtitle for clearer typography.
	const splitProjectTitle = (title: string) => {
		const separatorIndex = title.indexOf(':');
		if (separatorIndex === -1) {
			return { title, subtitle: '' };
		}

		return {
			title: title.slice(0, separatorIndex).trim(),
			subtitle: title.slice(separatorIndex + 1).trim()
		};
	};
	let titleParts = $derived(splitProjectTitle(project.title));

	// The markdown body is resolved in the universal load function so it is server-rendered.
	let Content = $derived(data.Content);
	// Body spacing, image, and link styles for the markdown live in app.css under #post-container.
</script>

<svelte:head>
	<title>{project.title}</title>
	<meta
		name="description"
		content={project.description || `${project.title} — a project by Joonyoung Park.`}
	/>
</svelte:head>

<!-- Project header presents date, award, title, subtitle, and resource links above the markdown body. -->
<section class="flex flex-col items-start py-20">
	<div class="flex flex-col">
		{#if project.award}
			<!-- Optional award callout is omitted entirely for projects without recognition metadata. -->
			<div class="font-barlow font-medium text-lg italic flex items-center gap-2">
				<img src={awardIcon} alt="Award" class="h-6" />
				<span>{project.award}</span>
			</div>
		{/if}
	</div>

	<div>
		<!-- Colon-delimited project titles are rendered as a title/subtitle pair when possible. -->
		{#if titleParts.subtitle}
			<p class="mt-3 font-biryani text-xl font-semibold leading-snug text-left sm:text-3xl">
				{titleParts.title}
			</p>
			<div class="font-biryani font-regular text-lg leading-snug text-left sm:text-2xl">
				{titleParts.subtitle}
				<!-- Project year is shown before the title to match academic portfolio conventions. -->
				<p class="inline-block text-lg font-light leading-snug sm:text-2xl">
					({project.year})
				</p>
			</div>
		{:else}
			<div class="mt-3 font-biryani text-xl font-semibold leading-snug text-left sm:text-3xl">
				{titleParts.title}
				<!-- Project year is shown before the title to match academic portfolio conventions. -->
				<p class="inline-block text-lg font-light leading-snug sm:text-2xl">
					({project.year})
				</p>
			</div>
		{/if}
	</div>

	<!-- Resource links use LinkContainer so icon and label behavior stays consistent across project pages. -->
	<div class="mt-3 flex items-center justify-start gap-x-2">
		{#each project.links as link}
			<LinkContainer type={link.type} url={link.url} />
		{/each}
	</div>

	<div class="mt-5 font-ibm">
		<!-- Markdown body renders through the component resolved by the route load function. -->
		<div class="font-light hyphenate flex flex-col space-y-5" id="post-container">
			<Content />
		</div>
		<!-- Role summary explains the author's contribution after the project narrative. -->
		<div class="sm:mx-10">
			<hr class="border-[0.5px] border-gray-500 w-full mt-12" />
			<p class="mt-2 font-medium">What I've done...</p>
			<p class="mt-1 text-sm font-light">{project.role}</p>
		</div>
	</div>
</section>
