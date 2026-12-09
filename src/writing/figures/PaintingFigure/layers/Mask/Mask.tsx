'use client'

import { MaskBrow } from '@/writing/figures/PaintingFigure/layers/Mask/MaskBrow'
import { MaskChin } from '@/writing/figures/PaintingFigure/layers/Mask/MaskChin'
import { MaskContour } from '@/writing/figures/PaintingFigure/layers/Mask/MaskContour'
import { MaskEyes } from '@/writing/figures/PaintingFigure/layers/Mask/MaskEyes'
import { MaskMouth } from '@/writing/figures/PaintingFigure/layers/Mask/MaskMouth'
import { MaskNose } from '@/writing/figures/PaintingFigure/layers/Mask/MaskNose'
import { MaskShoulders } from '@/writing/figures/PaintingFigure/layers/Mask/MaskShoulders'

/** The lower-left mask: the wide-jawed head the crown sits on. */
export function Mask() {
	return (
		<>
		<g>
			<MaskContour />
			<MaskBrow />
			<MaskEyes />
			<MaskNose />
			<MaskMouth />
			<MaskChin />
			<MaskShoulders />
		</g>
		</>
	)
}
