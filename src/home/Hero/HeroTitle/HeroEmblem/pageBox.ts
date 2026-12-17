/** A box on the page, in CSS pixels from the document's top left. */
export type PageBox = {
	left: number
	top: number
	width: number
	height: number
}

/**
 * Where `element` lies on the page: where it is on screen plus how far
 * the page has scrolled. The scene is laid out in these, so it holds
 * still on the page however its canvas moves or resizes around it.
 */
export function pageBox(element: Element): PageBox {
	const { left, top, width, height } = element.getBoundingClientRect()
	return {
		left: left + window.scrollX,
		top: top + window.scrollY,
		width,
		height,
	}
}
