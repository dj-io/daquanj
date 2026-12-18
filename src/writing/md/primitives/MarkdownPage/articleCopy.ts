export const ARTICLE_COPY = {
	tableOfContents: 'Table of Contents',
	readingTime: (minutes: number) => `${minutes} min read`,
	pager: {
		label: 'Article',
		older: 'Prev',
		newer: 'Next',
		share: 'Share',
		copied: 'Copied',
	},
} as const
