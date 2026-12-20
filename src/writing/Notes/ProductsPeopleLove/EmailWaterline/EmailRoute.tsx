import { motion } from 'motion/react'
import { figureStroke } from '@/ui/figure/figureStroke'

type Point = { x: number; y: number }

type EmailRouteProps = { points: Point[]; travelled: number }

const TRAVELLED_WIDTH = 1.5

export function EmailRoute({ points, travelled }: EmailRouteProps) {
	const d = points
		.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
		.join(' ')
	return (
		<g fill='none'>
			<path d={d} {...figureStroke('faint')} />
			<motion.path
				d={d}
				{...figureStroke('blue')}
				strokeWidth={TRAVELLED_WIDTH}
				initial={false}
				animate={{ pathLength: travelled }}
			/>
		</g>
	)
}
