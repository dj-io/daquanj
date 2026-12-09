'use client'

import { usePaintKit } from '@/writing/figures/PaintingFigure/paint/usePaintKit'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The raw canvas: the object on the page, not a UI panel. */
export function Canvas() {
	const { grain } = usePaintKit()
	return (
		<>
		<path
			d="M14 28 C 40 8, 160 16, 280 10 C 430 2, 590 18, 786 12 L 794 798 C 640 812, 420 806, 210 816 C 90 822, 22 804, 10 790 Z"
			fill={INK.canvas} />
		<path
			d="M28 22 C 70 14, 200 20, 400 12 C 610 4, 760 18, 778 22 L 786 742 C 620 728, 400 736, 170 748 C 70 754, 32 742, 26 730 Z"
			fill={INK.field} />
		<rect x="26" y="22" width="760" height="726" filter={`url(#${grain})`} opacity="0.55" />
		<path
			d="M26 730 C 180 748, 430 736, 786 742 L 794 798 C 640 812, 420 806, 210 816 C 90 822, 22 804, 10 790 L 26 730 Z"
			fill={INK.canvas} />
		<path
			d="M40 748 C 160 762, 420 750, 760 758"
			fill="none"
			stroke={INK.canvasEdge}
			strokeWidth="6"
			opacity="0.55" />
		</>
	)
}
