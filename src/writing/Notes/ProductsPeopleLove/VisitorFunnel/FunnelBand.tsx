import { FIGURE_INK } from '@/ui/figure/figureInk'

export function FunnelBand({ outline }: { outline: string }) {
	const { wash, line } = FIGURE_INK
	return (
		<polygon
			points={outline}
			fill={wash.color}
			fillOpacity={wash.opacity}
			stroke={line.color}
			strokeOpacity={line.opacity}
			strokeLinejoin='round'
		/>
	)
}
