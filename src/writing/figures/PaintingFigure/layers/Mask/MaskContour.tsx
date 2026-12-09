'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The mask's outline, drawn three times over. */
export function MaskContour() {
	return (
		<>
			<Stroke
				d="M 108 430 C 84 318, 126 228, 214 208 C 302 188, 372 238, 384 336 C 398 438, 348 538, 236 568 C 124 598, 86 522, 108 430 Z"
				stroke={INK.chalk}
				strokeWidth="4.2"
				delay={80} />
			<Stroke
				d="M 98 438 C 72 320, 118 214, 210 196 C 314 176, 386 232, 396 342 C 408 452, 352 554, 230 582 C 108 610, 74 528, 98 438 Z"
				stroke={INK.white}
				strokeWidth="2.2"
				opacity="0.55"
				delay={140} />
			<Stroke
				d="M 118 424 C 96 330, 136 246, 216 228 C 296 210, 356 252, 368 340"
				stroke={INK.red}
				strokeWidth="2.1"
				opacity="0.85"
				delay={160} />
		</>
	)
}
