'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** A head seen side-on, in a box: the box, the profile, the nose. */
export function HeadInBox() {
	return (
		<>
			<Stroke
				d="M 548 268 L 738 258 L 748 392 L 542 408 Z"
				stroke={INK.yellow}
				strokeWidth="2.4"
				delay={500} />
			<Stroke
				d="M 572 292 C 600 278, 640 286, 678 310 C 700 324, 708 348, 692 366 C 668 392, 610 398, 576 372 C 558 358, 556 322, 572 292 Z"
				stroke={INK.chalk}
				strokeWidth="2"
				delay={580} />
			<Stroke
				d="M 628 318 L 668 338 L 622 358"
				stroke={INK.cyan}
				strokeWidth="1.6"
				delay={660} />
		</>
	)
}
