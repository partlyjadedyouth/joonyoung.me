<!--
	+page.svelte
	Renders the CV-style about page with contact details, education, experience,
	publications, teaching, service, and awards. Publication data is grouped by year
	in the script block so the markup can focus on section structure and styling.
	Every dated entry uses a two-column layout: a right-aligned duration on the left
	and the entry content on the right (see the .cv-* styles at the bottom).
-->

<script lang="ts">
	import emailIcon from '#lib/images/email.svg';
	import browser from '#lib/images/browser.png';
	import linkedin from '#lib/images/linkedin.png';
	import awardIcon from '#lib/images/award.png';
	import LinkContainer from '#lib/components/LinkContainer.svelte';
	import ObfuscatedEmail from '#lib/components/ObfuscatedEmail.svelte';
	import { PRIMARY_EMAIL_DOMAIN_CODES, PRIMARY_EMAIL_USER_CODES } from '#lib/data/contact.ts';
	import { publications } from '#lib/data/publications.ts';
	import { linkTargetAttributes } from '#lib/utils/links.ts';

	// Split author strings so the site owner's name can be highlighted wherever it appears.
	const highlightedName = 'Joonyoung Park';
	const splitAuthors = (authors: string) => authors.split(highlightedName);
	const authorSegments = (authors: string) => {
		const parts = splitAuthors(authors);
		return parts.map((part: string, index: number) => ({
			part,
			highlight: index < parts.length - 1
		}));
	};

	// Group publications by year once, then render years newest-first in the page body.
	const groupedPublications = publications.reduce<Record<string, typeof publications>>(
		(acc, publication) => {
			const year = publication.year?.toString() ?? 'Other';
			if (!acc[year]) acc[year] = [];
			acc[year].push(publication);
			return acc;
		},
		{}
	);
	const sortedPublicationYears = Object.keys(groupedPublications).sort((a, b) => {
		if (a === 'Other') return 1;
		if (b === 'Other') return -1;
		return Number(b) - Number(a);
	});
</script>

<svelte:head>
	<title>about | joonyoung park</title>
	<meta
		name="description"
		content="About Joonyoung Park — Ph.D. student at DxD Lab, KAIST. Background, CV, and research in human-AI interaction and HCI."
	/>
</svelte:head>

