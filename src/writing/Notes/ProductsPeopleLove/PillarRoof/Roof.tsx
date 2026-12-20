import { motion } from 'motion/react'
import { FIGURE_INK } from '@/ui/figure/figureInk'

const EAVE = 72
const THICKNESS = 5

type Point = { x: number; y: number }

function withEaves(tops: Point[]): Point[] {
	const first = tops[0]
	const last = tops[tops.length - 1]
	return [
		{ x: first.x - EAVE, y: first.y },
		...tops,
		{ x: last.x + EAVE, y: last.y },
	]
}

function catmullRomPath(points: Point[]) {
	const curves = points.slice(1).map((end, index) => {
		const start = points[index]
		const before = points[index - 1] ?? start
		const after = points[index + 2] ?? end
		const startX = start.x + (end.x - before.x) / 6
		const startY = start.y + (end.y - before.y) / 6
		const endX = end.x - (after.x - start.x) / 6
		const endY = end.y - (after.y - start.y) / 6
		return `C ${startX} ${startY} ${endX} ${endY} ${end.x} ${end.y}`
	})
	return `M ${points[0].x} ${points[0].y} ${curves.join(' ')}`
}

export function Roof({ tops }: { tops: Point[] }) {
	const resting = tops.map(({ x, y }) => ({ x, y: y - THICKNESS / 2 }))
	const { color, opacity } = FIGURE_INK.solid
	return (
		<motion.path
			initial={false}
			animate={{ d: catmullRomPath(withEaves(resting)) }}
			fill='none'
			stroke={color}
			strokeOpacity={opacity}
			strokeWidth={THICKNESS}
		/>
	)
}
