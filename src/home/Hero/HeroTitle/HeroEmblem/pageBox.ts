export type PageBox = {
	left: number
	top: number
	width: number
	height: number
}

export function pageBox(element: Element): PageBox {
	const { left, top, width, height } = element.getBoundingClientRect()
	return {
		left: left + window.scrollX,
		top: top + window.scrollY,
		width,
		height,
	}
}
