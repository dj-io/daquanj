'use client'

import { SkullDome } from '@/writing/figures/PaintingFigure/layers/Skull/SkullDome'
import { SkullEyes } from '@/writing/figures/PaintingFigure/layers/Skull/SkullEyes'
import { SkullJaw } from '@/writing/figures/PaintingFigure/layers/Skull/SkullJaw'
import { SkullNose } from '@/writing/figures/PaintingFigure/layers/Skull/SkullNose'
import { SkullSpikes } from '@/writing/figures/PaintingFigure/layers/Skull/SkullSpikes'
import { SkullTeeth } from '@/writing/figures/PaintingFigure/layers/Skull/SkullTeeth'

/** The upper-left skull: green-eyed, spiked, skeletal. */
export function Skull() {
	return (
		<>
		<g>
			<SkullDome />
			<SkullSpikes />
			<SkullEyes />
			<SkullNose />
			<SkullTeeth />
			<SkullJaw />
		</g>
		</>
	)
}
