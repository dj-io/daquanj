/**
 * What the site must stay within, measured against the production build.
 * Raise a budget only with a reason in the change.
 */
export const budgets = {
	/**
	 * How far a page may shift as it loads and plays its intro, as the
	 * browser scores layout shift (CLS). None: every page measures 0.
	 */
	layoutShift: 0,
	/**
	 * Lighthouse category scores, 0 to 1, on desktop and on a throttled
	 * phone. Every page scores 100 in each today. Performance moves a point or
	 * two between runs on the same build, so it holds at 0.98; a real
	 * regression costs more than that.
	 */
	lighthouse: {
		performance: 0.98,
		accessibility: 1,
		'best-practices': 1,
		seo: 1,
	},
} as const
