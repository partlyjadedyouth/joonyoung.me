<script context="module">
	import thumbnail from './ivc.png?url';

	export const metadata = {
		id: 'adhd-vibe-coding',
		year: '2026-2027',
		title:
			"Whose Abilities, Whose Accountability?: Understanding ADHD Software Developers' Strengths, Burdens, and Steadiness in Vibe Coding",
		shortTitle: "Understanding ADHD Software Developers' Strengths, Burdens, and Steadiness in Vibe Coding",
		description:
			'A diary and interview study on how vibe coding turns ADHD software developers\' traits into strengths, and the new burdens it brings',
		thumbnail,
		tags: ['CHI27', 'accessibility', 'vibe coding'],
		role: 'Project leader (Project planning, data collection and analysis, paper writing)',
		links: [{ type: 'arxiv', url: 'https://arxiv.org/abs/2612.34561' }]
	};
</script>

![ivc](./ivc.png)

**Vibe coding** hands the implementation over to AI agents. The developer describes what they want in natural language, and the agent explores the project, edits files, runs the code, and iterates on the result. This shifts programming from writing code to setting directions and orchestrating what agents do.

We were curious what this shift means for **ADHD software developers.** In conventional programming, progress depended on sustained attention across every step of implementation, so their traits often surfaced as difficulties: getting started, staying focused through repetitive work, and resuming after interruptions. We wanted to understand how the same traits play out once agents carry out the implementation.

We asked **19 ADHD software developers** to vibe-code self-selected projects for **3 days while keeping a diary,** and then conducted a 60-minute **debrief interview** with each of them, anchored in moments they had recorded. Each day, participants rated their productivity, fatigue, and sense of agency, and noted memorable moments with screenshots. At the end, they reflected on how their goals and ways of working had changed.

![diary](./diary.png)_A reconstruction of P1's diary: (A) a day-1 entry and (B) the final reflection. Entries were written in Korean and are translated here._

We found that vibe coding **aligned with how participants already worked.** Traits they had long managed as difficulties began to work as strengths. Divergent ideas could quickly become prototypes to compare, instead of plans that never got started. Drifting across tasks became the ability to orchestrate several agent sessions in parallel. Interest-driven focus, which used to break down at repetitive implementation, could now carry projects from an idea all the way to completion. Some participants gained confidence as programmers and took on broader roles at work.

Yet the same interaction also brought **new burdens, and they too arose where vibe coding met ADHD traits.** Exploring divergent ideas and running parallel agents widened what participants had to keep track of, and this landed on a difficulty they had long lived with: keeping records of their own work. Because their engagement followed interest, reviewing piles of records could drain the very interest that kept them going. Interest-driven focus, no longer broken by repetitive implementation, also lost the point at which it used to stop, while the fast feedback from AI fed their stimulation-seeking and kept pulling them toward the next prompt. Many kept working until they hit a usage limit or were exhausted.

![diary-p18](./diary-p18.png)_P18's day-2 entry about CozyTimer, a web prototype that rewards focused time, describing what they built and why they decided to wrap up for the day._

In response, participants articulated **steadiness** as a value of their own: **raising the floor** on low-focus days and **capping the peaks** before exhaustion. Thus, we take steadiness as what vibe coding tools should be accountable for, and ground our design implications in it: tools should **preserve branches of nonlinear exploration** and **coordinate agent work with developers' shifting attention** to raise the floor, and **make stopping and returning part of the system's responsibility** to cap the peaks.

This paper has been conditionally accepted to **[CHI 2027](https://chi2027.acm.org/).**
