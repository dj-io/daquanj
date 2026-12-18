// CSS pixels from the document's top-left.
export type PageBox = {
	left: number
	top: number
	width: number
	height: number
}

// Screen position plus scroll: the scene is laid out in page coordinates, so it
// holds still however its canvas moves or resizes.
export function pageBox(element: Element): PageBox {
	const { left, top, width, height } = element.getBoundingClientRect()
	return {
		left: left + window.scrollX,
		top: top + window.scrollY,
		width,
		height,
	}
}
