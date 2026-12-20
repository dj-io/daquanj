import { motion } from 'motion/react'
import { FIGURE_INK } from '@/ui/figure/figureInk'

type Point = { x: number; y: number }

type EmailRouteProps = { points: Point[]; travelled: number }

export function EmailRoute({ points, travelled }: EmailRouteProps) {
	const d = points
		.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
		.join(' ')
	const base = FIGURE_INK.faint
	return (
		<g fill='none'>
			<path d={d} stroke={base.color} strokeOpacity={base.opacity} />
			<motion.path
				d={d}
				stroke={FIGURE_INK.blue.color}
				strokeWidth={1.5}
				initial={false}
				animate={{ pathLength: travelled }}
			/>
		</g>
	)
}
