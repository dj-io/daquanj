import { motion } from 'motion/react'
import { FigureBracket } from '@/ui/figure/FigureBracket'
import { FIGURE_INK } from '@/ui/figure/figureInk'
import { FigureLabel } from '@/ui/figure/FigureLabel'

type PillarProps = {
	label: string
	center: number
	top: number
	groundY: number
	weak: boolean
}

const BARS = 7
const BAR = { width: 6, gap: 4 }
const BRACKET_GAP = 14
const LABEL_GAP = 32
const WEAK_FILL_OPACITY = 0.85

export function Pillar({ label, center, top, groundY, weak }: PillarProps) {
	const width = BARS * BAR.width + (BARS - 1) * BAR.gap
	const left = center - width / 2
	const { color, opacity } = FIGURE_INK[weak ? 'orange' : 'faint']
	return (
		<g>
			{Array.from({ length: BARS }, (_, index) => (
				<motion.rect
					key={index}
					x={left + index * (BAR.width + BAR.gap)}
					width={BAR.width}
					initial={false}
					animate={{ y: top, height: groundY - top }}
					fill={color}
					fillOpacity={weak ? WEAK_FILL_OPACITY : opacity}
				/>
			))}
			<FigureBracket
				from={left}
				to={left + width}
				y={groundY + BRACKET_GAP}
				opens='up'
			/>
			<FigureLabel
				x={center}
				y={groundY + LABEL_GAP}
				ink={weak ? 'orange' : 'muted'}
				caps
			>
				{label}
			</FigureLabel>
		</g>
	)
}
