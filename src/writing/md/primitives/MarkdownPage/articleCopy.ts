export const ARTICLE_COPY = {
	tableOfContents: 'On this page',
	readingTime: (minutes: number) => `${minutes} min read`,
	pager: {
		label: 'Article',
		older: 'Previous',
		newer: 'Next',
		share: 'Share',
		copied: 'Copied',
	},
} as const
