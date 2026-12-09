/** A heading's anchor id, matching what rehype-slug gives the page. */
export function slugifyHeading(value: string) {
	return value
		.toLowerCase()
		.trim()
		.replace(/[`*_~[\]()]/g, '')
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
}
