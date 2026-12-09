'use client'

import { Stroke } from '@/writing/figures/PaintingFigure/paint/Stroke'
import { Scrawl } from '@/writing/figures/PaintingFigure/paint/Scrawl'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The body parts, labelled where they sit: scalp, teeth, jaw, and the torso, underlined. */
export function BodyLabels() {
	return (
		<>
			<Scrawl x={78} y={188} color={INK.bone} size={18} tilt={-18} delay={120}>
				SCALP
			</Scrawl>
			<Scrawl x={332} y={500} color={INK.red} size={28} delay={200}>
				TEETH
			</Scrawl>
			<Scrawl x={54} y={524} color={INK.chalk} size={26} tilt={-12} delay={160}>
				JAW
			</Scrawl>
			<Scrawl x={88} y={704} color={INK.ochre} size={32} delay={240}>
				TORSO
			</Scrawl>
			<Stroke as='line'
				x1="88"
				y1="708"
				x2="210"
				y2="708"
				stroke={INK.yellow}
				strokeWidth="3"
				delay={280} />
		</>
	)
}
