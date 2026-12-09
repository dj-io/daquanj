'use client'

import { Eye } from '@/writing/figures/PaintingFigure/paint/Eye'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The mask's green eyes. */
export function MaskEyes() {
	return (
		<>
			<Eye
				cx={188}
				cy={332}
				socket={{ rx: 28, ry: 32, width: 3, delay: 220 }}
				iris={{ rx: 16, ry: 18, fill: INK.green }}
				pupil={{ r: 5.5, fill: INK.red }}
			/>
			<Eye
				cx={276}
				cy={326}
				socket={{ rx: 26, ry: 30, width: 3, delay: 260 }}
				iris={{ rx: 15, ry: 17, fill: INK.greenHot }}
				pupil={{ r: 5.2, fill: INK.red }}
			/>
		</>
	)
}
