<!--
	BlogContainer.svelte
	Renders a compact blog-post preview card for archive and listing pages. The card
	links to the post route and shows its date and title.
-->

<script lang="ts">
	export let id: string;
	export let date: string;
	export let title: string;
</script>

<!--
	The entire preview is clickable so users can open the post from any part of the
	card. The border darkens on hover to signal that the card behaves as a link.
-->
<a href={`/blog/${id}`} target="_blank" rel="noopener noreferrer">
	<div
		class="font-ibm container border-gray-400 hover:border-gray-700 border rounded-lg my-4 px-4 py-5"
	>
		<!-- Primary post metadata remains visible at all viewport sizes. -->
		<div class="flex flex-col">
			<p class="font-thin text-sm mb-3">{date}</p>
			<p class="font-regular text-lg">{title}</p>
		</div>
	</div>
</a>
