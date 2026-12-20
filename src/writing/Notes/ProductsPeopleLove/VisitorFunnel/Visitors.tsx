import { FIGURE_INK } from '@/ui/figure/figureInk'
import type { Visitor } from '@/writing/Notes/ProductsPeopleLove/VisitorFunnel/VisitorFlow'

const RADIUS = 2.5
const FADE_DISTANCE = 110

type VisitorsProps = { visitors: Visitor[]; fallFrom: number }

export function Visitors({ visitors, fallFrom }: VisitorsProps) {
	return (
		<g>
			{visitors.map(({ x, y, fallSpeed }, index) => {
				const falling = fallSpeed !== undefined
				const ink = FIGURE_INK[falling ? 'orange' : 'ink']
				const fade = falling ? 1 - (y - fallFrom) / FADE_DISTANCE : 1
				return (
					<circle
						key={index}
						cx={x}
						cy={y}
						r={RADIUS}
						fill={ink.color}
						fillOpacity={Math.max(0, Math.min(1, fade)) * ink.opacity}
					/>
				)
			})}
		</g>
	)
}
