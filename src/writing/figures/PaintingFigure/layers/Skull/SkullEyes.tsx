'use client'

import { Eye } from '@/writing/figures/PaintingFigure/paint/Eye'
import { INK } from '@/writing/figures/PaintingFigure/ink'

/** The skull's green eyes. */
export function SkullEyes() {
	return (
		<>
			<Eye
				cx={118}
				cy={78}
				socket={{ rx: 11, ry: 13, width: 2.2, delay: 320, fill: INK.field }}
				iris={{ rx: 7, ry: 8, fill: INK.green }}
				pupil={{ r: 3.4, fill: INK.red }}
			/>
			<Eye
				cx={156}
				cy={76}
				socket={{ rx: 10, ry: 12, width: 2.2, delay: 360, fill: INK.field }}
				iris={{ rx: 6.5, ry: 7.5, fill: INK.greenHot }}
				pupil={{ r: 3.2, fill: INK.red }}
			/>
		</>
	)
}
