'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** Hieroglyphic chatter. */
export function Hieroglyphs() {
	return (
		<>
		<Stroke
			d="M 430 620 L 430 668 M 414 636 L 446 636 M 418 652 L 442 652"
			stroke={INK.yellow}
			strokeWidth="2"
			delay={720} />
		<Stroke
			d="M 470 628 C 490 612, 512 612, 528 630 C 512 648, 490 648, 470 628 Z"
			stroke={INK.magenta}
			strokeWidth="1.7"
			delay={760} />
		<Stroke
			d="M 40 620 C 70 600, 90 640, 60 660 C 40 644, 36 628, 40 620"
			stroke={INK.green}
			strokeWidth="1.8"
			delay={800} />
		</>
	)
}