<!-- The .cv wrapper owns the date-column width; on wide screens it pulls the dates into the left margin. -->
<div class="cv">
	<!-- Contact header gives visitors quick access to the CV, website, email, and LinkedIn profile. -->
	<section class="pt-20 cv-indent">
		<!-- Name -->
		<div class="flex">
			<h1 class="font-mono text-2xl font-semibold mr-2">Joonyoung Park</h1>
			<LinkContainer type="pdf" url="/pdfs/cv.pdf" />
		</div>

		<!-- items-start keeps each link as wide as its text, so the empty space beside it is not clickable. -->
		<div class="flex flex-col items-start">
			<!-- Website -->
			<a href="https://joonyoung.me" class="inline-flex items-end gap-x-1.5">
				<img
					alt="Browser icons created by kmg design - Flaticon"
					src={browser}
					class="w-5 h-5 align-middle"
				/>
				<span class="font-ibm hover:font-medium hover:underline">joonyoung.me</span>
			</a>
			<!-- Email -->
			<ObfuscatedEmail
				userCodes={PRIMARY_EMAIL_USER_CODES}
				domainCodes={PRIMARY_EMAIL_DOMAIN_CODES}
				className="inline-flex items-end gap-x-1.5"
				let:email
				let:isReady
			>
				<img alt="email" src={emailIcon} class="w-5 h-5 align-middle" />
				<span class="font-ibm hover:font-medium hover:underline">{isReady ? email : 'Email'}</span>
			</ObfuscatedEmail>
			<!-- LinkedIn -->
			<a
				href="https://www.linkedin.com/in/joonyoung-park-487136185"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-start gap-x-1.5 mt-0.5"
			>
				<img alt="LinkedIn" src={linkedin} class="w-5 h-5 align-middle" />
				<span class="font-ibm hover:font-medium hover:underline">Joonyoung Park</span>
			</a>
		</div>
	</section>

	<!-- Education section lists degree history in reverse chronological order. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">EDUCATION</h1>
		<!-- KAIST -->
		<div class="cv-entry mt-2">
			<div class="cv-date">Feb 2025 - <br />Present</div>
			<div>
				<div>
					<b class="font-medium">
						<a
							href="https://kaist.ac.kr"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:underline"
						>
							KAIST
						</a>
					</b>, Daejeon, Republic of Korea
				</div>
				<div class="font-light">Ph.D., Industrial Design</div>
				<div class="font-light text-sm italic">
					Advisor: <a
						href="https://galaxytourist.notion.site/Hwajung-Hong-cc10b0291bbe4ca38dbf4882cd687423"
						target="_blank"
						rel="noopener noreferrer"
						class="hover:underline"
					>
						Hwajung Hong
					</a>
				</div>
			</div>
		</div>
		<!-- SNU -->
		<div class="cv-entry mt-3">
			<div class="cv-date">Mar 2017 - <br />Feb 2025 *</div>
			<div>
				<div>
					<b class="font-medium">
						<a
							href="https://snu.ac.kr"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:underline"
						>
							Seoul National University
						</a>
					</b>, Seoul, Republic of Korea
				</div>
				<div class="font-light">
					B.S., Electrical and Computer Engineering<br />
					B.A., Information Science and Culture Studies
				</div>
				<div class="font-extralight text-sm">* includes a 2-year mandatory military service</div>
			</div>
		</div>
	</section>

	<!-- Research and work experience section summarizes lab and industry roles. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">RESEARCH & WORK EXPERIENCE</h1>

		<div class="cv-entry mt-2">
			<div class="cv-date">Jan 2024 - <br />Dec 2024</div>
			<div>
				<div>
					<a href="http://hcid.snu.ac.kr/" target="_blank" rel="noopener noreferrer">
						<b class="font-medium hover:underline"> HCI+d Lab, </b>
					</a> Seoul National University
				</div>
				<div class="font-light">Undergraduate Research Intern</div>
				<div class="font-light text-sm italic">
					Advisor: <a
						href="https://www.hajinlim.com/"
						target="_blank"
						rel="noopener noreferrer"
						class="hover:underline"
					>
						Hajin Lim
					</a>
				</div>
			</div>
		</div>

		<div class="cv-entry mt-3">
			<div class="cv-date">Jul 2019 - <br />Aug 2019</div>
			<div>
				<div>
					<b class="font-medium hover:underline">
						<a href="https://www.samsungsem.com/" target="_blank" rel="noopener noreferrer">
							Samsung Electro-Mechanics
						</a>
					</b>, Suwon, Republic of Korea
				</div>
				<div class="font-light">Undergraduate Intern</div>
			</div>
		</div>
	</section>

	<!-- Publications show the year in the date column on the first entry of each year only. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">PUBLICATIONS</h1>

		<!--
			Spacing follows the rest of the page: 8px below the section heading, 12px between
			entries, and a wider 20px where a new year starts so the year breaks stand out.
		-->
		{#each sortedPublicationYears as year, yearIndex}
			{#each groupedPublications[year] as publication, index}
				<div class="cv-entry {index > 0 ? 'mt-3' : yearIndex === 0 ? 'mt-2' : 'mt-5'}">
					<div class="cv-date cv-year {index === 0 ? 'pb-0.5 md:pb-0' : ''}">
						{index === 0 ? year : ''}
					</div>
					<div>
						<!-- Titles become links only when the publication data includes an href. -->
						{#if publication.href}
							<div class="hover:underline">
								<a href={publication.href} {...linkTargetAttributes(publication.href)}>
									{publication.title}
								</a>
							</div>
						{:else}
							<div>{publication.title}</div>
						{/if}
						<div class="font-light text-sm italic">
							<!-- Author segments preserve the original text while underlining Joonyoung Park. -->
							{#each authorSegments(publication.authors) as segment}
								{segment.part}
								{#if segment.highlight}
									<u><b>{highlightedName}</b></u>
								{/if}
							{/each}
						</div>
						<div class="font-light text-sm">{publication.venue}</div>
						{#if publication.award}
							<!-- Award callout appears inline with an icon for recognized papers. -->
							<div class="font-normal text-sm flex items-center gap-1">
								<img src={awardIcon} alt="Award" class="h-4" />
								<span>{publication.award}</span>
							</div>
						{/if}
					</div>
				</div>
			{/each}
		{/each}
	</section>

	<!-- Teaching section separates mentoring and course-assistant responsibilities. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">TEACHING EXPERIENCE</h1>

		<!-- Mentor: dated per mentee under the role heading, like the course rows below. -->
		<div class="cv-indent mt-2">
			<b class="font-medium">Graduate Mentor for Undergraduate Research Participation Program, </b> KAIST
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">Spring 2027</div>
			<div class="font-light text-sm">Yoon Kim (ID KAIST)</div>
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">2026</div>
			<div class="font-light text-sm">Hyunji Huh (ID KAIST)</div>
		</div>

		<!-- Teaching assistant: one dated line per course under a shared role heading. -->
		<div class="cv-indent mt-3">
			<b class="font-medium">Graduate Teaching Assistant, </b> KAIST
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">Fall 2026</div>
			<div class="font-light text-sm">Special Issues in Entrepreneurship & Innovation (KEI580)</div>
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">Spring 2025 - <br />Spring 2026</div>
			<div class="font-light text-sm">Design Thinking for Startup (KEI560)</div>
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">Fall 2025</div>
			<div class="font-light text-sm">Photo Techniques (ID218)</div>
		</div>
	</section>

	<!-- Academic service section records reviewing work without adding extra visual weight. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">ACADEMIC SERVICES</h1>

		<!-- Reviewer -->
		<h2 class="font-medium mt-2 cv-indent">Reviewer</h2>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">2025 - 2027</div>
			<div class="font-light text-sm">
				ACM Conference on Human Factors in Computing Systems (CHI)
			</div>
		</div>
		<div class="cv-entry mt-2 md:mt-1">
			<div class="cv-date">2025 - 2026</div>
			<div class="font-light text-sm">ACM Designing Interactive Systems (DIS)</div>
		</div>
	</section>

	<!-- Awards and honors section lists recognitions with short explanatory subtitles. -->
	<section class="mt-10 font-ibm">
		<h1 class="text-xl md:text-2xl font-medium cv-indent">AWARDS & HONORS</h1>

		<div class="cv-entry mt-2">
			<div class="cv-date">2027</div>
			<div>
				<div><b class="font-medium">Special Recognitions for Outstanding Reviews</b>, ACM CHI</div>
				<div class="font-light text-sm italic">
					Awarded by the Program Committee for outstanding review quality and constructive feedback
				</div>
			</div>
		</div>

		<div class="cv-entry mt-2">
			<div class="cv-date">2026</div>
			<div>
				<div><b class="font-medium">Honorable Mention Award</b>, ACM CHI</div>
				<div class="font-light text-sm italic">
					Selected among the top 5% of the full paper submissions
				</div>
			</div>
		</div>

		<div class="cv-entry mt-3">
			<div class="cv-date">2024</div>
			<div>
				<div>
					<b class="font-medium">Student-Directed Education Grant</b>, Seoul National University
				</div>
				<div class="font-light text-sm italic">
					Awarded a research grant for an outstanding research proposal
				</div>
			</div>
		</div>

		<div class="cv-entry mt-3">
			<div class="cv-date">2017</div>
			<div>
				<div><b class="font-medium">Merit-Based Scholarship</b>, Seoul National University</div>
				<div class="font-light text-sm italic">Undergraduate merit-based scholarship (10%)</div>
			</div>
		</div>
	</section>

	<section class="pb-20"></section>
</div>

<style>
	/*
	 * Mobile first: a side date column would leave too little width for the entries, so
	 * below md each entry stacks vertically with its date on a small line underneath
	 * (flex `order` moves it below without changing the markup), ranges stay on one line,
	 * and nothing is indented.
	 */
	.cv-entry {
		display: flex;
		flex-direction: column;
	}

	.cv-date {
		order: 1;
		margin-top: 0.125rem;
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: 200;
	}

	/* Publication years label a group of papers rather than one entry, so they stay on top. */
	.cv-year {
		order: 0;
		margin-top: 0;
	}

	.cv-date br {
		display: none;
	}

	/*
	 * From md up there is enough side margin (max-w-xl + 2 × 6rem fits in 768px), so dates
	 * move into a right-aligned column that hangs in the left margin: the wrapper shifts left
	 * by the column width while headings and entry content stay aligned with the rest of
	 * the site.
	 */
	@media (min-width: 768px) {
		.cv {
			--date-col: 6rem;
			margin-left: calc(-1 * var(--date-col));
		}

		/* Content that has no date of its own (headings, the contact block) lines up with entry content. */
		.cv-indent {
			margin-left: var(--date-col);
		}

		/* Baseline alignment keeps the small date text level with the first line of the entry. */
		.cv-entry {
			display: grid;
			grid-template-columns: var(--date-col) minmax(0, 1fr);
			align-items: baseline;
		}

		.cv-date {
			order: 0;
			margin-top: 0;
			padding-right: 1rem;
			text-align: right;
			white-space: nowrap;
		}

		/* Ranges wrap onto two lines in the narrow column. */
		.cv-date br {
			display: inline;
		}
	}
</style>
